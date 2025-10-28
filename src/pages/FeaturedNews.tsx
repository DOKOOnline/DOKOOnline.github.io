import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const FeaturedNews = () => {
  const articles = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=500&fit=crop",
      title: "Quick Allergy Relief: Japanese Nasal Washers, Antihistamines & Probiotic Guide",
      excerpt: "Discover the most effective Japanese allergy relief products to combat seasonal allergies and breathe easier.",
      date: "March 15, 2025",
      category: "Health",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&h=500&fit=crop",
      title: "Tiffany Jewelry Collection: Necklaces, Rings, and Bracelets",
      excerpt: "Explore our curated selection of authentic Tiffany & Co. jewelry pieces, now available for international shipping.",
      date: "March 12, 2025",
      category: "Fashion",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=800&h=500&fit=crop",
      title: "Best Louis Vuitton Bags 2025: Speedy, Neverfull Totes & Messenger Bag Guide",
      excerpt: "Your complete guide to the most iconic Louis Vuitton bags and how to authenticate them.",
      date: "March 10, 2025",
      category: "Fashion",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=500&fit=crop",
      title: "Japanese Skincare Routine: Complete Guide for Glowing Skin",
      excerpt: "Learn the secrets of Japanese skincare and discover products that will transform your complexion.",
      date: "March 8, 2025",
      category: "Beauty",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&h=500&fit=crop",
      title: "Top Japanese Snacks to Try in 2025",
      excerpt: "From sweet to savory, explore the most popular Japanese snacks that ship worldwide.",
      date: "March 5, 2025",
      category: "Food",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1585241645927-c7a8e5840c42?w=800&h=500&fit=crop",
      title: "Understanding Japanese Over-The-Counter Medicines",
      excerpt: "A comprehensive guide to navigating Japanese OTC medications and their benefits.",
      date: "March 3, 2025",
      category: "Health",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-r from-primary/10 to-cyan-500/10 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">Featured News & Articles</h1>
            <p className="text-muted-foreground">Stay updated with the latest trends and guides</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-8">
                {articles.map((article) => (
                  <article
                    key={article.id}
                    className="bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="md:flex">
                      <div className="md:w-2/5">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-64 md:h-full object-cover"
                        />
                      </div>
                      <div className="p-6 md:w-3/5">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{article.date}</span>
                          </div>
                          <Badge variant="secondary">
                            <Tag className="h-3 w-3 mr-1" />
                            {article.category}
                          </Badge>
                        </div>
                        <h2 className="text-2xl font-bold mb-3 hover:text-primary transition-colors cursor-pointer">
                          {article.title}
                        </h2>
                        <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                        <a href="#" className="text-primary font-medium hover:underline">
                          Read More →
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="bg-card border rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Popular Categories</h3>
                <ul className="space-y-2">
                  {["Health", "Fashion", "Beauty", "Food", "Electronics"].map((cat) => (
                    <li key={cat}>
                      <a
                        href="#"
                        className="flex items-center justify-between py-2 hover:text-primary transition-colors"
                      >
                        <span>{cat}</span>
                        <span className="text-sm text-muted-foreground">
                          {Math.floor(Math.random() * 50) + 10}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-cyan-500/10 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Subscribe to Newsletter</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest articles and deals delivered to your inbox
                </p>
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-2 rounded-lg border mb-3"
                />
                <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
                  Subscribe
                </button>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FeaturedNews;
