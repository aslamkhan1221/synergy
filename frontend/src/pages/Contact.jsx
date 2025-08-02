import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, User, MessageSquare, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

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
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: ''
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["(555) 123-SPORT", "Call us anytime"],
      color: "text-blue-400"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@synergysports.com", "Quick response guaranteed"],
      color: "text-green-400"
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["123 Athletic Boulevard", "Sports City, SC 12345"],
      color: "text-orange-400"
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Fri: 6AM-10PM", "Weekend: 7AM-9PM"],
      color: "text-purple-400"
    }
  ];

  const departments = [
    {
      name: "Admissions Office",
      email: "admissions@synergysports.com",
      phone: "(555) 123-1001",
      description: "Questions about enrollment and programs"
    },
    {
      name: "Coaching Staff",
      email: "coaches@synergysports.com", 
      phone: "(555) 123-1002",
      description: "Training questions and program details"
    },
    {
      name: "Facilities Management",
      email: "facilities@synergysports.com",
      phone: "(555) 123-1003", 
      description: "Facility tours and rental inquiries"
    },
    {
      name: "Events Coordinator",
      email: "events@synergysports.com",
      phone: "(555) 123-1004",
      description: "Event information and registration"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Ready to start your athletic journey? We're here to help answer your questions and guide you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Contact Information
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Multiple ways to reach us - choose what works best for you
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div key={index} className="group text-center">
                  <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-2xl border border-orange-500/20 group-hover:border-orange-500/50 transition-all duration-300 transform group-hover:scale-105 h-full">
                    <div className={`w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{info.title}</h3>
                    <div className="space-y-1">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className={`${detailIndex === 0 ? 'text-white font-semibold' : 'text-gray-400 text-sm'}`}>
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-orange-500/20">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                    Send Us a Message
                  </CardTitle>
                  <CardDescription className="text-gray-400 text-lg">
                    Fill out the form below and we'll respond within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Full Name *</label>
                        <Input
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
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
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Phone Number</label>
                        <Input
                          placeholder="(555) 123-4567"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="bg-slate-700 border-slate-600 text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 font-semibold mb-2">Inquiry Type</label>
                        <Select onValueChange={(value) => handleInputChange('inquiryType', value)}>
                          <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                            <SelectValue placeholder="Select inquiry type" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-700 border-slate-600">
                            <SelectItem value="admissions" className="text-white">Admissions</SelectItem>
                            <SelectItem value="programs" className="text-white">Program Information</SelectItem>
                            <SelectItem value="facilities" className="text-white">Facility Tour</SelectItem>
                            <SelectItem value="events" className="text-white">Events</SelectItem>
                            <SelectItem value="general" className="text-white">General Question</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Subject *</label>
                      <Input
                        placeholder="Enter message subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Message *</label>
                      <Textarea
                        placeholder="Enter your message here..."
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                        rows={6}
                        required
                      />
                    </div>
                    
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white py-3 text-lg font-semibold"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      <Send className="w-5 h-5 ml-2" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map and Location Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-orange-500/20">
                <h3 className="text-2xl font-bold text-white mb-6">Visit Our Campus</h3>
                <div className="aspect-w-16 aspect-h-12 bg-slate-700 rounded-xl overflow-hidden mb-6">
                  <div className="w-full h-64 bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                      <p className="text-gray-300">Interactive Map Coming Soon</p>
                      <p className="text-gray-400 text-sm">123 Athletic Boulevard, Sports City, SC</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-orange-400" />
                    <span className="text-gray-300">123 Athletic Boulevard, Sports City, SC 12345</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-orange-400" />
                    <span className="text-gray-300">Open 7 days a week</span>
                  </div>
                </div>
                <Button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700">
                  Get Directions
                </Button>
              </div>

              <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-orange-500/20">
                <h3 className="text-2xl font-bold text-white mb-6">Why Choose Us?</h3>
                <div className="space-y-4">
                  {[
                    "Expert coaching staff with professional experience",
                    "State-of-the-art facilities and equipment",
                    "Proven track record of athlete development",
                    "Flexible scheduling and program options",
                    "Strong community and family atmosphere"
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Department Contacts */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Department Contacts
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get in touch with the right department for faster assistance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-2xl border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 transform hover:scale-105">
                <h3 className="text-xl font-bold text-white mb-3">{dept.name}</h3>
                <p className="text-gray-400 mb-4">{dept.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Mail className="w-4 h-4 text-orange-400" />
                    <span className="text-sm">{dept.email}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Phone className="w-4 h-4 text-orange-400" />
                    <span className="text-sm">{dept.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Quick answers to common questions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "What age groups do you serve?",
                answer: "We offer programs for athletes aged 4-18, with adult programs also available. Programs are grouped by age and skill level."
              },
              {
                question: "Do you offer trial sessions?",
                answer: "Yes! We offer complimentary trial sessions for new students to experience our programs before enrolling."
              },
              {
                question: "What should I bring to my first session?",
                answer: "Bring comfortable athletic wear, appropriate footwear for your sport, a water bottle, and any required protective equipment."
              },
              {
                question: "Can I switch programs if needed?",
                answer: "Absolutely! We understand that interests and goals can change. We'll help you transition to a program that better fits your needs."
              },
              {
                question: "Do you have payment plans available?",
                answer: "Yes, we offer flexible payment plans to make our programs accessible to all families. Contact our admissions office for details."
              },
              {
                question: "What safety measures do you have in place?",
                answer: "Safety is our top priority. All coaches are certified, facilities are regularly inspected, and we maintain comprehensive insurance coverage."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-orange-500/20">
                <h3 className="text-lg font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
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
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Take the first step toward athletic excellence. Contact us today to begin your journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/admissions"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              Apply Now
            </a>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-orange-600 transform hover:scale-105 transition-all duration-300">
              Schedule Tour
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;