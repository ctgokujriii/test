import { Phone, Radio, Users, Headphones, MapPin, Clock } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const services = [
  {
    icon: Radio,
    title: 'Taxi Dispatch Outsourcing',
    description: 'Professional dispatch services tailored for taxi and minicab firms. Expert controllers managing bookings, driver allocation, and real-time coordination.',
    features: ['24/7 Availability', 'Real-Time Tracking', 'Multi-Platform Support']
  },
  {
    icon: Headphones,
    title: 'Call Centre Outsourcing',
    description: 'Dedicated call handling teams trained in UK transport operations. Professional customer service that represents your brand perfectly.',
    features: ['UK-Trained Staff', 'High Call Volume Handling', 'CRM Integration']
  },
  {
    icon: Users,
    title: 'Remote Controller Staff',
    description: 'Skilled remote controllers with extensive UK transport experience. Seamlessly integrate with your existing team and systems.',
    features: ['Experienced Controllers', 'Quick Onboarding', 'Flexible Scaling']
  },
  {
    icon: MapPin,
    title: 'Booking Management',
    description: 'Comprehensive booking coordination for taxi, NEMT, and courier services. Efficient scheduling and route optimisation.',
    features: ['Smart Scheduling', 'Route Planning', 'Fleet Management']
  },
  {
    icon: Phone,
    title: 'Customer Care Services',
    description: 'First-class customer support that builds loyalty and trust. Handle enquiries, complaints, and bookings with professionalism.',
    features: ['Multilingual Support', 'Quality Assurance', 'Customer Retention']
  },
  {
    icon: Clock,
    title: 'UK Transport Support',
    description: 'Specialised support for logistics, courier, and transport companies across the UK. Industry expertise that understands your challenges.',
    features: ['Industry Knowledge', 'Compliance Ready', 'Scalable Solutions']
  }
];

export default function Services() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Comprehensive outsourcing solutions designed specifically for UK transport and logistics companies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative bg-gradient-to-br from-cyan-500/20 to-blue-600/20 p-4 rounded-xl inline-block">
                  <service.icon className="w-8 h-8 text-cyan-400" />
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h3>

              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-400">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></div>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
