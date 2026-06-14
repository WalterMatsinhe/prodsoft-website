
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
                 <p className="text-base text-secondary leading-relaxed">
                  Prodsoft Lda is a Mozambican technology company specializing in software engineering, digital transformation, cloud solutions, cybersecurity, IT consulting, and managed technology services. Established with the purpose of enabling organizations to accelerate innovation and improve operational performance, Prodsoft delivers end-to-end technology solutions that empower businesses, governments, and institutions to thrive in the digital economy.
                  We combine deep technical expertise, industry best practices, and a client-centric approach to design, implement, and manage secure, scalable, and resilient digital solutions. Our multidisciplinary team works closely with clients to transform business challenges into sustainable opportunities through technology.
                  Headquartered in Maputo, Mozambique, Prodsoft serves organizations across public and private sectors and is strategically positioned to deliver services throughout Mozambique and internationally through partnerships and collaborative ecosystems

                </p>
              <div>
                <h3 className="text-xl font-semibold text-background "><span className="text-primary">Our</span> Foundation</h3>
                <p className="text-base text-secondary leading-relaxed">
                  Founded in June 2015, Prodsoft was established on the belief that technology should be a catalyst for sustainable growth, operational excellence, and social progress. The company was set up to bridge the gap between business needs and technological capabilities by providing innovative, secure and practical solutions that generate a measurable impact.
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

          {/* Core Pillars Section - Full Width */}
          <div className="mt-6">
            <h3 className="text-3xl font-semibold text-background mb-8"><span className="text-primary">Our</span> Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
              <div className="border-l-4 border-primary pl-6 py-4">
                <h4 className="font-semibold text-background mb-2 text-base">Innovation</h4>
                <p className="text-sm text-secondary leading-relaxed">Exploring emerging technologies and modern practices.</p>
              </div>
              <div className="border-l-4 border-primary pl-6 py-4">
                <h4 className="font-semibold text-background mb-2 text-base">Excellence</h4>
                <p className="text-sm text-secondary leading-relaxed">Meeting international standards and exceeding expectations.</p>
              </div>
              <div className="border-l-4 border-primary pl-6 py-4">
                <h4 className="font-semibold text-background mb-2 text-base">Integrity</h4>
                <p className="text-sm text-secondary leading-relaxed">Conducting business ethically and transparently.</p>
              </div>
              <div className="border-l-4 border-primary pl-6 py-4">
                <h4 className="font-semibold text-background mb-2 text-base">Partnership</h4>
                <p className="text-sm text-secondary leading-relaxed">Building relationships on trust and collaboration.</p>
              </div>
              <div className="border-l-4 border-primary pl-6 py-4">
                <h4 className="font-semibold text-background mb-2 text-base">Impact</h4>
                <p className="text-sm text-secondary leading-relaxed">Strengthening institutions and creating sustainable value.</p>
              </div>
            </div>
          </div>

          {/* Our Approach Section - Full Width */}
          <div className="mt-8">
            <h3 className="text-3xl font-semibold text-background mb-8"><span className="text-primary">Our</span> Approach</h3>
            <p className="text-base text-secondary leading-relaxed mb-8 max-w-4xl">
              We transform our clients' ideas into valuable software products that help create growth and efficiency in their businesses and activities. We focus on implementing modern technological solutions to improve efficiency and enhance the quality of the services we deliver.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
              <div className="border-l-4 border-background pl-6 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0m-5.364 5.364l-.707.707M9 12a3 3 0 106 0 3 3 0 00-6 0z"></path>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-background text-base">Understand</h4>
                </div>
                <p className="text-sm text-secondary leading-relaxed">Strategic objectives and challenges.</p>
              </div>
              <div className="border-l-4 border-background pl-6 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-background text-base">Design</h4>
                </div>
                <p className="text-sm text-secondary leading-relaxed">Practical and secure solutions.</p>
              </div>
              <div className="border-l-4 border-background pl-6 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-background text-base">Build</h4>
                </div>
                <p className="text-sm text-secondary leading-relaxed">Modern architectures and agile execution.</p>
              </div>
              <div className="border-l-4 border-background pl-6 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-background text-base">Enable</h4>
                </div>
                <p className="text-sm text-secondary leading-relaxed">Knowledge and long-term success.</p>
              </div>
              <div className="border-l-4 border-background pl-6 py-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-background text-base">Support</h4>
                </div>
                <p className="text-sm text-secondary leading-relaxed">Ongoing support and improvement.</p>
              </div>
            </div>
          </div>

          {/* Service Delivery Methodology Section - Full Width */}
          <div className="mt-8">
            <h3 className="text-3xl font-semibold text-background mb-8"><span className="text-primary">Service Delivery</span> Methodology</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="relative border-t-4 border-primary bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 -left-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">1</div>
                <h4 className="font-semibold text-background mb-2 text-base">Discover</h4>
                <p className="text-sm text-secondary leading-relaxed">Assessment and requirements analysis.</p>
              </div>
              <div className="relative border-t-4 border-primary bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 -left-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">2</div>
                <h4 className="font-semibold text-background mb-2 text-base">Plan</h4>
                <p className="text-sm text-secondary leading-relaxed">Strategy and implementation roadmap.</p>
              </div>
              <div className="relative border-t-4 border-primary bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 -left-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">3</div>
                <h4 className="font-semibold text-background mb-2 text-base">Implement</h4>
                <p className="text-sm text-secondary leading-relaxed">Agile execution and deployment.</p>
              </div>
              <div className="relative border-t-4 border-primary bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 -left-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">4</div>
                <h4 className="font-semibold text-background mb-2 text-base">Optimize</h4>
                <p className="text-sm text-secondary leading-relaxed">Monitoring and improvement.</p>
              </div>
              <div className="relative border-t-4 border-primary bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 -left-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">5</div>
                <h4 className="font-semibold text-background mb-2 text-base">Support</h4>
                <p className="text-sm text-secondary leading-relaxed">Managed services and maintenance.</p>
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
                  To design, deliver, and support innovative, secure, and scalable technology solutions that enable organizations to achieve operational excellence, accelerate digital transformation, and create sustainable value through expertise, collaboration, and continuous innovation.</p>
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
                <p className="text-white/70 text-sm leading-relaxed">To become the trusted partner of choice for digital transformation, software engineering, and technology innovation by delivering world-class solutions that empower organizations to thrive in a connected digital future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
