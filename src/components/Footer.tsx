import { Mail, Phone, MapPin, Radio } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/50 border-t border-cyan-500/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-lg">
                <Radio className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  TAIO HUB
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Expert outsourcing solutions for UK transport companies. Transform your operations with our professional dispatch, call centre, and controller services.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Taxi Dispatch</li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Call Centre</li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Remote Controllers</li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Booking Management</li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Customer Care</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">About Us</li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Why Choose Us</li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Testimonials</li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Pricing</li>
              <li className="hover:text-cyan-400 transition-colors cursor-pointer">Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-cyan-400 mt-0.5" />
                <a href="mailto:info@taiohub.co.uk" className="hover:text-cyan-400 transition-colors">
                  info@taiohub.co.uk
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="w-4 h-4 text-cyan-400 mt-0.5" />
                <a href="tel:+447XXXXXXXXX" className="hover:text-cyan-400 transition-colors">
                  +44 7XXX XXX XXX
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5" />
                <span>United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cyan-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} TAIO HUB. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
