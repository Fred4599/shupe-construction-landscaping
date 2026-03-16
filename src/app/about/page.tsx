import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Shupe Construction & Landscaping",
  description:
    "Meet Dean & Samantha Shupe — 10+ years of owner-operated construction and landscaping excellence in the Treasure Valley, Idaho.",
};

const values = [
  {
    icon: "verified",
    title: "Reliability",
    desc: "We show up on time, communicate clearly, and deliver on our promises without exception.",
  },
  {
    icon: "architecture",
    title: "Precision",
    desc: "Every cut, every stone, and every plant is placed with meticulous attention to detail.",
  },
  {
    icon: "handshake",
    title: "Integrity",
    desc: "Honesty is at the heart of our work. We treat your property with the same respect as our own.",
  },
];

const stats = [
  { value: "10+", label: "Years in Idaho" },
  { value: "500+", label: "Projects Completed" },
  { value: "100%", label: "Satisfaction Focus" },
  { value: "5.0", label: "Client Rating" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[614px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBX1ir-ySmYXPsGSJwfLdAu8SlHzrcn3ENntdUuu_9_jMrZag30Mh6-pwjgejUTtuHieNpfIEqw53mPxOwA9-LBt1XP9y9og9mL6a8fiBn3shTGK1ksF01s-9nXxnzkQDfNvz3TlMcNQX8AHGEsH5TU-GkJ96zR6lvXgrUnijBt0RZIATg_KTihRmlk30uDqfjVErkcsfQmATtccB-DzayE6MApAM5yl2_77nXWScZnopKrFE7Y7J6EDGSScGTotXa6GNGMJkhCgbc")`,
          }}
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-2xl">
            A Decade of Craftsmanship in Idaho
          </h1>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Dean & Samantha Shupe"
              className="absolute inset-0 w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvav2xQ8mM9iOR_wlKs9VmxxUj8a0iLL1lWN2dlFTy1Rve4hs5SRhcImGOf_P_vFnn3rGJiOOm6AIIyjuQVmazxUitadXv0VR2yHszo8rTVTN4_uHKVNxbfEeCoRrpIVizFZcJhEcN9RAeKn-bttujzOpkk5VpJr2zOL-kLxMuStj3rI6jnBInBd3qqIDjZhujgJhVv0QUPEPThsUrGGzHNBkODRtTtZtTl2kUu15WD98rWQGQk-1VeLezL2WF6C-pZJqvmNp3yGk"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-slate-900 leading-tight">
              Our Story
            </h2>
            <div className="w-20 h-1 bg-primary"></div>
            <p className="text-lg text-slate-600 leading-relaxed">
              Founded with a passion for transforming Idaho&apos;s landscapes,
              Shupe Construction &amp; Landscaping has grown from a small family
              operation into the Treasure Valley&apos;s premier choice for
              high-end outdoor living.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We remain strictly <strong>owner-operated</strong>, ensuring that
              owners Dean and Samantha Shupe are personally involved in the
              quality control of every project. This hands-on approach reflects
              our <strong>quality-obsessed</strong> philosophy: we don&apos;t
              just build backyards; we craft enduring outdoor sanctuaries.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Whether it&apos;s complex hardscaping, custom carpentry, or
              meticulous lawn care, our team brings an unmatched level of
              precision and dedication to your property.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-6 bg-surface">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Core Values
          </h2>
          <p className="text-slate-600">
            The pillars of our business that guide every single project.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white p-10 rounded-2xl shadow-sm text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-4xl text-primary">
                  {v.icon}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">
                {v.title}
              </h3>
              <p className="text-slate-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-surface p-8 rounded-2xl text-center border border-slate-200"
              >
                <p className="text-5xl font-bold text-primary mb-2">
                  {s.value}
                </p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-royal-blue to-sky-blue p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience the Shupe Standard?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl">
              Contact us today to discuss your next project with the owners
              directly.
            </p>
            <Link
              href="/contact"
              className="rounded-lg h-14 px-10 bg-white text-royal-blue text-lg font-bold hover:bg-surface transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              Get a Free Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
