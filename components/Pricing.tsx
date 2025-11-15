import { Check, Sparkles } from 'lucide-react';

const features = [
  'Access to premium products',
  'Free shipping on all orders',
  'Priority customer support',
  'Exclusive member discounts',
  'Early access to new arrivals',
  'Personalized recommendations',
  'Easy returns & exchanges',
  '100% satisfaction guarantee',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get started with our premium membership and unlock exclusive benefits
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-3xl blur opacity-25"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">Premium Membership</h3>
                    <p className="text-blue-100">Everything you need to shop smarter</p>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                    <span className="text-white font-semibold">Best Value</span>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12">
                <div className="text-center mb-8">
                  <div className="flex items-baseline justify-center">
                    <span className="text-6xl font-bold text-gray-900">$29</span>
                    <span className="text-2xl text-gray-600 ml-2">/month</span>
                  </div>
                  <p className="text-gray-600 mt-2">Billed monthly, cancel anytime</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-10">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                        <Check className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <form action="https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00" method="POST">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all duration-300 hover:shadow-xl hover:scale-105"
                  >
                    Get Started Now
                  </button>
                </form>

                <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>No commitment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Cancel anytime</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Instant access</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-blue-600 mb-2">50K+</div>
              <div className="text-gray-600">Happy Members</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-blue-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-gray-600">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}