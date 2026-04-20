import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";
import catBridal from "@/assets/cat-bridal.jpg";
import catFancy from "@/assets/cat-fancy.jpg";
import catDaily from "@/assets/cat-daily.jpg";
import aboutCraft from "@/assets/about-craft.jpg";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const HomePage = () => {
  const featuredProducts = products.slice(0, 4);

  const categoriesData = [
    { name: "Bridal Collection", image: catBridal, slug: "bridal", desc: "Timeless pieces for your special day" },
    { name: "Fancy Bangles", image: catFancy, slug: "fancy", desc: "Statement designs for festive occasions" },
    { name: "Daily Wear", image: catDaily, slug: "daily-wear", desc: "Elegant simplicity for everyday" },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[620px] sm:min-h-[680px] md:h-screen flex items-center py-20 sm:py-0">
  <div className="absolute inset-0">
    <img
      src={heroBanner}
      alt="Premium bangles collection from Aarav Bangles"
      className="w-full h-full object-cover"
    />

    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
  </div>

  <div className="container-luxury relative z-10">
    <div className="max-w-xl">

      {/* TOP TAGLINE */}
      <p className="font-body text-xs sm:text-sm uppercase tracking-[0.3em] text-primary mb-4 animate-fade-up">
        Premium Bangles Manufacturer
      </p>

      {/* MAIN HEADING */}
      <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-primary-foreground leading-tight animate-fade-up animation-delay-100">
        Elegant Fancy Bangles <br />
        <span className="text-primary italic font-medium">
          For Every Occasion
        </span>
      </h1>

      {/* DESCRIPTION */}
      <p className="font-body text-sm sm:text-base text-primary-foreground/80 mt-5 sm:mt-6 max-w-md leading-relaxed animate-fade-up animation-delay-200">
        Discover premium quality fancy bangles with modern and traditional designs. Perfect for retail shops and bulk buyers with fast and easy WhatsApp ordering.
      </p>

      {/* BUTTONS */}
      <div className="flex flex-wrap gap-4 mt-7 sm:mt-8 animate-fade-up animation-delay-300">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body text-sm font-medium px-6 sm:px-8 py-3 rounded-sm hover:bg-gold-dark transition-colors duration-300 tracking-wide"
        >
          View Collection
          <i className="fas fa-arrow-right text-xs" />
        </Link>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground font-body text-sm font-medium px-6 sm:px-8 py-3 rounded-sm hover:bg-primary-foreground/10 transition-colors duration-300 tracking-wide"
        >
          Order on WhatsApp
        </Link>
      </div>

    </div>
  </div>
</section>

      {/* Featured Products */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <AnimateOnScroll className="text-center mb-14">
           <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-3">
  Our Designs
</p>

<h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
  Latest Bangles Collection
</h2>
            <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product, i) => (
  <div
    key={product.id}
    className="animate-fade-up"
    style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
  >
    <ProductCard product={product} />
  </div>
))}
          </div>

          <AnimateOnScroll className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 border-2 border-primary text-primary font-body text-sm font-medium px-8 py-3 rounded-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300 tracking-wide"
            >
              View All Products
              <i className="fas fa-arrow-right text-xs" />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <AnimateOnScroll className="text-center mb-14">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-3">
  Explore Range
</p>

<h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
  Bangles Categories
</h2>
            <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {categoriesData.map((cat, i) => (
              <AnimateOnScroll key={cat.slug} delay={i * 0.15}>
                <Link
                  to={`/categories?filter=${cat.slug}`}
                  className="group block relative rounded-lg overflow-hidden aspect-[3/4] transition-all duration-500 hover:-translate-y-1"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    width={800}
                    height={1024}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-primary-foreground">{cat.name}</h3>
                    <p className="font-body text-sm text-primary-foreground/80 mt-1">{cat.desc}</p>
                    <span className="inline-flex items-center gap-2 font-body text-sm text-primary font-medium mt-3 group-hover:gap-3 transition-all duration-300">
                      Explore <i className="fas fa-arrow-right text-xs" />
                    </span>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <AnimateOnScroll>
              <div className="rounded-lg overflow-hidden">
                <img
                  src={aboutCraft}
                  alt="Artisan crafting gold bangles"
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="w-full h-auto object-cover"
                />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="animate-slide-in-right">
  <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-3">
    Our Range
  </p>

  <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground leading-tight">
    Wide Variety of Bangles <br />In Latest Designs
  </h2>

  <div className="w-16 h-0.5 bg-primary mt-4 mb-6" />

  <p className="font-body text-sm text-muted-foreground leading-relaxed">
    We offer different types of bangles like glass, plastic and fancy designs.
    Suitable for both daily use and bulk orders.
  </p>

  <p className="font-body text-sm text-muted-foreground leading-relaxed mt-4">
    Good quality, latest styles and easy ordering through WhatsApp.
  </p>

  <Link
    to="/about"
    className="inline-flex items-center gap-2 mt-8 bg-primary text-primary-foreground font-body text-sm font-medium px-8 py-3 rounded-sm hover:bg-gold-dark transition-colors duration-300 tracking-wide"
  >
    Know More
    <i className="fas fa-arrow-right text-xs" />
  </Link>
</AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-foreground text-primary-foreground">
  <div className="container-luxury text-center">
    <AnimateOnScroll>
      <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-3">
        Get in Touch
      </p>

      <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight max-w-2xl mx-auto">
        Looking for Bangles?
      </h2>

      <p className="font-body text-sm text-primary-foreground/70 mt-4 max-w-lg mx-auto leading-relaxed">
        Check our latest bangles designs and contact us easily on WhatsApp. 
        We offer good variety, best price and quick response for all your needs.
      </p>

      <div className="flex flex-wrap gap-4 justify-center mt-8">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body text-sm font-medium px-8 py-3 rounded-sm hover:bg-gold-dark transition-colors duration-300 tracking-wide"
        >
          <i className="fab fa-whatsapp" />
          Chat on WhatsApp
        </Link>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground font-body text-sm font-medium px-8 py-3 rounded-sm hover:bg-primary-foreground/10 transition-colors duration-300 tracking-wide"
        >
          Contact Us
        </Link>
      </div>
    </AnimateOnScroll>
  </div>
</section>
    </main>
  );
};

export default HomePage;
