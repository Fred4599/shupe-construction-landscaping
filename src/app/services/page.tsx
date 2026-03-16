import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services | Shupe Construction & Landscaping",
  description:
    "Full-service landscaping, construction, fencing, decks, lawn maintenance, and snow removal in the Treasure Valley, Idaho.",
};

const services = [
  {
    icon: "landscape",
    title: "Landscape Design",
    desc: "Custom, visionary designs tailored to your unique property. We blend aesthetics with functionality to create stunning outdoor environments that harmonize with your home's architecture.",
  },
  {
    icon: "architecture",
    title: "Hardscaping",
    desc: "Durable and beautiful stonework, patios, retaining walls, and walkways built to last. Our craftsmen use premium materials to create structural beauty in every corner of your yard.",
  },
  {
    icon: "fence",
    title: "Fencing",
    desc: "Secure, stylish, and high-quality property boundaries. From cedar privacy fences to ornamental ironwork, we provide solutions that offer both security and curb appeal.",
  },
  {
    icon: "deck",
    title: "Custom Decks",
    desc: "Premium outdoor living spaces designed for relaxation. We build expansive, sturdy decks using top-tier composite or natural wood materials that expand your home's living area.",
  },
  {
    icon: "grass",
    title: "Lawn Maintenance",
    desc: "Comprehensive, year-round care for a perfect, lush lawn. Our expert team handles mowing, fertilizing, aeration, and pristine upkeep so you can enjoy your lawn without the labor.",
  },
  {
    icon: "ac_unit",
    title: "Snow Removal",
    desc: "Reliable winter clearing services for residential and commercial properties. We ensure safety and accessibility all season long, responding quickly to Idaho's heaviest snowfalls.",
  },
];

const steps = [
  {
    num: "1",
    title: "Consult",
    desc: "On-site evaluation and discussion of your vision and budget.",
  },
  {
    num: "2",
    title: "Design",
    desc: "Detailed planning and material selection to bring ideas to life.",
  },
  {
    num: "3",
    title: "Build",
    desc: "Professional construction with minimal disruption to your home.",
  },
  {
    num: "4",
    title: "Maintain",
    desc: "Optional ongoing care to keep your property looking pristine.",
  },
];

const faqs = [
  {
    q: "What is the typical timeline for a landscaping project?",
    a: "Timelines vary significantly based on project scope. A simple lawn renovation might take 3-5 days, while a complex hardscaping and deck project could span 3-6 weeks. During our consultation, we provide a specific estimated schedule for your project.",
  },
  {
    q: "Are you licensed and insured in Idaho?",
    a: "Yes, Shupe Construction & Landscaping is fully licensed (RCE-64595) and carries comprehensive general liability and workers' compensation insurance to protect both our clients and our team.",
  },
  {
    q: "Do you provide free estimates?",
    a: "Absolutely. We offer no-obligation, free estimates for all major projects. Our experts will visit your property, discuss your needs, and provide a detailed quote.",
  },
  {
    q: "Can you help with HOAs and permitting?",
    a: "We are experienced in working within HOA guidelines and can provide the necessary documentation for their approval process. We also handle the acquisition of city building permits for structural projects like decks and retaining walls.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[500px] flex items-center justify-center p-6 lg:p-12">
        <div
          className="absolute inset-4 rounded-2xl overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuC_tgncKysDMIj-XraIKjcx3byC7r2Uki-Qnc1pGxdnoLARW1_YIjH2oo5LeHqKzM9QOzt9rTkN6dvfPh2TJk8i247Osgdv8qvegqWntrvTXvttTmyWdkDIJL8w5ECCCUcU6NP0v5pwtQAN3Ap_2vc1JvdVtIl4i4E_3WdqieSD59V-KgjieYZhgz6qstxw28mMx0LotVr9kV57O7JZKOjV0s7dBoG2XHpipowqXRO252-hlxxWAF_aMPcra6d6naNcjpetRHH7G4k")`,
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight drop-shadow-lg uppercase tracking-tight">
            Our Professional Services
          </h1>
          <p className="text-white/95 text-lg md:text-xl font-medium max-w-2xl drop-shadow-md">
            Elevating Idaho&apos;s outdoor living with premium construction and
            landscaping expertise.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary uppercase">
            Expertise for Every Project
          </h2>
          <p className="text-lg text-slate-600">
            From initial design to year-round maintenance, we provide a complete
            suite of services to make your property shine.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="flex flex-col items-start p-2 border-b-2 border-transparent hover:border-primary transition-all group"
            >
              <span className="material-symbols-outlined text-primary text-6xl mb-6">
                {svc.icon}
              </span>
              <h3 className="font-display text-2xl font-bold mb-4 uppercase tracking-wide">
                {svc.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary uppercase">
              Our Proven Process
            </h2>
            <p className="text-lg text-slate-600">
              A seamless journey from your vision to a finished masterpiece.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-6 z-10">
                  {step.num}
                </div>
                <h4 className="font-display text-xl font-bold mb-2 uppercase">
                  {step.title}
                </h4>
                <p className="text-slate-600 text-sm">{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-[2px] bg-primary/20" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-primary uppercase">
            Common Questions
          </h2>
          <p className="text-lg text-slate-600">
            Find answers to frequently asked questions about our services.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={faq.q}
              className="group bg-surface rounded-xl p-6"
              open={i === 0}
            >
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h4 className="font-display text-lg font-bold uppercase pr-4">
                  {faq.q}
                </h4>
                <span className="material-symbols-outlined group-open:rotate-180 transition-transform text-primary flex-shrink-0">
                  expand_more
                </span>
              </summary>
              <div className="mt-4 text-slate-600 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-royal-blue to-sky-blue p-12 text-center shadow-2xl">
          <div className="flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl">
              Contact us today for a free, no-obligation estimate on your next
              project.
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
