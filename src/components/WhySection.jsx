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
    },
    {
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0m-5.364 5.364l-.707.707M9 12a3 3 0 106 0 3 3 0 00-6 0z",
      title: "Deep Expertise",
      description: "Software engineering and digital transformation expertise.",
      category: "Technical Excellence"
    },
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "End-to-End Solutions",
      description: "Complete technology solutions under one trusted partner.",
      category: "Technical Excellence"
    },
    {
      icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
      title: "Cybersecurity Focus",
      description: "Strong focus on security and business resilience.",
      category: "Business Value"
    },
    {
      icon: "M13 10a4 4 0 11-8 0 4 4 0 018 0zM9 16H5a4 4 0 00-4 4v2h16v-2a4 4 0 00-4-4h-4z",
      title: "Agile & Client-Centric",
      description: "Flexible delivery methodology focused on client success.",
      category: "Business Value"
    },
    {
      icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h.5A2.5 2.5 0 0016 5.5V3.935m0 2a1.964 1.964 0 00-3.536-1.697 1.964 1.964 0 00-2.928 0 1.964 1.964 0 00-3.536 1.697m0 2A9.964 9.964 0 0112 12m0 0a9.964 9.964 0 01-3.536 2.697m0 0A9.964 9.964 0 00m0 0a9.964 9.964 0 003.536 2.697m0 0A9.964 9.964 0 0112 21m0 0a9.964 9.964 0 013.536-2.697 9.964 9.964 0 003.536-2.697",
      title: "Global Capabilities",
      description: "Local understanding with global technology capabilities.",
      category: "Technical Excellence"
    },
    {
      icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
      title: "Reliable Support",
      description: "Long-term partnerships with dedicated support.",
      category: "Technical Excellence"
    },
    {
      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      title: "Measurable Outcomes",
      description: "Solutions designed for tangible business results.",
      category: "Business Value"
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
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="group flex gap-2 p-2 border border-white/10 rounded hover:border-primary/30 hover:bg-white/5 transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="inline-flex items-center justify-center h-9 w-9 rounded bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon}></path>
                  </svg>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-white leading-tight">{feature.title}</h4>
                <p className="text-xs text-white/60 leading-tight">{feature.description}</p>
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
