import { Radio } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center space-x-3">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg blur-md opacity-60"></div>
        <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-lg">
          <Radio className="w-6 h-6 text-white" />
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          TAIO HUB
        </h1>
        <p className="text-xs text-gray-400 -mt-1">Outsourcing Solutions</p>
      </div>
    </div>
  );
}
