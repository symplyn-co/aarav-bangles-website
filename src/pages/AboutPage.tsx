import aboutCraft from "@/assets/about-craft.jpg";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const values = [
  { icon: "fas fa-gem", title: "Wide Variety", desc: "A large collection of glass, plastic and fancy bangles in many modern and traditional designs." },
  { icon: "fas fa-hand-sparkles", title: "Bulk Orders", desc: "Bangles available in bulk quantity, perfect for shop owners, resellers and wholesale buyers." },
  { icon: "fas fa-heart", title: "Best Pricing", desc: "Good quality bangles at reasonable prices, suitable for all types of customers and businesses." },
  { icon: "fas fa-award", title: "Trusted Shop", desc: "Well known in Rajkot for good variety, fast response and reliable service." },
];

const AboutPage = () => {
  return (
    <main className="pt-20 md:pt-24">
      {/* Header */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container-luxury text-center">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-3">Who We Are</p>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">About Aarav Bangles</h1>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <AnimateOnScroll>
              <div className="rounded-lg overflow-hidden">
                <img src={aboutCraft} alt="Our craftsman at work" loading="lazy" width={1200} height={800} className="w-full h-auto object-cover" />
              </div>
            </AnimateOnScroll>
           <AnimateOnScroll>
  <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-3">
    Our Shop
  </p>

  <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
    Complete Bangles Collection
  </h2>

  <div className="w-12 h-0.5 bg-primary mt-4 mb-6" />

  <p className="font-body text-sm text-muted-foreground leading-relaxed">
    Aarav Bangles is based in Rajkot and offers a wide range of glass, plastic and fancy bangles in different styles, colors and sizes.
  </p>

  <p className="font-body text-sm text-muted-foreground leading-relaxed mt-4">
    We provide bangles for daily wear, shop owners and bulk buyers with easy ordering and quick response on WhatsApp.
  </p>

  <p className="font-body text-sm text-muted-foreground leading-relaxed mt-4">
    Our focus is to give latest designs, good quality and best pricing so customers always get the right product.
  </p>
</AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container-luxury">
          <AnimateOnScroll className="text-center mb-14">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-primary mb-3">What Defines Us</p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">Our Values</h2>
            <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
          </AnimateOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <AnimateOnScroll key={v.title} animation="animate-scale-in" delay={`animation-delay-${(i + 1) * 100}`}>
                <div className="bg-card rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <i className={`${v.icon} text-primary text-xl`} />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">{v.title}</h3>
                  <p className="font-body text-sm text-muted-foreground mt-3 leading-relaxed">{v.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24">
        <div className="container-luxury">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
  { number: "150+", label: "Happy Customers" },
  { number: "100+", label: "Design Options" },
  { number: "4.9★", label: "Customer Rating" },
  { number: "100%", label: "Quality Assurance" },
].map((stat) => (
              <AnimateOnScroll key={stat.label}>
                <p className="font-heading text-3xl md:text-4xl font-bold text-primary">{stat.number}</p>
                <p className="font-body text-sm text-muted-foreground mt-2">{stat.label}</p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
