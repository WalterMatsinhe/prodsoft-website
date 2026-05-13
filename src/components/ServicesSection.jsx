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
        <h2 className="text-4xl font-bold mb-8 text-primary text-center"><span className="text-background">Our</span> Services</h2>
          
          <div className="mt-16 pt-12 border-t border-primary/20">

          {/* Article One */}
          <div className="mb-12 max-w-8xl mx-auto">
            <div className="bg-background rounded-lg p-8 border border-primary">
              <h3 className="text-2xl font-bold text-white mb-6"><span className="text-primary">ARTICLE ONE –</span> Corporate Purpose</h3>
              
              <p className="text-base leading-relaxed text-white/70 mb-6">
                The Company's main purpose is to carry out activities in the areas of information technology, software engineering, digital transformation, technology and management consulting, automation, cybersecurity, training, and related services, including but not limited to the following:
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">a)</span>
                  <p className="text-base text-white/70">Design, development, licensing, configuration, customization, integration, implementation, maintenance, technical support, upgrading, commercialization, and assisted operation of software, applications, digital platforms, portals, enterprise systems, web and mobile systems, bulk SMS, USSD, APIs, middleware, databases, and technology solutions in general;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">b)</span>
                  <p className="text-base text-white/70">Design, development, integration, and management of cloud-native architectures and scalable, secure, resilient, and highly available infrastructures, including public, private, hybrid, and multicloud environments such as AWS, Azure, GCP, or equivalent platforms;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">c)</span>
                  <p className="text-base text-white/70">Design, implementation, orchestration, operation, and optimization of microservices, containers, and container platforms, including Docker, Kubernetes, service meshes, and other solutions focused on scalability, resilience, and service independence;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">d)</span>
                  <p className="text-base text-white/70">Provision of DevOps, SRE, automation, and infrastructure-as-code services, including configuration management, automated provisioning, observability, continuous monitoring, automated remediation, release management, and optimization of development, testing, and production environments;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">e)</span>
                  <p className="text-base text-white/70">Design, implementation, and management of CI/CD pipelines for secure, repeatable, auditable, and high-speed delivery in development, staging, testing, and production environments;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">f)</span>
                  <p className="text-base text-white/70">Provision of information security, cybersecurity, application security (AppSec), and DevSecOps services, including SAST, DAST, SCA integration, policy-as-code, secrets management, hardening, runtime defense, vulnerability management, access control, IAM, MFA, DLP, SIEM, SOC, penetration testing, incident response, and digital resilience improvement;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">g)</span>
                  <p className="text-base text-white/70">Analysis, design, implementation, auditing, operation, and management of IT infrastructures, networks, servers, virtualization, data centers, storage, backup, disaster recovery, business continuity, and critical environments;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">h)</span>
                  <p className="text-base text-white/70">Consulting in digital transformation, institutional modernization, technological innovation, process automation, continuous improvement, operational optimization, digital governance, operating model design, domain registration, and maintenance;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">i)</span>
                  <p className="text-base text-white/70">Project management services, agile delivery, PMO, Scrum, Kanban, and other iterative methodologies, including team coordination, planning, reporting, change management, and alignment with business objectives;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">j)</span>
                  <p className="text-base text-white/70">Consulting in IT governance, corporate governance, data governance, compliance, internal audit, internal controls, risk management, business continuity, disaster recovery, fraud prevention, institutional strengthening, and organizational maturity assessment;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">k)</span>
                  <p className="text-base text-white/70">Consulting in business intelligence, data science, analytics, data warehousing, executive dashboards, institutional reporting, decision-support systems, performance monitoring, and operational intelligence;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">l)</span>
                  <p className="text-base text-white/70">Document management, records management, information lifecycle management, privacy, retention policies, archive digitization, and information compliance services;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">m)</span>
                  <p className="text-base text-white/70">Implementation and operation of customer support systems, help desk, service desk, ITSM, CRM, workflow, ticketing, contact centers, and service automation;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">n)</span>
                  <p className="text-base text-white/70">Outsourcing, managed services, technical assistance, preventive and corrective maintenance, assisted operation, and functional, application, and technology support;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">o)</span>
                  <p className="text-base text-white/70">Training, technical and executive capacity building, workshops, mentoring, coaching, knowledge transfer, and institutional development programs;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">p)</span>
                  <p className="text-base text-white/70">Promotion, organization, and facilitation of professional and institutional certifications, directly or through partnerships or agreements with accredited entities, where legally permitted;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">q)</span>
                  <p className="text-base text-white/70">Sale, resale, import, export, representation, distribution, installation, and support of software, hardware, IT equipment, telecom equipment, licenses, subscriptions, digital solutions, accessories, technological consumables, stationery services, printing, graphic design, and internet café services;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">r)</span>
                  <p className="text-base text-white/70">Commercial and technical representation of brands, manufacturers, developers, integrators, operators, certification entities, and local or foreign technology partners;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">s)</span>
                  <p className="text-base text-white/70">Installation, maintenance, and technical support of telecommunications equipment and satellite television reception systems;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">t)</span>
                  <p className="text-base text-white/70">Sale of recharges, subscriptions, and activation of satellite television services, including providers such as ZAP and DStv, including related commercial intermediation and collection services;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">u)</span>
                  <p className="text-base text-white/70">Participation in public or private projects in sectors such as public administration, social protection, finance, insurance, banking, health, education, telecommunications, energy, industry, logistics, extractive industries, and other economic sectors;</p>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-primary min-w-fit">v)</span>
                  <p className="text-base text-white/70">Any other complementary, accessory, subsidiary, or related activities legally permitted.</p>
                </div>
              </div>

              <div className="space-y-4 text-base text-white/70">
                <p>The Company may also engage in import, export, consignment, distribution, representation, commercialization, and intermediation of goods and services related to its corporate purpose.</p>
                <p>The Company may acquire interests in other companies, associate with other entities, establish consortiums, joint ventures, strategic partnerships, or other lawful forms of cooperation in Mozambique or abroad, where this supports its objectives.</p>
                <p>The Company may also undertake any other activities permitted by law and approved by the shareholders, subject to obtaining required authorizations or licenses.</p>
              </div>
            </div>
          </div>

          {/* Article TWO */}
          <div className="mb-12 max-w-8xl mx-auto">
            <div className="bg-background rounded-lg p-8 border-3 border-primary">
              <h3 className="text-2xl font-bold text-white mb-6"><span className="text-primary">ARTICLE TWO –</span> Share Capital</h3>
              
              <p className="text-base leading-relaxed text-white/70 mb-6">
                The share capital, fully subscribed in cash by the shareholders, is <span className="font-bold text-primary">500,000 MT (five hundred thousand Meticais)</span>, divided as follows:
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-lg p-6 border-2 border-primary">
                  <p className="text-base font-semibold text-background mb-2">a) LIDIA ARTUR MUNGUAMBE</p>
                  <p className="text-base text-white/70">250,000 MT, representing <span className="font-bold text-primary">50%</span> of the share capital</p>
                </div>
                <div className="bg-white rounded-lg p-6 border-2 border-primary">
                  <p className="text-base font-semibold text-background mb-2">b) SARMENTO JOAO MATSINHE</p>
                  <p className="text-base text-white/70">250,000 MT, representing <span className="font-bold text-primary">50%</span> of the share capital</p>
                </div>
              </div>

              <div className="space-y-4 text-base text-white/70">
                <p>The share capital may be increased or reduced by resolution of the shareholders in accordance with the law.</p>
                <p>Unless otherwise resolved under the law and these Articles, shareholders have pre-emptive rights in capital increases in proportion to their holdings.</p>
              </div>
            </div>
          </div>

          {/* Article Three */}
          <div className="mb-12 max-w-8xl mx-auto">
            <div className="bg-background rounded-lg p-8 border-3 border-primary">
              <h3 className="text-2xl font-bold text-white mb-6"><span className="text-primary">ARTICLE THREE –</span> Division, Transfer, Assignment, and Encumbrance of Shares</h3>
              
              <div className="space-y-4 text-base text-white/70">
                <p>The total or partial transfer of shares between shareholders is free, except where mandatory law provides otherwise.</p>
                <p>Transfer of shares to third parties outside the Company requires prior approval of the general meeting.</p>
                <p>In the event of transfer to third parties, shareholders have pre-emptive rights in proportion to their holdings, unless expressly waived.</p>
                <p>A shareholder wishing to transfer shares must notify the Company and the other shareholders in writing, stating the proposed buyer, price, and conditions.</p>
                <p>The other shareholders must exercise their pre-emptive rights within the applicable legal period or within the period stated in the notice.</p>
                <p>Any pledge, guarantee, charge, or encumbrance over shares also requires prior approval of the general meeting, unless otherwise provided by law.</p>
              </div>
            </div>
          </div>

          {/* Article FOUR */}
          <div className="mb-12 max-w-8xl mx-auto">
            <div className="bg-background rounded-lg p-8 border-3 border-primary">
              <h3 className="text-2xl font-bold text-white mb-6"><span className="text-primary">ARTICLE FOUR –</span> Additional Contributions, Ancillary Contributions, and Shareholder Loans</h3>
              
              <div className="space-y-4 text-base text-white/70">
                <p>Additional capital contributions are not mandatory unless expressly approved by the shareholders according to law.</p>
                <p>Shareholders may grant loans to the Company under terms agreed in the general meeting or separate document.</p>
                <p>Additional ancillary contributions, whether paid or unpaid, may also be agreed, provided they are approved by shareholder resolution and legally permitted.</p>
              </div>
            </div>
          </div>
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
