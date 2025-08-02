import React, { useState } from 'react';
import { MapPin, Clock, CheckCircle, Star, ArrowRight } from 'lucide-react';
import { facilities } from '../data/mock';

const Facilities = () => {
  const [selectedFacility, setSelectedFacility] = useState(null);

  const additionalFacilities = [
    {
      id: 5,
      name: "Tennis Courts Complex",
      description: "Professional-grade tennis courts with all-weather surfaces and practice walls.",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop",
      features: ["6 Courts Available", "LED Lighting", "Practice Walls", "Pro Shop"]
    },
    {
      id: 6,
      name: "Athletic Performance Lab",
      description: "Cutting-edge sports science facility for performance analysis and injury prevention.",
      image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=400&fit=crop",
      features: ["Biomechanical Analysis", "Nutrition Counseling", "Recovery Therapy", "Performance Testing"]
    }
  ];

  const allFacilities = [...facilities, ...additionalFacilities];

  const amenities = [
    {
      category: "Training Facilities",
      items: [
        "Olympic-size Swimming Pool with 8 lanes",
        "2 Full-size Basketball Courts",
        "Natural grass Football Field with floodlights",
        "6 Professional Tennis Courts",
        "State-of-the-art Fitness Center",
        "Indoor Track and Field Arena"
      ]
    },
    {
      category: "Support Services",
      items: [
        "Sports Medicine Clinic",
        "Nutrition Counseling Center",
        "Equipment Pro Shop",
        "Locker Rooms with Lockers",
        "Spectator Seating Areas",
        "Parking Facilities"
      ]
    },
    {
      category: "Technology & Innovation",
      items: [
        "Performance Analysis Lab",
        "Video Analysis Systems",
        "Biometric Tracking",
        "Recovery Therapy Rooms",
        "Climate-controlled Environments",
        "Advanced Lighting Systems"
      ]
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
              World-Class Facilities
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Train like a champion with our state-of-the-art sports facilities designed for excellence
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Overview */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-6">
                Premier Training Environment
              </h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Our world-class facilities span over 50,000 square feet and feature the latest 
                equipment and technology to support athletic development at every level. From 
                beginner to elite athlete, our facilities provide the perfect environment for growth.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-4 rounded-xl border border-orange-500/20">
                  <div className="text-2xl font-bold text-orange-400 mb-1">50k+</div>
                  <div className="text-gray-300 text-sm">Square Feet</div>
                </div>
                <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-4 rounded-xl border border-orange-500/20">
                  <div className="text-2xl font-bold text-orange-400 mb-1">15+</div>
                  <div className="text-gray-300 text-sm">Sport Facilities</div>
                </div>
                <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-4 rounded-xl border border-orange-500/20">
                  <div className="text-2xl font-bold text-orange-400 mb-1">24/7</div>
                  <div className="text-gray-300 text-sm">Access Available</div>
                </div>
                <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-4 rounded-xl border border-orange-500/20">
                  <div className="text-2xl font-bold text-orange-400 mb-1">100%</div>
                  <div className="text-gray-300 text-sm">Safety Certified</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-w-16 aspect-h-12 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&h=400&fit=crop"
                  alt="Swimming facility"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Facilities Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Our Facilities
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Explore our comprehensive range of training facilities designed for athletic excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allFacilities.map((facility) => (
              <div
                key={facility.id}
                className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 transform hover:scale-105 cursor-pointer"
                onClick={() => setSelectedFacility(facility)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-2">{facility.name}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-400 mb-6 leading-relaxed">{facility.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {facility.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Complete Amenities
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need for a complete athletic training experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {amenities.map((category, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-orange-500/20">
                <h3 className="text-2xl font-bold text-white mb-6">{category.category}</h3>
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center space-x-3 group">
                      <Star className="w-4 h-4 text-orange-400 group-hover:text-yellow-400 transition-colors duration-200" />
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Hours & Location */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-2xl border border-orange-500/20">
              <div className="flex items-center space-x-3 mb-6">
                <Clock className="w-6 h-6 text-orange-400" />
                <h3 className="text-2xl font-bold text-white">Operating Hours</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-600 pb-2">
                  <span className="text-gray-300">Monday - Friday</span>
                  <span className="text-white font-semibold">6:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-600 pb-2">
                  <span className="text-gray-300">Saturday</span>
                  <span className="text-white font-semibold">7:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-600 pb-2">
                  <span className="text-gray-300">Sunday</span>
                  <span className="text-white font-semibold">8:00 AM - 8:00 PM</span>
                </div>
                <div className="bg-orange-500/10 p-4 rounded-lg mt-6">
                  <p className="text-orange-400 font-semibold">24/7 Access Available</p>
                  <p className="text-gray-300 text-sm mt-1">For premium members and registered athletes</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-2xl border border-orange-500/20">
              <div className="flex items-center space-x-3 mb-6">
                <MapPin className="w-6 h-6 text-orange-400" />
                <h3 className="text-2xl font-bold text-white">Location & Access</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-300 mb-2">Address</p>
                  <p className="text-white font-semibold">123 Athletic Boulevard<br />Sports City, SC 12345</p>
                </div>
                <div>
                  <p className="text-gray-300 mb-2">Transportation</p>
                  <p className="text-white text-sm">• Free parking for 200+ vehicles</p>
                  <p className="text-white text-sm">• Public bus stop nearby</p>
                  <p className="text-white text-sm">• Wheelchair accessible entrances</p>
                </div>
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 mt-4">
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Details Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedFacility(null)}>
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-orange-500/20" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-80">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <button
                onClick={() => setSelectedFacility(null)}
                className="absolute top-4 right-4 bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                ×
              </button>
              <div className="absolute bottom-6 left-6">
                <h2 className="text-4xl font-bold text-white mb-2">{selectedFacility.name}</h2>
              </div>
            </div>
            
            <div className="p-8">
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">{selectedFacility.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Features & Amenities</h3>
                  <div className="space-y-3">
                    {selectedFacility.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Facility Information</h3>
                  <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-6 rounded-xl border border-orange-500/20">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Capacity</span>
                        <span className="text-white">50+ Athletes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Equipment</span>
                        <span className="text-white">Professional Grade</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Accessibility</span>
                        <span className="text-white">Fully Accessible</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Climate</span>
                        <span className="text-white">Controlled</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300">
                  Book Facility Tour
                </button>
                <button className="flex-1 border border-orange-500 text-orange-400 py-3 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300">
                  Contact for Pricing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Experience Our Facilities
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule a tour today and see why our facilities are the choice of champions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl">
              Schedule Tour
            </button>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-orange-600 transform hover:scale-105 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;