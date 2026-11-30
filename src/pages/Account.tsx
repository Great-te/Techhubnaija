import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "@/hooks/use-toast";
import { Loader2, Camera, Package, MapPin, LockKeyhole, LogOut, RefreshCw } from "lucide-react";

type Profile = { full_name: string; email: string; phone: string; address: string; avatar_url: string | null };
type Order = { id: string; order_number: string; status: string; payment_status: string; total_amount: number; currency: string; created_at: string; tracking_number: string | null; shipping_carrier: string | null; shipped_at: string | null; delivered_at: string | null; order_items: unknown; shipping_address: unknown };

const Account = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [profile, setProfile] = useState<Profile>({ full_name: "", email: user?.email || "", phone: "", address: "", avatar_url: null });
  const [orders, setOrders] = useState<Order[]>([]);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      const [profileResult, orderResult] = await Promise.all([
        supabase.from("profiles").select("full_name,email,phone,address,avatar_url").eq("id", user.id).maybeSingle(),
        supabase.from("orders").select("id,order_number,status,payment_status,total_amount,currency,created_at,tracking_number,shipping_carrier,shipped_at,delivered_at,order_items,shipping_address").eq("user_id", user.id).order("created_at", { ascending: false }),
      ]);
      if (profileResult.error) toast({ title: "Could not load profile", description: profileResult.error.message, variant: "destructive" });
      if (profileResult.data) setProfile({ full_name: profileResult.data.full_name || "", email: profileResult.data.email || user.email || "", phone: profileResult.data.phone || "", address: profileResult.data.address || "", avatar_url: profileResult.data.avatar_url });
      else setProfile(p => ({ ...p, email: user.email || "" }));
      if (orderResult.error) toast({ title: "Could not load orders", description: orderResult.error.message, variant: "destructive" });
      else setOrders((orderResult.data || []) as Order[]);
      setLoading(false);
    };
    void load();
  }, [user]);

  if (authLoading) return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  if (!user) return <Navigate to="/auth?redirect=/account" replace />;

  const saveProfile = async (event: FormEvent) => {
    event.preventDefault(); setSaving(true);
    const { error } = await supabase.from("profiles").upsert({ id: user.id, full_name: profile.full_name.trim(), email: user.email || profile.email, phone: profile.phone.trim(), address: profile.address.trim(), avatar_url: profile.avatar_url }, { onConflict: "id" });
    if (error) toast({ title: "Profile update failed", description: error.message, variant: "destructive" });
    else {
      await supabase.auth.updateUser({ data: { full_name: profile.full_name.trim() } });
      toast({ title: "Account updated", description: "Your profile details have been saved." });
    }
    setSaving(false);
  };

  const uploadAvatar = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      toast({ title: "Choose a valid image", description: "Use JPG, PNG or WebP up to 5 MB.", variant: "destructive" }); return;
    }
    setUploading(true);
    const path = `${user.id}/avatar.${file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg"}`;
    const { error: uploadError } = await supabase.storage.from("profile-avatars").upload(path, file, { upsert: true, contentType: file.type });
    if (uploadError) toast({ title: "Photo upload failed", description: uploadError.message, variant: "destructive" });
    else {
      const { data } = supabase.storage.from("profile-avatars").getPublicUrl(path);
      const avatarUrl = `${data.publicUrl}?v=${Date.now()}`;
      const { error } = await supabase.from("profiles").upsert({ id: user.id, avatar_url: avatarUrl, email: user.email || "" }, { onConflict: "id" });
      if (error) toast({ title: "Photo uploaded, profile not saved", description: error.message, variant: "destructive" });
      else {
        setProfile(p => ({ ...p, avatar_url: avatarUrl }));
        window.dispatchEvent(new CustomEvent("techhub:profile-avatar-updated", { detail: { avatarUrl } }));
        toast({ title: "Profile photo updated" });
      }
    }
    setUploading(false); event.target.value = "";
  };

  const changePassword = async (event: FormEvent) => {
    event.preventDefault();
    if (password.length < 8) { toast({ title: "Password too short", description: "Use at least 8 characters.", variant: "destructive" }); return; }
    if (password !== confirmPassword) { toast({ title: "Passwords do not match", variant: "destructive" }); return; }
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) toast({ title: "Password update failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Password updated successfully" }); setPassword(""); setConfirmPassword(""); }
    setSaving(false);
  };

  const formatMoney = (amount: number, currency = "NGN") => new Intl.NumberFormat("en-NG", { style: "currency", currency, maximumFractionDigits: 0 }).format(Number(amount || 0));
  const statusLabel = (status: string) => status.replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());

  return <div className="min-h-screen bg-muted/20"><Header />
    <main className="container mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-wider text-primary">Customer dashboard</p><h1 className="mt-1 text-3xl font-bold">My Account</h1><p className="mt-2 text-muted-foreground">Manage your profile, security and purchases.</p></div><Button variant="outline" onClick={() => void signOut()}><LogOut className="mr-2 h-4 w-4" />Sign Out</Button></div>
      {loading ? <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin" /></div> : <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <Card><CardHeader><CardTitle>Profile information</CardTitle></CardHeader><CardContent>
            <form onSubmit={saveProfile} className="space-y-4">
              <div className="flex items-center gap-4"><Avatar className="h-20 w-20"><AvatarImage src={profile.avatar_url || undefined} /><AvatarFallback>{(profile.full_name || user.email || "U").slice(0, 2).toUpperCase()}</AvatarFallback></Avatar><div><Label htmlFor="avatar" className="inline-flex cursor-pointer items-center rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted">{uploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Camera className="mr-2 h-4 w-4" />}Upload photo</Label><Input id="avatar" type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={uploadAvatar} disabled={uploading} /><p className="mt-1 text-xs text-muted-foreground">JPG, PNG or WebP · Max 5 MB</p></div></div>
              <div className="space-y-2"><Label htmlFor="name">Full name</Label><Input id="name" value={profile.full_name} onChange={e => setProfile(p => ({ ...p, full_name: e.target.value }))} required /></div>
              <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" value={user.email || ""} disabled /></div>
              <div className="space-y-2"><Label htmlFor="phone">Phone number</Label><Input id="phone" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} /></div>
              <div className="space-y-2"><Label htmlFor="address">Default delivery address</Label><Input id="address" value={profile.address} onChange={e => setProfile(p => ({ ...p, address: e.target.value }))} /></div>
              <Button type="submit" disabled={saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}Save profile</Button>
            </form>
          </CardContent></Card>
          <Card><CardHeader><CardTitle className="flex items-center gap-2"><LockKeyhole className="h-5 w-5" />Change password</CardTitle></CardHeader><CardContent><form onSubmit={changePassword} className="space-y-3">
            <div className="space-y-2"><Label htmlFor="new-password">New password</Label><Input id="new-password" type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required /></div>
            <div className="space-y-2"><Label htmlFor="confirm-password">Confirm new password</Label><Input id="confirm-password" type="password" autoComplete="new-password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} minLength={8} required /></div>
            <Button type="submit" variant="outline" disabled={saving}>Update password</Button>
          </form></CardContent></Card>
        </div>
        <Card><CardHeader><CardTitle className="flex items-center gap-2"><Package className="h-5 w-5" />My orders ({orders.length})</CardTitle></CardHeader><CardContent className="space-y-4">
          {orders.length === 0 ? <div className="py-10 text-center"><Package className="mx-auto mb-3 h-10 w-10 text-muted-foreground" /><p className="font-medium">No orders yet</p><p className="mt-1 text-sm text-muted-foreground">Your purchases and order updates will appear here.</p><Button asChild className="mt-4"><Link to="/">Start shopping</Link></Button></div> : orders.map(order => <article key={order.id} className="rounded-xl border bg-background p-4">
            <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-semibold">Order #{order.order_number}</p><p className="mt-1 text-xs text-muted-foreground">{new Date(order.created_at).toLocaleString()}</p></div><span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{statusLabel(order.status)}</span></div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm"><span className="text-muted-foreground">Order total</span><strong>{formatMoney(order.total_amount, order.currency || "NGN")}</strong></div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm"><span className="text-muted-foreground">Payment</span><span>{statusLabel(order.payment_status || "unpaid")}</span></div>
            <div className="mt-3 rounded-lg bg-muted/60 p-3 text-sm"><p className="flex items-center gap-2 font-medium"><MapPin className="h-4 w-4" />Delivery tracking</p>{order.tracking_number ? <p className="mt-1">Carrier: {order.shipping_carrier || "Not specified"} · Tracking number: <span className="font-semibold">{order.tracking_number}</span></p> : <p className="mt-1 text-muted-foreground">Tracking details will appear here after your order is dispatched. Current status: {statusLabel(order.status)}.</p>}{order.shipped_at && <p className="mt-1 text-xs text-muted-foreground">Shipped: {new Date(order.shipped_at).toLocaleDateString()}</p>}{order.delivered_at && <p className="mt-1 text-xs text-muted-foreground">Delivered: {new Date(order.delivered_at).toLocaleDateString()}</p>}</div>
            <details className="mt-3 text-sm"><summary className="flex cursor-pointer items-center gap-2 font-medium"><RefreshCw className="h-4 w-4" />Order items and delivery address</summary><pre className="mt-2 overflow-auto whitespace-pre-wrap rounded bg-muted p-3 text-xs">{JSON.stringify({ items: order.order_items, delivery: order.shipping_address }, null, 2)}</pre></details>
          </article>)}
        </CardContent></Card>
      </div>}
    </main><Footer /></div>;
};

export default Account;
