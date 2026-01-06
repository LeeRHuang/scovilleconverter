import { peppers } from "@/data/peppers";
import { Flame } from "lucide-react";

export default function PepperGrid() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">The Pepper Library</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore the Scoville Scale with our comprehensive database of popular peppers, from the sweet Bell Pepper to the record-breaking Pepper X.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {peppers.map((pepper) => (
            <div
              key={pepper.id}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-500 transition-colors">
                  {pepper.name}
                </h3>
                <div className="text-red-500">
                  <Flame size={20} fill={pepper.maxSHU > 500000 ? "currentColor" : "none"} />
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Heat Range (SHU)
                </p>
                <p className="text-lg font-mono font-bold text-gray-800">
                  {pepper.minSHU === pepper.maxSHU
                    ? pepper.minSHU.toLocaleString()
                    : `${pepper.minSHU.toLocaleString()} - ${pepper.maxSHU.toLocaleString()}`}
                </p>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                {pepper.description}
              </p>
            </div>
          ))}
        </div>

        {/* AdSense Slot Placeholder */}
        <div id="adsense-slot" className="mt-16 p-8 border-2 border-dashed border-gray-200 rounded-lg text-center text-gray-400 text-sm">
          Secondary Advertisement Slot
        </div>
      </div>
    </section>
  );
}

