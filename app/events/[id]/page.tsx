'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calendar, Clock, MapPin, Users, Star, Minus, Plus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

// Mock event data - in a real app, this would come from an API
const eventData = {
  '1': {
    id: '1',
    title: 'Summer Music Festival 2024',
    artist: 'Various Artists',
    description: 'Join us for the biggest music festival of the year featuring top artists from around the world. Experience three days of non-stop music, food, and entertainment in the heart of Central Park.',
    date: '2024-07-15',
    time: '6:00 PM',
    venue: 'Central Park, New York',
    address: '1234 Central Park West, New York, NY 10025',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Festival',
    rating: 4.8,
    reviewCount: 245,
    ticketTypes: [
      { id: 'general', name: 'General Admission', price: 89, description: 'Access to main festival grounds' },
      { id: 'vip', name: 'VIP Pass', price: 199, description: 'VIP area, premium viewing, complimentary drinks' },
      { id: 'backstage', name: 'Backstage Experience', price: 399, description: 'Meet & greet, backstage tour, exclusive merchandise' },
    ],
  },
  '2': {
    id: '2',
    title: 'NBA Championship Finals',
    artist: 'Lakers vs Warriors',
    description: 'Witness basketball history in the making as two powerhouse teams battle for the championship title. Experience the electric atmosphere of playoff basketball.',
    date: '2024-06-20',
    time: '8:00 PM',
    venue: 'Madison Square Garden',
    address: '4 Pennsylvania Plaza, New York, NY 10001',
    image: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Sports',
    rating: 4.9,
    reviewCount: 892,
    ticketTypes: [
      { id: 'upper', name: 'Upper Bowl', price: 299, description: 'Upper level seating with great views' },
      { id: 'lower', name: 'Lower Bowl', price: 599, description: 'Lower level premium seating' },
      { id: 'courtside', name: 'Courtside', price: 1299, description: 'Premium courtside experience' },
    ],
  },
  '3': {
    id: '3',
    title: 'The Lion King Broadway',
    artist: 'Broadway Production',
    description: 'Experience the award-winning musical phenomenon that has captivated audiences worldwide. Stunning costumes, incredible music, and unforgettable performances.',
    date: '2024-08-05',
    time: '7:30 PM',
    venue: 'Minskoff Theatre',
    address: '1515 Broadway, New York, NY 10036',
    image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Theater',
    rating: 4.7,
    reviewCount: 1567,
    ticketTypes: [
      { id: 'mezzanine', name: 'Mezzanine', price: 150, description: 'Elevated seating with excellent views' },
      { id: 'orchestra', name: 'Orchestra', price: 250, description: 'Premium orchestra level seating' },
      { id: 'premium', name: 'Premium Orchestra', price: 350, description: 'Best seats in the house' },
    ],
  },
};

export default function EventDetailPage() {
  const params = useParams();
  const { addItem } = useCart();
  const { user } = useAuth();
  const [selectedTickets, setSelectedTickets] = useState<{[key: string]: number}>({});

  const event = eventData[params.id as keyof typeof eventData];

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Event Not Found</h1>
          <p className="text-gray-600">The event you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const updateTicketQuantity = (ticketId: string, change: number) => {
    setSelectedTickets(prev => ({
      ...prev,
      [ticketId]: Math.max(0, (prev[ticketId] || 0) + change),
    }));
  };

  const getTotalPrice = () => {
    return Object.entries(selectedTickets).reduce((total, [ticketId, quantity]) => {
      const ticketType = event.ticketTypes.find(t => t.id === ticketId);
      return total + (ticketType ? ticketType.price * quantity : 0);
    }, 0);
  };

  const getTotalTickets = () => {
    return Object.values(selectedTickets).reduce((total, quantity) => total + quantity, 0);
  };

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please sign in to purchase tickets');
      return;
    }

    const totalTickets = getTotalTickets();
    if (totalTickets === 0) {
      toast.error('Please select at least one ticket');
      return;
    }

    Object.entries(selectedTickets).forEach(([ticketId, quantity]) => {
      if (quantity > 0) {
        const ticketType = event.ticketTypes.find(t => t.id === ticketId);
        if (ticketType) {
          for (let i = 0; i < quantity; i++) {
            addItem({
              eventId: event.id,
              eventTitle: event.title,
              eventDate: event.date,
              eventVenue: event.venue,
              ticketType: ticketType.name,
              price: ticketType.price,
              quantity: 1,
              image: event.image,
            });
          }
        }
      }
    });

    toast.success(`${totalTickets} ticket(s) added to cart!`);
    setSelectedTickets({});
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Event Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="mb-4">
                  <Badge className="mb-2">{event.category}</Badge>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
                  <p className="text-xl text-gray-600 mb-4">{event.artist}</p>
                  
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 font-medium">{event.rating}</span>
                    </div>
                    <span className="text-gray-500">({event.reviewCount} reviews)</span>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center text-gray-700">
                    <Calendar className="h-5 w-5 mr-3" />
                    <span>{new Date(event.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Clock className="h-5 w-5 mr-3" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-start text-gray-700">
                    <MapPin className="h-5 w-5 mr-3 mt-0.5" />
                    <div>
                      <p className="font-medium">{event.venue}</p>
                      <p className="text-sm text-gray-500">{event.address}</p>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div>
                  <h3 className="text-lg font-semibold mb-3">About This Event</h3>
                  <p className="text-gray-700 leading-relaxed">{event.description}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Ticket Selection */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Select Tickets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {event.ticketTypes.map((ticketType) => (
                  <div key={ticketType.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{ticketType.name}</h4>
                        <p className="text-sm text-gray-500">{ticketType.description}</p>
                      </div>
                      <span className="text-lg font-bold text-green-600">
                        ${ticketType.price}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateTicketQuantity(ticketType.id, -1)}
                          disabled={!selectedTickets[ticketType.id]}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center font-medium">
                          {selectedTickets[ticketType.id] || 0}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateTicketQuantity(ticketType.id, 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                <Separator />

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total ({getTotalTickets()} tickets)</span>
                    <span className="text-green-600">${getTotalPrice()}</span>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={getTotalTickets() === 0}
                  >
                    Add to Cart
                  </Button>
                  
                  {!user && (
                    <p className="text-sm text-gray-500 text-center">
                      Please sign in to purchase tickets
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}