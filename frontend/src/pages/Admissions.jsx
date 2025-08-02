import React, { useState } from 'react';
import { User, Mail, Phone, Calendar, MapPin, FileText, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { sportsPrograms } from '../data/mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useToast } from '../hooks/use-toast';

const Admissions = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    selectedProgram: '',
    medicalConditions: '',
    previousExperience: '',
    goals: '',
    referralSource: ''
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const steps = [
    { id: 1, title: 'Personal Information', icon: User },
    { id: 2, title: 'Contact Details', icon: Phone },
    { id: 3, title: 'Program Selection', icon: Calendar },
    { id: 4, title: 'Additional Information', icon: FileText }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Application Submitted Successfully!",
        description: "We'll review your application and contact you within 24 hours.",
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-6">
              Join Our Academy
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Start your athletic journey with us. Fill out our application form to begin your path to excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Application Process
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Simple steps to join the Synergy Sports Academy family
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: "Submit Application",
                description: "Complete our comprehensive application form with all required information."
              },
              {
                step: 2,
                title: "Assessment & Trial",
                description: "Participate in our skills assessment and trial training session."
              },
              {
                step: 3,
                title: "Program Matching",
                description: "We'll match you with the perfect program based on your goals and abilities."
              },
              {
                step: 4,
                title: "Welcome Onboard",
                description: "Complete enrollment and begin your athletic journey with us!"
              }
            ].map((item) => (
              <div key={item.step} className="text-center group">
                <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-2xl border border-orange-500/20 group-hover:border-orange-500/50 transition-all duration-300 transform group-hover:scale-105">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-white group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-orange-500/20">
            <CardHeader>
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent text-center">
                Application Form
              </CardTitle>
              <CardDescription className="text-gray-400 text-center text-lg">
                Please fill out all required information accurately
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  {steps.map((step) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.id} className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                          currentStep >= step.id 
                            ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white' 
                            : 'bg-slate-700 text-gray-400'
                        }`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className={`text-sm font-medium ${
                          currentStep >= step.id ? 'text-orange-400' : 'text-gray-500'
                        }`}>
                          {step.title}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="w-full bg-slate-700 h-2 rounded-full">
                  <div 
                    className="h-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-full transition-all duration-500"
                    style={{ width: `${(currentStep / 4) * 100}%` }}
                  />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white mb-6">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">First Name *</label>
                        <Input
                          placeholder="Enter first name"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Last Name *</label>
                        <Input
                          placeholder="Enter last name"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Date of Birth *</label>
                        <Input
                          type="date"
                          value={formData.dateOfBirth}
                          onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Email Address *</label>
                        <Input
                          type="email"
                          placeholder="Enter email address"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Contact Details */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white mb-6">Contact & Emergency Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Phone Number *</label>
                        <Input
                          placeholder="(555) 123-4567"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Parent/Guardian Name</label>
                        <Input
                          placeholder="Enter parent/guardian name"
                          value={formData.parentName}
                          onChange={(e) => handleInputChange('parentName', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Parent/Guardian Email</label>
                        <Input
                          type="email"
                          placeholder="Enter parent/guardian email"
                          value={formData.parentEmail}
                          onChange={(e) => handleInputChange('parentEmail', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Emergency Contact *</label>
                        <Input
                          placeholder="Emergency contact name"
                          value={formData.emergencyContact}
                          onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Home Address *</label>
                      <Textarea
                        placeholder="Enter complete address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                        rows={3}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Program Selection */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white mb-6">Program Selection</h3>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Select Program *</label>
                      <Select onValueChange={(value) => handleInputChange('selectedProgram', value)}>
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue placeholder="Choose a program" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          {sportsPrograms.map((program) => (
                            <SelectItem key={program.id} value={program.name} className="text-white">
                              {program.name} - {program.price}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Previous Sports Experience</label>
                      <Textarea
                        placeholder="Describe any previous sports experience or training"
                        value={formData.previousExperience}
                        onChange={(e) => handleInputChange('previousExperience', e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Athletic Goals</label>
                      <Textarea
                        placeholder="What do you hope to achieve through our programs?"
                        value={formData.goals}
                        onChange={(e) => handleInputChange('goals', e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                        rows={4}
                      />
                    </div>
                  </div>
                )}

                {/* Step 4: Additional Information */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white mb-6">Additional Information</h3>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Medical Conditions/Allergies</label>
                      <Textarea
                        placeholder="Please list any medical conditions, allergies, or medications we should be aware of"
                        value={formData.medicalConditions}
                        onChange={(e) => handleInputChange('medicalConditions', e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">How did you hear about us?</label>
                      <Select onValueChange={(value) => handleInputChange('referralSource', value)}>
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue placeholder="Select source" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-700 border-slate-600">
                          <SelectItem value="google" className="text-white">Google Search</SelectItem>
                          <SelectItem value="social-media" className="text-white">Social Media</SelectItem>
                          <SelectItem value="friend" className="text-white">Friend/Family</SelectItem>
                          <SelectItem value="school" className="text-white">School</SelectItem>
                          <SelectItem value="other" className="text-white">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 p-6 rounded-lg border border-orange-500/20">
                      <div className="flex items-start space-x-3">
                        <AlertCircle className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="text-orange-400 font-semibold mb-2">Important Notice</h4>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            By submitting this application, you acknowledge that all information provided is accurate 
                            and complete. You also consent to our terms and conditions, and agree to participate in 
                            required medical evaluations and skill assessments.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-8 border-t border-slate-700">
                  <Button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    variant="outline"
                    className="border-slate-600 text-gray-300 hover:bg-slate-700"
                  >
                    Previous
                  </Button>
                  
                  {currentStep < 4 ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Admission Requirements
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              What you need to know before applying
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Age Requirements",
                items: [
                  "Programs available for ages 4-18",
                  "Adult programs for 18+ available",
                  "Age-appropriate groupings",
                  "Parental consent for minors"
                ]
              },
              {
                title: "Health & Medical",
                items: [
                  "Medical clearance required",
                  "Current vaccination records",
                  "Physical fitness assessment",
                  "Disclosure of medical conditions"
                ]
              },
              {
                title: "Documentation",
                items: [
                  "Completed application form",
                  "Copy of birth certificate",
                  "Emergency contact information",
                  "Photo identification"
                ]
              }
            ].map((requirement, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-2xl border border-orange-500/20">
                <h3 className="text-2xl font-bold text-white mb-6">{requirement.title}</h3>
                <div className="space-y-3">
                  {requirement.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Questions About Admissions?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our admissions team is here to help guide you through the process
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              Contact Admissions
            </a>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-orange-600 transform hover:scale-105 transition-all duration-300">
              Schedule Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;