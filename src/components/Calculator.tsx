"use client";

import { useState, useMemo } from "react";
import { JALAPENO_SHU, getHeatIntensity } from "@/data/peppers";
import { Flame, AlertTriangle, Droplets } from "lucide-react";

export default function Calculator() {
  const [shu, setShu] = useState<number>(5000);

  const intensity = useMemo(() => getHeatIntensity(shu), [shu]);
  const jalapenoRatio = useMemo(() => (shu / JALAPENO_SHU).toFixed(1), [shu]);

  // Max SHU for progress bar (Pepper X)
  const MAX_PROGRESS_SHU = 2693000;
  const progressPercentage = Math.min((shu / MAX_PROGRESS_SHU) * 100, 100);

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <div className="space-y-6">
        {/* Input Section */}
        <div>
          <label htmlFor="shu-input" className="block text-sm font-medium text-gray-700 mb-2">
            Enter Scoville Heat Units (SHU)
          </label>
          <div className="relative">
            <input
              id="shu-input"
              type="number"
              value={shu === 0 ? "" : shu}
              onChange={(e) => setShu(Number(e.target.value))}
              placeholder="e.g. 5000"
              className="w-full px-4 py-3 text-2xl font-bold border-2 border-gray-200 rounded-xl focus:border-red-500 focus:ring-0 transition-colors"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
              SHU
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-gray-50 flex items-center space-x-4">
            <div className={`p-3 rounded-full bg-white shadow-sm ${intensity.color}`}>
              <Flame size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Heat Level</p>
              <p className={`text-xl font-bold ${intensity.color}`}>{intensity.label}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 flex items-center space-x-4">
            <div className="p-3 rounded-full bg-white shadow-sm text-green-600">
              <span className="font-bold">J</span>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Comparison</p>
              <p className="text-xl font-bold text-gray-800">
                {Number(jalapenoRatio) === 1 ? "Equal to a Jalapeño" : `${jalapenoRatio}x spicier than a Jalapeño`}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 via-red-500 to-red-800 transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-400 font-medium">
            <span>Mild</span>
            <span>Nuclear</span>
          </div>
        </div>

        {/* Advice Section */}
        <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-start space-x-3">
          <div className="mt-1 text-red-500">
            {shu > 100000 ? <AlertTriangle size={20} /> : <Droplets size={20} />}
          </div>
          <p className="text-red-800 font-medium">{intensity.advice}</p>
        </div>

        {/* AdSense Slot Placeholder */}
        <div id="adsense-slot" className="mt-8 p-4 border-2 border-dashed border-gray-200 rounded-lg text-center text-gray-400 text-sm">
          Advertisement Slot
        </div>
      </div>
    </div>
  );
}

