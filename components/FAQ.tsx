import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Do I really own the platform?",
    answer: "Yes. This is not a rental. You receive the full codebase deployed to your own domain. You own the customer data, the revenue streams, and the asset itself."
  },
  {
    question: "Do I need coding skills to manage this?",
    answer: "Not at all. We handle the 48-hour setup, deployment, and configuration. Once live, you have a simple admin dashboard to manage content and sales, just like using social media."
  },
  {
    question: "Is there a monthly fee?",
    answer: "No. CreatorCore is a one-time infrastructure investment. We do not charge subscriptions. You only pay standard processing fees (like Stripe's ~2.9%) directly to the processor."
  },
  {
    question: "How do I get paid?",
    answer: "Money flows directly from your customers to your bank account via your own Stripe or PayPal connection. We never touch your funds."
  },
  {
    question: "Can I customize the design?",
    answer: "Yes. We launch you with a conversion-optimized theme branded to your identity. Since you own the code, you can also hire developers to make custom changes in the future."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 bg-wealth-800 border-t border-wealth-700">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400">
            Answers to common questions about ownership and logistics.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="border border-wealth-700 rounded-lg bg-wealth-900 overflow-hidden transition-all duration-300 hover:border-wealth-gold/50"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-medium text-white pr-8">{faq.question}</span>
                {openIndex === idx ? (
                  <ChevronUp className="w-5 h-5 text-wealth-gold flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`px-6 text-gray-400 transition-all duration-300 ease-in-out overflow-hidden ${
                  openIndex === idx ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};