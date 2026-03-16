import Link from "next/link";

const services = [
  {
    icon: "landscape",
    title: "Landscape Design",
    desc: "Custom, visionary designs tailored to your property. We blend aesthetics with functionality to create stunning outdoor environments.",
  },
  {
    icon: "architecture",
    title: "Hardscaping",
    desc: "Durable and beautiful stonework, patios, retaining walls, and walkways built to withstand the elements and time.",
  },
  {
    icon: "fence",
    title: "Fencing",
    desc: "Secure, stylish, and high-quality property boundaries. From cedar privacy fences to ornamental ironwork.",
  },
  {
    icon: "deck",
    title: "Custom Decks",
    desc: "Premium outdoor living spaces. We build expansive, sturdy decks using top-tier composite or natural wood materials.",
  },
  {
    icon: "grass",
    title: "Lawn Maintenance",
    desc: "Comprehensive, year-round care for a perfect, lush lawn. Mowing, fertilizing, aeration, and pristine upkeep.",
  },
  {
    icon: "ac_unit",
    title: "Snow Removal",
    desc: "Reliable winter clearing services for residential and commercial properties, ensuring safety and accessibility all season.",
  },
];

const projects = [
  {
    img: "/images/patio.jpg",
    title: "Custom Patio",
    aspect: "aspect-[4/3]",
  },
  {
    img: "/images/retaining-wall.jpg",
    title: "Retaining Wall",
    aspect: "aspect-[4/5]",
  },
  {
    img: "/images/landscape-design.jpg",
    title: "Landscape Design",
    aspect: "aspect-[4/3]",
  },
  {
    img: "/images/cedar-fencing.jpg",
    title: "Cedar Fencing",
    aspect: "aspect-[4/5]",
  },
  {
    img: "/images/composite-deck.jpg",
    title: "Composite Deck",
    aspect: "aspect-[4/3]",
  },
  {
    img: "/images/garden-oasis.jpg",
    title: "Garden Oasis",
    aspect: "aspect-[4/3]",
  },
];

const testimonials = [
  {
    quote:
      "Dean and his team replaced fence and a gate and stained it with HOA compliant color. Great communication, no fuss and left the area cleaner than it started.",
    name: "Steve F.",
    initials: "SF",
    source: "Google",
  },
  {
    quote:
      "I love the makeover Shupe Landscaping did to my backyard! Dean had great design ideas and got the job done quick. He was so easy to work with, has great pricing, and left my property clean and beautiful.",
    name: "Amanda Schmitt",
    initials: "AS",
    source: "Google",
  },
  {
    quote:
      "I am currently using Shupe Landscaping for my weekly lawn service and could not be happier! They show up on time every week and do a great job without breaking the bank.",
    name: "Donna D.",
    initials: "DD",
    source: "Google",
  },
];

function StarRating() {
  return (
    <div className="flex text-primary text-sm">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className="material-symbols-outlined"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[819px] flex items-center justify-center p-6 lg:p-12">
        <div
          className="absolute inset-4 rounded-2xl overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url("/images/hero.jpg")`,
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg">
            Crafting Idaho&apos;s Most Beautiful Outdoor Spaces
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-light max-w-2xl drop-shadow-md">
            10+ years experience in premium construction and landscaping.
            Elevating your outdoor living experience with meticulous
            craftsmanship.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <Link
              href="/contact"
              className="rounded-lg h-12 px-8 bg-primary text-white text-base font-bold hover:bg-primary-hover transition-all shadow-lg hover:shadow-xl flex items-center"
            >
              Get a Free Estimate
            </Link>
            <Link
              href="/services"
              className="rounded-lg h-12 px-8 bg-white/10 backdrop-blur-sm border border-white/30 text-white text-base font-bold hover:bg-white/20 transition-all flex items-center"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Ratings Bar */}
      <section className="py-8 bg-royal-blue text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/20">
            <div className="flex flex-col items-center text-center gap-1">
              <p className="text-sm font-medium text-white/80 uppercase tracking-wider">
                Nextdoor
              </p>
              <p className="text-3xl font-display font-bold text-white">5.0</p>
              <div className="flex text-primary text-sm">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <p className="text-sm font-medium text-white/80 uppercase tracking-wider">
                Google
              </p>
              <p className="text-3xl font-display font-bold text-white">4.7</p>
              <div className="flex text-primary text-sm">
                {[...Array(4)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star_half
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <p className="text-sm font-medium text-white/80 uppercase tracking-wider">
                BuildZoom
              </p>
              <p className="text-3xl font-display font-bold text-white">
                90/100
              </p>
              <p className="text-xs text-white/60">Top Contractor</p>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <p className="text-sm font-medium text-white/80 uppercase tracking-wider">
                Neighborhood
              </p>
              <p className="text-3xl font-display font-bold text-white">
                Faves
              </p>
              <p className="text-xs text-white/60">22 Recommendations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary">
            Full-Service Construction &amp; Landscaping
          </h2>
          <p className="text-lg text-slate-600">
            Expert craftsmanship for every outdoor project, tailored to enhance
            your property&apos;s natural beauty.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="group bg-surface rounded-2xl p-8 border border-slate-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">
                  {svc.icon}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-primary">
                {svc.title}
              </h3>
              <p className="text-slate-600 mb-6">{svc.desc}</p>
              <Link
                href="/services"
                className="inline-flex items-center text-primary font-semibold hover:text-primary-hover"
              >
                Learn More{" "}
                <span className="material-symbols-outlined ml-1 text-sm">
                  arrow_forward
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary">
              Our Recent Projects
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore our portfolio of premium landscaping and construction work
              across Idaho.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className={`group relative rounded-2xl overflow-hidden ${project.aspect}`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url("${project.img}")` }}
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-display font-bold text-xl">
                    {project.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm">
                <span className="material-symbols-outlined text-4xl text-primary mb-4">
                  format_quote
                </span>
                <p className="text-slate-600 mb-6 italic font-accent">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{t.name}</p>
                    <StarRating />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner-Operated */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className="rounded-2xl overflow-hidden aspect-square lg:aspect-[4/3] bg-cover bg-center shadow-xl"
            style={{
              backgroundImage: `url("/images/owners.jpg")`,
            }}
          />
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary">
              Owner-Operated. Quality-Obsessed.
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              At Shupe Construction &amp; Landscaping, we believe in doing
              things the right way the first time. As an owner-operated business,
              Dean &amp; Samantha Shupe bring a personal touch and an
              uncompromising standard of quality to every project, whether
              it&apos;s a simple lawn cleanup or a complete backyard overhaul.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-4xl font-display font-bold text-primary mb-2">
                  10+
                </p>
                <p className="text-sm font-medium text-slate-500 uppercase">
                  Years Experience
                </p>
              </div>
              <div>
                <p className="text-4xl font-display font-bold text-primary mb-2">
                  500+
                </p>
                <p className="text-sm font-medium text-slate-500 uppercase">
                  Projects Completed
                </p>
              </div>
              <div>
                <p className="text-4xl font-display font-bold text-primary mb-2">
                  100%
                </p>
                <p className="text-sm font-medium text-slate-500 uppercase">
                  Satisfaction Focus
                </p>
              </div>
              <div>
                <p className="text-4xl font-display font-bold text-primary mb-2">
                  5.0
                </p>
                <p className="text-sm font-medium text-slate-500 uppercase">
                  Average Rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-royal-blue to-sky-blue p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl">
              Contact us today for a free, no-obligation estimate. Let&apos;s
              build something beautiful together.
            </p>
            <a
              href="tel:+12083536622"
              className="rounded-lg h-14 px-10 bg-white text-royal-blue text-lg font-bold hover:bg-surface transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <span className="material-symbols-outlined">call</span>
              Call (208) 353-6622
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
