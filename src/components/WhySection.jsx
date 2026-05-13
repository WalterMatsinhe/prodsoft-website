export default function PricingSection() {
  const features = [
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "Integrated Technology Solutions",
      description: "Comprehensive solutions meeting international standards.",
      category: "Technical Excellence"
    },
    {
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "International Standards",
      description: "Reliability, security, and quality in every solution.",
      category: "Technical Excellence"
    },
    {
      icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Creative & Tailored Approaches",
      description: "Customized solutions for your unique business needs.",
      category: "Business Value"
    },
    {
      icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
      title: "Progressive & Professional Team",
      description: "Excellence through progressive practices and expertise.",
      category: "Business Value"
    },
    {
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      title: "Continuous Innovation",
      description: "Competitive advantages and growth opportunities.",
      category: "Business Value"
    },
    {
      icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "24/7 Availability & Support",
      description: "Round-the-clock support for seamless operations.",
      category: "Technical Excellence"
    }
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="pricing" className="py-14 bg-background border-t-3 border-b-3 border-primary">
      <div className="max-w-screen-2xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Why We Stand Out</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white">
            Why Choose <span className="text-primary">ProdSoft</span>
          </h2>
          <p className="text-base text-white/70 max-w-2xl mx-auto">
            We're committed to delivering excellence through integrated technology solutions, international standards, and dedicated support.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {features.map((feature, index) => (
            <div key={index} className="group flex gap-3 p-4 border border-white/10 rounded-xl hover:border-primary/30 hover:bg-white/5 transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon}></path>
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white mb-1">{feature.title}</h4>
                <p className="text-xs text-white/60 leading-snug">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8 text-center">
          <h3 className="text-lg font-bold text-white mb-2">Ready to Transform Your Business?</h3>
          <p className="text-sm text-white/70 mb-4 max-w-2xl mx-auto">
            Partner with ProdSoft and experience the difference our dedicated team can make.
          </p>
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-orange inline-flex items-center gap-2 text-sm"
          >
            Get Started Today
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
