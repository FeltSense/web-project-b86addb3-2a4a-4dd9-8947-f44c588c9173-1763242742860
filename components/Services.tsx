import { Store, Package, Headphones, TrendingUp } from 'lucide-react';

const services = [
  {
    icon: Store,
    title: 'Premium Selection',
    description: 'Curated collection of high-quality products from trusted brands, ensuring you get the best value for your money.',
  },
  {
    icon: Package,
    title: 'Fast Delivery',
    description: 'Lightning-fast shipping with real-time tracking, getting your purchases to your door in record time.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer service ready to assist with any questions or concerns you may have.',
  },
  {
    icon: TrendingUp,
    title: 'Best Prices',
    description: 'Competitive pricing with regular deals and exclusive member discounts to maximize your savings.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're committed to providing exceptional service and value that exceeds your expectations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}