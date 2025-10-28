import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroCarousel from "@/components/HeroCarousel";
import CategorySidebar from "@/components/CategorySidebar";
import ProductCard from "@/components/ProductCard";
import { Clock } from "lucide-react";
import { useEffect, useState } from "react";

const Index = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 56, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const exclusiveProducts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1585241645927-c7a8e5840c42?w=400&h=400&fit=crop",
      title: "[3rd-Class OTC Drug] Arinamin EX Plus 60 Tablets",
      price: "8.35 USD",
      originalPrice: "12.50 USD",
      rating: 4.5,
      reviews: 4056,
      seller: "Kenko Sakas"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
      title: "[2nd-Class OTC Drug] EVE Quick Headache Relief",
      price: "8.78 USD",
      originalPrice: "11.20 USD",
      rating: 4.8,
      reviews: 5146,
      seller: "Kenko Sakas"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      title: "[2nd-Class OTC Drug] EVE A Pain Reliever 60 Tablets",
      price: "5.85 USD",
      originalPrice: "8.90 USD",
      rating: 4.6,
      reviews: 658,
      seller: "Kenko Sakas"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop",
      title: "[Limited Quantity] Beauty Chocola Collagen Supplement",
      price: "6.62 USD",
      originalPrice: "9.99 USD",
      rating: 4.7,
      reviews: 216,
      seller: "Beauty Store"
    }
  ];

  const topProducts = [
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&h=400&fit=crop",
      title: "Christian Dior Handbag - Luxury Collection",
      price: "1,250 USD",
      badge: "NEW",
      rating: 5,
      reviews: 89
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop",
      title: "Gentle Medicated Facial Wash - 100ml",
      price: "15.99 USD",
      badge: "NEW",
      rating: 4.8,
      reviews: 342
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1574634534894-89d7576c8259?w=400&h=400&fit=crop",
      title: "Premium Gold Ring with Diamonds",
      price: "850 USD",
      badge: "NEW",
      rating: 5,
      reviews: 45
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      title: "Fashion Watch - Leather Strap Classic",
      price: "120 USD",
      badge: "NEW",
      rating: 4.6,
      reviews: 178
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <HeroCarousel />

          <div className="flex gap-6 mt-8">
            <CategorySidebar />

            <div className="flex-1">
              <section className="mb-12">
                <div className="bg-accent text-accent-foreground rounded-lg p-4 flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Clock className="h-6 w-6" />
                    <h2 className="text-xl font-bold">Exclusive Seller Sales</h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm">Ends in</span>
                    <div className="flex gap-2 font-mono text-lg font-bold">
                      <span>{String(timeLeft.hours).padStart(2, '0')}h</span>
                      <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>
                      <span>{String(timeLeft.seconds).padStart(2, '0')}s</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {exclusiveProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Top Product Picks</h2>
                  <a href="/products" className="text-primary hover:underline text-sm font-medium">
                    See More →
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {topProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              </section>

              <section className="mt-12 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 rounded-lg p-8 text-center">
                <h2 className="text-3xl font-bold mb-4">Shop Japanese Products Worldwide</h2>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Discover authentic Japanese products from trusted sellers. From skincare to electronics, we bring Japan to your doorstep.
                </p>
                <div className="flex gap-4 justify-center">
                  <a href="/categories" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
                    Browse Categories
                  </a>
                  <a href="/sellers" className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-medium hover:bg-secondary/80 transition-colors">
                    Meet Our Sellers
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
