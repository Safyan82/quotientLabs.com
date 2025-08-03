import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle, Calendar, User, MessageSquare } from 'lucide-react'

const BookingPage = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    projectType: '',
    budget: '',
    timeline: '',
    description: '',
    name: '',
    email: '',
    company: '',
    phone: '',
    preferredDate: '',
    preferredTime: ''
  })

  const steps = [
    { id: 1, title: 'Project Details', icon: MessageSquare },
    { id: 2, title: 'Contact Information', icon: User },
    { id: 3, title: 'Schedule Meeting', icon: Calendar }
  ]

  const projectTypes = [
    'Web Development',
    'Mobile App Development', 
    'SaaS Platform',
    'AI & Agentic Solutions',
    'Custom Software',
    'Other'
  ]

  const budgetRanges = [
    '$5,000 - $15,000',
    '$15,000 - $50,000', 
    '$50,000 - $100,000',
    '$100,000+',
    'Not sure yet'
  ]

  const timelines = [
    '1-2 months',
    '3-6 months',
    '6-12 months', 
    '12+ months',
    'Flexible'
  ]

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleSubmit = () => {
    // Here you would typically send the data to your backend
    alert('Discovery call booked successfully! We will contact you soon.')
    onBack()
  }

  const isStepValid = () => {
    switch(currentStep) {
      case 1:
        return formData.projectType && formData.description
      case 2:
        return formData.name && formData.email && formData.company
      case 3:
        return formData.preferredDate && formData.preferredTime
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <button 
            onClick={onBack}
            className="flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Homepage
          </button>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Free Discovery Call</h1>
          <p className="text-xl text-gray-600">
            Let's discuss your project requirements and explore how we can help bring your vision to life.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                currentStep >= step.id 
                  ? 'bg-blue-600 border-blue-600 text-white' 
                  : 'border-gray-300 text-gray-400'
              }`}>
                {currentStep > step.id ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  <step.icon className="w-6 h-6" />
                )}
              </div>
              <span className={`ml-3 font-medium ${
                currentStep >= step.id ? 'text-blue-600' : 'text-gray-400'
              }`}>
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 mx-6 ${
                  currentStep > step.id ? 'bg-blue-600' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Step 1: Project Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Details</h2>
              <p className="text-gray-600 mb-8">Tell us about your project requirements</p>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Project Type *
                </label>
                <select 
                  value={formData.projectType}
                  onChange={(e) => handleInputChange('projectType', e.target.value)}
                  className="form-select"
                  required
                >
                  <option value="">Select project type</option>
                  {projectTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Budget Range
                </label>
                <select 
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="form-select"
                >
                  <option value="">Select budget range</option>
                  {budgetRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Timeline
                </label>
                <select 
                  value={formData.timeline}
                  onChange={(e) => handleInputChange('timeline', e.target.value)}
                  className="form-select"
                >
                  <option value="">Select timeline</option>
                  {timelines.map(timeline => (
                    <option key={timeline} value={timeline}>{timeline}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Project Description *
                </label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Tell us more about your project goals, requirements, and any specific features you need..."
                  className="form-textarea"
                  rows={5}
                  required
                />
              </div>
            </div>
          )}

          {/* Step 2: Contact Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <p className="text-gray-600 mb-8">How can we reach you?</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Full Name *
                  </label>
                  <input 
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Your full name"
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Email Address *
                  </label>
                  <input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your.email@company.com"
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Company Name *
                  </label>
                  <input 
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    placeholder="Your company name"
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Phone Number
                  </label>
                  <input 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+44 7XXX XXXXXX"
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Schedule Meeting */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Schedule Meeting</h2>
              <p className="text-gray-600 mb-8">Choose your preferred date and time for the discovery call</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Preferred Date *
                  </label>
                  <input 
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Preferred Time *
                  </label>
                  <select 
                    value={formData.preferredTime}
                    onChange={(e) => handleInputChange('preferredTime', e.target.value)}
                    className="form-select"
                    required
                  >
                    <option value="">Select time slot</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-2">What to expect:</h3>
                <ul className="text-blue-800 space-y-1">
                  <li>• 30-45 minute strategic discussion</li>
                  <li>• Project requirements analysis</li>
                  <li>• Technology recommendations</li>
                  <li>• Timeline and budget estimation</li>
                  <li>• Next steps planning</li>
                </ul>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-12 pt-6 border-t border-gray-200">
            <button 
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${
                currentStep === 1 
                  ? 'text-gray-400 cursor-not-allowed' 
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
              }`}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>

            {currentStep < 3 ? (
              <button 
                onClick={nextStep}
                disabled={!isStepValid()}
                className={`flex items-center px-8 py-3 rounded-lg font-medium transition-all ${
                  isStepValid()
                    ? 'bg-blue-600 text-white hover:bg-blue-700 hover:transform hover:-translate-y-0.5'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Next Step
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                disabled={!isStepValid()}
                className={`flex items-center px-8 py-3 rounded-lg font-medium transition-all ${
                  isStepValid()
                    ? 'bg-green-600 text-white hover:bg-green-700 hover:transform hover:-translate-y-0.5'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Book Discovery Call
                <CheckCircle className="w-5 h-5 ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingPage

