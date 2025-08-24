'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Music, Trophy, Theater, Calendar, Coffee, Heart, Search } from 'lucide-react';

const categories = [
  { 
    icon: Music, 
    name: 'Concerts', 
    count: 245, 
    color: 'bg-purple-500',
    description: 'Live music performances from your favorite artists',
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  { 
    icon: Trophy, 
    name: 'Sports', 
    count: 189, 
    color: 'bg-green-500',
    description: 'Exciting sports events and competitions',
    image: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  { 
    icon: Theater, 
    name: 'Theater', 
    count: 156, 
    color: 'bg-red-500',
    description: 'Broadway shows, plays, and theatrical performances',
    image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  { 
    icon: Calendar, 
    name: 'Festivals', 
    count: 98, 
    color: 'bg-blue-500',
    description: 'Multi-day festivals and cultural celebrations',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  { 
    icon: Coffee, 
    name: 'Food & Drink', 
    count: 67, 
    color: 'bg-orange-500',
    description: 'Culinary experiences and wine tastings',
    image: 'https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  { 
    icon: Heart, 
    name: 'Charity', 
    count: 43, 
    color: 'bg-pink-500',
    description: 'Fundraising events and charity galas',
    image: 'https://images.pexels.com/photos/339620/pexels-photo-339620.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
];

export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Event Categories
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Discover events that match your interests across various categories.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <div className="aspect-video bg-gray-200 overflow-hidden relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                  <div className={`absolute top-4 left-4 ${category.color} w-12 h-12 rounded-full flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-xl text-gray-900">{category.name}</h3>
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm">
                      {category.count} events
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <Link href={`/events?category=${category.name.toLowerCase()}`}>
                    <Button className="w-full">
                      Explore {category.name}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No categories found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}