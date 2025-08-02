import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import { gallery } from '../data/mock';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'training', name: 'Training Sessions' },
    { id: 'events', name: 'Events & Competitions' },
    { id: 'facilities', name: 'Facilities' }
  ];

  const filteredImages = activeFilter === 'all' 
    ? gallery 
    : gallery.filter(image => image.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-6">
              Gallery
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Explore moments of athletic excellence, training dedication, and championship victories
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gradient-to-r from-slate-800 to-gray-800 border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Filter className="w-5 h-5 text-orange-400" />
            <span className="text-gray-300 font-semibold">Filter Gallery</span>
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

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer transform hover:scale-105 transition-all duration-300"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.image}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <h3 className="text-white font-semibold mb-1">{image.title}</h3>
                  <span className="text-orange-400 text-sm capitalize">
                    {image.category.replace('-', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Gallery Sections */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Behind the Scenes
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get a glimpse of daily life at Synergy Sports Academy
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-2xl border border-orange-500/20">
                <h3 className="text-2xl font-bold text-white mb-4">Training Philosophy</h3>
                <p className="text-gray-300 leading-relaxed">
                  Every photo captures our commitment to excellence. From early morning training sessions 
                  to championship victories, we document the journey of transformation that every athlete 
                  experiences at our academy.
                </p>
              </div>
              <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-8 rounded-2xl border border-orange-500/20">
                <h3 className="text-2xl font-bold text-white mb-4">Community Spirit</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our gallery showcases not just athletic achievements, but the bonds formed between 
                  athletes, coaches, and families. Each image tells a story of dedication, friendship, 
                  and shared success.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=400&fit=crop"
                  alt="Training session"
                  className="w-full h-48 object-cover rounded-xl transform hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=300&h=300&fit=crop"
                  alt="Basketball training"
                  className="w-full h-36 object-cover rounded-xl transform hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=300&h=300&fit=crop"
                  alt="Football practice"
                  className="w-full h-36 object-cover rounded-xl transform hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=400&fit=crop"
                  alt="Tennis coaching"
                  className="w-full h-48 object-cover rounded-xl transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 bg-white/20 backdrop-blur-sm text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 z-10"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-orange-500/20">
              <div className="relative">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full max-h-[70vh] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h2>
                <span className="inline-block bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                  {selectedImage.category.replace('-', ' ')}
                </span>
                <p className="text-gray-300 mt-4 leading-relaxed">
                  This image captures the essence of athletic training and dedication at Synergy Sports Academy. 
                  Every moment represents the hard work, determination, and passion that defines our community.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-4">
              Moments Worth Sharing
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '1000+', label: 'Photos Captured' },
              { number: '50+', label: 'Events Documented' },
              { number: '100+', label: 'Athletes Featured' },
              { number: '5+', label: 'Years of Memories' }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-orange-500/20 group-hover:border-orange-500/50 transition-all duration-300 transform group-hover:scale-105">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-300 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;