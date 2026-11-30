import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { categories } from "@/data/products";
import { useManagedProducts } from "@/hooks/useManagedProducts";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const Index = () => {
  const { products, loading: productsLoading } = useManagedProducts();
  const dynamicCategories = dynamicCategories.map((category) => ({ ...category, count: products.filter((product) => product.category === category.id).length }));
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<string>("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 24;
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const searchParam = searchParams.get("search");
    const dealsParam = searchParams.get("deals");
    
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else if (searchParam || dealsParam) {
      setSelectedCategory("all");
    }

    if (window.location.hash === "#products") {
      window.requestAnimationFrame(() => {
        document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [searchParams]);

  useEffect(() => { setCurrentPage(1); }, [selectedCategory, searchQuery, sortOrder]);

  const selectCategory = (category: string) => {
    setSelectedCategory(category);
    window.requestAnimationFrame(() => {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const showDeals = searchParams.get("deals") === "true";

  let filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  // Apply search filter
  if (searchQuery) {
    filteredProducts = filteredProducts.filter(product => 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.brand && product.brand.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }

  // Apply deals filter
  if (showDeals) {
    filteredProducts = filteredProducts.filter(product => product.originalPrice && product.originalPrice > product.price);
  }

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "price-low") return a.price - b.price;
    if (sortOrder === "price-high") return b.price - a.price;
    if (sortOrder === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  const featuredProducts = products.filter(product => product.price > 0).slice(0, 8);
  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / pageSize));
  const pageProducts = sortedProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <HeroSection />

      <section className="border-y border-border bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">What we do</p>
            <h2 className="text-3xl font-bold text-foreground">Technology, products and practical support</h2>
            <p className="mt-3 text-muted-foreground">TechHub Naija helps individuals, businesses and creators access the technology they need — with guidance from selection to setup.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Gadgets & devices", description: "Source laptops, smartphones, tablets, desktop computers and everyday tech accessories." },
              { title: "IT & networking", description: "Find routers, connectivity equipment, storage, peripherals and essential business technology." },
              { title: "Studio & livestreaming", description: "Get cameras, microphones, mixers, lighting and equipment for streaming, podcasting and content creation." },
              { title: "Setup & product guidance", description: "Get help choosing compatible equipment, understanding specifications and arranging setup or support." },
            ].map((service) => (
              <article key={service.title} className="rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-medium">
                <h3 className="mb-2 font-semibold text-foreground">{service.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Shop by Category</h2>
            <p className="text-muted-foreground">Find exactly what you're looking for</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button 
              variant={selectedCategory === "all" ? "default" : "outline"}
              onClick={() => selectCategory("all")}
              className="rounded-full"
            >
              All Products
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => selectCategory(category.id)}
                className="rounded-full"
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Hand-picked deals you can't miss</p>
            </div>
            <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
              🔥 Hot Deals
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* All Products */}
      <section id="products" className="scroll-mt-36 py-12 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-center sm:text-left">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {showDeals ? "Hot Deals" : 
                 searchQuery ? `Search Results for "${searchQuery}"` :
                 selectedCategory === "all" ? "All Products" : 
                 dynamicCategories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-muted-foreground">
                {productsLoading ? "Updating catalogue…" : `${sortedProducts.length} products available`}
              </p>
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              Sort by
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} className="rounded-md border border-border bg-background px-3 py-2 text-foreground">
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pageProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          {sortedProducts.length > pageSize && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button variant="outline" disabled={currentPage === 1} onClick={() => setCurrentPage(page => Math.max(1, page - 1))}>Previous</Button>
              <span className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</span>
              <Button variant="outline" disabled={currentPage === totalPages} onClick={() => setCurrentPage(page => Math.min(totalPages, page + 1))}>Next</Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
