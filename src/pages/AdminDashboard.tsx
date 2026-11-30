import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { products as catalogueProducts, categories, type Product } from "@/data/products";
import { defaultHomepageSlides, type HomepageSlide } from "@/data/homepageSlides";
import type { Json } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Activity, ArrowLeft, Boxes, ImagePlus, LayoutDashboard, Loader2, LogOut, PackagePlus, Pencil, Search, ShieldCheck, Save, X, Trash2, Plus } from "lucide-react";

const ADMIN_EMAIL = "greatmediaenterprise@gmail.com";
const ADMIN_USER_ID = "4aaa8f5a-4c79-458b-bcb8-244ce5e670f9";
const money = (value: number) => value > 0 ? `₦${value.toLocaleString("en-NG")}` : "Price on enquiry";
const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type EditableProduct = Product & { isActive: boolean };
type SiteProductRow = {
  id: string; name: string; price: number; original_price: number | null; image_url: string | null;
  gallery: Json; category: string; brand: string | null; description: string | null;
  specifications: Json; price_note: string | null; badge: string | null; in_stock: boolean; is_active: boolean;
};
const asStringArray = (value: Json | undefined): string[] => Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

const AdminDashboard = () => {
  const { user, loading: authLoading, signIn, signOut } = useAuth();
  const isAdmin = user?.id === ADMIN_USER_ID && user.email?.toLowerCase() === ADMIN_EMAIL;
  const [password, setPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [section, setSection] = useState<"products" | "homepage">("products");
  const [rows, setRows] = useState<SiteProductRow[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<EditableProduct | null>(null);
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryText, setGalleryText] = useState("");
  const [specificationsText, setSpecificationsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [slides, setSlides] = useState<HomepageSlide[]>(defaultHomepageSlides);
  const [savingSlides, setSavingSlides] = useState(false);
  const editorRef = useRef<HTMLFormElement>(null);
  const [editorFocusKey, setEditorFocusKey] = useState(0);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    setLoadingProducts(true);
    const { data, error } = await supabase.from("site_products").select("*").order("updated_at", { ascending: false });
    if (error) toast({ title: "Could not load catalogue changes", description: error.message, variant: "destructive" });
    else setRows((data || []) as SiteProductRow[]);
    setLoadingProducts(false);
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    void loadProducts();
    supabase.from("site_settings").select("value").eq("key", "homepage_slides").maybeSingle().then(({ data, error }) => {
      if (error || !data || !Array.isArray(data.value)) return;
      const saved = data.value as unknown as Partial<HomepageSlide>[];
      setSlides(saved.length ? saved.map((slide, index) => ({ ...(defaultHomepageSlides[index] || defaultHomepageSlides[0]), ...slide } as HomepageSlide)) : defaultHomepageSlides);
    });
  }, [isAdmin, loadProducts]);

  const adminProducts = useMemo(() => {
    const overrideMap = new Map(rows.map((row) => [row.id, row]));
    const baseIds = new Set(catalogueProducts.map((product) => product.id));
    const base = catalogueProducts.map((product) => {
      const row = overrideMap.get(product.id);
      if (!row) return { ...product, isActive: true };
      return {
        ...product, name: row.name, price: Number(row.price || 0),
        originalPrice: row.original_price == null ? undefined : Number(row.original_price),
        image: row.image_url || product.image,
        gallery: asStringArray(row.gallery).length ? asStringArray(row.gallery) : product.gallery,
        category: row.category, brand: row.brand || product.brand,
        description: row.description || "", specifications: asStringArray(row.specifications),
        priceNote: row.price_note || undefined, badge: row.badge || undefined,
        inStock: row.in_stock, isActive: row.is_active,
      };
    });
    const custom = rows.filter((row) => !baseIds.has(row.id)).map((row) => ({
      id: row.id, name: row.name, price: Number(row.price || 0),
      originalPrice: row.original_price == null ? undefined : Number(row.original_price),
      image: row.image_url || "/placeholder.svg", gallery: asStringArray(row.gallery),
      rating: 0, reviews: 0, badge: row.badge || undefined, inStock: row.in_stock,
      category: row.category, priceNote: row.price_note || undefined, brand: row.brand || undefined,
      description: row.description || "", specifications: asStringArray(row.specifications), isActive: row.is_active,
    }));
    return [...base, ...custom] as EditableProduct[];
  }, [rows]);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return adminProducts.filter((product) => !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query) || (product.brand || "").toLowerCase().includes(query));
  }, [adminProducts, search]);

  useEffect(() => {
    if (!editorFocusKey) return;
    const frame = window.requestAnimationFrame(() => editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    return () => window.cancelAnimationFrame(frame);
  }, [editorFocusKey]);

  const beginEdit = (product?: EditableProduct) => {
    const next = product || {
      id: `new-${crypto.randomUUID()}`, name: "", price: 0, image: "", gallery: [],
      rating: 0, reviews: 0, inStock: true, category: "laptops", brand: "",
      description: "", specifications: [], isActive: true,
    };
    setSection("products");
    setEditing({ ...next });
    setEditorFocusKey((value) => value + 1);
    setMainImageFile(null);
    setGalleryFiles([]);
    setGalleryText((next.gallery || []).join("\n"));
    setSpecificationsText((next.specifications || []).join("\n"));
  };

  const uploadImage = async (file: File, folder: string) => {
    if (!file.type.startsWith("image/")) throw new Error("Choose a valid image file.");
    if (file.size > 10 * 1024 * 1024) throw new Error("Each image must be smaller than 10 MB.");
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
    const path = `${folder}/${crypto.randomUUID()}-${safeName}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file, { upsert: true, contentType: file.type });
    if (error) throw error;
    return supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
  };

  const saveProduct = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing) return;
    if (!editing.name.trim()) return toast({ title: "Product name is required", variant: "destructive" });
    setSaving(true);
    try {
      let image = editing.image.trim();
      if (mainImageFile) image = await uploadImage(mainImageFile, `products/${editing.id}`);
      const uploadedGallery = await Promise.all(galleryFiles.map((file) => uploadImage(file, `products/${editing.id}/gallery`)));
      const gallery = [...galleryText.split("\n").map((url) => url.trim()).filter(Boolean), ...uploadedGallery];
      const specifications = specificationsText.split("\n").map((item) => item.trim()).filter(Boolean);
      const now = new Date().toISOString();
      const siteRecord = {
        id: editing.id, name: editing.name.trim(), price: Number(editing.price) || 0,
        original_price: editing.originalPrice == null || Number(editing.originalPrice) <= 0 ? null : Number(editing.originalPrice),
        image_url: image || null, gallery: gallery as Json, category: editing.category,
        brand: editing.brand?.trim() || null, description: editing.description?.trim() || null,
        specifications: specifications as Json, price_note: editing.priceNote?.trim() || null,
        badge: editing.badge?.trim() || null, in_stock: editing.inStock, is_active: editing.isActive, updated_at: now,
      };
      const slug = `${slugify(editing.name)}-${slugify(editing.id)}`;
      const legacyRecord = {
        id: editing.id, sku: editing.id, name: editing.name.trim(), slug,
        description: editing.description?.trim() || "", category: editing.category,
        brand: editing.brand?.trim() || null, price: Number(editing.price) > 0 ? Number(editing.price) : null,
        compare_at_price: siteRecord.original_price, currency: "NGN", image_url: image || null,
        gallery: gallery as Json, specifications: specifications as Json, stock_quantity: editing.inStock ? 1 : 0,
        is_active: editing.isActive, price_note: editing.priceNote?.trim() || "Contact us to confirm current price and availability",
        updated_at: now,
      };
      const { error: productError } = await supabase.from("products").upsert(legacyRecord, { onConflict: "id" });
      if (productError) throw productError;
      const { error } = await supabase.from("site_products").upsert(siteRecord, { onConflict: "id" });
      if (error) throw error;
      toast({ title: "Product saved", description: "Your catalogue changes are stored and will appear on the storefront." });
      setEditing(null);
      await loadProducts();
    } catch (error) {
      toast({ title: "Could not save product", description: error instanceof Error ? error.message : "Please try again.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const removeProduct = async (product: EditableProduct) => {
    if (!window.confirm(`Remove “${product.name}” from the storefront? You can restore it later by editing the archived product.`)) return;
    setDeletingId(product.id);
    try {
      const { error } = await supabase.from("site_products").upsert({
        id: product.id, name: product.name, price: Number(product.price) || 0,
        original_price: product.originalPrice ?? null, image_url: product.image || null,
        gallery: (product.gallery || []) as Json, category: product.category,
        brand: product.brand || null, description: product.description || null,
        specifications: (product.specifications || []) as Json,
        price_note: product.priceNote || null, badge: product.badge || null,
        in_stock: product.inStock, is_active: false, updated_at: new Date().toISOString(),
      }, { onConflict: "id" });
      if (error) throw error;
      if (editing?.id === product.id) setEditing(null);
      toast({ title: "Product removed", description: "It is now hidden from the storefront. You can restore it by editing the archived product." });
      await loadProducts();
    } catch (error) {
      toast({ title: "Could not remove product", description: error instanceof Error ? error.message : "Please try again.", variant: "destructive" });
    } finally {
      setDeletingId(null);
    }
  };

  const addSlide = () => {
    const template = defaultHomepageSlides[0];
    setSlides((current) => [...current, { ...template, eyebrow: "Discover more", title: "Explore more at TechHub Naija.", description: "Find the technology and appliances you need.", tag: `New collection ${current.length + 1}`, action: "Shop now", imageAlt: "TechHub Naija featured collection" }]);
  };

  const removeSlide = (index: number) => {
    if (slides.length <= 1) return;
    if (!window.confirm(`Delete homepage banner ${index + 1}?`)) return;
    setSlides((current) => current.filter((_, i) => i !== index));
  };

  const updateSlide = (index: number, field: keyof HomepageSlide, value: string) => {
    setSlides((current) => current.map((slide, i) => i === index ? { ...slide, [field]: value } : slide));
  };

  const uploadSlideImage = async (index: number, file?: File) => {
    if (!file) return;
    try {
      const url = await uploadImage(file, `banners/slide-${index + 1}`);
      updateSlide(index, "image", url);
      toast({ title: "Banner image uploaded", description: "Save homepage banners to publish this change." });
    } catch (error) {
      toast({ title: "Image upload failed", description: error instanceof Error ? error.message : "Please try again.", variant: "destructive" });
    }
  };

  const saveSlides = async () => {
    setSavingSlides(true);
    const { error } = await supabase.from("site_settings").upsert({ key: "homepage_slides", value: slides as unknown as Json, updated_at: new Date().toISOString() }, { onConflict: "key" });
    if (error) toast({ title: "Could not save homepage banners", description: error.message, variant: "destructive" });
    else toast({ title: "Homepage banners updated", description: "The storefront carousel will use your new content." });
    setSavingSlides(false);
  };

  if (authLoading) return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12">
        <Card className="w-full max-w-md border-white/10 bg-card shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><ShieldCheck className="h-7 w-7" /></div>
            <CardTitle className="text-2xl">TechHub Naija Admin</CardTitle>
            <p className="text-sm text-muted-foreground">Sign in with the authorised administrator account.</p>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={async (event) => { event.preventDefault(); setSigningIn(true); await signIn(ADMIN_EMAIL, password); setSigningIn(false); }}>
              <div className="space-y-2"><Label>Administrator email</Label><Input value={ADMIN_EMAIL} readOnly /></div>
              <div className="space-y-2"><Label htmlFor="admin-password">Password</Label><Input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></div>
              <Button className="w-full" type="submit" disabled={signingIn}>{signingIn ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}Sign in to dashboard</Button>
              <p className="text-center text-xs text-muted-foreground">Access is restricted to {ADMIN_EMAIL}.</p>
            </form>
            <Link to="/" className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Return to storefront</Link>
          </CardContent>
        </Card>
      </main>
    );
  }

  if (!isAdmin) {
    return <main className="flex min-h-screen items-center justify-center bg-background p-6"><Card className="w-full max-w-md"><CardHeader><CardTitle>Administrator access required</CardTitle></CardHeader><CardContent className="space-y-4"><p className="text-sm text-muted-foreground">This account is not authorised to manage TechHub Naija.</p><Button className="w-full" onClick={() => void signOut()}><LogOut className="mr-2 h-4 w-4" />Sign out</Button><Link to="/" className="block text-center text-sm text-primary">Back to store</Link></CardContent></Card></main>;
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><LayoutDashboard className="h-5 w-5" /></div><div><p className="font-bold">TechHub Naija</p><p className="text-xs text-muted-foreground">Store administration</p></div></div><div className="flex items-center gap-3"><span className="hidden text-sm text-muted-foreground sm:block">{ADMIN_EMAIL}</span><Button variant="outline" size="sm" onClick={() => void signOut()}><LogOut className="mr-2 h-4 w-4" />Sign out</Button></div></div></header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck className="h-4 w-4 text-emerald-600" />Private administrator workspace</div><h1 className="text-3xl font-bold tracking-tight">Store dashboard</h1><p className="mt-1 text-muted-foreground">Manage products, prices, photos and homepage banners.</p></div><Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-primary"><ArrowLeft className="h-4 w-4" />View storefront</Link></div>
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="rounded-xl bg-primary/10 p-3 text-primary"><Boxes className="h-5 w-5" /></div><div><p className="text-2xl font-bold">{adminProducts.length}</p><p className="text-sm text-muted-foreground">Catalogue products</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600"><Activity className="h-5 w-5" /></div><div><p className="text-2xl font-bold">{adminProducts.filter((product) => product.isActive).length}</p><p className="text-sm text-muted-foreground">Visible in store</p></div></CardContent></Card>
          <Card><CardContent className="flex items-center gap-4 p-5"><div className="rounded-xl bg-amber-500/10 p-3 text-amber-600"><ImagePlus className="h-5 w-5" /></div><div><p className="text-2xl font-bold">{rows.length}</p><p className="text-sm text-muted-foreground">Saved admin changes</p></div></CardContent></Card>
        </div>
        <div className="mb-6 flex flex-wrap gap-2"><Button variant={section === "products" ? "default" : "outline"} onClick={() => setSection("products")}><Boxes className="mr-2 h-4 w-4" />Products</Button><Button variant={section === "homepage" ? "default" : "outline"} onClick={() => setSection("homepage")}><ImagePlus className="mr-2 h-4 w-4" />Homepage banners</Button></div>

        {section === "products" && <Card>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><CardTitle>Product catalogue</CardTitle><p className="mt-1 text-sm text-muted-foreground">Edit any listed product or add a new product to the live store.</p></div><Button onClick={() => beginEdit()}><PackagePlus className="mr-2 h-4 w-4" />Add product</Button></CardHeader>
          <CardContent>
            <div className="mb-5 flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Search products, brands or categories..." value={search} onChange={(event) => setSearch(event.target.value)} /></div><Button variant="outline" onClick={() => void loadProducts()} disabled={loadingProducts}>{loadingProducts ? <Loader2 className="h-4 w-4 animate-spin" /> : "Refresh catalogue"}</Button></div>
            {editing && <form ref={editorRef} onSubmit={saveProduct} className="mb-7 scroll-mt-24 space-y-5 rounded-2xl border border-primary/30 bg-primary/5 p-4 sm:p-6">
              <div className="flex items-center justify-between"><div><h3 className="text-lg font-semibold">{editing.name ? "Edit product" : "Add new product"}</h3><p className="text-xs text-muted-foreground">Changes are saved to the live catalogue database.</p></div><Button type="button" variant="ghost" size="icon" onClick={() => setEditing(null)}><X className="h-4 w-4" /></Button></div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2"><Label>Product name *</Label><Input value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value })} required /></div>
                <div className="space-y-2"><Label>Price (₦) — enter 0 for enquiry</Label><Input type="number" min="0" step="1" value={editing.price} onChange={(event) => setEditing({ ...editing, price: Number(event.target.value) })} /></div>
                <div className="space-y-2"><Label>Previous price (₦), optional</Label><Input type="number" min="0" value={editing.originalPrice ?? ""} onChange={(event) => setEditing({ ...editing, originalPrice: event.target.value ? Number(event.target.value) : undefined })} /></div>
                <div className="space-y-2"><Label>Category</Label><select className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={editing.category} onChange={(event) => setEditing({ ...editing, category: event.target.value })}>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div>
                <div className="space-y-2"><Label>Brand</Label><Input value={editing.brand || ""} onChange={(event) => setEditing({ ...editing, brand: event.target.value })} /></div>
                <div className="space-y-2 md:col-span-2"><Label>Description</Label><Textarea rows={3} value={editing.description || ""} onChange={(event) => setEditing({ ...editing, description: event.target.value })} /></div>
                <div className="space-y-2 md:col-span-2"><Label>Main image URL</Label><Input value={editing.image || ""} onChange={(event) => setEditing({ ...editing, image: event.target.value })} placeholder="Paste an image URL or upload below" /><Input type="file" accept="image/*" onChange={(event) => setMainImageFile(event.target.files?.[0] || null)} /><p className="text-xs text-muted-foreground">Upload JPG, PNG, WEBP or GIF. Maximum 10 MB.</p></div>
                <div className="space-y-2 md:col-span-2"><Label>Gallery image URLs (one per line)</Label><Textarea rows={3} value={galleryText} onChange={(event) => setGalleryText(event.target.value)} placeholder="https://... (one image URL per line)" /><Label>Or upload multiple gallery photos</Label><Input type="file" accept="image/*" multiple onChange={(event) => setGalleryFiles(Array.from(event.target.files || []))} /></div>
                <div className="space-y-2 md:col-span-2"><Label>Specifications (one per line)</Label><Textarea rows={4} value={specificationsText} onChange={(event) => setSpecificationsText(event.target.value)} /></div>
                <div className="space-y-2"><Label>Price note</Label><Input value={editing.priceNote || ""} onChange={(event) => setEditing({ ...editing, priceNote: event.target.value })} placeholder="Price verification or supplier note" /></div>
                <div className="space-y-2"><Label>Product badge</Label><Input value={editing.badge || ""} onChange={(event) => setEditing({ ...editing, badge: event.target.value })} placeholder="Best Seller, New, etc." /></div>
                <div className="flex flex-wrap gap-5 md:col-span-2"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.inStock} onChange={(event) => setEditing({ ...editing, inStock: event.target.checked })} />Available for orders</label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.isActive} onChange={(event) => setEditing({ ...editing, isActive: event.target.checked })} />Visible on storefront</label></div>
              </div>
              <div className="flex flex-wrap justify-end gap-2"><Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit" disabled={saving}>{saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Save product</Button></div>
            </form>}
            <div className="space-y-3">{visibleProducts.map((product) => <div key={product.id} className="flex flex-col gap-3 rounded-xl border bg-background p-3 sm:flex-row sm:items-center"><img src={product.image || "/placeholder.svg"} alt={product.name} className="h-20 w-20 rounded-lg bg-muted object-cover" onError={(event) => { event.currentTarget.src = "/placeholder.svg"; }} /><div className="min-w-0 flex-1"><p className="font-semibold">{product.name}</p><p className="text-xs capitalize text-muted-foreground">{product.brand || "Unbranded"} · {product.category}</p><div className="mt-1 flex flex-wrap items-center gap-2"><span className="text-sm font-bold">{money(product.price)}</span><Badge variant={product.isActive ? "default" : "secondary"}>{product.isActive ? "Published" : "Archived"}</Badge>{!product.inStock && <Badge variant="destructive">Out of stock</Badge>}</div></div><div className="flex shrink-0 gap-2"><Button variant="outline" size="sm" onClick={() => beginEdit(product)}><Pencil className="mr-2 h-4 w-4" />Edit</Button><Button variant="destructive" size="sm" onClick={() => void removeProduct(product)} disabled={deletingId === product.id}>{deletingId === product.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="mr-1 h-4 w-4" />}Remove</Button></div></div>)}{!visibleProducts.length && <p className="py-8 text-center text-sm text-muted-foreground">No products match your search.</p>}</div>
          </CardContent>
        </Card>}

        {section === "homepage" && <Card>
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><CardTitle>Homepage carousel banners</CardTitle><p className="text-sm text-muted-foreground">Add, remove and edit the rotating homepage slides, text, destination category and photos.</p></div><Button onClick={addSlide}><Plus className="mr-2 h-4 w-4" />Add banner</Button></CardHeader>
          <CardContent className="space-y-6">{slides.map((slide, index) => <div key={index} className="grid gap-4 rounded-xl border p-4 md:grid-cols-[180px_1fr]"><div className="space-y-2"><img src={slide.image} alt={slide.imageAlt} className="h-32 w-full rounded-lg bg-muted object-cover" onError={(event) => { event.currentTarget.src = "/placeholder.svg"; }} /><Label>Replace banner image</Label><Input type="file" accept="image/*" onChange={(event) => void uploadSlideImage(index, event.target.files?.[0])} /></div><div className="grid gap-3 sm:grid-cols-2"><div className="flex items-center justify-between sm:col-span-2"><p className="font-semibold">Banner {index + 1}</p><Button type="button" variant="destructive" size="sm" onClick={() => removeSlide(index)} disabled={slides.length <= 1}><Trash2 className="mr-2 h-4 w-4" />Delete banner</Button></div><div className="space-y-1"><Label>Small heading</Label><Input value={slide.eyebrow} onChange={(event) => updateSlide(index, "eyebrow", event.target.value)} /></div><div className="space-y-1"><Label>Banner tag</Label><Input value={slide.tag} onChange={(event) => updateSlide(index, "tag", event.target.value)} /></div><div className="space-y-1 sm:col-span-2"><Label>Main heading</Label><Input value={slide.title} onChange={(event) => updateSlide(index, "title", event.target.value)} /></div><div className="space-y-1 sm:col-span-2"><Label>Description</Label><Textarea rows={2} value={slide.description} onChange={(event) => updateSlide(index, "description", event.target.value)} /></div><div className="space-y-1"><Label>Button text</Label><Input value={slide.action} onChange={(event) => updateSlide(index, "action", event.target.value)} /></div><div className="space-y-1"><Label>Category link</Label><select className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={slide.category} onChange={(event) => updateSlide(index, "category", event.target.value)}>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div><div className="space-y-1 sm:col-span-2"><Label>Image description (alt text)</Label><Input value={slide.imageAlt} onChange={(event) => updateSlide(index, "imageAlt", event.target.value)} /></div></div></div>)}<div className="flex justify-end"><Button onClick={() => void saveSlides()} disabled={savingSlides}>{savingSlides ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Save homepage banners</Button></div></CardContent>
        </Card>}
      </main>
    </div>
  );
};

export default AdminDashboard;
