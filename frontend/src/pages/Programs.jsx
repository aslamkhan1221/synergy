import React, { useState } from 'react';
import { Filter, Clock, Users, DollarSign, CheckCircle } from 'lucide-react';
import { sportsPrograms } from '../data/mock';

const Programs = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProgram, setSelectedProgram] = useState(null);

  const categories = [
    { id: 'all', name: 'All Programs' },
    { id: 'team-sports', name: 'Team Sports' },
    { id: 'individual-sports', name: 'Individual Sports' },
    { id: 'athletics', name: 'Athletics' },
    { id: 'combat-sports', name: 'Combat Sports' }
  ];

  const filteredPrograms = activeFilter === 'all' 
    ? sportsPrograms 
    : sportsPrograms.filter(program => program.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-6">
              Sports Programs
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Discover comprehensive training programs designed to develop champions across multiple sports disciplines
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gradient-to-r from-slate-800 to-gray-800 border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Filter className="w-5 h-5 text-orange-400" />
            <span className="text-gray-300 font-semibold">Filter by Category</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  activeFilter === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600 hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program) => (
              <div
                key={program.id}
                className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/10 cursor-pointer"
                onClick={() => setSelectedProgram(program)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {program.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-2">{program.name}</h3>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-orange-400 font-semibold text-lg">{program.price}</span>
                      <span className="text-gray-300">{program.duration}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-400 mb-6 leading-relaxed">{program.description}</p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-sm">
                      <Clock className="w-4 h-4 text-orange-400" />
                      <span className="text-gray-300">Duration: {program.duration}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <Users className="w-4 h-4 text-orange-400" />
                      <span className="text-gray-300">Age Group: {program.ageGroup}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <DollarSign className="w-4 h-4 text-orange-400" />
                      <span className="text-gray-300">Price: {program.price}</span>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <h4 className="text-white font-semibold mb-3">Program Features:</h4>
                    <div className="space-y-2">
                      {program.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedProgram(null)}>
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-orange-500/20" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-64">
              <img
                src={selectedProgram.image}
                alt={selectedProgram.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                ×
              </button>
              <div className="absolute bottom-4 left-6">
                <h2 className="text-3xl font-bold text-white mb-2">{selectedProgram.name}</h2>
                <span className="text-orange-400 font-semibold text-xl">{selectedProgram.price}</span>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">{selectedProgram.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-orange-400" />
                    <div>
                      <span className="text-gray-400 text-sm">Duration</span>
                      <p className="text-white font-semibold">{selectedProgram.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-orange-400" />
                    <div>
                      <span className="text-gray-400 text-sm">Age Group</span>
                      <p className="text-white font-semibold">{selectedProgram.ageGroup}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <DollarSign className="w-5 h-5 text-orange-400" />
                    <div>
                      <span className="text-gray-400 text-sm">Monthly Fee</span>
                      <p className="text-white font-semibold">{selectedProgram.price}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-4">What You'll Learn:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedProgram.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300">
                  Enroll Now
                </button>
                <button className="flex-1 border border-orange-500 text-orange-400 py-3 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300">
                  Schedule Trial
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
            Ready to Begin Your Athletic Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful athletes who started their journey with our expert programs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/admissions"
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              Apply Today
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-orange-600 transform hover:scale-105 transition-all duration-300"
            >
              Get Info
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;