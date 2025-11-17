import { Star, Quote } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const testimonials = [
  {
    name: 'James Mitchell',
    company: 'Premier Taxis London',
    role: 'Operations Director',
    content: "TAIO HUB transformed our dispatch operations. Their controllers are professional, efficient, and truly understand the UK taxi industry. We've reduced costs by 55% whilst improving service quality.",
    rating: 5,
    image: '👨‍💼'
  },
  {
    name: 'Sarah Thompson',
    company: 'Swift Courier Services',
    role: 'Managing Director',
    content: "Outstanding service! The remote team integrated seamlessly with our systems. Their experience with Courier Exchange and logistics operations really shows. Highly recommended for any transport company.",
    rating: 5,
    image: '👩‍💼'
  },
  {
    name: 'David Clarke',
    company: 'MediTransport NEMT',
    role: 'CEO',
    content: "Professional, reliable, and cost-effective. TAIO HUB's call centre team handles our bookings with care and precision. Their understanding of NEMT requirements is exceptional.",
    rating: 5,
    image: '👨‍💼'
  },
  {
    name: 'Rachel Edwards',
    company: 'City Cabs Birmingham',
    role: 'Operations Manager',
    content: "We needed to scale quickly during peak season. TAIO HUB provided skilled controllers within days. Absolutely brilliant service and the flexibility we needed to grow our business.",
    rating: 5,
    image: '👩‍💼'
  },
  {
    name: 'Mohammed Hassan',
    company: 'Express Minicabs',
    role: 'Owner',
    content: "Best decision we made for our business. The team is knowledgeable, professional, and available 24/7. Our customers notice the difference in service quality.",
    rating: 5,
    image: '👨‍💼'
  },
  {
    name: 'Emma Wilson',
    company: 'Transport Solutions UK',
    role: 'Head of Operations',
    content: "TAIO HUB's expertise in UK transport operations is unmatched. They handle everything from dispatch to customer care with precision. A true partner in our growth.",
    rating: 5,
    image: '👩‍💼'
  }
];

export default function Testimonials() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="testimonials" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              What Our Clients Say
            </span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Trusted by leading UK transport companies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <Quote className="w-10 h-10 text-cyan-400/30" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center space-x-4 pt-6 border-t border-cyan-500/20">
                <div className="text-4xl">{testimonial.image}</div>
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-cyan-400">{testimonial.role}</p>
                  <p className="text-sm text-gray-400">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
