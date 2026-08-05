import React, { useState } from 'react';
import { Calculator, DollarSign, Percent, Calendar, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EmiCalculatorWidget({ initialPrice = 145000 }) {
  const [vehiclePrice, setVehiclePrice] = useState(initialPrice);
  const [downPayment, setDownPayment] = useState(Math.round(initialPrice * 0.2));
  const [interestRate, setInterestRate] = useState(5.5);
  const [tenureMonths, setTenureMonths] = useState(60);

  const loanAmount = Math.max(0, vehiclePrice - downPayment);
  const monthlyInterest = interestRate / 12 / 100;
  
  const calculateEMI = () => {
    if (loanAmount === 0 || tenureMonths === 0) return 0;
    const emi = (loanAmount * monthlyInterest * Math.pow(1 + monthlyInterest, tenureMonths)) / 
                (Math.pow(1 + monthlyInterest, tenureMonths) - 1);
    return isNaN(emi) ? 0 : Math.round(emi);
  };

  const monthlyEmi = calculateEMI();
  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = Math.max(0, totalPayment - loanAmount);

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 border border-[#00B8FF]/30 relative overflow-hidden">
      
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#00B8FF]/20 border border-[#00B8FF]/40 flex items-center justify-center text-[#00B8FF]">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white font-heading">Supercar Instant EMI Estimator</h3>
          <p className="text-xs text-[#00B8FF]">Customize down payment, interest rate and financing tenure</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Sliders Column */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Vehicle Price Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-[#B8C2CC]">VEHICLE PRICE</span>
              <span className="text-sm font-bold text-white font-heading">${vehiclePrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="20000"
              max="500000"
              step="5000"
              value={vehiclePrice}
              onChange={(e) => {
                const val = Number(e.target.value);
                setVehiclePrice(val);
                setDownPayment(Math.round(val * 0.2));
              }}
              className="w-full h-2 bg-[#050B14] rounded-lg appearance-none cursor-pointer accent-[#00B8FF]"
            />
          </div>

          {/* Down Payment Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-[#B8C2CC]">DOWN PAYMENT (20% Suggested)</span>
              <span className="text-sm font-bold text-[#00B8FF] font-heading">${downPayment.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="0"
              max={vehiclePrice}
              step="1000"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full h-2 bg-[#050B14] rounded-lg appearance-none cursor-pointer accent-[#00B8FF]"
            />
          </div>

          {/* Interest Rate & Tenure Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-[#B8C2CC]">ANNUAL APR (%)</span>
                <span className="text-xs font-bold text-white font-heading">{interestRate}%</span>
              </div>
              <input
                type="range"
                min="2.9"
                max="12.0"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-[#050B14] rounded-lg appearance-none cursor-pointer accent-[#00B8FF]"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-[#B8C2CC]">LOAN TENURE</span>
                <span className="text-xs font-bold text-white font-heading">{tenureMonths} Months ({tenureMonths / 12} yrs)</span>
              </div>
              <div className="flex gap-1.5">
                {[36, 48, 60, 72, 84].map((m) => (
                  <button
                    key={m}
                    onClick={() => setTenureMonths(m)}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${
                      tenureMonths === m 
                        ? 'bg-[#00B8FF] text-[#050B14] border-[#00B8FF]' 
                        : 'bg-[#050B14] text-[#B8C2CC] border-gray-800 hover:border-gray-600'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Calculated Result Card */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-[#0F1724] border border-[#00B8FF]/30 text-center flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">ESTIMATED MONTHLY PAYMENT</span>
            <div className="text-4xl md:text-5xl font-extrabold text-white font-heading my-3 text-gradient-cyan">
              ${monthlyEmi.toLocaleString()}
              <span className="text-xs text-gray-400 font-sans font-normal"> / month</span>
            </div>

            <div className="space-y-2 text-xs font-mono border-t border-[#D9E3F0]/10 pt-4 text-left">
              <div className="flex justify-between text-gray-400">
                <span>Principal Loan Amount:</span>
                <span className="text-white font-bold">${loanAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Total Interest Payable:</span>
                <span className="text-[#3CCBFF] font-bold">${totalInterest.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Total Payable Amount:</span>
                <span className="text-white font-bold">${totalPayment.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <Link
            to="/finance"
            className="mt-6 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-lg shadow-[#00B8FF]/20 flex items-center justify-center gap-2"
          >
            Apply for Pre-Approved Finance <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

    </div>
  );
}
