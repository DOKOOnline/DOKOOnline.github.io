import { Link } from "react-router-dom";
import { Search, Bell, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";

const Header = () => {
  const { cartCount } = useCart();
  
  return (
    <header className="sticky top-0 z-50 bg-card border-b shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-primary tracking-wider">DOKODEMO</div>
          </Link>
          
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search all products (40,000+ items)"
                className="w-full pr-12"
              />
              <Button size="sm" className="absolute right-0 top-0 h-full px-6">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="gap-2">
                <User className="h-4 w-4" />
                <span className="hidden md:inline">Sign In</span>
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
            </Button>
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>

        <nav className="border-t">
          <ul className="flex items-center justify-center gap-8 py-3">
            <li><Link to="/categories" className="text-sm hover:text-primary transition-colors">Categories</Link></li>
            <li><Link to="/coupons" className="text-sm hover:text-primary transition-colors">Coupons</Link></li>
            <li><Link to="/featured-news" className="text-sm hover:text-primary transition-colors">Featured News</Link></li>
            <li><Link to="/sellers" className="text-sm hover:text-primary transition-colors">Seller</Link></li>
            <li><Link to="/brands" className="text-sm hover:text-primary transition-colors">Brands</Link></li>
            <li><Link to="/ranking" className="text-sm hover:text-primary transition-colors">Ranking</Link></li>
            <li><Link to="/products" className="text-sm hover:text-primary transition-colors">New Products</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
