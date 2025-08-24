'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Calendar, MapPin, Clock, Tag } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    id: '1',
    title: 'Summer Music Festival 2024',
    artist: 'Various Artists',
    date: '2024-07-15',
    time: '6:00 PM',
    venue: 'Central Park, New York',
    price: 89,
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Festival',
    description: 'Join us for the biggest music festival of the year featuring top artists from around the world. Experience three days of non-stop music, food, and entertainment in the heart of Central Park.',
    tags: ['music', 'festival', 'outdoor', 'summer', 'live performance', 'food vendors', 'art installations'],
    rating: 4.8,
    reviewCount: 245,
  },
  {
    id: '2',
    title: 'NBA Championship Finals',
    artist: 'Lakers vs Warriors',
    date: '2024-06-20',
    time: '8:00 PM',
    venue: 'Madison Square Garden',
    price: 299,
    image: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Sports',
    description: 'Witness basketball history in the making as two powerhouse teams battle for the championship title. Experience the electric atmosphere of playoff basketball.',
    tags: ['basketball', 'sports', 'championship', 'playoffs', 'NBA', 'live game', 'arena'],
    rating: 4.9,
    reviewCount: 892,
  },
  {
    id: '3',
    title: 'The Lion King Broadway',
    artist: 'Broadway Production',
    date: '2024-08-05',
    time: '7:30 PM',
    venue: 'Minskoff Theatre',
    price: 150,
    image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Theater',
    description: 'Experience the award-winning musical phenomenon that has captivated audiences worldwide. Stunning costumes, incredible music, and unforgettable performances.',
    tags: ['broadway', 'musical', 'theater', 'family', 'classic', 'live performance', 'drama'],
    rating: 4.7,
    reviewCount: 1567,
  },
  {
    id: '4',
    title: 'Rock Concert Live',
    artist: 'The Electric Band',
    date: '2024-09-10',
    time: '7:00 PM',
    venue: 'Stadium Arena',
    price: 75,
    image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Concert',
    description: 'Get ready to rock with The Electric Band in an electrifying live performance. High-energy rock music that will get your heart pumping and feet moving.',
    tags: ['rock', 'concert', 'live music', 'electric', 'high energy', 'guitar', 'drums'],
    rating: 4.6,
    reviewCount: 324,
  },
  {
    id: '5',
    title: 'Food & Wine Festival',
    artist: 'Culinary Masters',
    date: '2024-10-15',
    time: '12:00 PM',
    venue: 'Convention Center',
    price: 45,
    image: 'https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Food',
    description: 'Indulge in a culinary journey featuring world-renowned chefs, premium wines, and gourmet food tastings. A celebration of fine dining and exceptional flavors.',
    tags: ['food', 'wine', 'culinary', 'gourmet', 'tasting', 'chefs', 'fine dining'],
    rating: 4.5,
    reviewCount: 189,
  },
  {
    id: '6',
    title: 'Comedy Night Special',
    artist: 'Stand-up Comedy Show',
    date: '2024-11-05',
    time: '9:00 PM',
    venue: 'Comedy Club Downtown',
    price: 35,
    image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Comedy',
    description: 'Laugh your heart out with top comedians in an intimate comedy club setting. Perfect for date night or a fun evening with friends.',
    tags: ['comedy', 'stand-up', 'humor', 'intimate', 'date night', 'entertainment', 'laughs'],
    rating: 4.4,
    reviewCount: 156,
  },
];

export default function EventsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const searchParams = useSearchParams();

  // Handle search from URL params (e.g., from homepage search)
  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchTerm(searchFromUrl);
    }
  }, [searchParams]);

  const filteredEvents = events
    .filter(event => {
      const searchLower = searchTerm.toLowerCase();
      return (
        event.title.toLowerCase().includes(searchLower) ||
        event.artist.toLowerCase().includes(searchLower) ||
        event.description.toLowerCase().includes(searchLower) ||
        event.venue.toLowerCase().includes(searchLower) ||
        event.category.toLowerCase().includes(searchLower) ||
        event.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    })
    .filter(event => selectedCategory === 'all' || event.category.toLowerCase() === selectedCategory.toLowerCase())
    .sort((a, b) => {
      if (sortBy === 'price') {
        return a.price - b.price;
      } else if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      } else if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Discover Events
          </h1>
          <p className="text-xl text-gray-600">
            Find amazing events happening near you
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search events, artists, venues, tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="festival">Festival</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="theater">Theater</SelectItem>
                <SelectItem value="concert">Concert</SelectItem>
                <SelectItem value="food">Food</SelectItem>
                <SelectItem value="comedy">Comedy</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-gray-500 flex items-center justify-center">
              <Search className="h-4 w-4 mr-2" />
              {filteredEvents.length} events found
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <div className="mb-3">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {event.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-4">{event.artist}</p>
                
                {/* Event Description Preview */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {event.description}
                </p>

                {/* Event Tags */}
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <Tag className="h-4 w-4 text-gray-400 mr-2" />
                    <span className="text-xs text-gray-500">Tags:</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {event.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                    {event.tags.length > 3 && (
                      <span className="inline-block bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded">
                        +{event.tags.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(event.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-2" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mr-2" />
                    {event.venue}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span className="text-sm font-medium text-gray-900">{event.rating}</span>
                    <span className="text-gray-500 text-sm ml-1">({event.reviewCount})</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-green-600">
                      ${event.price}
                    </span>
                    <span className="text-gray-500 text-sm ml-1">onwards</span>
                  </div>
                  <Link href={`/events/${event.id}`}>
                    <Button>View Details</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No events found matching your criteria.</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}