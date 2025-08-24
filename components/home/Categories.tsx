import { Card, CardContent } from '@/components/ui/card';
import { Music, Trophy, Theater, Calendar, Coffee, Heart } from 'lucide-react';

const categories = [
  { icon: Music, name: 'Concerts', count: '245 events', color: 'bg-purple-500' },
  { icon: Trophy, name: 'Sports', count: '189 events', color: 'bg-green-500' },
  { icon: Theater, name: 'Theater', count: '156 events', color: 'bg-red-500' },
  { icon: Calendar, name: 'Festivals', count: '98 events', color: 'bg-blue-500' },
  { icon: Coffee, name: 'Food & Drink', count: '67 events', color: 'bg-orange-500' },
  { icon: Heart, name: 'Charity', count: '43 events', color: 'bg-pink-500' },
];

export function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find events that match your interests across various categories.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.count}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}