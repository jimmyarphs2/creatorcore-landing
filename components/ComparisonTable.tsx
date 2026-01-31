import React from 'react';
import { Check, X, Minus } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  const features = [
    {
      name: "Platform Ownership",
      creatorCore: "100% Yours (Code + Data)",
      others: "Rented (They Own It)",
      highlight: true
    },
    {
      name: "Monthly Subscription Fees",
      creatorCore: "$0 / Month Forever",
      others: "$29 - $499 / Month",
      highlight: true
    },
    {
      name: "Revenue Share Taken",
      creatorCore: "0% (You Keep 100%)",
      others: "5% - 12% Fees",
      highlight: true
    },
    {
      name: "Payout Speed",
      creatorCore: "Instant (Direct Stripe)",
      others: "Monthly / Thresholds",
      highlight: false
    },
    {
      name: "Algorithm Risk",
      creatorCore: "Zero (Direct Access)",
      others: "High (Shadowbans)",
      highlight: false
    }
  ];

  return (
    <section className="py-24 px-6 bg-wealth-900 border-t border-wealth-800">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Stop Renting. Start Owning.
          </h2>
          <p className="text-lg text-gray-400">
            See the math of owning your infrastructure vs. renting from platforms.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr>
                <th className="p-6 text-left text-gray-500 font-medium uppercase tracking-wider w-1/3">Feature</th>
                <th className="p-6 text-center bg-wealth-800 rounded-t-xl border-t border-x border-wealth-700 w-1/3 relative shadow-2xl">
                   {/* Glow effect for the top of the highlighted column */}
                   <div className="absolute top-0 left-0 right-0 h-1 bg-wealth-gold rounded-t-xl"></div>
                  <span className="text-wealth-gold font-bold text-xl block mb-2">CreatorCore</span>
                  <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wide px-2 py-1 bg-emerald-400/10 rounded-full">Ownership</span>
                </th>
                <th className="p-6 text-center text-gray-400 font-medium w-1/3">
                  Rented SaaS<br/>
                  <span className="text-sm font-normal text-gray-600">(Patreon, Kajabi, etc.)</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, idx) => (
                <tr key={idx} className="border-b border-wealth-800/50 hover:bg-wealth-800/30 transition-colors">
                  <td className="p-6 text-gray-300 font-medium">{feature.name}</td>
                  <td className={`p-6 text-center bg-wealth-800 border-x border-wealth-700 ${idx === features.length - 1 ? 'rounded-b-xl border-b border-wealth-700' : ''}`}>
                    <div className="flex items-center justify-center gap-2 font-bold text-white">
                      <Check className="w-5 h-5 text-emerald-500" />
                      {feature.creatorCore}
                    </div>
                  </td>
                  <td className="p-6 text-center text-gray-500">
                    <div className="flex items-center justify-center gap-2">
                      {feature.highlight ? <X className="w-5 h-5 text-red-500/50" /> : <Minus className="w-4 h-4" />}
                      {feature.others}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};