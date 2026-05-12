export default function Careers() {
  return (
    <section id="careers" className="min-h-screen bg-white text-background flex items-center justify-center pt-24">
      <div className="max-w-2xl mx-auto px-6 text-center">
        {/* Icon */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-primary/10">
            <svg className="h-10 w-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-background">
          Coming Soon
        </h1>

        {/* Message */}
        <p className="text-xl text-secondary mb-8 leading-relaxed">
          Our careers page is not currently available. We're working hard to bring you amazing career opportunities at ProdSoft.
        </p>

        {/* Contact CTA */}
        <div className="mb-12">
          <p className="text-base text-secondary mb-6">
            In the meantime, feel free to reach out to us directly
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="btn-orange inline-flex items-center gap-2"
          >
            Contact Us
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Decorative element */}
        <div className="pt-12 border-t border-primary/10">
          <p className="text-sm text-secondary/60">
            Check back soon for exciting opportunities to join our team
          </p>
        </div>
      </div>
    </section>
  );
}
