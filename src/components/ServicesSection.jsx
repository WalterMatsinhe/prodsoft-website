import { useState } from 'react';
import { Briefcase, Cloud, Users, Cpu, Shield, Building2, Printer, Zap, X } from 'lucide-react';

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState(null);
  const [expandArticleOne, setExpandArticleOne] = useState(false);

  const serviceDetails = {
    'Software Engineering': {
      title: 'Software Engineering and Application Development',
      description: 'Custom software solutions tailored to your business needs.',
      features: [
        'Enterprise software development',
        'Web and mobile applications',
        'Bulk SMS and USSD solutions',
        'Systems integration and APIs',
        'Manufacturing execution systems (MES)',
        'Enterprise Resource Planning (ERP)',
        'IoT solutions',
        'Custom software solutions',
        'Platform development and modernization',
        'Software maintenance and support'
      ]
    },
    'Cloud Solutions': {
      title: 'Cloud and Infrastructure Solutions',
      description: 'Scalable and secure cloud infrastructure for modern businesses.',
      features: [
        'Cloud strategy and migration',
        'Public, private, and hybrid cloud solutions',
        'Cloud-native architectures',
        'Containerization and Kubernetes platforms',
        'Infrastructure automation',
        'Disaster recovery and business continuity solutions'
      ]
    },
    'DevOps': {
      title: 'DevOps and Platform Engineering',
      description: 'Continuous integration and deployment solutions.',
      features: [
        'CI/CD implementation',
        'Infrastructure as Code',
        'Configuration management',
        'Continuous monitoring and observability',
        'Release management',
        'Site Reliability Engineering (SRE)'
      ]
    },
    'Cybersecurity': {
      title: 'Cybersecurity Services',
      description: 'Advanced security solutions to protect your business.',
      features: [
        'Information security consulting',
        'Security assessments and audits',
        'DevSecOps implementation',
        'Vulnerability management',
        'Identity and Access Management',
        'Security Operations Center support',
        'Incident response and resilience planning',
        'Application security services'
      ]
    },
    'Digital Transformation': {
      title: 'Digital Transformation Consulting',
      description: 'Strategic guidance for your digital transformation journey.',
      features: [
        'Digital transformation strategy',
        'Business process automation',
        'Operational optimization',
        'Technology modernization',
        'Change management',
        'Governance and institutional strengthening'
      ]
    },
    'Data Intelligence': {
      title: 'Data and Business Intelligence',
      description: 'Data analytics and intelligence solutions for better decisions.',
      features: [
        'Data analytics and reporting',
        'Business intelligence solutions',
        'Executive dashboards',
        'Data warehousing',
        'Performance monitoring systems',
        'Decision support systems'
      ]
    },
    'Managed Services': {
      title: 'Managed Services and Outsourcing',
      description: 'Dedicated managed services to optimize your operations.',
      features: [
        'IT managed services',
        'Technical support services',
        'Application management services',
        'Helpdesk and Service Desk solutions',
        'Infrastructure support and maintenance',
        'Operational support services'
      ]
    },
    'IT Governance': {
      title: 'Risk Management, Compliance and Governance',
      description: 'Build a resilient, accountable, and sustainable organization with our expert risk, compliance, and governance solutions.\n We help businesses identify, assess, and mitigate risks, strengthen internal controls, ensure regulatory compliance, and implement effective governance frameworks.',
      features: [
        'Enterprise Risk Management (ERM)',
        'Regulatory Compliance and Advisory',
        'Corporate Governance Frameworks',
        'Internal Control Assessments',
        'Business Continuity Planning (BCP)',
        'Disaster Recovery Planning (DRP)',
        'Policy and Procedure Development',
        'Organizational Maturity Assessments',
        'Risk and Compliance Audits',
        'Governance, Risk, and Compliance (GRC) Solutions'
      ]
    },
    'Training': {
      title: 'Training and Capacity Building',
      description: 'Technical training and professional development programs.',
      features: [
        'Technical training programs',
        'Executive workshops',
        'Knowledge transfer services',
        'Mentoring and coaching',
        'Professional development programs',
        'Institutional capacity building'
      ]
    },
    'Technology Supply': {
      title: 'Technology Supply and Professional Services',
      description: 'Technology solutions and professional services delivery.',
      features: [
        'Software licensing',
        'Hardware and technology solutions',
        'Telecommunications equipment services',
        'Installation and maintenance services',
        'Technical consulting services',
        'Technology representation and partnerships'
      ]
    }
  };

  return (
    <section id="services" className="py-10 bg-white text-background">
      <div className="max-w-screen-2xl mx-auto px-6">
         <div className="mb-6 max-w-8xl mx-auto">
            <div className="bg-background rounded-lg p-3 border-3 border-primary">
              <h3 className="text-xl font-semibold text-primary mb-2">Corporate Purpose</h3>
              <p className = "text-sm text-white leading-relaxed">
                We are committed to helping organizations leverage technology as a strategic enabler for innovation, efficiency, resilience, and sustainable growth. Through trusted partnerships and engineering excellence, we deliver solutions that create lasting value and measurable impact.
              </p>
            </div>
          </div>
          
        <h2 className="text-3xl font-bold mb-6 text-primary text-center border-b-2 border-background/30 pb-4"><span className="text-background">Our</span> Services</h2>
          
          {/* Service Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 max-w-8xl mx-auto">
            {[
              { key: 'Software Engineering', title: 'Software Engineering', icon: Briefcase, description: 'Custom software and application development' },
              { key: 'Cloud Solutions', title: 'Cloud Solutions', icon: Cloud, description: 'Scalable cloud infrastructure and migration' },
              { key: 'DevOps', title: 'DevOps & Platform Engineering', icon: Zap, description: 'CI/CD and continuous deployment solutions' },
              { key: 'Cybersecurity', title: 'Cybersecurity Services', icon: Shield, description: 'Advanced security and threat protection' },
              { key: 'Digital Transformation', title: 'Digital Transformation', icon: Cpu, description: 'Strategic digital transformation guidance' },
              { key: 'Data Intelligence', title: 'Data & Business Intelligence', icon: Users, description: 'Analytics, dashboards, and data solutions' },
              { key: 'Managed Services', title: 'Managed Services', icon: Building2, description: 'IT managed services and outsourcing' },
              { key: 'IT Governance', title: 'Risk Management, Compliance and Governance', icon: Briefcase, description: 'Governance frameworks and compliance' },
              { key: 'Training', title: 'Training & Capacity', icon: Users, description: 'Technical training and development' },
              { key: 'Technology Supply', title: 'Technology Supply', icon: Printer, description: 'Technology solutions and services' }
            ].map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.key}
                  onClick={() => setSelectedService(service.key)}
                  className="relative bg-white border border-primary/20 rounded p-3 hover:bg-primary/5 hover:border-primary/50 hover:shadow-md hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer group overflow-visible"
                >
                  {/* Tooltip Balloon */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50">
                    <div className="bg-primary text-white text-xs px-3 py-2 rounded-full font-semibold shadow-lg whitespace-nowrap">
                      💬 Click to Read More
                    </div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-3 border-r-3 border-t-3 border-l-transparent border-r-transparent border-t-primary"></div>
                  </div>
                  
                  <div className="mb-2 inline-flex items-center justify-center h-9 w-9 rounded bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-background mb-0.5">{service.title}</h3>
                  <p className="text-xs text-secondary line-clamp-2">{service.description}</p>
                </div>
              );
            })}
          </div>
          

        
      </div>

      {/* Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with blur */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          />
          
          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 hover:bg-primary/10 rounded-lg transition-colors z-10"
            >
              <X className="w-5 h-5 text-background" />
            </button>

            {/* Modal Body */}
            <div className="p-6">
              <div className="mb-4">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 mb-3">
                  <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {selectedService === 'Software Engineering' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />}
                    {selectedService === 'Cloud Solutions' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3v-6" />}
                    {selectedService === 'DevOps' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />}
                    {selectedService === 'Cybersecurity' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />}
                    {selectedService === 'Digital Transformation' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />}
                    {selectedService === 'Data Intelligence' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />}
                    {selectedService === 'Managed Services' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />}
                    {selectedService === 'IT Governance' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zM7 20H4v-2a6 6 0 0112 0v2H7z" />}
                    {selectedService === 'Training' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C6.228 6.228 2 10.228 2 15s4.228 8.772 10 8.772c5.771 0 10-3.956 10-8.772S17.771 6.253 12 6.253z" />}
                    {selectedService === 'Technology Supply' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2h-6a2 2 0 00-2 2v4a2 2 0 002 2z" />}
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-background mb-1">
                  {serviceDetails[selectedService]?.title}
                </h2>
                <p className="text-sm text-secondary">
                  {serviceDetails[selectedService]?.description}
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-background mb-3">Key Services:</h3>
                <ul className="space-y-2">
                  {serviceDetails[selectedService]?.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-primary/20 mt-0.5 shrink-0">
                        <svg className="h-3 w-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                        </svg>
                      </span>
                      <span className="text-sm text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setSelectedService(null)}
                className="mt-6 w-full btn-orange text-sm"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
