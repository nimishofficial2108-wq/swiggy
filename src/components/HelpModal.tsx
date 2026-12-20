import React, { useState } from 'react';
import { X, ChevronDown, LifeBuoy } from 'lucide-react';
import { FAQ_ITEMS } from '../data/mockData';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Help and Support"
        className="relative z-10 w-full max-w-[540px] max-h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-scale-up"
      >
        <div className="px-6 py-5 border-b border-[#E9E9EB] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#FFF3E8] text-[#FC8019] flex items-center justify-center">
              <LifeBuoy className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-[19px] font-extrabold text-[#282C3F]">Help &amp; Support</h2>
              <p className="text-[12.5px] text-[#686B78]">Frequently asked questions</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close help modal"
            className="p-2 rounded-full hover:bg-[#F1F1F6] text-[#282C3F] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto divide-y divide-[#E9E9EB]">
          {FAQ_ITEMS.map((item, idx) => {
            const expanded = openIndex === idx;
            return (
              <div key={item.question} className="py-3.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(expanded ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[14.5px] font-bold text-[#282C3F]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#686B78] shrink-0 transition-transform duration-200 ${
                      expanded ? 'rotate-180 text-[#FC8019]' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <p className="mt-2 text-[13.5px] text-[#686B78] leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="px-6 py-4 bg-[#F9F9FB] border-t border-[#E9E9EB] flex items-center justify-between gap-4 text-[13px]">
          <span className="text-[#686B78]">Need more assistance?</span>
          <span className="font-bold text-[#282C3F]">support@swiggy.example</span>
        </div>
      </div>
    </div>
  );
};
