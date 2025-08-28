import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, DollarSign } from 'lucide-react';
import { Restaurant } from '../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <Link 
      to={`/restaurant/${restaurant.id}`}
      className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 bg-white px-2 py-1 rounded-full flex items-center space-x-1">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="text-sm font-semibold">{restaurant.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
          {restaurant.name}
        </h3>
        
        {/* Cuisine Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {restaurant.cuisine.map((type, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded-full"
            >
              {type}
            </span>
          ))}
        </div>

        {/* Restaurant Info */}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center space-x-1">
            <DollarSign className="h-4 w-4" />
            <span>${restaurant.deliveryFee} delivery</span>
          </div>
        </div>

        {/* Minimum Order */}
        <div className="mt-2 text-sm text-gray-500">
          Min. order: ${restaurant.minimumOrder}
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;