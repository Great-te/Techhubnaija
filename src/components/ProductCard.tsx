import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  inStock: boolean;
  priceNote?: string;
  brand?: string;
  category?: string;
  description?: string;
}

const ProductCard = ({ 
  id,
  name, 
  price, 
  originalPrice, 
  image, 
  rating, 
  reviews, 
  badge,
  inStock,
  priceNote,
  brand,
  category,
  description
}: ProductCardProps) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const discount = originalPrice && price > 0 ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleAddToCart = async () => {
    if (price <= 0) {
      navigate(`/product/${id}`);
      return;
    }
    if (!user) {
      toast({
        title: "Create an account or sign in",
        description: "Sign in first and we will return you to your cart.",
        variant: "destructive"
      });
      navigate("/auth?redirect=/cart");
      return;
    }
    
    setLoading(true);
    try {
      await addToCart(id);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="group hover:shadow-medium transition-all duration-300 border-border/50 hover:border-primary/20">
      <Link to={`/product/${id}`} className="block">
        <CardContent className="p-0">
          <div className="relative overflow-hidden">
            <img 
              src={image} 
              alt={name}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              {badge && (
                <Badge variant="destructive" className="text-xs">
                  {badge}
                </Badge>
              )}
              {discount > 0 && (
                <Badge variant="default" className="bg-success text-white text-xs">
                  -{discount}%
                </Badge>
              )}
            </div>

          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>{brand || "TechHub Naija"}</span>
              <span className="capitalize">{category?.replace("-", " ")}</span>
            </div>
            <h3 className="font-semibold text-foreground line-clamp-2 text-sm leading-tight">
              {name}
            </h3>
            {description && <p className="text-xs leading-5 text-muted-foreground line-clamp-2">{description}</p>}
            
            {/* Rating */}
            {reviews > 0 && <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3 h-3 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} 
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({reviews})</span>
            </div>}

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className={`font-extrabold text-foreground ${price > 0 ? "text-lg" : "text-xl sm:text-2xl"}`}>
                {price > 0 ? `₦${price.toLocaleString()}` : "Price on enquiry"}
              </span>
              {price > 0 && originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ₦{originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {priceNote && <p className="text-xs text-muted-foreground">{priceNote}</p>}

            {/* Stock Status */}
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${inStock ? 'text-success' : 'text-destructive'}`}>
                {inStock ? 'Stock status confirmed when your order is reviewed' : 'Currently unavailable'}
              </span>
            </div>
          </div>
        </CardContent>
      </Link>
      
      <div className="p-4 pt-0">
        <Button 
          size="sm" 
          disabled={!inStock || loading}
          className="w-full"
          onClick={handleAddToCart}
        >
          {loading ? (
            "Adding..."
          ) : (
            <>
              <ShoppingCart className="w-3 h-3 mr-1" />
              {price > 0 ? "Add to Cart" : "View & Request Price"}
            </>
          )}
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;