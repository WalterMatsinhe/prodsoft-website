// src/components/ContactSection.jsx
import { useEffect, useRef, useState } from 'react';
import prodSoftLogo from '../assets/Prodsoft.svg';

const CONTACT_METHODS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'Email us',
    value: ' info@prodsoft.co.mz',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.79-1.79a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: 'Call us',
    value: '+258 843333046',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: 'Response time',
    value: 'Within 4 business hours',
  },
];

export default function ContactSection() {
  const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const [visible, setVisible] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', company: '', message: '', service: '' });
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const ref = useRef(null);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmitState({ status: 'error', message: 'Form is not configured. Please add VITE_WEB3FORMS_ACCESS_KEY to your environment.' });
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'New Contact Request - ProdSoft Website',
          from_name: 'ProdSoft Website Form',
          name: formState.name,
          email: formState.email,
          company: formState.company,
          service: formState.service,
          message: formState.message,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Could not send your message. Please try again.');
      }

      setSubmitState({ status: 'success', message: 'Message sent successfully!' });
      setFormState({ name: '', email: '', company: '', message: '', service: '' });
    } catch (error) {
      setSubmitState({ status: 'error', message: error.message || 'Something went wrong while sending your message.' });
    }
  };

  return (
    <section id="contact" className="section-anchor bg-white py-24 px-6">
      <div ref={ref} className="max-w-screen-2xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div className="animate-fade-slide visible">
            <div className="inline-flex items-center gap-2.5 mb-4 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              <span className="text-primary text-xs font-semibold tracking-wider uppercase">Get in Touch</span>
            </div>
            <h2 className="font-extrabold text-3xl md:text-4xl text-background tracking-tight leading-tight mb-4">
              <span className="text-primary">Empowering</span> Digital Transformation Through<span className="text-primary"> Innovation,</span> and <span className="text-primary">Trust</span>.
            </h2>
            <p className="text-background/85 text-base font-sans leading-relaxed mb-10">
              Tell us about your project and we&apos;ll get back to you with a tailored proposal within one business day.
            </p>

            <div className="flex flex-col gap-5">
              {CONTACT_METHODS.map((method, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary flex-shrink-0">
                    {method.icon}
                  </div>
                  <div>
                    <div className="text-background/70 text-xs font-sans font-semibold mb-0.5">{method.label}</div>
                    <div className="text-background text-base font-sans font-bold">{method.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="mt-12 p-6 bg-primary/5 border border-primary/15 rounded-2xl">
              <p className="uppercase text-xs text-background/70 font-bold tracking-wider mb-4">Why teams choose ProdSoft</p>
              {['No long-term contracts required', 'Free technical consultation call', 'Dedicated project manager from day 1', 'Money-back guarantee on first sprint'].map((item) => (
                <div key={item} className="flex items-center gap-2.5 mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F36B2B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-background/80 text-sm font-sans font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className={`animate-fade-slide delay-200 ${visible ? 'visible' : ''}`}>
            <div className="bg-background rounded-3xl p-10 border-3 border-primary shadow-xl">
              {submitState.status === 'success' ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-primary/15 border-2 border-primary/30 flex items-center justify-center mx-auto mb-5">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F36B2B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-xl text-white mb-2">Message sent!</h3>
                  <p className="text-white/60 text-base font-sans">We&apos;ll review your project details and get back to you within 4 business hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex justify-left -mt-4 border-b-3 border-primary">
                    <img src={prodSoftLogo} alt="ProdSoft" className="h-35 w-auto" loading="lazy" />
                  </div>
                  
                  <p className="text-white/50 text-sm font-sans -mt-2">Free consultation, no commitment.</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/60 text-xs font-bold mb-1.5">Full Name *</label>
                      <input
                        className="input input-field"
                        type="text"
                        placeholder="Jane Smith"
                        required
                        value={formState.name}
                        onChange={e => setFormState({ ...formState, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs font-bold mb-1.5">Work Email *</label>
                      <input
                        className="input input-field"
                        type="email"
                        placeholder="jane@company.com"
                        required
                        value={formState.email}
                        onChange={e => setFormState({ ...formState, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs font-bold mb-1.5">Company</label>
                    <input
                      className="input input-field"
                      type="text"
                      placeholder="Acme Corp"
                      value={formState.company}
                      onChange={e => setFormState({ ...formState, company: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs font-bold mb-1.5">Service Needed</label>
                    <select
                      className="input input-field cursor-pointer"
                      value={formState.service}
                      onChange={e => setFormState({ ...formState, service: e.target.value })}
                    >
                      <option value="">Select a service...</option>
                      <option value="saas">SaaS Platform Development</option>
                      <option value="api">API & Backend Engineering</option>
                      <option value="analytics">Analytics & Dashboards</option>
                      <option value="ai">AI Feature Integration</option>
                      <option value="devops">DevOps & Infrastructure</option>
                      <option value="design">Product Strategy & UX</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs font-bold mb-1.5">Project Details *</label>
                    <textarea
                      className="input input-field min-h-[100px] resize-y"
                      placeholder="Tell us about your project, timeline, and goals..."
                      required
                      rows={4}
                      value={formState.message}
                      onChange={e => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="btn-orange w-full text-center font-bold flex items-center justify-center gap-2 py-3 text-base"
                  >
                    {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                  {submitState.status === 'error' && (
                    <p className="text-danger text-sm text-center -mt-2">{submitState.message}</p>
                  )}
                  <p className="text-white/20 text-xs text-center">By submitting, you agree to our Privacy Policy. No spam, ever.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}