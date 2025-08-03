import { 
  Code, 
  Smartphone, 
  Cloud, 
  Brain, 
  ArrowRight, 
  CheckCircle, 
  Settings,
  Database,
  Shield,
  Zap,
  Globe,
  BarChart3,
  Cpu,
  Layers,
  Search,
  MessageSquare,
  Eye,
  Workflow
} from 'lucide-react'
import { Link } from 'react-router-dom'

function ServicesPage() {
  const mainServices = [
    {
      icon: Code,
      title: "Enterprise Web Solutions",
      subtitle: "Scalable web applications built for growth",
      description: "Custom web applications designed to handle enterprise-scale operations with modern architecture, security, and performance optimization.",
      features: [
        "React & Next.js Development",
        "Microservices Architecture", 
        "Cloud-Native Deployment",
        "API Integration & Development",
        "Progressive Web Apps (PWA)",
        "SEO & Performance Optimization"
      ],
      technologies: ["React", "Next.js", "Node.js", "TypeScript", "GraphQL", "PostgreSQL", "AWS", "Docker"],
      pricing: "From $15,000",
      timeline: "8-16 weeks",
      gradient: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50"
    },
    {
      icon: Smartphone,
      title: "Cross-Platform Mobile Excellence",
      subtitle: "Native performance, cross-platform efficiency",
      description: "High-performance mobile applications that deliver native experiences across iOS and Android platforms with shared codebase efficiency.",
      features: [
        "React Native Development",
        "Native iOS & Android",
        "Offline-First Architecture",
        "Real-Time Synchronization",
        "Push Notifications",
        "App Store Optimization"
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Redux", "SQLite", "REST APIs"],
      pricing: "From $25,000",
      timeline: "12-20 weeks",
      gradient: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50"
    },
    {
      icon: Cloud,
      title: "SaaS Platform Engineering",
      subtitle: "Complete SaaS solutions from MVP to scale",
      description: "End-to-end SaaS platform development with multi-tenant architecture, subscription management, and enterprise-grade scalability.",
      features: [
        "Multi-Tenant Architecture",
        "Subscription & Billing Systems",
        "Advanced Analytics Dashboard",
        "Role-Based Access Control",
        "API Management",
        "Automated Scaling"
      ],
      technologies: ["React", "Node.js", "Stripe", "MongoDB", "Redis", "Kafka", "Kubernetes", "AWS"],
      pricing: "From $50,000",
      timeline: "16-24 weeks",
      gradient: "from-green-500 to-teal-500",
      bgColor: "bg-green-50"
    },
    {
      icon: Brain,
      title: "AI & Intelligent Automation",
      subtitle: "Harness the power of artificial intelligence",
      description: "Custom AI solutions including machine learning models, natural language processing, and intelligent automation systems for business optimization.",
      features: [
        "Machine Learning Models",
        "Natural Language Processing",
        "Computer Vision Solutions",
        "Predictive Analytics",
        "Intelligent Chatbots",
        "Process Automation"
      ],
      technologies: ["Python", "TensorFlow", "OpenAI API", "LangChain", "Pandas", "scikit-learn", "Docker", "MLflow"],
      pricing: "From $30,000",
      timeline: "10-18 weeks",
      gradient: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50"
    }
  ]

  const additionalServices = [
    {
      icon: Globe,
      title: "E-commerce Platforms",
      description: "Complete e-commerce solutions with payment processing, inventory management, and analytics.",
      features: ["Shopify Integration", "Payment Gateways", "Inventory Management", "Analytics Dashboard"],
      pricing: "From $20,000"
    },
    {
      icon: Database,
      title: "Custom Software Development",
      description: "Tailored software solutions designed specifically for your unique business requirements.",
      features: ["Custom Architecture", "Legacy System Integration", "Database Design", "API Development"],
      pricing: "From $40,000"
    },
    {
      icon: Shield,
      title: "DevOps & Cloud Infrastructure",
      description: "Scalable cloud infrastructure setup with automated deployment and monitoring systems.",
      features: ["AWS/Azure Setup", "CI/CD Pipelines", "Monitoring & Logging", "Security Implementation"],
      pricing: "From $10,000"
    },
    {
      icon: Search,
      title: "SEO & Digital Optimization",
      description: "Technical SEO implementation and performance optimization for maximum visibility.",
      features: ["Technical SEO Audit", "Performance Optimization", "Core Web Vitals", "Analytics Setup"],
      pricing: "From $5,000"
    }
  ]

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "We start with a comprehensive analysis of your requirements, goals, and technical constraints to create a detailed project roadmap.",
      icon: Search
    },
    {
      step: "02", 
      title: "Design & Architecture",
      description: "Our team designs the system architecture and user experience, ensuring scalability, security, and optimal performance.",
      icon: Layers
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Agile development with continuous testing, regular updates, and iterative improvements based on your feedback.",
      icon: Code
    },
    {
      step: "04",
      title: "Deployment & Support",
      description: "Seamless deployment to production with ongoing support, monitoring, and maintenance to ensure optimal performance.",
      icon: Zap
    }
  ]

  const industries = [
    { name: "Healthcare", icon: "🏥", description: "HIPAA-compliant solutions for healthcare providers" },
    { name: "Finance", icon: "💰", description: "Secure financial applications and fintech solutions" },
    { name: "E-commerce", icon: "🛒", description: "Scalable online retail and marketplace platforms" },
    { name: "Education", icon: "🎓", description: "Learning management systems and educational tools" },
    { name: "Manufacturing", icon: "🏭", description: "Industrial automation and supply chain solutions" },
    { name: "Real Estate", icon: "🏠", description: "Property management and real estate platforms" }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-30"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 fade-in">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed fade-in-delay-1">
              Comprehensive technology solutions designed to accelerate your business growth. From web applications to AI automation, we deliver results that matter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-delay-2">
              <Link to="/quote" className="btn-primary inline-flex items-center justify-center">
                Get Project Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/booking" className="btn-secondary inline-flex items-center justify-center">
                Book Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Core Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our flagship services designed to transform your business with cutting-edge technology solutions.
            </p>
          </div>
          
          <div className="space-y-20">
            {mainServices.map((service, index) => (
              <div key={index} className={`fade-in-delay-${index + 1}`}>
                <div className={`rounded-3xl p-8 ${service.bgColor}`}>
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                        <service.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-bold mb-3 text-gray-900">{service.title}</h3>
                      <p className="text-lg text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <div>
                          <div className="text-sm font-semibold text-gray-500 mb-2">PRICING</div>
                          <div className="text-2xl font-bold text-gray-900">{service.pricing}</div>
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-500 mb-2">TIMELINE</div>
                          <div className="text-2xl font-bold text-gray-900">{service.timeline}</div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Link to="/quote" className="btn-primary">
                          Get Quote
                        </Link>
                        <Link to="/booking" className="btn-secondary">
                          Learn More
                        </Link>
                      </div>
                    </div>
                    
                    <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                      <div className="bg-white rounded-2xl p-6 shadow-lg">
                        <h4 className="text-lg font-bold mb-4 text-gray-900">Key Features</h4>
                        <ul className="space-y-3 mb-6">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-gray-600">
                              <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        
                        <h4 className="text-lg font-bold mb-4 text-gray-900">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech, idx) => (
                            <span key={idx} className="tech-tag">{tech}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Additional Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complementary services to support your complete digital transformation journey.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className={`service-card fade-in-delay-${index + 1}`}>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-500">
                      <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="text-lg font-bold text-blue-600">{service.pricing}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery from concept to deployment.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className={`text-center fade-in-delay-${index + 1}`}>
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-2 border-blue-500 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized solutions tailored to meet the unique challenges of different industries.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className={`card text-center fade-in-delay-${index + 1}`}>
                <div className="text-4xl mb-4">{industry.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{industry.name}</h3>
                <p className="text-gray-600">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Technology Stack</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We use cutting-edge technologies and proven frameworks to deliver robust, scalable solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center fade-in">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Code className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Frontend</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div>React & Next.js</div>
                <div>TypeScript</div>
                <div>Tailwind CSS</div>
                <div>Material-UI</div>
              </div>
            </div>
            
            <div className="text-center fade-in-delay-1">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Database className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Backend</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Node.js & Express</div>
                <div>Python & Django</div>
                <div>GraphQL & REST</div>
                <div>Microservices</div>
              </div>
            </div>
            
            <div className="text-center fade-in-delay-2">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Mobile</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div>React Native</div>
                <div>Flutter</div>
                <div>iOS & Android</div>
                <div>PWA</div>
              </div>
            </div>
            
            <div className="text-center fade-in-delay-3">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Cloud className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Cloud & DevOps</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div>AWS & Azure</div>
                <div>Docker & Kubernetes</div>
                <div>CI/CD Pipelines</div>
                <div>Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss your project requirements and create a solution that drives real results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
                Book Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/quote" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center">
                Get Instant Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage

