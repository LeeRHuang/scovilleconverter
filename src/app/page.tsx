import Calculator from "@/components/Calculator";
import PepperGrid from "@/components/PepperGrid";
import { Flame } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 py-6">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Flame className="text-red-500" size={32} />
            <span className="text-2xl font-black tracking-tight text-gray-900">
              Scoville<span className="text-red-500">Scale</span>
            </span>
          </div>
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-500">
            <a href="#calculator" className="hover:text-red-500 transition-colors">Calculator</a>
            <a href="#library" className="hover:text-red-500 transition-colors">Pepper Library</a>
          </nav>
        </div>
      </header>

      {/* Hero / Calculator Section */}
      <section id="calculator" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            How Hot is Your <span className="text-red-500">Pepper?</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Use our Scoville Heat Unit (SHU) calculator to analyze spiciness levels and compare them against the classic Jalapeño.
          </p>
          
          <Calculator />
        </div>
      </section>

      {/* Library Section */}
      <section id="library" className="bg-white">
        <PepperGrid />
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Flame className="text-red-500" size={24} />
            <span className="text-xl font-black tracking-tight text-white">
              ScovilleScale
            </span>
          </div>
          <p className="text-sm max-w-md mx-auto mb-8">
            The ultimate resource for heat seekers and chili lovers. Always have milk ready when exploring the upper limits of the scale.
          </p>
          <div className="border-t border-gray-800 pt-8 text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} ScovilleScale. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
