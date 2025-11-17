import { ArrowRight, CheckCircle } from 'lucide-react';

interface HeroProps {
  scrollY: number;
}

export default function Hero({ scrollY }: HeroProps) {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20"
      style={{ transform: `translateY(${scrollY * 0.3}px)` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          <div className="inline-block mb-6 animate-fade-in">
            <span className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
              🇬🇧 Trusted by UK Transport Companies
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
            <span className="bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
              Upgrade Your Dispatch Team
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Without the Overheads
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto animate-fade-in-delay leading-relaxed">
            Expert taxi dispatch, call centre outsourcing, and remote controller staff for UK transport companies.
            Save costs, boost efficiency, scale with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-delay-2">
            <button
              onClick={scrollToContact}
              className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-400/60 hover:scale-105 flex items-center justify-center"
            >
              Start Outsourcing Today
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={scrollToServices}
              className="bg-white/5 hover:bg-white/10 border border-cyan-500/30 hover:border-cyan-400 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 backdrop-blur-sm"
            >
              View Our Services
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-fade-in-delay-3">
            {[
              { text: '6+ Years Experience', icon: CheckCircle },
              { text: 'UK Transport Specialists', icon: CheckCircle },
              { text: '24/7 Support Available', icon: CheckCircle },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-4 hover:border-cyan-500/40 transition-all duration-300 hover:bg-white/10"
              >
                <div className="flex items-center justify-center space-x-2">
                  <item.icon className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-200 font-medium">{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent pointer-events-none"></div>
    </section>
  );
}
