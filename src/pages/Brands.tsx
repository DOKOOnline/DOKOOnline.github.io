import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Brands = () => {
  const premiumBrands = [
    { name: "Louis Vuitton", logo: "🌟", products: 245 },
    { name: "Tiffany & Co", logo: "💎", products: 178 },
    { name: "Christian Dior", logo: "👜", products: 312 },
    { name: "Hermès", logo: "🎀", products: 156 },
  ];

  const beautyBrands = [
    { name: "Shiseido", logo: "💄", products: 524 },
    { name: "SK-II", logo: "✨", products: 189 },
    { name: "Kose", logo: "🌸", products: 367 },
    { name: "Rohto", logo: "👁️", products: 445 },
  ];

  const healthBrands = [
    { name: "Takeda", logo: "💊", products: 289 },
    { name: "Suntory", logo: "🍃", products: 234 },
    { name: "DHC", logo: "🌿", products: 412 },
    { name: "Meiji", logo: "🥛", products: 356 },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-to-r from-primary/10 to-cyan-500/10 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">Premium Brands</h1>
            <p className="text-muted-foreground">Discover authentic products from world-renowned Japanese brands</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Luxury Fashion Brands</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {premiumBrands.map((brand) => (
                <a
                  key={brand.name}
                  href={`/brands/${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="bg-card border rounded-lg p-8 text-center hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="text-5xl mb-4">{brand.logo}</div>
                  <h3 className="text-xl font-bold mb-2">{brand.name}</h3>
                  <p className="text-sm text-muted-foreground">{brand.products} Products</p>
                </a>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Beauty & Skincare Brands</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {beautyBrands.map((brand) => (
                <a
                  key={brand.name}
                  href={`/brands/${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="bg-card border rounded-lg p-8 text-center hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="text-5xl mb-4">{brand.logo}</div>
                  <h3 className="text-xl font-bold mb-2">{brand.name}</h3>
                  <p className="text-sm text-muted-foreground">{brand.products} Products</p>
                </a>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Health & Wellness Brands</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthBrands.map((brand) => (
                <a
                  key={brand.name}
                  href={`/brands/${brand.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="bg-card border rounded-lg p-8 text-center hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="text-5xl mb-4">{brand.logo}</div>
                  <h3 className="text-xl font-bold mb-2">{brand.name}</h3>
                  <p className="text-sm text-muted-foreground">{brand.products} Products</p>
                </a>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Can't Find Your Favorite Brand?</h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              We're constantly adding new brands and products. Send us a request and we'll do our best to source it for you.
            </p>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
              Request a Brand
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Brands;
