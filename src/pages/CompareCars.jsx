import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, Check, X, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { CARS_DATA } from '../data/cars';

export default function CompareCars({ onOpenTestDrive }) {
  const [searchParams] = useSearchParams();
  const initialCar1 = searchParams.get('car1') || CARS_DATA[0].id;
  const initialCar2 = searchParams.get('car2') || (CARS_DATA[1] ? CARS_DATA[1].id : CARS_DATA[0].id);

  const [car1Id, setCar1Id] = useState(initialCar1);
  const [car2Id, setCar2Id] = useState(initialCar2);

  const car1 = CARS_DATA.find(c => c.id === car1Id) || CARS_DATA[0];
  const car2 = CARS_DATA.find(c => c.id === car2Id) || CARS_DATA[1];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Header */}
      <div className="glass-panel p-8 rounded-3xl border border-[#00B8FF]/30 text-center md:text-left">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">VEHICLE TELEMETRY COMPARISON</span>
        <h1 className="text-3xl md:text-5xl font-bold text-white font-heading">
          Side-by-Side Supercar Matrix
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-2 max-w-xl">
          Evaluate technical specifications, acceleration metrics, battery range, pricing, and features.
        </p>
      </div>

      {/* Selector Header Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Car 1 Selector */}
        <div className="glass-card p-6 rounded-2xl border border-[#00B8FF]/30 space-y-4">
          <label className="text-xs font-mono text-[#00B8FF] block">VEHICLE 1</label>
          <select
            value={car1Id}
            onChange={(e) => setCar1Id(e.target.value)}
            className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-sm outline-none"
          >
            {CARS_DATA.map(c => (
              <option key={c.id} value={c.id}>{c.brand} {c.name} ({c.price})</option>
            ))}
          </select>

          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#050B14]">
            <img src={car1.image} alt={car1.name} className="w-full h-full object-cover" />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-bold text-white font-heading">{car1.name}</h3>
            <span className="text-xl font-bold text-[#00B8FF] font-mono block mt-1">{car1.price}</span>
          </div>
        </div>

        {/* Car 2 Selector */}
        <div className="glass-card p-6 rounded-2xl border border-[#00B8FF]/30 space-y-4">
          <label className="text-xs font-mono text-[#00B8FF] block">VEHICLE 2</label>
          <select
            value={car2Id}
            onChange={(e) => setCar2Id(e.target.value)}
            className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-sm outline-none"
          >
            {CARS_DATA.map(c => (
              <option key={c.id} value={c.id}>{c.brand} {c.name} ({c.price})</option>
            ))}
          </select>

          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#050B14]">
            <img src={car2.image} alt={car2.name} className="w-full h-full object-cover" />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-bold text-white font-heading">{car2.name}</h3>
            <span className="text-xl font-bold text-[#00B8FF] font-mono block mt-1">{car2.price}</span>
          </div>
        </div>

      </div>

      {/* Comparison Matrix Table */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#00B8FF]/20 overflow-x-auto">
        <h3 className="text-xl font-bold text-white font-heading mb-6">Detailed Telemetry Breakdown</h3>

        <table className="w-full text-xs font-mono text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-[#00B8FF]/20 text-[#00B8FF]">
              <th className="py-3 px-4 uppercase">Specification</th>
              <th className="py-3 px-4 font-bold text-white text-sm">{car1.name}</th>
              <th className="py-3 px-4 font-bold text-white text-sm">{car2.name}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800 text-[#B8C2CC]">
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">Price</td>
              <td className="py-3.5 px-4 text-[#00B8FF] font-bold text-sm">{car1.price}</td>
              <td className="py-3.5 px-4 text-[#00B8FF] font-bold text-sm">{car2.price}</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">Horsepower</td>
              <td className="py-3.5 px-4 text-white font-bold">{car1.power}</td>
              <td className="py-3.5 px-4 text-white font-bold">{car2.power}</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">0-60 mph Acceleration</td>
              <td className="py-3.5 px-4 text-[#3CCBFF] font-bold">{car1.acceleration}</td>
              <td className="py-3.5 px-4 text-[#3CCBFF] font-bold">{car2.acceleration}</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">Top Speed</td>
              <td className="py-3.5 px-4">{car1.topSpeed}</td>
              <td className="py-3.5 px-4">{car2.topSpeed}</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">Battery Range / Fuel</td>
              <td className="py-3.5 px-4">{car1.batteryRange !== "N/A" ? car1.batteryRange : car1.fuelType}</td>
              <td className="py-3.5 px-4">{car2.batteryRange !== "N/A" ? car2.batteryRange : car2.fuelType}</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">Powertrain</td>
              <td className="py-3.5 px-4">{car1.engine}</td>
              <td className="py-3.5 px-4">{car2.engine}</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">Drivetrain</td>
              <td className="py-3.5 px-4">{car1.drivetrain}</td>
              <td className="py-3.5 px-4">{car2.drivetrain}</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">Est. Monthly EMI</td>
              <td className="py-3.5 px-4 text-[#00C853] font-bold">{car1.emiMonthly}</td>
              <td className="py-3.5 px-4 text-[#00C853] font-bold">{car2.emiMonthly}</td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-white">Actions</td>
              <td className="py-3.5 px-4">
                <Link to={`/cars/${car1.id}`} className="px-4 py-2 rounded-xl bg-[#00B8FF] text-[#050B14] font-bold text-[10px] uppercase">
                  View {car1.name}
                </Link>
              </td>
              <td className="py-3.5 px-4">
                <Link to={`/cars/${car2.id}`} className="px-4 py-2 rounded-xl bg-[#00B8FF] text-[#050B14] font-bold text-[10px] uppercase">
                  View {car2.name}
                </Link>
              </td>
            </tr>
          </tbody>
        </table>

      </div>

    </div>
  );
}
