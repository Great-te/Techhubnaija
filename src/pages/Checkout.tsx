import { FormEvent, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { products } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Loader2, PackageCheck } from "lucide-react";

const Checkout = () => {
  const { user, loading: authLoading } = useAuth();
  const { items, loading: cartLoading, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: user?.user_metadata?.full_name || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    paymentMethod: "pay_on_delivery",
    note: "",
  });

  const cartProducts = useMemo(() => items.map(item => ({
    ...item,
    product: products.find(product => product.id === item.product_id),
  })).filter(item => item.product), [items]);

  if (authLoading || cartLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  if (!user) return <Navigate to="/auth" replace />;
  if (items.length === 0) return <Navigate to="/cart" replace />;

  const subtotal = cartProducts.reduce((sum, item) => sum + ((item.product?.price || 0) * item.quantity), 0);
  const needsQuote = cartProducts.some(item => !item.product || item.product.price <= 0);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim() || !form.state.trim()) {
      toast({ title: "Complete your delivery details", description: "Name, phone, address, city and state are required.", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const orderItems = cartProducts.map(item => ({
        product_id: item.product!.id,
        name: item.product!.name,
        quantity: item.quantity,
        unit_price: item.product!.price > 0 ? item.product!.price : null,
        line_total: item.product!.price > 0 ? item.product!.price * item.quantity : null,
      }));

      const { data, error } = await supabase.from("orders").insert({
        user_id: user.id,
        subtotal,
        shipping_fee: 0,
        total_amount: subtotal,
        currency: "NGN",
        status: needsQuote ? "quote_requested" : "pending",
        payment_method: form.paymentMethod,
        payment_status: "unpaid",
        shipping_address: {
          full_name: form.fullName.trim(),
          email: user.email,
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          country: "Nigeria",
        },
        order_items: orderItems,
        customer_note: form.note.trim() || null,
      }).select("id, order_number, status").single();

      if (error) throw error;
      await clearCart();
      toast({
        title: needsQuote ? "Price confirmation requested" : "Order request received",
        description: `Reference: ${data.order_number}. Our team will contact you to confirm the order before payment.`,
      });
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Checkout error:", error);
      toast({ title: "Could not submit your order", description: error instanceof Error ? error.message : "Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto max-w-5xl px-4 py-10">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">SECURE ORDER REQUEST</p>
          <h1 className="text-3xl font-bold mt-2">Delivery & Checkout</h1>
          <p className="text-muted-foreground mt-2">Submit your order details. We will confirm product availability and the final price before you pay.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <Card>
            <CardHeader><CardTitle>Delivery information</CardTitle></CardHeader>
            <CardContent>
              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor="fullName">Full name</Label><Input id="fullName" value={form.fullName} onChange={e => setForm({...form, fullName:e.target.value})} required /></div>
                  <div className="space-y-2"><Label htmlFor="phone">Phone number</Label><Input id="phone" type="tel" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} required /></div>
                </div>
                <div className="space-y-2"><Label htmlFor="address">Delivery address</Label><Input id="address" value={form.address} onChange={e => setForm({...form, address:e.target.value})} required /></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor="city">City / Town</Label><Input id="city" value={form.city} onChange={e => setForm({...form, city:e.target.value})} required /></div>
                  <div className="space-y-2"><Label htmlFor="state">State</Label><Input id="state" value={form.state} onChange={e => setForm({...form, state:e.target.value})} required /></div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentMethod">Preferred payment method</Label>
                  <select id="paymentMethod" value={form.paymentMethod} onChange={e => setForm({...form, paymentMethod:e.target.value})} className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm">
                    <option value="pay_on_delivery">Pay on delivery (where available)</option>
                    <option value="bank_transfer">Bank transfer after confirmation</option>
                  </select>
                </div>
                <div className="space-y-2"><Label htmlFor="note">Additional instructions (optional)</Label><Textarea id="note" value={form.note} onChange={e => setForm({...form, note:e.target.value})} placeholder="Landmark, preferred delivery time or product questions" /></div>
                <Button type="submit" className="w-full" size="lg" disabled={submitting}>
                  {submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Submitting order...</> : <><PackageCheck className="mr-2 h-4 w-4" />Submit order request</>}
                </Button>
              </form>
            </CardContent>
          </Card>
          <Card className="h-fit">
            <CardHeader><CardTitle>Order summary</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {cartProducts.map(item => <div key={item.id} className="flex justify-between gap-4 text-sm"><span>{item.product!.name} × {item.quantity}</span><span className="font-medium whitespace-nowrap">{item.product!.price > 0 ? `₦${(item.product!.price * item.quantity).toLocaleString()}` : "Quote required"}</span></div>)}
              <div className="border-t pt-4 flex justify-between font-semibold"><span>Known subtotal</span><span>₦{subtotal.toLocaleString()}</span></div>
              {needsQuote && <p className="text-sm text-amber-700 bg-amber-50 rounded-lg p-3">One or more products need a current supplier quote. Your request will be saved as awaiting price confirmation.</p>}
              <p className="text-xs text-muted-foreground">No payment is collected on this page. TechHub Naija will confirm availability, warranty, delivery fee and final price before payment.</p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
