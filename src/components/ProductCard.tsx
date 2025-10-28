import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  price: string | number;
  originalPrice?: string | number;
  rating?: number;
  reviews?: number;
  badge?: string;
  seller?: string;
  className?: string;
}

const ProductCard = ({
  id,
  image,
  title,
  price,
  originalPrice,
  rating = 4.5,
  reviews = 0,
  badge,
  seller,
  className,
}: ProductCardProps) => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const priceNum = typeof price === 'string' ? parseFloat(price.replace(/[^0-9.]/g, '')) : price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id,
      image,
      title,
      price: priceNum,
    });
    toast({
      title: "Added to cart",
      description: `${title} has been added to your cart.`,
    });
  };

  return (
    <div 
      className={cn("group bg-card rounded-lg overflow-hidden border hover:shadow-lg transition-all duration-300 cursor-pointer", className)}
      onClick={() => navigate(`/product/${id}`)}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        {badge && (
          <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground z-10">
            {badge}
          </Badge>
        )}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white z-10"
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="p-4">
        <h3 className="font-medium text-sm line-clamp-2 mb-2 min-h-[40px]">{title}</h3>
        
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={cn("text-xs", i < Math.floor(rating) ? "text-yellow-500" : "text-gray-300")}>
                ★
              </span>
            ))}
          </div>
          {reviews > 0 && <span className="text-xs text-muted-foreground">({reviews})</span>}
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-primary">
            {typeof price === 'number' ? `$${price.toFixed(2)}` : price}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {typeof originalPrice === 'number' ? `$${originalPrice.toFixed(2)}` : originalPrice}
            </span>
          )}
        </div>

        {seller && (
          <div className="text-xs text-muted-foreground mb-3 border-t pt-2">
            {seller}
          </div>
        )}

        <Button className="w-full" size="sm" onClick={handleAddToCart}>
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
