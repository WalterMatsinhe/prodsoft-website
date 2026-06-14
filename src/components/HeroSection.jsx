// src/components/HeroSection.jsx
import { useEffect, useState } from 'react';

const STATS = [
  { value: '16', label: 'Partnerships' },
  { value: '7', label: 'Industries' },
  { value: '11', label: 'Clients' },
  { value: '22', label: 'Solutions and Services' },
  { value: '1 M', label: 'MZN Revenue in 2018' },
  { value: '20', label: 'Team Members' },
];

const INDUSTRIES = [
  'Government and Public Administration',
  'Social Protection and Development Programs',
  'Banking and Financial Services',
  'Insurance',
  'Telecommunications',
  'Healthcare',
  'Education',
  'Energy and Utilities',
  'Industry and Manufacturing',
  'Logistics and Transportation',
  'Extractive Industries',
  'Small and Medium Enterprises',
  'International Development Organizations and NGOs'
];

function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative bg-white overflow-hidden pt-32 pb-16">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15,27,45,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(15,27,45,0.04) 1px,transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Radial glows */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center,rgba(11,25,41,0.2) 0%,rgba(11,25,41,0.1) 40%,transparent 70%)'
      }} />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] pointer-events-none" style={{
        background: 'radial-gradient(circle,rgba(92,124,138,0.12) 0%,transparent 70%)'
      }} />

      {/* Floating Orbs */}
      <div className="absolute top-[15%] right-[8%] w-[280px] h-[280px] rounded-full border animate-float pointer-events-none"
        style={{
          background: 'radial-gradient(circle,rgba(243,107,43,0.25) 0%,transparent 70%)',
          borderColor: 'rgba(243,107,43,0.4)'
        }} />
      <div className="absolute bottom-[20%] left-[5%] w-[200px] h-[200px] rounded-full border animate-float-slow pointer-events-none"
        style={{
          background: 'radial-gradient(circle,rgba(92,124,138,0.25) 0%,transparent 70%)',
          borderColor: 'rgba(92,124,138,0.35)'
        }} />

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div
            className={`inline-flex items-center gap-2 bg-primary/10 border border-primary/25 rounded-full px-4 py-1.5 font-sans animate-fade-slide ${visible ? 'visible' : ''}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-glow-pulse block" />
            <span className="text-primary text-sm font-semibold">
              Transforming Business Through Technology
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center max-w-3xl mx-auto">
          <h1
            className={`font-extrabold text-[clamp(2.5rem,6vw,4.25rem)] leading-tight tracking-tight text-background mb-6 font-sans animate-fade-slide delay-100 ${visible ? 'visible' : ''}`}
          >
            Innovation Meets Excellence{' '}
            <span
              className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg,#F36B2B 0%,#FF9A5C 60%,#FFB87A 100%)'
              }}
            >
              At ProdSoft
            </span>
          </h1>
          <p className={`text-secondary text-lg md:text-xl font-normal leading-relaxed mb-8 max-w-2xl mx-auto animate-fade-slide delay-200 ${visible ? 'visible' : ''}`}>
            We deliver integrated technology solutions that exceed client expectations through strict adherence to international standards. Our team combines creative approaches, progressive practices, and professional excellence with 24/7 availability to provide tailored solutions that drive your business forward.
          </p>
          {/* CTAs */}
          <div className={`flex gap-3 flex-wrap justify-center animate-fade-slide delay-300 ${visible ? 'visible' : ''}`}>
            <button
              className="btn-orange flex items-center gap-2 font-bold text-base px-8 py-3"
              onClick={() => scrollToSection('contact')}
            >
              Get in Touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <button
              className="px-7 py-3 rounded-lg border border-black/20 font-semibold text-background transition hover:border-black hover:bg-black/5 flex items-center gap-2"
              onClick={() => scrollToSection('services')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" />
              </svg>
              Explore Services
            </button>
          </div>
        </div>
        {/* Stats row */}
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px max-w-4xl mx-auto mt-12 rounded-2xl overflow-hidden bg-background/10 border border-background/10 animate-fade-slide delay-400 ${visible ? 'visible' : ''}`}>
          {STATS.map((stat, i) => (
            <div key={i} className="bg-white text-center py-6 px-5">
              <div className="font-extrabold text-3xl text-primary tracking-tight leading-tight font-sans">{stat.value}</div>
              <div className="text-secondary mt-1 text-sm font-medium font-sans">{stat.label}</div>
            </div>
          ))}
        </div>
        {/* Trusted by */}
        <div className={`text-center mt-10 animate-fade-slide delay-500 ${visible ? 'visible' : ''}`}>
          <p className="text-background text-xs font-medium uppercase tracking-wide mb-4">Industries We Serve: </p>
          <div className="flex flex-wrap gap-3 justify-center items-center">
            {INDUSTRIES.map((name) => (
              <span
                key={name}
                className="text-background/30 text-base font-bold tracking-tight font-sans transition-colors cursor-default hover:text-primary"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;