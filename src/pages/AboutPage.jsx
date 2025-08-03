import { 
  Users, 
  Target, 
  Award, 
  TrendingUp, 
  CheckCircle, 
  ArrowRight,
  Lightbulb,
  Shield,
  Clock,
  Globe
} from 'lucide-react'
import { Link } from 'react-router-dom'

function AboutPage() {
  const values = [
    {
      icon: TrendingUp,
      title: "Speed",
      description: "We deliver high-quality solutions rapidly without compromising on excellence. Our agile methodology ensures quick turnarounds and iterative improvements.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Precision",
      description: "Every line of code, every design element, and every feature is crafted with meticulous attention to detail and purpose-driven development.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Transparency",
      description: "Open communication, clear timelines, and honest feedback throughout the entire project lifecycle. No surprises, just results.",
      gradient: "from-green-500 to-teal-500"
    }
  ]

  const team = [
    {
      name: "Muhammad Safyan Jelani",
      role: "Founder & Lead Developer",
      experience: "5+ Years",
      specialties: ["Full-Stack Development", "AI Integration", "System Architecture"],
      description: "Passionate about creating intelligent solutions that solve real-world problems. Expert in modern web technologies and AI implementation."
    }
  ]

  const milestones = [
    {
      year: "2019",
      title: "Company Founded",
      description: "Started with a vision to bridge the gap between cutting-edge technology and practical business solutions."
    },
    {
      year: "2020",
      title: "First Enterprise Client",
      description: "Delivered our first major enterprise solution, establishing our reputation for quality and reliability."
    },
    {
      year: "2021",
      title: "AI Specialization",
      description: "Expanded into AI and machine learning solutions, helping businesses automate and optimize their operations."
    },
    {
      year: "2022",
      title: "100+ Projects",
      description: "Reached the milestone of 100 successful project deliveries across various industries and scales."
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Extended our services internationally, working with clients across Europe, North America, and Asia."
    },
    {
      year: "2024",
      title: "Innovation Leader",
      description: "Recognized as a leading innovator in AI-powered business solutions and enterprise automation."
    }
  ]

  const stats = [
    { number: "150+", label: "Enterprise Clients", icon: Users },
    { number: "500+", label: "Projects Delivered", icon: Award },
    { number: "99%", label: "Success Rate", icon: Target },
    { number: "5+", label: "Years Experience", icon: Clock }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-30"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 fade-in">
              <span className="gradient-text">About</span> Quotient Labs
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed fade-in-delay-1">
              We're a forward-thinking technology company dedicated to creating intelligent solutions that drive measurable business impact. Our mission is to help businesses thrive in the digital age through innovative software development and AI integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-delay-2">
              <Link to="/services" className="btn-primary inline-flex items-center justify-center">
                Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/portfolio" className="btn-secondary inline-flex items-center justify-center">
                View Our Work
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
            {stats.map((stat, index) => (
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

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-4xl font-bold mb-6 gradient-text">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To empower businesses with intelligent technology solutions that drive growth, efficiency, and innovation. We believe in the transformative power of well-crafted software and AI to solve complex business challenges.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our approach combines technical excellence with deep business understanding, ensuring that every solution we deliver creates tangible value and competitive advantage for our clients.
              </p>
            </div>
            <div className="fade-in-delay-1">
              <div className="relative bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 shadow-2xl">
                <div className="absolute inset-0 bg-dots opacity-20 rounded-3xl"></div>
                <div className="relative z-10 text-white">
                  <Lightbulb className="h-12 w-12 mb-4" />
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-lg opacity-90 leading-relaxed">
                    To be the leading provider of intelligent business solutions, helping companies worldwide harness the power of AI and modern technology to achieve unprecedented growth and efficiency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do, from initial consultation to final delivery and beyond.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className={`service-card fade-in-delay-${index + 1}`}>
                <div className={`w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate professionals dedicated to delivering exceptional results and driving innovation.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="card fade-in">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">{member.name}</h3>
                  <div className="text-lg text-blue-600 font-semibold mb-2">{member.role}</div>
                  <div className="text-gray-500 mb-4">{member.experience}</div>
                  <p className="text-gray-600 mb-6 leading-relaxed">{member.description}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {member.specialties.map((specialty, idx) => (
                      <span key={idx} className="tech-tag">{specialty}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From startup to industry leader - here's how we've grown and evolved over the years.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} fade-in-delay-${index + 1}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="card">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold mb-3 text-gray-900">{milestone.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-4 border-blue-500 rounded-full"></div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Why Work With Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're more than just a development team - we're your technology partners committed to your success.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center fade-in">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Proven Track Record</h3>
              <p className="text-gray-600">500+ successful projects with 99% client satisfaction rate.</p>
            </div>
            <div className="text-center fade-in-delay-1">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Global Experience</h3>
              <p className="text-gray-600">Serving clients across multiple continents and industries.</p>
            </div>
            <div className="text-center fade-in-delay-2">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Innovation Focus</h3>
              <p className="text-gray-600">Always adopting the latest technologies and best practices.</p>
            </div>
            <div className="text-center fade-in-delay-3">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3">Quality Assurance</h3>
              <p className="text-gray-600">Rigorous testing and quality control processes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to Work Together?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's discuss how our expertise can help transform your business with intelligent technology solutions.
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

export default AboutPage

