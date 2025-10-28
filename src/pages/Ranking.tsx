import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Trophy, TrendingUp, Star } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Ranking = () => {
  const topProducts = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    image: `https://images.unsplash.com/photo-${1505740420928 + i * 50}?w=400&h=400&fit=crop`,
    title: `Top Ranked Product #${i + 1} - Best Seller in Category`,
    price: `${(Math.random() * 150 + 30).toFixed(2)} USD`,
    rating: 4.5 + Math.random() * 0.5,
    reviews: Math.floor(Math.random() * 5000) + 1000,
    badge: i < 3 ? "TOP 3" : undefined,
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-r from-yellow-500/20 to-amber-500/20 py-12">
          <div className="container mx-auto px-4 text-center">
            <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-600 dark:text-yellow-500" />
            <h1 className="text-4xl font-bold mb-2">Product Rankings</h1>
            <p className="text-muted-foreground">Discover the most popular products chosen by customers worldwide</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue="overall" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8">
              <TabsTrigger value="overall">Overall</TabsTrigger>
              <TabsTrigger value="fashion">Fashion</TabsTrigger>
              <TabsTrigger value="beauty">Beauty</TabsTrigger>
              <TabsTrigger value="health">Health</TabsTrigger>
            </TabsList>

            <TabsContent value="overall">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-card border rounded-lg p-6 text-center">
                  <TrendingUp className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h3 className="font-bold text-lg mb-2">Trending Now</h3>
                  <p className="text-sm text-muted-foreground">
                    Products with highest sales growth this month
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6 text-center">
                  <Star className="h-10 w-10 text-yellow-500 mx-auto mb-3" />
                  <h3 className="font-bold text-lg mb-2">Top Rated</h3>
                  <p className="text-sm text-muted-foreground">
                    Products with highest customer ratings
                  </p>
                </div>
                <div className="bg-card border rounded-lg p-6 text-center">
                  <Trophy className="h-10 w-10 text-accent mx-auto mb-3" />
                  <h3 className="font-bold text-lg mb-2">Best Sellers</h3>
                  <p className="text-sm text-muted-foreground">
                    Most purchased products overall
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {topProducts.map((product, index) => (
                  <div key={product.id} className="relative">
                    {index < 3 && (
                      <div className="absolute -top-3 -left-3 z-10">
                        <div className="bg-yellow-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-lg">
                          {index + 1}
                        </div>
                      </div>
                    )}
                    <ProductCard {...product} />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="fashion">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {topProducts.slice(0, 10).map((product, index) => (
                  <div key={product.id} className="relative">
                    {index < 3 && (
                      <div className="absolute -top-3 -left-3 z-10">
                        <div className="bg-yellow-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-lg">
                          {index + 1}
                        </div>
                      </div>
                    )}
                    <ProductCard {...product} />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="beauty">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {topProducts.slice(0, 10).map((product, index) => (
                  <div key={product.id} className="relative">
                    {index < 3 && (
                      <div className="absolute -top-3 -left-3 z-10">
                        <div className="bg-yellow-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-lg">
                          {index + 1}
                        </div>
                      </div>
                    )}
                    <ProductCard {...product} />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="health">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {topProducts.slice(0, 10).map((product, index) => (
                  <div key={product.id} className="relative">
                    {index < 3 && (
                      <div className="absolute -top-3 -left-3 z-10">
                        <div className="bg-yellow-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-lg">
                          {index + 1}
                        </div>
                      </div>
                    )}
                    <ProductCard {...product} />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Ranking;
