import { useState } from 'react';
import { Briefcase, Cloud, Users, Cpu, Shield, Building2, Printer, Zap, X } from 'lucide-react';

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState(null);

  const serviceDetails = {
    'Business Solutions': {
      title: 'Business Solutions',
      description: 'Comprehensive business software solutions tailored to your organization\'s needs.',
      features: [
        'Enterprise Resource Planning (ERP)',
        'Customer Relationship Management (CRM)',
        'Business Intelligence & Analytics',
        'Workflow Automation',
        'Custom Business Applications'
      ]
    },
    'Cloud Solutions': {
      title: 'Cloud Solutions',
      description: 'Scalable and secure cloud infrastructure and services for modern businesses.',
      features: [
        'Cloud Migration Services',
        'Infrastructure as a Service (IaaS)',
        'Platform as a Service (PaaS)',
        'Cloud Storage & Backup',
        'Cloud Security & Compliance'
      ]
    },
    'Consulting & Professional Services': {
      title: 'Consulting & Professional Services',
      description: 'Expert IT consulting to guide your digital transformation journey.',
      features: [
        'Strategic IT Planning',
        'Digital Transformation Consulting',
        'Technology Assessment',
        'Business Process Optimization',
        'Implementation Support'
      ]
    },
    'Hardware Services': {
      title: 'Hardware Services',
      description: 'Comprehensive hardware solutions and support services.',
      features: [
        'Hardware Procurement',
        'System Integration',
        'Network Infrastructure Setup',
        'Maintenance & Support',
        'Hardware Upgrades & Replacements'
      ]
    },
    'IT Security Solutions': {
      title: 'IT Security Solutions',
      description: 'Advanced security solutions to protect your business from cyber threats.',
      features: [
        'Network Security',
        'Data Protection & Encryption',
        'Vulnerability Assessment',
        'Security Compliance Management',
        '24/7 Security Monitoring'
      ]
    },
    'Outsourcing Services': {
      title: 'Outsourcing Services',
      description: 'Dedicated outsourcing services to optimize your operations.',
      features: [
        'IT Operations Management',
        'Help Desk & Support Services',
        'Application Management',
        'Infrastructure Management',
        'Staff Augmentation'
      ]
    },
    'Printing Solutions': {
      title: 'Printing Solutions',
      description: 'Managed printing services and solutions for your enterprise.',
      features: [
        'Managed Print Services',
        'Document Management',
        'Printing Infrastructure Setup',
        'Consumables Management',
        'Print Security Solutions'
      ]
    },
    'Deployment & Integration': {
      title: 'Deployment & Integration',
      description: 'Seamless deployment and integration of your technology solutions.',
      features: [
        'System Deployment',
        'Software Installation & Configuration',
        'API Integration',
        'Legacy System Integration',
        'Post-Deployment Support'
      ]
    }
  };

  const services = [
    { name: 'Business Solutions', icon: Briefcase },
    { name: 'Cloud Solutions', icon: Cloud },
    { name: 'Consulting & Professional Services', icon: Users },
    { name: 'Hardware Services', icon: Cpu },
    { name: 'IT Security Solutions', icon: Shield },
    { name: 'Outsourcing Services', icon: Building2 },
    { name: 'Printing Solutions', icon: Printer },
    { name: 'Deployment & Integration', icon: Zap }
  ];

  return (
    <section id="services" className="py-16 bg-white text-background">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <h2 className="text-4xl font-bold mb-4 text-primary">Our Services</h2>
          <p className="text-base leading-relaxed text-secondary mb-3">
            Here we want to express our gratitude to our clients for the trust they have placed in us. Since 1996, over one thousand Major Egyptian and international companies became our clients.
          </p>
          <p className="text-base leading-relaxed text-secondary">
            We have proven our IT expertise and experience in a number of industries as well as providing IT consulting services on a number of topics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map(({ name, icon: Icon }) => (
            <div 
              key={name} 
              className="p-5 bg-white rounded-lg border border-primary/10 hover:border-primary transition-all duration-300 cursor-pointer"
              style={{
                boxShadow: 'none'
              }}
              onClick={() => setSelectedService(name)}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 15px #F36B2B, 0 0 30px rgba(243, 107, 43, 0.2), inset 0 0 15px rgba(243, 107, 43, 0.08)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <Icon className="w-8 h-8 mb-3" style={{ color: '#0f1b2d' }} />
              <h3 className="text-sm font-bold text-primary">{name}</h3>
            </div>
          ))}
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
              className="absolute top-6 right-6 p-2 hover:bg-primary/10 rounded-lg transition-colors z-10"
            >
              <X className="w-6 h-6 text-background" />
            </button>

            {/* Modal Body */}
            <div className="p-8">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-lg bg-primary/10 mb-4">
                  <svg className="h-7 w-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {selectedService === 'Business Solutions' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />}
                    {selectedService === 'Cloud Solutions' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3v-6" />}
                    {selectedService === 'Consulting & Professional Services' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zM7 20H4v-2a6 6 0 0112 0v2H7z" />}
                    {selectedService === 'Hardware Services' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />}
                    {selectedService === 'IT Security Solutions' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />}
                    {selectedService === 'Outsourcing Services' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />}
                    {selectedService === 'Printing Solutions' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2h-6a2 2 0 00-2 2v4a2 2 0 002 2z" />}
                    {selectedService === 'Deployment & Integration' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />}
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-background mb-2">
                  {serviceDetails[selectedService].title}
                </h2>
                <p className="text-base text-secondary">
                  {serviceDetails[selectedService].description}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-background mb-4">Key Features:</h3>
                <ul className="space-y-3">
                  {serviceDetails[selectedService].features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-primary/20 mt-0.5 flex-shrink-0">
                        <svg className="h-3 w-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                        </svg>
                      </span>
                      <span className="text-base text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setSelectedService(null)}
                className="mt-8 w-full btn-orange"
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
