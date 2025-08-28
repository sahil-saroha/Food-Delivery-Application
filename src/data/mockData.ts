import { Restaurant } from '../types';

export const mockRestaurants: Restaurant[] = [
  {
    id: 1,
    name: "Mama Mia's Pizzeria",
    imageUrl: "https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800",
    cuisine: ["Italian", "Pizza"],
    rating: 4.8,
    deliveryTime: "25-40 min",
    deliveryFee: 3.99,
    minimumOrder: 15,
    menu: [
      {
        id: 101,
        name: "Margherita Pizza",
        price: 14.99,
        description: "Fresh mozzarella, tomato sauce, and basil",
        category: "Pizza",
        imageUrl: "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=400"
      },
      {
        id: 102,
        name: "Pepperoni Pizza",
        price: 16.99,
        description: "Classic pepperoni with mozzarella cheese",
        category: "Pizza",
        imageUrl: "https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg?auto=compress&cs=tinysrgb&w=400"
      },
      {
        id: 103,
        name: "Caesar Salad",
        price: 9.99,
        description: "Crisp romaine lettuce with parmesan and croutons",
        category: "Salad"
      },
      {
        id: 104,
        name: "Garlic Bread",
        price: 6.99,
        description: "Homemade bread with garlic butter and herbs",
        category: "Sides"
      }
    ]
  },
  {
    id: 2,
    name: "Dragon Garden",
    imageUrl: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=800",
    cuisine: ["Chinese", "Asian"],
    rating: 4.6,
    deliveryTime: "30-45 min",
    deliveryFee: 2.99,
    minimumOrder: 20,
    menu: [
      {
        id: 201,
        name: "Sweet & Sour Chicken",
        price: 13.99,
        description: "Crispy chicken with pineapple and bell peppers",
        category: "Main Course"
      },
      {
        id: 202,
        name: "Beef Lo Mein",
        price: 12.99,
        description: "Stir-fried noodles with tender beef and vegetables",
        category: "Noodles"
      },
      {
        id: 203,
        name: "Kung Pao Chicken",
        price: 14.99,
        description: "Spicy chicken with peanuts and chili peppers",
        category: "Main Course"
      },
      {
        id: 204,
        name: "Vegetable Spring Rolls",
        price: 7.99,
        description: "Crispy rolls filled with fresh vegetables",
        category: "Appetizers"
      }
    ]
  },
  {
    id: 3,
    name: "Burger Palace",
    imageUrl: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800",
    cuisine: ["American", "Burgers"],
    rating: 4.4,
    deliveryTime: "20-35 min",
    deliveryFee: 3.49,
    minimumOrder: 12,
    menu: [
      {
        id: 301,
        name: "Classic Cheeseburger",
        price: 11.99,
        description: "Beef patty with cheese, lettuce, tomato, and special sauce",
        category: "Burgers",
        imageUrl: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400"
      },
      {
        id: 302,
        name: "BBQ Bacon Burger",
        price: 13.99,
        description: "Beef patty with BBQ sauce, bacon, and onion rings",
        category: "Burgers"
      },
      {
        id: 303,
        name: "Crispy Chicken Sandwich",
        price: 10.99,
        description: "Breaded chicken breast with mayo and pickles",
        category: "Chicken"
      },
      {
        id: 304,
        name: "French Fries",
        price: 4.99,
        description: "Golden crispy fries with sea salt",
        category: "Sides"
      }
    ]
  },
  {
    id: 4,
    name: "Sushi Zen",
    imageUrl: "https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=800",
    cuisine: ["Japanese", "Sushi"],
    rating: 4.9,
    deliveryTime: "35-50 min",
    deliveryFee: 4.99,
    minimumOrder: 25,
    menu: [
      {
        id: 401,
        name: "California Roll",
        price: 8.99,
        description: "Crab, avocado, and cucumber with sesame seeds",
        category: "Rolls"
      },
      {
        id: 402,
        name: "Salmon Nigiri",
        price: 12.99,
        description: "Fresh salmon over seasoned sushi rice (6 pieces)",
        category: "Nigiri"
      },
      {
        id: 403,
        name: "Spicy Tuna Roll",
        price: 10.99,
        description: "Spicy tuna with cucumber and scallions",
        category: "Rolls"
      },
      {
        id: 404,
        name: "Miso Soup",
        price: 3.99,
        description: "Traditional Japanese soup with tofu and seaweed",
        category: "Soup"
      }
    ]
  }
];