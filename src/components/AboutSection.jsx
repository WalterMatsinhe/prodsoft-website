
export default function AboutSection() {
  return (
    <>
      <section id="about" className="py-16 bg-white text-background">
        <div className="max-w-screen-2xl mx-auto px-6">
          {/* Header Section */}
          <div className="mb-14">
            <div className="inline-block">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">About Our Company</p>
              <h2 className="text-5xl md:text-6xl font-bold mb-0 leading-tight">
                Building Enterprise Solutions
                <span className="block text-primary">Since 2015</span>
              </h2>
            </div>
          </div>

          {/* Main Story Section */}
          <div className="grid lg:grid-cols-3 gap-10 mb-16">
            {/* Story Content */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-background mb-4">Our Foundation</h3>
                <p className="text-base text-secondary leading-relaxed">
                  ProdSoft and Services was formally established in June 2015 with the objective of providing consultancy and technology solutions in the field of information technology. The company is made up of specialists in systems analysis and development, as well as software engineers with more than 11 years of professional experience, including expertise in Academic Management Systems and Banking Systems.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-background mb-4">Our Approach</h3>
                <p className="text-base text-secondary leading-relaxed">
                  Our team is capable of transforming client ideas into valuable software products that help create growth and efficiency in their businesses and activities. Our focus is to implement modern technology solutions that improve efficiency and enhance the quality of services delivered to our clients.
                </p>
              </div>
            </div>

            {/* Stats Card */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/15 rounded-2xl p-8">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-background">11+ years expertise</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-background">Enterprise solutions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-background">Custom development</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-background">Global clients</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-background">ISO-certified processes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-background">Agile delivery teams</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-background">24/7 support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-background py-12 border-t-3 border-b-3 border-primary">
        <div className="max-w-screen-2xl mx-auto px-6">
          {/* Section Header */}
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Our Direction</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Mission & Vision</h2>
            <p className="text-white/60 text-base max-w-2xl mx-auto">Driving innovation through clear purpose and ambitious goals</p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Mission Card */}
            <div className="group relative">
              <div className="absolute inset-0  rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/50 rounded-2xl p-6 md:p-8 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-primary/20 border border-primary/40">
                      <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white pt-1">Our Mission</h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed">
                  To deliver superior services that continuously meet or exceed customer expectations through exceptional customer care, innovative technology, and professional service solutions. We grow through creativity, simplicity, and trust while integrating honesty, integrity, and strong business ethics into every aspect of our operations.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="group relative">
              <div className="absolute inset-0  rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/50 rounded-2xl p-6 md:p-8 transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-primary/20 border border-primary/40">
                      <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white pt-1">Our Vision</h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed">
                  To become the partner of choice in delivering world-class technology solutions and professional services that empower businesses to thrive in the digital age. We envision a future where organizations leverage cutting-edge technology and strategic innovation to achieve sustainable growth, operational excellence, and competitive advantage in their respective industries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
