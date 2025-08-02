import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Filter, ArrowRight } from 'lucide-react';
import { upcomingEvents } from '../data/mock';

const Events = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Extended events for demonstration
  const allEvents = [
    ...upcomingEvents,
    {
      id: 4,
      title: "Youth Basketball Tournament",
      date: "2025-08-22",
      time: "01:00 PM",
      location: "Indoor Courts",
      category: "tournament",
      description: "Annual youth basketball tournament featuring teams from across the region.",
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=400&fit=crop",
      registrationRequired: true
    },
    {
      id: 5,
      title: "Swimming Clinic with Olympic Coach",
      date: "2025-09-05",
      time: "10:00 AM",
      location: "Aquatic Center",
      category: "clinic",
      description: "Special training session with former Olympic swimmer and coach.",
      image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=400&fit=crop",
      registrationRequired: true
    },
    {
      id: 6,
      title: "Fitness & Nutrition Workshop",
      date: "2025-07-30",
      time: "02:00 PM",
      location: "Conference Room",
      category: "workshop",
      description: "Learn about proper nutrition and fitness strategies for young athletes.",
      image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=400&fit=crop",
      registrationRequired: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Events' },
    { id: 'championship', name: 'Championships' },
    { id: 'camp', name: 'Training Camps' },
    { id: 'tournament', name: 'Tournaments' },
    { id: 'clinic', name: 'Clinics' },
    { id: 'workshop', name: 'Workshops' },
    { id: 'family', name: 'Family Events' }
  ];

  const filteredEvents = activeFilter === 'all' 
    ? allEvents 
    : allEvents.filter(event => event.category === activeFilter);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-6">
              Events & Competitions
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Join us for exciting sporting events, competitions, and community gatherings throughout the year
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gradient-to-r from-slate-800 to-gray-800 border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Filter className="w-5 h-5 text-orange-400" />
            <span className="text-gray-300 font-semibold">Filter Events</span>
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

      {/* Featured Event */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Featured Event
            </h2>
          </div>
          
          {filteredEvents.length > 0 && (
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={filteredEvents[0].image}
                    alt={filteredEvents[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent lg:hidden"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                      {filteredEvents[0].category}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-white mb-4">{filteredEvents[0].title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{filteredEvents[0].description}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3 text-gray-300">
                      <Calendar className="w-5 h-5 text-orange-400" />
                      <span>{formatDate(filteredEvents[0].date)}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-300">
                      <Clock className="w-5 h-5 text-orange-400" />
                      <span>{filteredEvents[0].time}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-300">
                      <MapPin className="w-5 h-5 text-orange-400" />
                      <span>{filteredEvents[0].location}</span>
                    </div>
                  </div>
                  
                  <button className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300 flex items-center space-x-2 w-fit">
                    <span>Register Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              All Events
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.slice(1).map((event) => (
              <div
                key={event.id}
                className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-orange-500/20 hover:border-orange-500/50 transition-all duration-300 transform hover:scale-105 cursor-pointer"
                onClick={() => setSelectedEvent(event)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                      {event.category}
                    </span>
                  </div>
                  {event.registrationRequired && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                        Registration Required
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{event.title}</h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">{event.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-300">
                      <Calendar className="w-4 h-4 text-orange-400" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-300">
                      <Clock className="w-4 h-4 text-orange-400" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-300">
                      <MapPin className="w-4 h-4 text-orange-400" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300">
                    {event.registrationRequired ? 'Register Now' : 'Learn More'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedEvent(null)}>
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-orange-500/20" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-64">
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 bg-black/50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                ×
              </button>
              <div className="absolute bottom-4 left-6">
                <h2 className="text-3xl font-bold text-white mb-2">{selectedEvent.title}</h2>
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                  {selectedEvent.category}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">{selectedEvent.description}</p>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3 text-gray-300">
                  <Calendar className="w-5 h-5 text-orange-400" />
                  <span className="font-semibold">{formatDate(selectedEvent.date)}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Clock className="w-5 h-5 text-orange-400" />
                  <span className="font-semibold">{selectedEvent.time}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-orange-400" />
                  <span className="font-semibold">{selectedEvent.location}</span>
                </div>
                {selectedEvent.registrationRequired && (
                  <div className="flex items-center space-x-3 text-red-400">
                    <Users className="w-5 h-5" />
                    <span className="font-semibold">Registration Required</span>
                  </div>
                )}
              </div>
              
              <div className="bg-gradient-to-r from-slate-700 to-slate-800 p-4 rounded-lg mb-6">
                <h3 className="text-white font-semibold mb-2">Event Details</h3>
                <p className="text-gray-300 text-sm">
                  This is a premier sporting event at Synergy Sports Academy. Join us for an exciting 
                  experience that showcases athletic excellence and community spirit. All participants 
                  will receive certificates and prizes.
                </p>
              </div>
              
              <button className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-300">
                {selectedEvent.registrationRequired ? 'Register Now' : 'Add to Calendar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Don't Miss Out on the Action
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Stay updated with our latest events and be part of the Synergy Sports Academy community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl">
              Subscribe to Updates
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

export default Events;