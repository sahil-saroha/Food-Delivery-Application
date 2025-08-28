import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { mockRestaurants } from '../data/mockData';
import { Restaurant } from '../types';
import RestaurantCard from '../components/RestaurantCard';

const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');

  // Get all unique cuisines
  const allCuisines = Array.from(
    new Set(mockRestaurants.flatMap(restaurant => restaurant.cuisine))
  );

  // Filter restaurants based on search and cuisine
  const filteredRestaurants = mockRestaurants.filter((restaurant: Restaurant) => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.cuisine.some(cuisine => 
                           cuisine.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    const matchesCuisine = !selectedCuisine || restaurant.cuisine.includes(selectedCuisine);
    
    return matchesSearch && matchesCuisine;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Delicious Food, Delivered Fast
          </h1>
          <p className="text-xl mb-8 text-orange-100">
            Choose from hundreds of restaurants and get your favorite meals delivered to your door
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search for restaurants or cuisines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-600" />
            <span className="text-gray-700 font-medium">Filter by cuisine:</span>
          </div>
          
          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="">All Cuisines</option>
            {allCuisines.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>

          {(searchTerm || selectedCuisine) && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCuisine('');
              }}
              className="px-4 py-2 text-orange-600 hover:text-orange-700 transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Results Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {searchTerm || selectedCuisine 
              ? `${filteredRestaurants.length} restaurants found` 
              : 'Popular Restaurants'}
          </h2>
          {(searchTerm || selectedCuisine) && (
            <p className="text-gray-600 mt-1">
              {searchTerm && `Showing results for "${searchTerm}"`}
              {searchTerm && selectedCuisine && ' in '}
              {selectedCuisine && `${selectedCuisine} cuisine`}
            </p>
          )}
        </div>

        {/* Restaurant Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-2">No restaurants found</div>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;