import { useState } from 'react'
import { ArrowLeft, ArrowRight, Users, Clock, TrendingUp, Target, CheckCircle, ExternalLink, Calendar, Award } from 'lucide-react'

const CaseStudiesPage = ({ onBack }) => {
  const [selectedCase, setSelectedCase] = useState(null)

  const caseStudies = [
    {
      id: 1,
      title: "Workforce Management Solution",
      client: "Enterprise Security Company",
      category: "Enterprise SaaS",
      year: "2023",
      duration: "8 months",
      teamSize: "5 developers",
      headerGradient: "from-blue-600 via-purple-600 to-blue-800",
      icon: Users,
      description: "Comprehensive workforce management solution for security companies with real-time tracking and automated scheduling.",
      challenge: "The client needed a sophisticated CRM platform tailored to the security industry with complex workforce management requirements including duty scheduling, incident reporting, and geo-fencing capabilities.",
      solution: "We developed a comprehensive workforce management solution with granular access controls, real-time employee tracking, automated scheduling, and advanced reporting capabilities.",
      results: [
        { metric: "+45%", label: "Operational Efficiency", icon: TrendingUp, color: "text-green-600" },
        { metric: "-60%", label: "Response Time", icon: Clock, color: "text-blue-600" },
        { metric: "4.8/5", label: "User Satisfaction", icon: Award, color: "text-yellow-600" },
        { metric: "30%", label: "Cost Reduction", icon: Target, color: "text-purple-600" }
      ],
      technologies: {
        frontend: ["React", "TypeScript", "Material-UI"],
        backend: ["Node.js", "Express", "GraphQL"],
        database: ["PostgreSQL", "Redis"],
        infrastructure: ["AWS", "Docker", "Kubernetes"],
        other: ["Stripe", "Twilio", "Google Maps API"]
      },
      features: [
        "Granular role-based access control",
        "Real-time GPS tracking and geo-fencing", 
        "Automated duty scheduling and shift management",
        "Incident reporting with photo/video uploads",
        "Advanced analytics and reporting dashboard",
        "Mobile app for field workers",
        "Integration with payroll systems",
        "Compliance monitoring and alerts"
      ],
      testimonial: {
        quote: "Quotient Labs transformed our operations completely. The platform handles our complex scheduling needs perfectly and our efficiency has increased by 45%.",
        author: "Sarah Johnson",
        role: "Operations Director"
      }
    },
    {
      id: 2,
      title: "PayFor - Buy Now Pay Later Platform",
      client: "PayFor (www.payfor.pk)",
      category: "Fintech Innovation",
      year: "2022",
      duration: "6 months",
      teamSize: "4 developers",
      headerGradient: "from-green-500 via-teal-500 to-cyan-600",
      icon: TrendingUp,
      description: "Create a comprehensive BNPL solution that seamlessly integrates with Shopify and other e-commerce platforms while ensuring...",
      challenge: "Building a secure, scalable Buy Now Pay Later platform that integrates seamlessly with multiple e-commerce platforms while maintaining PCI compliance and real-time risk assessment.",
      solution: "We developed a comprehensive BNPL platform with advanced risk assessment algorithms, seamless Shopify integration, automated payment processing, and comprehensive merchant and consumer dashboards.",
      results: [
        { metric: "200+", label: "Merchant Adoption", icon: Users, color: "text-green-600" },
        { metric: "$2M+", label: "Transaction Volume", icon: TrendingUp, color: "text-blue-600" },
        { metric: "99.9%", label: "Uptime", icon: Target, color: "text-purple-600" },
        { metric: "4.9/5", label: "Merchant Rating", icon: Award, color: "text-yellow-600" }
      ],
      technologies: {
        frontend: ["React", "Next.js", "Tailwind CSS"],
        backend: ["Node.js", "Express", "Stripe API"],
        database: ["MongoDB", "Redis"],
        infrastructure: ["AWS", "Vercel", "CloudFlare"],
        other: ["Shopify API", "Ant Design", "Chart.js"]
      },
      features: [
        "Seamless Shopify and WooCommerce integration",
        "Real-time credit assessment and approval",
        "Automated payment processing and reminders",
        "Comprehensive merchant dashboard",
        "Consumer mobile app with payment tracking",
        "Advanced fraud detection and prevention",
        "Multi-currency support",
        "Detailed analytics and reporting"
      ],
      testimonial: {
        quote: "The BNPL platform exceeded our expectations. The integration was seamless and we've processed over $2M in transactions with zero downtime.",
        author: "Ahmed Khan",
        role: "CEO, PayFor"
      }
    },
    {
      id: 3,
      title: "Amazing Athletes Platform",
      client: "Amazing Athletes (www.amazingathletes.com)",
      category: "Business Management",
      year: "2023",
      duration: "4 months", 
      teamSize: "3 developers",
      headerGradient: "from-orange-500 via-red-500 to-pink-600",
      icon: Target,
      description: "Modernize and enhance an existing sports program management platform to improve operational efficiency and introduce new...",
      challenge: "Modernizing a legacy sports program management system to improve operational efficiency, enhance user experience, and add new features for better program management and parent engagement.",
      solution: "We redesigned and rebuilt the platform with modern technologies, improved user interface, automated scheduling systems, enhanced communication tools, and comprehensive reporting capabilities.",
      results: [
        { metric: "+60%", label: "User Engagement", icon: Users, color: "text-green-600" },
        { metric: "-40%", label: "Admin Time", icon: Clock, color: "text-blue-600" },
        { metric: "95%", label: "Parent Satisfaction", icon: Award, color: "text-yellow-600" },
        { metric: "+25%", label: "Revenue Growth", icon: TrendingUp, color: "text-purple-600" }
      ],
      technologies: {
        frontend: ["React", "Redux", "Bootstrap"],
        backend: ["Node.js", "Express", "REST API"],
        database: ["MySQL", "MongoDB"],
        infrastructure: ["AWS", "Docker"],
        other: ["Stripe", "SendGrid", "Twilio"]
      },
      features: [
        "Automated class scheduling and management",
        "Parent portal with real-time updates",
        "Instructor mobile app for attendance",
        "Automated billing and payment processing",
        "Progress tracking and reporting",
        "Communication system for parents and instructors",
        "Equipment and facility management",
        "Performance analytics dashboard"
      ],
      testimonial: {
        quote: "The new platform has revolutionized how we manage our programs. Parents love the real-time updates and our admin time has been cut by 40%.",
        author: "Mike Rodriguez",
        role: "Program Director"
      }
    }
  ]

  const CaseStudyCard = ({ caseStudy, onClick }) => (
    <div 
      className="case-study-card cursor-pointer fade-in"
      onClick={() => onClick(caseStudy)}
    >
      <div className={`case-study-header bg-gradient-to-br ${caseStudy.headerGradient} relative overflow-hidden`}>
        {/* Floating Elements */}
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        
        <div className="relative z-10 p-8 text-white">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mb-4 pulse-animation">
            <caseStudy.icon className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold mb-2">{caseStudy.category}</h3>
          <p className="text-white text-opacity-90">{caseStudy.client}</p>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{caseStudy.title}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{caseStudy.description}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          {caseStudy.results.slice(0, 2).map((result, idx) => (
            <div key={idx} className="text-center">
              <div className={`text-2xl font-bold ${result.color} mb-1`}>{result.metric}</div>
              <div className="text-sm text-gray-600">{result.label}</div>
            </div>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {caseStudy.year}
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {caseStudy.duration}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            {caseStudy.teamSize}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {Object.values(caseStudy.technologies).flat().slice(0, 4).map((tech, idx) => (
            <span key={idx} className="tech-tag">{tech}</span>
          ))}
          <span className="tech-tag">+{Object.values(caseStudy.technologies).flat().length - 4} more</span>
        </div>
        
        <button className="w-full btn-primary flex items-center justify-center gap-2 group">
          View Case Study
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  )

  const CaseStudyDetail = ({ caseStudy, onClose }) => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`bg-gradient-to-br ${caseStudy.headerGradient} relative overflow-hidden`}>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        
        <div className="container mx-auto px-6 py-16 relative z-10">
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-200 mb-8 flex items-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Case Studies
          </button>
          
          <div className="max-w-4xl">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mb-6 pulse-animation">
              <caseStudy.icon className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-5xl font-bold text-white mb-4">{caseStudy.title}</h1>
            <p className="text-xl text-white text-opacity-90 mb-8">{caseStudy.category}</p>
            
            <div className="grid md:grid-cols-4 gap-6 text-white">
              <div>
                <div className="text-2xl font-bold mb-1">{caseStudy.year}</div>
                <div className="text-white text-opacity-75">Year</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">{caseStudy.duration}</div>
                <div className="text-white text-opacity-75">Duration</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">{caseStudy.teamSize}</div>
                <div className="text-white text-opacity-75">Team Size</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-1">{caseStudy.client}</div>
                <div className="text-white text-opacity-75">Client</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Challenge */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                  <Target className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">The Challenge</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">{caseStudy.challenge}</p>
            </div>

            {/* Solution */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Solution</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">{caseStudy.solution}</p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-4">⭐ Key Features Delivered:</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {caseStudy.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">🛠️ Technology Stack</h2>
              <div className="space-y-6">
                {Object.entries(caseStudy.technologies).map(([category, techs]) => (
                  <div key={category}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 capitalize">{category.replace('_', ' ')}</h3>
                    <div className="flex flex-wrap gap-2">
                      {techs.map((tech, idx) => (
                        <span key={idx} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-200">
              <div className="text-center">
                <div className="text-2xl text-blue-600 mb-4">"</div>
                <p className="text-lg text-gray-700 italic mb-6 leading-relaxed">
                  {caseStudy.testimonial.quote}
                </p>
                <div className="border-t border-blue-200 pt-4">
                  <div className="font-bold text-gray-900">{caseStudy.testimonial.author}</div>
                  <div className="text-blue-600">{caseStudy.testimonial.role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">📊 Project Results</h3>
              
              <div className="space-y-6">
                {caseStudy.results.map((result, idx) => (
                  <div key={idx} className="text-center p-4 bg-gray-50 rounded-xl">
                    <result.icon className={`w-8 h-8 mx-auto mb-2 ${result.color}`} />
                    <div className={`text-3xl font-bold mb-1 ${result.color}`}>{result.metric}</div>
                    <div className="text-sm text-gray-600">{result.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t">
                <h4 className="font-semibold text-gray-900 mb-4">🚀 Interested in Similar Project?</h4>
                <p className="text-gray-600 text-sm mb-4">
                  We'd love to discuss how we can help you build something amazing for your business.
                </p>
                <button className="w-full btn-primary flex items-center justify-center gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Start Your Project
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (selectedCase) {
    return <CaseStudyDetail caseStudy={selectedCase} onClose={() => setSelectedCase(null)} />
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <button 
            onClick={onBack}
            className="flex items-center text-blue-600 hover:text-blue-700 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Homepage
          </button>
          
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              ⭐ Success Stories & Case Studies
            </div>
            
            <h1 className="text-5xl font-bold text-gray-900 mb-6 fade-in">
              Our Success Stories
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed fade-in fade-in-delay-1">
              Discover how we've partnered with forward-thinking organizations to deliver transformative technology solutions that drive measurable business outcomes and competitive advantages.
            </p>
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {caseStudies.map((caseStudy, index) => (
            <CaseStudyCard 
              key={caseStudy.id} 
              caseStudy={caseStudy} 
              onClick={setSelectedCase}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Success Story?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with cutting-edge technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold flex items-center gap-3 transition-all hover:transform hover:-translate-y-1">
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-bold transition-all hover:transform hover:-translate-y-1">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CaseStudiesPage

