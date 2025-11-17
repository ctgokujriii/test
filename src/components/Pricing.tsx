import { Check, Zap } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small taxi firms',
    price: 'Custom',
    period: 'per month',
    features: [
      'Remote dispatch controller',
      'Day shift coverage (8 hours)',
      'Call handling & bookings',
      'Basic reporting',
      'Email support',
      '5-day work week'
    ],
    cta: 'Get Started',
    popular: false
  },
  {
    name: 'Professional',
    description: 'Most popular for growing businesses',
    price: 'Custom',
    period: 'per month',
    features: [
      'Multiple remote controllers',
      'Extended coverage (16 hours)',
      'Advanced dispatch operations',
      'Call centre team',
      'Performance analytics',
      'Priority support',
      '7-day coverage',
      'CRM integration'
    ],
    cta: 'Start Outsourcing',
    popular: true
  },
  {
    name: 'Enterprise',
    description: 'Complete outsourcing solution',
    price: 'Custom',
    period: 'per month',
    features: [
      'Dedicated remote team',
      '24/7 coverage available',
      'Full dispatch operations',
      'Complete call centre',
      'Customer care services',
      'Real-time monitoring',
      'Custom integrations',
      'Account manager',
      'Quality assurance',
      'Scalable on demand'
    ],
    cta: 'Contact Sales',
    popular: false
  }
];

export default function Pricing() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={ref} className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Flexible Pricing Plans
            </span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Transparent pricing tailored to your business needs. No hidden fees, no long-term contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br ${plan.popular ? 'from-cyan-500/20 to-blue-600/20 border-cyan-400' : 'from-gray-800/50 to-gray-900/50 border-cyan-500/20'} backdrop-blur-sm border-2 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 ${plan.popular ? 'scale-105 md:scale-110' : ''} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center shadow-lg">
                    <Zap className="w-4 h-4 mr-1" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                <div className="mb-2">
                  <span className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    {plan.price}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{plan.period}</p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={scrollToContact}
                className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-400/60'
                    : 'bg-white/5 hover:bg-white/10 border border-cyan-500/30 hover:border-cyan-400 text-white'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-gray-300 text-lg mb-4">
            All plans include a free consultation and trial period
          </p>
          <p className="text-gray-400">
            Custom packages available for unique requirements • Volume discounts for multiple services
          </p>
        </div>
      </div>
    </section>
  );
}
