import { useState } from 'react'
import { ArrowLeft, Calculator, CheckCircle, Clock, DollarSign } from 'lucide-react'

const QuotePage = ({ onBack }) => {
  const [formData, setFormData] = useState({
    projectType: '',
    complexity: '',
    features: [],
    timeline: '',
    budget: '',
    name: '',
    email: '',
    company: '',
    description: ''
  })

  const [estimatedCost, setEstimatedCost] = useState(null)

  const projectTypes = [
    { value: 'web', label: 'Web Development', basePrice: 15000 },
    { value: 'mobile', label: 'Mobile App Development', basePrice: 25000 },
    { value: 'saas', label: 'SaaS Platform', basePrice: 50000 },
    { value: 'ai', label: 'AI & Agentic Solutions', basePrice: 35000 },
    { value: 'custom', label: 'Custom Software', basePrice: 40000 }
  ]

  const complexityLevels = [
    { value: 'simple', label: 'Simple', multiplier: 0.7 },
    { value: 'medium', label: 'Medium', multiplier: 1.0 },
    { value: 'complex', label: 'Complex', multiplier: 1.5 },
    { value: 'enterprise', label: 'Enterprise', multiplier: 2.0 }
  ]

  const availableFeatures = [
    { value: 'auth', label: 'User Authentication', price: 3000 },
    { value: 'payment', label: 'Payment Integration', price: 5000 },
    { value: 'admin', label: 'Admin Dashboard', price: 8000 },
    { value: 'api', label: 'API Development', price: 6000 },
    { value: 'analytics', label: 'Analytics & Reporting', price: 7000 },
    { value: 'notifications', label: 'Push Notifications', price: 3500 },
    { value: 'chat', label: 'Real-time Chat', price: 6000 },
    { value: 'search', label: 'Advanced Search', price: 4000 },
    { value: 'cms', label: 'Content Management', price: 5500 },
    { value: 'integration', label: 'Third-party Integrations', price: 4500 }
  ]

  const timelines = [
    { value: '1-2', label: '1-2 months', multiplier: 1.3 },
    { value: '3-4', label: '3-4 months', multiplier: 1.0 },
    { value: '5-6', label: '5-6 months', multiplier: 0.9 },
    { value: '6+', label: '6+ months', multiplier: 0.8 }
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    calculateEstimate({ ...formData, [field]: value })
  }

  const handleFeatureToggle = (featureValue) => {
    const newFeatures = formData.features.includes(featureValue)
      ? formData.features.filter(f => f !== featureValue)
      : [...formData.features, featureValue]
    
    const newFormData = { ...formData, features: newFeatures }
    setFormData(newFormData)
    calculateEstimate(newFormData)
  }

  const calculateEstimate = (data) => {
    if (!data.projectType || !data.complexity) {
      setEstimatedCost(null)
      return
    }

    const projectType = projectTypes.find(p => p.value === data.projectType)
    const complexity = complexityLevels.find(c => c.value === data.complexity)
    const timeline = timelines.find(t => t.value === data.timeline)

    if (!projectType || !complexity) return

    let basePrice = projectType.basePrice * complexity.multiplier

    // Add feature costs
    const featureCosts = data.features.reduce((total, featureValue) => {
      const feature = availableFeatures.find(f => f.value === featureValue)
      return total + (feature ? feature.price : 0)
    }, 0)

    basePrice += featureCosts

    // Apply timeline multiplier
    if (timeline) {
      basePrice *= timeline.multiplier
    }

    setEstimatedCost({
      min: Math.round(basePrice * 0.8),
      max: Math.round(basePrice * 1.2),
      average: Math.round(basePrice)
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    alert('Quote request submitted successfully! We will contact you within 24 hours.')
    onBack()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <button 
            onClick={onBack}
            className="flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Homepage
          </button>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Get Project Quote</h1>
          <p className="text-xl text-gray-600">
            Get an instant estimate for your project and receive a detailed proposal within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quote Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
              {/* Project Type */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Project Type</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {projectTypes.map(type => (
                    <label key={type.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="projectType"
                        value={type.value}
                        checked={formData.projectType === type.value}
                        onChange={(e) => handleInputChange('projectType', e.target.value)}
                        className="sr-only"
                      />
                      <div className={`p-4 border-2 rounded-lg transition-all ${
                        formData.projectType === type.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="font-semibold text-gray-900">{type.label}</div>
                        <div className="text-sm text-gray-600">Starting from ${type.basePrice.toLocaleString()}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Complexity */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Project Complexity</h3>
                <div className="grid md:grid-cols-4 gap-4">
                  {complexityLevels.map(level => (
                    <label key={level.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="complexity"
                        value={level.value}
                        checked={formData.complexity === level.value}
                        onChange={(e) => handleInputChange('complexity', e.target.value)}
                        className="sr-only"
                      />
                      <div className={`p-4 border-2 rounded-lg text-center transition-all ${
                        formData.complexity === level.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="font-semibold text-gray-900">{level.label}</div>
                        <div className="text-sm text-gray-600">{level.multiplier}x</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Additional Features</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {availableFeatures.map(feature => (
                    <label key={feature.value} className="cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.features.includes(feature.value)}
                        onChange={() => handleFeatureToggle(feature.value)}
                        className="sr-only"
                      />
                      <div className={`p-4 border-2 rounded-lg transition-all ${
                        formData.features.includes(feature.value)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-gray-900">{feature.label}</span>
                          <span className="text-sm text-blue-600">+${feature.price.toLocaleString()}</span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Preferred Timeline</h3>
                <div className="grid md:grid-cols-4 gap-4">
                  {timelines.map(timeline => (
                    <label key={timeline.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="timeline"
                        value={timeline.value}
                        checked={formData.timeline === timeline.value}
                        onChange={(e) => handleInputChange('timeline', e.target.value)}
                        className="sr-only"
                      />
                      <div className={`p-4 border-2 rounded-lg text-center transition-all ${
                        formData.timeline === timeline.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="font-semibold text-gray-900">{timeline.label}</div>
                        <div className="text-sm text-gray-600">{timeline.multiplier}x rate</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input 
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Description
                    </label>
                    <textarea 
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Tell us more about your project requirements..."
                      className="form-textarea"
                      rows={4}
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full btn-primary text-lg py-4 flex items-center justify-center gap-3"
              >
                <Calculator className="w-5 h-5" />
                Get Detailed Quote
              </button>
            </form>
          </div>

          {/* Estimate Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <DollarSign className="w-6 h-6 mr-2 text-green-600" />
                Instant Estimate
              </h3>

              {estimatedCost ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      ${estimatedCost.min.toLocaleString()} - ${estimatedCost.max.toLocaleString()}
                    </div>
                    <div className="text-gray-600">Estimated Project Cost</div>
                  </div>

                  <div className="border-t pt-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Base Price:</span>
                        <span className="font-semibold">
                          ${projectTypes.find(p => p.value === formData.projectType)?.basePrice.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Complexity:</span>
                        <span className="font-semibold">
                          {complexityLevels.find(c => c.value === formData.complexity)?.label}
                        </span>
                      </div>
                      {formData.features.length > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Features:</span>
                          <span className="font-semibold">
                            +${formData.features.reduce((total, featureValue) => {
                              const feature = availableFeatures.find(f => f.value === featureValue)
                              return total + (feature ? feature.price : 0)
                            }, 0).toLocaleString()}
                          </span>
                        </div>
                      )}
                      {formData.timeline && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Timeline:</span>
                          <span className="font-semibold">
                            {timelines.find(t => t.value === formData.timeline)?.label}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center text-blue-800 mb-2">
                      <Clock className="w-5 h-5 mr-2" />
                      <span className="font-semibold">What's Next?</span>
                    </div>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Detailed proposal within 24 hours</li>
                      <li>• Free consultation call</li>
                      <li>• Project timeline & milestones</li>
                      <li>• Technical specifications</li>
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-12">
                  <Calculator className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Select project type and complexity to see estimate</p>
                </div>
              )}

              <div className="mt-6 pt-6 border-t">
                <div className="flex items-center text-green-600 mb-2">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="font-semibold">Included in all projects:</span>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Project management</li>
                  <li>• Quality assurance testing</li>
                  <li>• 3 months free support</li>
                  <li>• Source code ownership</li>
                  <li>• Documentation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuotePage

