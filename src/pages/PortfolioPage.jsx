import { 
  ExternalLink, 
  Github, 
  ArrowRight, 
  Users, 
  TrendingUp, 
  Clock, 
  Award,
  CheckCircle,
  BarChart3,
  Smartphone,
  Globe,
  Brain,
  Database,
  Shield
} from 'lucide-react'
import { Link } from 'react-router-dom'

function PortfolioPage() {
  const featuredProjects = [
    {
      id: 1,
      title: "TaskFlow Enterprise",
      subtitle: "Workforce Management Solution",
      description: "A comprehensive workforce management platform designed for a leading enterprise security company. The solution streamlines employee scheduling, task assignment, and performance tracking across multiple locations.",
      category: "Enterprise",
      industry: "Security Services",
      duration: "4 months",
      teamSize: "3 developers",
      client: "Enterprise Security Company",
      challenge: "The client needed to manage 500+ security personnel across 50+ locations with complex scheduling requirements, compliance tracking, and real-time communication needs.",
      solution: "We developed a cloud-based platform with role-based access control, automated scheduling algorithms, mobile apps for field workers, and comprehensive reporting dashboards.",
      results: [
        { metric: "300%", description: "Increase in operational efficiency" },
        { metric: "85%", description: "Reduction in scheduling conflicts" },
        { metric: "10,000+", description: "Active users across the platform" },
        { metric: "99.9%", description: "System uptime achieved" }
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Redis", "Socket.io", "Material-UI", "Docker"],
      features: [
        "Real-time scheduling and task management",
        "Mobile apps for iOS and Android",
        "Automated compliance reporting",
        "GPS tracking and geofencing",
        "Advanced analytics dashboard",
        "Multi-tenant architecture"
      ],
      images: ["/api/placeholder/600/400", "/api/placeholder/600/400"],
      testimonial: {
        quote: "TaskFlow transformed our operations completely. We've seen unprecedented efficiency gains and our managers now have real-time visibility into all operations.",
        author: "Sarah Johnson",
        role: "Operations Director"
      },
      gradient: "from-blue-600 to-purple-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      title: "PayFor BNPL Platform",
      subtitle: "Buy Now Pay Later Solution",
      description: "A comprehensive Buy Now Pay Later (BNPL) platform that enables merchants to offer flexible payment options to customers while managing risk and ensuring compliance with financial regulations.",
      category: "FinTech",
      industry: "Financial Services",
      duration: "6 months",
      teamSize: "4 developers",
      client: "PayFor Financial Services",
      challenge: "Creating a secure, scalable BNPL platform that could handle high transaction volumes while maintaining strict compliance with financial regulations and providing seamless user experience.",
      solution: "We built a microservices-based platform with advanced risk assessment algorithms, real-time payment processing, merchant integration APIs, and comprehensive admin dashboards.",
      results: [
        { metric: "$2M+", description: "Transaction volume processed monthly" },
        { metric: "50K+", description: "Active users on the platform" },
        { metric: "200+", description: "Integrated merchant partners" },
        { metric: "98%", description: "Customer satisfaction rate" }
      ],
      technologies: ["Next.js", "Python", "Django", "PostgreSQL", "Stripe", "AWS", "Redis", "Kafka", "TailwindCSS"],
      features: [
        "Advanced risk assessment engine",
        "Real-time payment processing",
        "Merchant integration APIs",
        "Customer mobile application",
        "Admin dashboard and analytics",
        "Automated compliance reporting"
      ],
      images: ["/api/placeholder/600/400", "/api/placeholder/600/400"],
      testimonial: {
        quote: "The platform exceeded our expectations. The risk management features and seamless integration capabilities have made us a leader in the BNPL space.",
        author: "Michael Chen",
        role: "CTO, PayFor Financial"
      },
      gradient: "from-green-600 to-teal-600",
      bgColor: "bg-green-50"
    },
    {
      id: 3,
      title: "HealthTracker Pro",
      subtitle: "AI-Powered Health Monitoring",
      description: "An intelligent health monitoring application that uses AI to analyze user health data, provide personalized recommendations, and connect users with healthcare professionals.",
      category: "Healthcare",
      industry: "Digital Health",
      duration: "5 months",
      teamSize: "3 developers",
      client: "HealthTech Innovations",
      challenge: "Developing a HIPAA-compliant health monitoring solution that could process complex health data, provide accurate AI-driven insights, and maintain the highest security standards.",
      solution: "We created a comprehensive health platform with AI-powered analytics, secure data handling, telemedicine integration, and personalized health recommendations.",
      results: [
        { metric: "50K+", description: "Active users tracking health daily" },
        { metric: "92%", description: "User engagement rate" },
        { metric: "40%", description: "Improvement in health outcomes" },
        { metric: "4.8/5", description: "App store rating" }
      ],
      technologies: ["React Native", "Python", "TensorFlow", "Firebase", "MongoDB", "AWS", "Socket.io", "Stripe"],
      features: [
        "AI-powered health insights",
        "Wearable device integration",
        "Telemedicine consultations",
        "Personalized health plans",
        "Social health challenges",
        "HIPAA-compliant data handling"
      ],
      images: ["/api/placeholder/600/400", "/api/placeholder/600/400"],
      testimonial: {
        quote: "HealthTracker Pro has revolutionized how our users engage with their health. The AI recommendations are incredibly accurate and actionable.",
        author: "Dr. Emma Rodriguez",
        role: "Chief Medical Officer"
      },
      gradient: "from-pink-600 to-rose-600",
      bgColor: "bg-pink-50"
    }
  ]

  const projectStats = [
    { number: "500+", label: "Projects Completed", icon: Award },
    { number: "150+", label: "Happy Clients", icon: Users },
    { number: "99%", label: "Success Rate", icon: TrendingUp },
    { number: "5+", label: "Years Experience", icon: Clock }
  ]

  const technologies = [
    { name: "React & Next.js", category: "Frontend", icon: Globe, count: "200+" },
    { name: "Node.js & Python", category: "Backend", icon: Database, count: "180+" },
    { name: "React Native", category: "Mobile", icon: Smartphone, count: "120+" },
    { name: "AI & ML", category: "Intelligence", icon: Brain, count: "80+" },
    { name: "AWS & Cloud", category: "Infrastructure", icon: Shield, count: "150+" },
    { name: "Analytics", category: "Data", icon: BarChart3, count: "100+" }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-30"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 fade-in">
              Our <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed fade-in-delay-1">
              Explore our successful projects and see how we've helped businesses transform their operations with innovative technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-delay-2">
              <Link to="/quote" className="btn-primary inline-flex items-center justify-center">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/booking" className="btn-secondary inline-flex items-center justify-center">
                Discuss Your Ideas
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {projectStats.map((stat, index) => (
              <div key={index} className={`text-center fade-in-delay-${index + 1}`}>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Detailed case studies showcasing our expertise across different industries and technologies.
            </p>
          </div>

          <div className="space-y-20">
            {featuredProjects.map((project, index) => (
              <div key={project.id} className={`fade-in-delay-${index + 1}`}>
                <div className={`rounded-3xl overflow-hidden shadow-2xl ${project.bgColor}`}>
                  {/* Project Header */}
                  <div className={`relative h-64 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                    <div className="absolute inset-0 bg-dots opacity-20"></div>
                    <div className="floating-element"></div>
                    <div className="floating-element"></div>
                    <div className="floating-element"></div>
                    <div className="relative z-10 p-8 h-full flex items-center">
                      <div className="text-white">
                        <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
                          {project.category}
                        </div>
                        <h3 className="text-4xl font-bold mb-2">{project.title}</h3>
                        <p className="text-xl opacity-90">{project.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                      {/* Main Content */}
                      <div className="lg:col-span-2">
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                        
                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                          <div>
                            <h4 className="text-lg font-bold mb-3 text-gray-900">Challenge</h4>
                            <p className="text-gray-600 leading-relaxed">{project.challenge}</p>
                          </div>
                          <div>
                            <h4 className="text-lg font-bold mb-3 text-gray-900">Solution</h4>
                            <p className="text-gray-600 leading-relaxed">{project.solution}</p>
                          </div>
                        </div>

                        <div className="mb-8">
                          <h4 className="text-lg font-bold mb-4 text-gray-900">Key Features</h4>
                          <div className="grid md:grid-cols-2 gap-3">
                            {project.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center text-gray-600">
                                <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mb-8">
                          <h4 className="text-lg font-bold mb-4 text-gray-900">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, idx) => (
                              <span key={idx} className="tech-tag">{tech}</span>
                            ))}
                          </div>
                        </div>

                        {/* Testimonial */}
                        <div className="bg-white rounded-2xl p-6 shadow-lg">
                          <p className="text-gray-600 italic mb-4">"{project.testimonial.quote}"</p>
                          <div>
                            <div className="font-bold text-gray-900">{project.testimonial.author}</div>
                            <div className="text-sm text-gray-500">{project.testimonial.role}</div>
                          </div>
                        </div>
                      </div>

                      {/* Sidebar */}
                      <div className="space-y-6">
                        {/* Project Info */}
                        <div className="bg-white rounded-2xl p-6 shadow-lg">
                          <h4 className="text-lg font-bold mb-4 text-gray-900">Project Details</h4>
                          <div className="space-y-3">
                            <div>
                              <div className="text-sm font-semibold text-gray-500">Industry</div>
                              <div className="text-gray-900">{project.industry}</div>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-500">Duration</div>
                              <div className="text-gray-900">{project.duration}</div>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-500">Team Size</div>
                              <div className="text-gray-900">{project.teamSize}</div>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-500">Client</div>
                              <div className="text-gray-900">{project.client}</div>
                            </div>
                          </div>
                        </div>

                        {/* Results */}
                        <div className="bg-white rounded-2xl p-6 shadow-lg">
                          <h4 className="text-lg font-bold mb-4 text-gray-900">Results Achieved</h4>
                          <div className="space-y-4">
                            {project.results.map((result, idx) => (
                              <div key={idx} className="text-center">
                                <div className="text-2xl font-bold text-green-600 mb-1">{result.metric}</div>
                                <div className="text-sm text-gray-600">{result.description}</div>
                              </div>
                            ))}
                          </div>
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

      {/* Technologies Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Technologies We Master</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our expertise spans across modern technologies and frameworks, enabling us to deliver cutting-edge solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <div key={index} className={`card text-center fade-in-delay-${index + 1}`}>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <tech.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{tech.name}</h3>
                <p className="text-gray-600 mb-3">{tech.category}</p>
                <div className="text-2xl font-bold text-blue-600">{tech.count}</div>
                <div className="text-sm text-gray-500">Projects</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">How We Deliver Success</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven methodology ensures consistent results across all projects, regardless of size or complexity.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center fade-in">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-lg font-bold mb-3">Discovery</h3>
              <p className="text-gray-600">Deep dive into requirements and technical constraints</p>
            </div>
            <div className="text-center fade-in-delay-1">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-lg font-bold mb-3">Design</h3>
              <p className="text-gray-600">Architecture planning and user experience design</p>
            </div>
            <div className="text-center fade-in-delay-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-lg font-bold mb-3">Development</h3>
              <p className="text-gray-600">Agile development with continuous testing and feedback</p>
            </div>
            <div className="text-center fade-in-delay-3">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-lg font-bold mb-3">Deployment</h3>
              <p className="text-gray-600">Launch and ongoing support with monitoring</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Create Your Success Story?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Join our growing list of successful clients and transform your business with innovative technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking" className="btn-primary inline-flex items-center justify-center">
                Book Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/quote" className="btn-secondary inline-flex items-center justify-center">
                Get Project Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PortfolioPage

