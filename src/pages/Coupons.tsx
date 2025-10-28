import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Scissors, Clock, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const Coupons = () => {
  const coupons = [
    {
      id: 1,
      code: "WELCOME3000",
      discount: "¥3,000 OFF",
      description: "For new customers on orders over ¥10,000",
      expiry: "Valid until March 31, 2025",
      category: "New Customer"
    },
    {
      id: 2,
      code: "SPRING20",
      discount: "20% OFF",
      description: "Spring sale on fashion items",
      expiry: "Valid until April 15, 2025",
      category: "Fashion"
    },
    {
      id: 3,
      code: "BEAUTY15",
      discount: "15% OFF",
      description: "All skincare and cosmetics",
      expiry: "Valid until March 25, 2025",
      category: "Beauty"
    },
    {
      id: 4,
      code: "HEALTH2000",
      discount: "¥2,000 OFF",
      description: "Health supplements and medicines",
      expiry: "Valid until April 30, 2025",
      category: "Health"
    },
    {
      id: 5,
      code: "FREESHIP",
      discount: "Free Shipping",
      description: "On orders over $50",
      expiry: "Valid until December 31, 2025",
      category: "Shipping"
    },
    {
      id: 6,
      code: "LUXURY10",
      discount: "10% OFF",
      description: "Luxury fashion brands",
      expiry: "Valid until March 20, 2025",
      category: "Premium"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-r from-accent/20 to-accent/10 py-12">
          <div className="container mx-auto px-4 text-center">
            <Scissors className="h-16 w-16 mx-auto mb-4 text-accent" />
            <h1 className="text-4xl font-bold mb-2">Special Coupons & Offers</h1>
            <p className="text-muted-foreground">Save more with our exclusive discount codes</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coupons.map((coupon) => (
              <div
                key={coupon.id}
                className="bg-card border-2 border-dashed border-accent/30 rounded-lg p-6 hover:shadow-lg hover:border-accent transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    {coupon.category}
                  </Badge>
                  <div className="text-2xl font-bold text-accent">{coupon.discount}</div>
                </div>

                <div className="mb-4">
                  <h3 className="font-bold text-lg mb-2">{coupon.description}</h3>
                  <div className="bg-muted rounded px-4 py-2 font-mono text-center text-lg font-bold tracking-wider">
                    {coupon.code}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Clock className="h-4 w-4" />
                  <span>{coupon.expiry}</span>
                </div>

                <Button className="w-full" variant="outline">
                  Copy Code
                </Button>
              </div>
            ))}
          </div>

          <section className="mt-12 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-center">How to Use Coupons</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  1
                </div>
                <h3 className="font-semibold mb-2">Copy Code</h3>
                <p className="text-sm text-muted-foreground">
                  Click on your favorite coupon to copy the code
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  2
                </div>
                <h3 className="font-semibold mb-2">Shop Products</h3>
                <p className="text-sm text-muted-foreground">
                  Add items to your cart and proceed to checkout
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  3
                </div>
                <h3 className="font-semibold mb-2">Apply & Save</h3>
                <p className="text-sm text-muted-foreground">
                  Paste the code at checkout and enjoy your discount
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Coupons;
