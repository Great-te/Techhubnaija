import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function readKey(jsonEnv: string, legacyEnv: string) {
  const raw = Deno.env.get(jsonEnv);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed.default) return parsed.default as string;
    } catch {
      // Fall back to the legacy key if the new-key environment value is unavailable.
    }
  }
  return Deno.env.get(legacyEnv) ?? undefined;
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const anonKey = readKey("SUPABASE_PUBLISHABLE_KEYS", "SUPABASE_ANON_KEY");
    const serviceKey = readKey("SUPABASE_SECRET_KEYS", "SUPABASE_SERVICE_ROLE_KEY");
    const authorization = request.headers.get("Authorization");

    if (!supabaseUrl || !anonKey || !serviceKey || !authorization) {
      return Response.json({ error: "Checkout service is not configured." }, { status: 503, headers: corsHeaders });
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await userClient.auth.getUser();
    if (authError || !authData.user) {
      return Response.json({ error: "Please sign in before placing an order." }, { status: 401, headers: corsHeaders });
    }

    const body = await request.json();
    const address = body?.shippingAddress;
    const required = ["full_name", "phone", "address", "city", "state"];
    if (!address || required.some((key) => typeof address[key] !== "string" || !address[key].trim())) {
      return Response.json({ error: "Complete your name, phone and delivery address." }, { status: 400, headers: corsHeaders });
    }

    const paymentMethod = body?.paymentMethod === "bank_transfer" ? "bank_transfer" : "pay_on_delivery";
    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: cartItems, error: cartError } = await admin
      .from("cart")
      .select("product_id, quantity")
      .eq("user_id", authData.user.id);

    if (cartError) throw cartError;
    if (!cartItems?.length) {
      return Response.json({ error: "Your cart is empty." }, { status: 400, headers: corsHeaders });
    }

    const productIds = [...new Set(cartItems.map((item) => item.product_id))];
    const { data: catalogue, error: productError } = await admin
      .from("products")
      .select("id, name, price, stock_quantity, is_active")
      .in("id", productIds);

    if (productError) throw productError;
    const byId = new Map((catalogue ?? []).map((product) => [product.id, product]));
    const orderItems = [];
    let subtotal = 0;
    let needsConfirmation = false;

    for (const item of cartItems) {
      const product = byId.get(item.product_id);
      if (!product || !product.is_active) {
        return Response.json({ error: "A product in your cart is no longer available. Please refresh your cart." }, { status: 409, headers: corsHeaders });
      }
      const price = product.price === null ? null : Number(product.price);
      if (price === null || price <= 0 || product.stock_quantity <= 0) needsConfirmation = true;
      const lineTotal = price !== null && price > 0 ? price * item.quantity : null;
      if (lineTotal !== null) subtotal += lineTotal;
      orderItems.push({
        product_id: product.id,
        name: product.name,
        quantity: item.quantity,
        unit_price: price,
        line_total: lineTotal,
      });
    }

    const { data: order, error: orderError } = await admin
      .from("orders")
      .insert({
        user_id: authData.user.id,
        subtotal,
        shipping_fee: 0,
        total_amount: subtotal,
        currency: "NGN",
        status: needsConfirmation ? "quote_requested" : "pending",
        payment_method: paymentMethod,
        payment_status: "unpaid",
        shipping_address: {
          full_name: address.full_name.trim(),
          email: authData.user.email,
          phone: address.phone.trim(),
          address: address.address.trim(),
          city: address.city.trim(),
          state: address.state.trim(),
          country: "Nigeria",
        },
        order_items: orderItems,
        customer_note: typeof body?.customerNote === "string" ? body.customerNote.slice(0, 1500) : null,
      })
      .select("id, order_number, status, total_amount")
      .single();

    if (orderError) throw orderError;

    const { error: clearError } = await admin
      .from("cart")
      .delete()
      .eq("user_id", authData.user.id);
    if (clearError) throw clearError;

    return Response.json({
      order_number: order.order_number,
      status: order.status,
      total_amount: order.total_amount,
    }, { status: 201, headers: corsHeaders });
  } catch (error) {
    console.error("place-order failed:", error);
    return Response.json({ error: "We could not submit your order. Please try again." }, { status: 500, headers: corsHeaders });
  }
});
