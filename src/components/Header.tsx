import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const CATEGORY_LINKS = [
  { id: "laptops", label: "Laptops" },
  { id: "phones", label: "iPhones" },
  { id: "android-phones", label: "Android Phones" },
  { id: "televisions", label: "Televisions" },
  { id: "appliances", label: "Home Appliances" },
  { id: "solar", label: "Solar & Power" },
  { id: "computers", label: "Computers" },
  { id: "network", label: "Networking" },
  { id: "cameras", label: "Cameras" },
];

const Header = () => {
  const { user } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!user) { setAvatarUrl(null); return; }
    let active = true;
    const loadAvatar = async () => {
      const { data } = await supabase.from("profiles").select("avatar_url").eq("id", user.id).maybeSingle();
      if (active) setAvatarUrl(data?.avatar_url || null);
    };
    void loadAvatar();
    const handleAvatarUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<{ avatarUrl?: string | null }>;
      setAvatarUrl(customEvent.detail?.avatarUrl || null);
    };
    window.addEventListener("techhub:profile-avatar-updated", handleAvatarUpdate);
    return () => { active = false; window.removeEventListener("techhub:profile-avatar-updated", handleAvatarUpdate); };
  }, [user?.id]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}#products`);
      setMenuOpen(false);
    }
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/?category=${category}#products`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <img src="/favicon.svg" alt="TechHub Naija Logo" data-techhub-logo className="h-8 w-8" />
            <span className="text-lg font-bold text-foreground sm:text-xl">TechHub Naija</span>
          </Link>
          <div className="mx-2 hidden max-w-2xl flex-1 md:block">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search phones, TVs, solar, refrigerators..." className="w-full pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </form>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            {user ? (
              <Link to="/account">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  <Avatar className="mr-2 h-7 w-7"><AvatarImage src={avatarUrl || undefined} alt="Your profile photo" /><AvatarFallback><User className="h-4 w-4" /></AvatarFallback></Avatar> My Account <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
                <Button variant="ghost" size="icon" className="sm:hidden" aria-label="My Account"><Avatar className="h-7 w-7"><AvatarImage src={avatarUrl || undefined} alt="Your profile photo" /><AvatarFallback><User className="h-4 w-4" /></AvatarFallback></Avatar></Button>
              </Link>
            ) : (
              <Link to="/auth"><Button variant="ghost" size="sm"><User className="mr-2 h-4 w-4" />Sign In</Button></Link>
            )}
            <Link to="/cart">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="mr-1 h-4 w-4" />Cart
                {totalItems > 0 && <Badge variant="destructive" className="absolute -right-2 -top-2 h-5 min-w-[20px] px-1">{totalItems}</Badge>}
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(o => !o)}>
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>
        <div className="mt-3 md:hidden">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search products..." className="w-full pl-10" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </form>
        </div>
        {menuOpen && <nav className="mt-3 grid grid-cols-2 gap-1 border-t border-border pt-3 md:hidden">
          {CATEGORY_LINKS.map(c => <Button key={c.id} variant="ghost" size="sm" className="justify-start" onClick={() => handleCategoryClick(c.id)}>{c.label}</Button>)}
          <Button variant="ghost" size="sm" className="justify-start text-success" onClick={() => { navigate("/?deals=true#products"); setMenuOpen(false); }}>Deals</Button>
          {user && <Button variant="ghost" size="sm" className="justify-start" onClick={() => { navigate("/account"); setMenuOpen(false); }}><User className="mr-2 h-4 w-4" />My Account</Button>}
        </nav>}
        <nav className="mt-3 hidden items-center gap-1 overflow-x-auto border-t border-border pt-3 md:flex">
          {CATEGORY_LINKS.map(c => <Button key={c.id} variant="ghost" size="sm" className="shrink-0 text-muted-foreground hover:text-foreground" onClick={() => handleCategoryClick(c.id)}>{c.label}</Button>)}
          <Button variant="ghost" size="sm" className="shrink-0 text-success" onClick={() => navigate("/?deals=true#products")}>Deals</Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
