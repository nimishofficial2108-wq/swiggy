import React, { useState } from 'react';
import { ChevronDown, Smartphone } from 'lucide-react';
import { BEST_CUISINES, CITIES_WITH_DELIVERY } from '../data/mockData';
import { SwiggyLogoIcon } from './Navbar';

interface FooterProps {
  onSelectCity: (city: string) => void;
  onSelectCuisine: (cuisine: string) => void;
  onOpenHelp: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCity,
  onSelectCuisine,
  onOpenHelp,
}) => {
  const [showAllCities, setShowAllCities] = useState(false);
  const [showAllCuisines, setShowAllCuisines] = useState(false);

  const visibleCities = showAllCities ? CITIES_WITH_DELIVERY : CITIES_WITH_DELIVERY.slice(0, 11);
  const visibleCuisines = showAllCuisines ? BEST_CUISINES : BEST_CUISINES.slice(0, 11);

  return (
    <footer className="mt-12">
      {/* Cities & Cuisines Discovery Grids */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-14">
        <section>
          <h2 className="text-[20px] sm:text-[23px] font-extrabold tracking-tight text-[#282C3F] mb-5">
            Cities with food delivery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {visibleCities.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => onSelectCity(city)}
                className="px-4 py-3.5 rounded-xl border border-[#E2E2E7] bg-white hover:border-[#FC8019] hover:text-[#FC8019] text-[13px] sm:text-[14px] font-semibold text-[#282C3F]/85 text-center transition-colors cursor-pointer"
              >
                Order food online in {city}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowAllCities((prev) => !prev)}
              className="px-4 py-3.5 rounded-xl border border-[#E2E2E7] bg-white hover:bg-[#FFF3E8] text-[13px] sm:text-[14px] font-bold text-[#FC8019] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{showAllCities ? 'Show Less' : 'Show More'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showAllCities ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </section>

        <section>
          <h2 className="text-[20px] sm:text-[23px] font-extrabold tracking-tight text-[#282C3F] mb-5">
            Best cuisines near me
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {visibleCuisines.map((cuisine) => (
              <button
                key={cuisine}
                type="button"
                onClick={() => onSelectCuisine(cuisine)}
                className="px-4 py-3.5 rounded-xl border border-[#E2E2E7] bg-white hover:border-[#FC8019] hover:text-[#FC8019] text-[13px] sm:text-[14px] font-semibold text-[#282C3F]/85 text-center transition-colors cursor-pointer"
              >
                {cuisine}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowAllCuisines((prev) => !prev)}
              className="px-4 py-3.5 rounded-xl border border-[#E2E2E7] bg-white hover:bg-[#FFF3E8] text-[13px] sm:text-[14px] font-bold text-[#FC8019] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{showAllCuisines ? 'Show Less' : 'Show More'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showAllCuisines ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </section>

        {/* Dark App Promo Banner */}
        <section className="rounded-3xl bg-[#161A1F] text-white px-6 py-8 sm:px-12 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden">
          <div className="max-w-lg text-center md:text-left">
            <div className="inline-flex items-center gap-2 mb-3">
              <SwiggyLogoIcon className="w-7 h-7" />
              <span className="text-[18px] font-extrabold text-[#FC8019] tracking-tight">
                Swiggy
              </span>
            </div>
            <h3 className="text-[26px] sm:text-[32px] font-extrabold tracking-tight leading-tight">
              Get the Swiggy App now!
            </h3>
            <p className="mt-2 text-[14px] sm:text-[15px] text-white/70">
              For best offers and discounts curated specially for you.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="bg-white rounded-2xl p-3 text-center shadow-xl">
              <div className="w-24 h-24 rounded-lg bg-[#282C3F] p-2 grid grid-cols-5 grid-rows-5 gap-1">
                {[
                  1, 1, 1, 0, 1,
                  1, 0, 1, 1, 0,
                  1, 1, 1, 0, 1,
                  0, 1, 0, 1, 1,
                  1, 0, 1, 1, 1,
                ].map((cell, i) => (
                  <span
                    key={i}
                    className={`rounded-[2px] ${cell ? 'bg-white' : 'bg-[#282C3F]'}`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-[11px] font-bold text-[#FC8019] flex items-center justify-center gap-1">
                <Smartphone className="w-3 h-3" />
                Scan to download
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Main Gray Footer */}
      <div className="bg-[#F0F0F5] border-t border-[#E2E2E7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5">
                <SwiggyLogoIcon className="w-9 h-9" />
                <span className="text-[22px] font-extrabold text-[#FC8019] tracking-tight">
                  Swiggy
                </span>
              </div>
              <p className="mt-3 text-[13px] text-[#686B78]">
                © {new Date().getFullYear()} Swiggy Limited
              </p>
            </div>

            <div>
              <h4 className="text-[15px] font-bold text-[#282C3F] mb-3.5">Company</h4>
              <ul className="space-y-2.5 text-[14px] text-[#686B78]">
                {['About Us', 'Swiggy Corporate', 'Careers', 'Team', 'Swiggy One'].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={onOpenHelp}
                      className="hover:text-[#282C3F] transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[15px] font-bold text-[#282C3F] mb-3.5">Contact us</h4>
              <ul className="space-y-2.5 text-[14px] text-[#686B78]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenHelp}
                    className="hover:text-[#282C3F] transition-colors cursor-pointer"
                  >
                    Help &amp; Support
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenHelp}
                    className="hover:text-[#282C3F] transition-colors cursor-pointer"
                  >
                    Partner With Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenHelp}
                    className="hover:text-[#282C3F] transition-colors cursor-pointer"
                  >
                    Ride With Us
                  </button>
                </li>
              </ul>

              <h4 className="text-[15px] font-bold text-[#282C3F] mt-6 mb-3.5">Legal</h4>
              <ul className="space-y-2.5 text-[14px] text-[#686B78]">
                {['Terms & Conditions', 'Cookie Policy', 'Privacy Policy'].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={onOpenHelp}
                      className="hover:text-[#282C3F] transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[15px] font-bold text-[#282C3F] mb-3.5">Available in:</h4>
              <ul className="space-y-2.5 text-[14px] text-[#686B78]">
                {['Bangalore', 'Gurgaon', 'Hyderabad', 'Delhi', 'Mumbai', 'Pune'].map((city) => (
                  <li key={city}>
                    <button
                      type="button"
                      onClick={() => onSelectCity(city)}
                      className="hover:text-[#282C3F] transition-colors cursor-pointer"
                    >
                      {city}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[15px] font-bold text-[#282C3F] mb-3.5">Life at Swiggy</h4>
              <ul className="space-y-2.5 text-[14px] text-[#686B78]">
                {['Explore With Swiggy', 'Swiggy News', 'Snackables'].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={onOpenHelp}
                      className="hover:text-[#282C3F] transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-[#D4D4DA] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[16px] sm:text-[18px] font-extrabold text-[#282C3F] text-center sm:text-left">
              For better experience, download the Swiggy app now
            </p>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-lg bg-[#282C3F] text-white text-xs font-bold tracking-wide">
                App Store
              </span>
              <span className="px-4 py-2 rounded-lg bg-[#282C3F] text-white text-xs font-bold tracking-wide">
                Google Play
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
