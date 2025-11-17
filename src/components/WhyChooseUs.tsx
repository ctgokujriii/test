import { Award, TrendingUp, Shield, Zap, Users, Target } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const reasons = [
  {
    icon: Award,
    title: '6+ Years of Proven Expertise',
    description: 'Extensive experience in call centres, taxi dispatch, and UK transport operations. Former controller at AAA Taxis Hertfordshire with deep industry knowledge.'
  },
  {
    icon: Target,
    title: 'UK Transport Specialists',
    description: 'We understand the unique challenges of UK taxi firms, NEMT services, and logistics companies. Worked extensively with Courier Exchange and major transport operators.'
  },
  {
    icon: TrendingUp,
    title: 'Cost-Effective Solutions',
    description: 'Reduce operational costs by up to 60% without compromising quality. No recruitment fees, training costs, or office overheads. Pay only for what you need.'
  },
  {
    icon: Zap,
    title: 'Rapid Deployment',
    description: 'Get your remote team up and running in days, not months. Quick onboarding process with minimal disruption to your existing operations.'
  },
  {
    icon: Shield,
    title: 'Quality & Reliability',
    description: 'Rigorous quality assurance processes and performance monitoring. Consistent, professional service that protects and enhances your brand reputation.'
  },
  {
    icon: Users,
    title: 'Flexible & Scalable',
    description: 'Scale your team up or down based on demand. Perfect for seasonal peaks, growth phases, or cost optimisation. No long-term commitments required.'
  }
];

export default function WhyChooseUs() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="why-us" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={ref} className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Why Choose TAIO HUB
            </span>
          </h2>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Partner with a team that truly understands UK transport operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:bg-gray-800/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-6">
                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 p-4 rounded-xl inline-block">
                  <reason.icon className="w-8 h-8 text-cyan-400" />
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4 text-white">
                {reason.title}
              </h3>

              <p className="text-gray-300 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        <div className={`mt-16 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-2xl p-8 md:p-12 text-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Ready to Transform Your Operations?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join the UK transport companies already benefiting from our expert outsourcing solutions
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-400/60 hover:scale-105 inline-block"
          >
            Get Your Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
