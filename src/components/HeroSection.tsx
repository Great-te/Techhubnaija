import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Truck, ShieldCheck, Headphones, Zap, ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import laptopImage from "@/assets/laptop-gaming.jpg";
import phoneImage from "@/assets/iphone-latest.jpg";
const televisionImage = "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=85";
const refrigeratorImage = "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1200&q=85";
const solarImage = "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85";

const slides = [
  {
    eyebrow: "Power your productivity",
    title: "Find the right laptop for your next big idea.",
    description: "Explore laptops and computers for work, study, business, gaming and creative projects.",
    image: laptopImage,
    imageAlt: "Gaming and productivity laptop",
    tag: "Laptops & computers",
    action: "Explore laptops",
    category: "laptops",
    accent: "from-slate-950 via-slate-900 to-blue-950",
  },
  {
    eyebrow: "Everyday tech, elevated",
    title: "Your next smartphone is waiting.",
    description: "Discover smartphones, tablets and essential accessories for the way you live and work.",
    image: phoneImage,
    imageAlt: "Modern smartphone",
    tag: "Phones & accessories",
    action: "Shop smartphones",
    category: "phones",
    accent: "from-zinc-950 via-slate-900 to-violet-950",
  },
  {
    eyebrow: "Entertainment at home",
    title: "Bring the big-screen experience home.",
    description: "Explore smart TVs, home theatre systems and entertainment essentials for every room.",
    image: televisionImage,
    imageAlt: "Large modern television in a living room",
    tag: "Televisions & entertainment",
    action: "Shop televisions",
    category: "televisions",
    accent: "from-slate-950 via-indigo-950 to-blue-950",
  },
  {
    eyebrow: "Make home life easier",
    title: "Upgrade your home with dependable appliances.",
    description: "Discover refrigerators, freezers and practical home appliances for everyday living.",
    image: refrigeratorImage,
    imageAlt: "Modern refrigerator",
    tag: "Refrigerators & appliances",
    action: "Shop appliances",
    category: "appliances",
    accent: "from-zinc-950 via-emerald-950 to-teal-950",
  },
  {
    eyebrow: "Stay powered, wherever you are",
    title: "Explore solar and backup power solutions.",
    description: "Find solar panels, inverters, batteries and power accessories for home and business.",
    image: solarImage,
    imageAlt: "Solar panels under sunlight",
    tag: "Solar & power",
    action: "Explore solar",
    category: "solar",
    accent: "from-stone-950 via-amber-950 to-orange-950",
  },
];

const HeroSection = () => {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = slides[activeSlide];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const goTo = (index: number) => setActiveSlide((index + slides.length) % slides.length);

  return (
    <section className="bg-background">
      <div
        className="relative isolate overflow-hidden bg-slate-950 text-white"
        aria-roledescription="carousel"
        aria-label="Featured TechHub Naija collections"
      >
        <div className={`absolute inset-0 -z-20 bg-gradient-to-br transition-colors duration-700 ${slide.accent}`} />
        <div className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:42px_42px]" />
        <div className="container mx-auto grid min-h-[500px] items-center gap-8 px-4 py-12 md:min-h-[540px] md:grid-cols-2 md:py-16">
          <div key={slide.eyebrow} className="relative z-10 max-w-xl animate-in fade-in slide-in-from-left-4 duration-700">
            <Badge className="mb-6 border border-white/20 bg-white/10 text-white hover:bg-white/10">
              {slide.tag}
            </Badge>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200">{slide.eyebrow}</p>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-200 sm:text-lg">
              {slide.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="h-12 bg-white px-6 font-semibold text-slate-950 hover:bg-slate-100" onClick={() => navigate(`/?category=${slide.category}#products`)}>
                {slide.action}<ChevronRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 border-white/40 bg-white/5 px-6 text-white hover:bg-white/15 hover:text-white" onClick={() => navigate("/?deals=true#products")}>
                View deals
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-2" aria-label={`Slide ${activeSlide + 1} of ${slides.length}`}>
              {slides.map((item, index) => (
                <button key={item.tag} type="button" onClick={() => goTo(index)} aria-label={`Show slide ${index + 1}: ${item.tag}`} aria-current={activeSlide === index ? "true" : undefined} className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === index ? "w-10 bg-white" : "w-5 bg-white/40 hover:bg-white/70"}`} />
              ))}
              <span className="ml-2 text-xs tabular-nums text-white/70">{String(activeSlide + 1).padStart(2, "0")} / 0{slides.length}</span>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-xl items-center justify-center md:min-h-[390px]">
            <div className="absolute h-[78%] w-[78%] rounded-full bg-white/10 blur-3xl" />
            <div key={slide.image} className="relative animate-in zoom-in-95 fade-in duration-700">
              <img src={slide.image} alt={slide.imageAlt} className="max-h-[360px] w-full rounded-3xl object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.45)] md:max-h-[410px]" />
            </div>
            <div className="absolute bottom-3 left-3 rounded-2xl border border-white/15 bg-black/35 px-4 py-3 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-0">
              <p className="text-xs text-white/70">Shop with confidence</p>
              <p className="mt-1 text-sm font-semibold text-white">TechHub Naija</p>
            </div>
            <div className="absolute right-0 top-4 flex gap-2 sm:right-2">
              <Button type="button" size="icon" variant="outline" aria-label="Previous banner" onClick={() => goTo(activeSlide - 1)} className="rounded-full border-white/30 bg-black/25 text-white backdrop-blur hover:bg-white/20 hover:text-white">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Button type="button" size="icon" variant="outline" aria-label="Next banner" onClick={() => goTo(activeSlide + 1)} className="rounded-full border-white/30 bg-black/25 text-white backdrop-blur hover:bg-white/20 hover:text-white">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-card">
        <div className="container mx-auto grid grid-cols-2 gap-5 px-4 py-5 sm:grid-cols-4">
          <div className="flex items-center gap-3"><Truck className="h-5 w-5 shrink-0 text-primary" /><div><p className="text-sm font-semibold text-foreground">Delivery options</p><p className="text-xs text-muted-foreground">Across Nigeria</p></div></div>
          <div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-primary" /><div><p className="text-sm font-semibold text-foreground">Product assurance</p><p className="text-xs text-muted-foreground">Details confirmed per item</p></div></div>
          <div className="flex items-center gap-3"><Headphones className="h-5 w-5 shrink-0 text-primary" /><div><p className="text-sm font-semibold text-foreground">Customer support</p><p className="text-xs text-muted-foreground">Help choosing your tech</p></div></div>
          <div className="flex items-center gap-3"><Zap className="h-5 w-5 shrink-0 text-primary" /><div><p className="text-sm font-semibold text-foreground">Easy browsing</p><p className="text-xs text-muted-foreground">Shop by category</p></div></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
