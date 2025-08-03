import { 
  Code, 
  Smartphone, 
  Cloud, 
  Brain, 
  ArrowRight, 
  CheckCircle, 
  Star, 
  Users, 
  Award, 
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  Linkedin
} from 'lucide-react'
import { Link } from 'react-router-dom'

function HomePage() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with cutting-edge technologies like React, Next.js, and Node.js. From simple websites to complex enterprise platforms.",
      features: ["React & Next.js", "Custom CMS", "SEO Optimization", "Performance Tuning"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Smartphone,
      title: "Mobile App Development", 
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android platforms.",
      features: ["React Native", "iOS & Android", "App Store Optimization", "Push Notifications"],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Cloud,
      title: "SaaS Platforms",
      description: "Scalable Software-as-a-Service solutions with robust architecture, user management, billing systems, and analytics dashboards.",
      features: ["Multi-tenant Architecture", "Subscription Billing", "Analytics Dashboard", "API Integration"],
      gradient: "from-green-500 to-teal-500"
    },
    {
      icon: Brain,
      title: "AI & Intelligent Solutions",
      description: "Cutting-edge AI solutions including machine learning models, natural language processing, and intelligent automation systems.",
      features: ["Machine Learning", "NLP & Computer Vision", "AI Automation", "Predictive Analytics"],
      gradient: "from-orange-500 to-red-500"
    }
  ]

  const portfolioHighlights = [
    {
      title: "TaskFlow Enterprise",
      description: "Workforce management solution for enterprise security company",
      metrics: "300% productivity increase",
      tech: ["React", "Node.js", "PostgreSQL", "AWS"],
      category: "Enterprise"
    },
    {
      title: "HealthTracker Pro",
      description: "AI-powered health monitoring mobile application",
      metrics: "50K+ active users",
      tech: ["React Native", "Python", "TensorFlow", "Firebase"],
      category: "Healthcare"
    },
    {
      title: "IntelliSupport AI",
      description: "Customer support automation with intelligent routing",
      metrics: "85% faster response times",
      tech: ["Next.js", "OpenAI API", "MongoDB", "Stripe"],
      category: "AI/SaaS"
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO, TechFlow Solutions",
      content: "Quotient Labs delivered our enterprise platform ahead of schedule. Their technical expertise and attention to detail exceeded our expectations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Founder, HealthTech Innovations",
      content: "The mobile app they built for us has been a game-changer. User engagement increased by 200% within the first month of launch.",
      rating: 5
    },
    {
      name: "Emma Rodriguez",
      role: "VP of Operations, DataCorp",
      content: "Their AI automation solution streamlined our entire workflow. We're now processing 10x more data with the same team size.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-30"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left fade-in">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="gradient-text">Smart Solutions.</span>
                <br />
                <span className="text-gray-900">Real Impact.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We build fast, scalable, and intelligent web and mobile applications powered by AI and built for measurable results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/booking" className="btn-primary inline-flex items-center justify-center">
                  Book Free Discovery Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/quote" className="btn-secondary inline-flex items-center justify-center">
                  Get Project Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="relative fade-in-delay-1">
              <div className="relative bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 shadow-2xl">
                <div className="absolute inset-0 bg-dots opacity-20 rounded-3xl"></div>
                <div className="relative z-10">
                  <div className="grid grid-cols-2 gap-6 text-white">
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">150+</div>
                      <div className="text-sm opacity-90">Enterprise Clients</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">500+</div>
                      <div className="text-sm opacity-90">Projects Delivered</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">99%</div>
                      <div className="text-sm opacity-90">Success Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-2">5+</div>
                      <div className="text-sm opacity-90">Years Experience</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We deliver comprehensive technology solutions that drive business growth and operational excellence.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className={`service-card fade-in-delay-${index + 1}`}>
                <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-500">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary inline-flex items-center">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Why Choose Quotient Labs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine technical expertise with business acumen to deliver solutions that drive real results.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center fade-in">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Speed & Precision</h3>
              <p className="text-gray-600">
                Rapid development cycles with meticulous attention to detail and quality assurance.
              </p>
            </div>
            <div className="card text-center fade-in-delay-1">
              <Users className="h-12 w-12 text-cyan-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Transparent Communication</h3>
              <p className="text-gray-600">
                Regular updates, clear timelines, and open communication throughout the project lifecycle.
              </p>
            </div>
            <div className="card text-center fade-in-delay-2">
              <Award className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Proven Results</h3>
              <p className="text-gray-600">
                Track record of successful projects with measurable business impact and client satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Portfolio Highlights</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real projects, real results. See how we've helped businesses transform their operations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {portfolioHighlights.map((project, index) => (
              <div key={index} className={`case-study-card fade-in-delay-${index + 1}`}>
                <div className={`case-study-header ${project.category.toLowerCase()}`}>
                  <div className="floating-element"></div>
                  <div className="floating-element"></div>
                  <div className="floating-element"></div>
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="metric-card mb-4">
                    <div className="metric-value positive text-lg">{project.metrics}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/portfolio" className="btn-primary inline-flex items-center">
              View Full Portfolio
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Client Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our clients say about working with us.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className={`card fade-in-delay-${index + 1}`}>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Start Your Project?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's discuss how we can help transform your business with smart technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/booking" className="btn-primary inline-flex items-center justify-center">
                Book Free Discovery Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/quote" className="btn-secondary inline-flex items-center justify-center">
                Get Project Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex items-center justify-center">
                <Mail className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-gray-600">hello@quotientlabs.co</div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Phone className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-gray-600">+447904259391</div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <MapPin className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <div className="font-semibold">Location</div>
                  <div className="text-gray-600">Stoke-on-Trent, UK</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

