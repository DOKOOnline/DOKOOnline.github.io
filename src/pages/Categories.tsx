import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";

const Categories = () => {
  const categories = [
    { name: "Fashion", count: 8420, image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop" },
    { name: "Japanese Medicines", count: 3250, image: "https://images.unsplash.com/photo-1585241645927-c7a8e5840c42?w=300&h=200&fit=crop" },
    { name: "Health Foods", count: 5180, image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=300&h=200&fit=crop" },
    { name: "Skincare", count: 6920, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=200&fit=crop" },
    { name: "Electronics", count: 4530, image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop" },
    { name: "Food & Snacks", count: 7240, image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=300&h=200&fit=crop" },
  ];

  const featuredProducts = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    image: `https://images.unsplash.com/photo-${1505740420928 + i}?w=400&h=400&fit=crop`,
    title: `Featured Product ${i + 1} - Premium Quality Item`,
    price: `${(Math.random() * 100 + 10).toFixed(2)} USD`,
    rating: 4 + Math.random(),
    reviews: Math.floor(Math.random() * 500) + 50,
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-r from-primary/10 to-cyan-500/10 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">All Categories</h1>
            <p className="text-muted-foreground">Explore our wide range of authentic Japanese products</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <a
                  key={category.name}
                  href={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="group relative overflow-hidden rounded-lg border hover:shadow-lg transition-all"
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                    <div className="text-white">
                      <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                      <p className="text-sm opacity-90">{category.count.toLocaleString()} items</p>
                    </div>
                  </div>
                  <Badge className="absolute top-4 right-4 bg-primary">Popular</Badge>
                </a>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Categories;
