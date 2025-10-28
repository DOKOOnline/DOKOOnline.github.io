import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Star, Package, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Sellers = () => {
  const topSellers = [
    {
      id: 1,
      name: "Kenko Sakas",
      specialty: "Healthcare & Medicine",
      rating: 4.9,
      reviews: 12450,
      products: 856,
      badge: "Top Rated",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Beauty Paradise",
      specialty: "Cosmetics & Skincare",
      rating: 4.8,
      reviews: 8934,
      products: 642,
      badge: "Verified",
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Fashion World Japan",
      specialty: "Luxury Fashion",
      rating: 4.9,
      reviews: 15678,
      products: 1203,
      badge: "Premium",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&h=200&fit=crop"
    },
    {
      id: 4,
      name: "Tokyo Snack Shop",
      specialty: "Food & Beverages",
      rating: 4.7,
      reviews: 6789,
      products: 534,
      badge: "Popular",
      image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=200&h=200&fit=crop"
    },
    {
      id: 5,
      name: "Tech Plaza",
      specialty: "Electronics",
      rating: 4.8,
      reviews: 9234,
      products: 789,
      badge: "Verified",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop"
    },
    {
      id: 6,
      name: "Wellness Store",
      specialty: "Supplements",
      rating: 4.6,
      reviews: 5432,
      products: 423,
      badge: "New",
      image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=200&h=200&fit=crop"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-r from-primary/10 to-cyan-500/10 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">Our Trusted Sellers</h1>
            <p className="text-muted-foreground">Meet our verified sellers providing authentic Japanese products</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {topSellers.map((seller) => (
              <div
                key={seller.id}
                className="bg-card border rounded-lg p-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={seller.image}
                    alt={seller.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <h3 className="font-bold text-lg">{seller.name}</h3>
                      <Badge variant="secondary">{seller.badge}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{seller.specialty}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    <span className="font-semibold">{seller.rating}</span>
                    <span className="text-sm text-muted-foreground">
                      ({seller.reviews.toLocaleString()} reviews)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="h-4 w-4" />
                    <span>{seller.products.toLocaleString()} products</span>
                  </div>
                </div>

                <a
                  href={`/sellers/${seller.id}`}
                  className="block w-full text-center bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  Visit Store
                </a>
              </div>
            ))}
          </div>

          <section className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card border rounded-lg p-6 text-center">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Verified Sellers</h3>
              <p className="text-sm text-muted-foreground">
                All our sellers are thoroughly vetted and verified for authenticity
              </p>
            </div>
            <div className="bg-card border rounded-lg p-6 text-center">
              <Package className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Quality Guarantee</h3>
              <p className="text-sm text-muted-foreground">
                Every product is inspected before shipping to ensure quality
              </p>
            </div>
            <div className="bg-card border rounded-lg p-6 text-center">
              <Star className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Top Rated Service</h3>
              <p className="text-sm text-muted-foreground">
                Our sellers maintain high ratings through excellent customer service
              </p>
            </div>
          </section>

          <section className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Become a Seller</h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our marketplace and reach customers worldwide. We provide the platform, you provide the products.
            </p>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
              Apply Now
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Sellers;
