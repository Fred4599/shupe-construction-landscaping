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
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQ__F3OXiayg848oTeXigvNoVvK6V2anQHu6Od-YlRrU9mt_d0YZLKo-qx8Zleys_t6hkw9YZsdUYd8kTDlUh1XjTKvqL5GWMDqKtfuxJxtJuP7-TOhzOJ0extQ2DUbMpUmEtWrzBm08qYpgixLdfHCO0sJWh6j9JtIyQeXmMuCTQzrJCJxN4vx12JIN81yltGgIecZNYx1jHr8V32wTLmJOMkSD4RGhzsL1MARn00CMO-h1ihqGHvHbZ8J8ZLiWPYLfp8LW4wLbU",
    title: "Custom Patio",
    aspect: "aspect-[4/3]",
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfXoKk-Tq7s8MGQvVwilRQ-7RMh1aUu4Dwiv2bkBcjy3aIPlsHcF3HaBbA8PK41o5g06wTyo04xuEZF_uc6IaE5F3aKnci6dGhOHw9SQA9tIAHNS7nsuU45eUTi7otbhVTBU57FAnxsLHxg-TziionY2GwbAaBSmRAO0I7NbPnwfV8OidCBYqclgGw6-U6mFMW6AmZ8mg3W4KHdJcSGwuceQPmagYlvRRVHB6-PP555luiJXYwa3NRrFXqmO9zXT71jh3bA9BsnWQ",
    title: "Retaining Wall",
    aspect: "aspect-[4/5]",
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmtDWypJJJbuw6QG9UrtIX7KFw4VnxR755607tzdfSMVPLhG8gsLZPkpexdg02TLxh9-HTzxaSylhBoo5qu6y0zY3MwiYJ03D0-K5VgPPgSo6gLJIfAMwLG9MOkwTuG7cwABHEa8efxaHeg3iI_qXbAZh894DLR9gI2RtPv5ybEWaJgMNl4KCxPqL67FwGVCNCgdWkPjI5BpmPvvk0fxDz36BCO26Ydpp7dIvz3q2GxrgIwDoYFBTPcV9FP_tKmDSslRidAEdMOQc",
    title: "Landscape Design",
    aspect: "aspect-[4/3]",
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2r47xKMZSkTxVOVSuKz4b1hf4Am3bYuzur7Y8V_Hv2SGtD5YjFVoO46hSRw1fTa_Ixs3-BU4pZzBu9B61j_pdRh0T8NVjtcrNg33inhLDDPjl3DADmMGTnoZ3XogpJGB5zcuQaOOvZK0GtzltIFmkZFlBngxpSSGWoslSj89oNJ2tYiRcb2-otJbaR1E3vHQfhIsZb_FsMc1JaxWHy93S_gfDVazXpku0UZrswBDIzJdlP0qSTjo-zYR_-zRGfhRjJvw4OzKHmvA",
    title: "Cedar Fencing",
    aspect: "aspect-[4/5]",
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZCEdkUAnOlbWybN1KBGjKsnsISjpuVbDm2rOigvGCOCixZiPhsPZT1LXJIxPtRqW5p5tP99iEWuvBKbl8Oa2CFhyJ9yCad3Ecm_7SbCJW5gdzJH7nltg-PNfVECWhKDB92QvXj45JALqcLkpzbCuNx1xcIxMYakKrYcAwLMoGXF9vWvsh3nxKaTgq_yT57dnYLDj6cWKxB8nyJC4uCs-etyU35m-usG9dNzEE3HOYhrWf1pVF89dz4BlK1mECGtEjw_sKH1O2MKQ",
    title: "Composite Deck",
    aspect: "aspect-[4/3]",
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBob52i5etHRppuVJXyQHUq8anDnXLbmlvShqSM2gWak-22-ZzguGPx1eQAILJdHxCr7Vt28D6QrI9Z-nG_qf8LVIbciz1vtTbhxClA3rj9nL_iwTHfSuquTShPt3mDcd_PU-PTkvqOBGqrey5J5TiMQn3ukpOrTSnRUMzgIDQz43k7wQ5Jdk4yf5_YtgKe0t8o1ne3RgzO-T2fNLIV6gbTxQNO7-BwToBT8mffA7Ibznn9T7pFgSQ4C8tu92Py3H229E4gems9CrY",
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
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuC_tgncKysDMIj-XraIKjcx3byC7r2Uki-Qnc1pGxdnoLARW1_YIjH2oo5LeHqKzM9QOzt9rTkN6dvfPh2TJk8i247Osgdv8qvegqWntrvTXvttTmyWdkDIJL8w5ECCCUcU6NP0v5pwtQAN3Ap_2vc1JvdVtIl4i4E_3WdqieSD59V-KgjieYZhgz6qstxw28mMx0LotVr9kV57O7JZKOjV0s7dBoG2XHpipowqXRO252-hlxxWAF_aMPcra6d6naNcjpetRHH7G4k")`,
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
              backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfAw8cN9yvPTb4znNFztpD4FpHt03pfm7NwyJIN3MY_LXdwh-W2Ut1WSnSb4PyRFenuS4ZIvVn-k0nOnWKpREX0TlntHYnosf4EKuEv2BoOJpIur6xNW_C_W4SYOoYNitK5BT_lq9FqweI5KInqogUj1Nm5UAP3YlbrCpgpMTCy5eLTgH7OE-ywQc99oLG_QbbZG8Gq4vnqw5dRGUJcuDPm5765UeK8K2shH4d9AJxEmQ4dPhTjP3qGdRwRTEYyoZr88qDylao6O0")`,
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
