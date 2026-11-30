import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { toast } from "@/hooks/use-toast";

interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  created_at: string;
}

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  totalItems: number;
}

const GUEST_CART_KEY = "techhub-naija-guest-cart";

function readGuestCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(GUEST_CART_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveGuestCart(items: CartItem[]) {
  try {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Could not save guest cart:", error);
  }
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCartItems = async () => {
    if (!user) {
      setItems(readGuestCart());
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const guestItems = readGuestCart();
      for (const guestItem of guestItems) {
        const { data: existingItem, error: lookupError } = await supabase
          .from("cart")
          .select("id, quantity")
          .eq("user_id", user.id)
          .eq("product_id", guestItem.product_id)
          .maybeSingle();

        if (lookupError) throw lookupError;

        if (existingItem) {
          const { error } = await supabase
            .from("cart")
            .update({ quantity: existingItem.quantity + guestItem.quantity })
            .eq("id", existingItem.id);
          if (error) throw error;
        } else {
          const { error } = await supabase.from("cart").insert({
            user_id: user.id,
            product_id: guestItem.product_id,
            quantity: guestItem.quantity,
          });
          if (error) throw error;
        }
      }

      if (guestItems.length) localStorage.removeItem(GUEST_CART_KEY);

      const { data, error } = await supabase
        .from("cart")
        .select("*")
        .eq("user_id", user.id);

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error("Error fetching cart:", error);
      toast({
        title: "Could not sync your cart",
        description: "Your saved guest items are kept on this device. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchCartItems();
  }, [user?.id]);

  const addToCart = async (productId: string, quantity = 1) => {
    const amount = Math.max(1, quantity);

    if (!user) {
      const currentItems = readGuestCart();
      const existing = currentItems.find(item => item.product_id === productId);
      const nextItems = existing
        ? currentItems.map(item => item.product_id === productId ? { ...item, quantity: item.quantity + amount } : item)
        : [...currentItems, {
            id: `guest-${productId}`,
            product_id: productId,
            quantity: amount,
            created_at: new Date().toISOString(),
          }];
      saveGuestCart(nextItems);
      setItems(nextItems);
      toast({ title: "Added to cart", description: `${amount} item(s) added to your cart` });
      return;
    }

    try {
      const { data: existingItem, error: lookupError } = await supabase
        .from("cart")
        .select("id, quantity")
        .eq("user_id", user.id)
        .eq("product_id", productId)
        .maybeSingle();

      if (lookupError) throw lookupError;

      if (existingItem) {
        const { error } = await supabase
          .from("cart")
          .update({ quantity: existingItem.quantity + amount })
          .eq("id", existingItem.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("cart").insert({
          user_id: user.id,
          product_id: productId,
          quantity: amount,
        });
        if (error) throw error;
      }

      await fetchCartItems();
      toast({ title: "Added to cart", description: `${amount} item(s) added to your cart` });
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast({ title: "Could not add item", description: "Please try again.", variant: "destructive" });
    }
  };

  const removeFromCart = async (itemId: string) => {
    if (!user) {
      const nextItems = readGuestCart().filter(item => item.id !== itemId);
      saveGuestCart(nextItems);
      setItems(nextItems);
      return;
    }

    try {
      const { error } = await supabase.from("cart").delete().eq("id", itemId).eq("user_id", user.id);
      if (error) throw error;
      await fetchCartItems();
      toast({ title: "Removed from cart", description: "Item has been removed from your cart" });
    } catch (error) {
      console.error("Error removing from cart:", error);
      toast({ title: "Could not remove item", description: "Please try again.", variant: "destructive" });
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    const safeQuantity = Math.max(1, quantity);
    if (!user) {
      const nextItems = readGuestCart().map(item => item.id === itemId ? { ...item, quantity: safeQuantity } : item);
      saveGuestCart(nextItems);
      setItems(nextItems);
      return;
    }

    try {
      const { error } = await supabase.from("cart")
        .update({ quantity: safeQuantity })
        .eq("id", itemId)
        .eq("user_id", user.id);
      if (error) throw error;
      await fetchCartItems();
    } catch (error) {
      console.error("Error updating quantity:", error);
      toast({ title: "Could not update quantity", description: "Please try again.", variant: "destructive" });
    }
  };

  const clearCart = async () => {
    if (!user) {
      localStorage.removeItem(GUEST_CART_KEY);
      setItems([]);
      return;
    }

    try {
      const { error } = await supabase.from("cart").delete().eq("user_id", user.id);
      if (error) throw error;
      setItems([]);
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, loading, addToCart, removeFromCart, updateQuantity, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
