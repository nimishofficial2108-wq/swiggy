import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChefHat,
  Bike,
  MapPin,
  Phone,
  Clock,
  X,
  Home,
} from 'lucide-react';
import { ActiveOrder } from '../types';
import { VegBadge } from './VegBadge';

interface OrderTrackerModalProps {
  order: ActiveOrder | null;
  onClose: () => void;
}

const ORDER_STEPS = [
  {
    id: 0,
    title: 'Order Received',
    subtitle: 'Confirmed with the restaurant kitchen',
    icon: CheckCircle2,
  },
  {
    id: 1,
    title: 'Restaurant is Preparing Your Food',
    subtitle: 'Freshly cooking your dishes with care',
    icon: ChefHat,
  },
  {
    id: 2,
    title: 'Delivery Partner Assigned',
    subtitle: 'Ramesh Kumar has reached the restaurant',
    icon: Phone,
  },
  {
    id: 3,
    title: 'Out for Delivery',
    subtitle: 'On the way to your doorstep',
    icon: Bike,
  },
];

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({ order, onClose }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(26 * 60);

  useEffect(() => {
    if (!order) return;
    setActiveStep(0);
    setSecondsLeft(order.etaMinutes * 60);

    const stepTimer = window.setInterval(() => {
      setActiveStep((prev) => (prev < ORDER_STEPS.length - 1 ? prev + 1 : prev));
    }, 4500);

    const countdown = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 60 ? prev - 15 : 60));
    }, 1000);

    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(countdown);
    };
  }, [order]);

  if (!order) return null;

  const minsRemaining = Math.max(1, Math.ceil(secondsLeft / 60));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Live order tracker"
        className="relative z-10 w-full max-w-[520px] max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-scale-up"
      >
        {/* Top Banner */}
        <div className="bg-[#1BA672] text-white px-6 py-5 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="absolute right-4 top-4 p-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <p className="text-[12px] font-bold uppercase tracking-wider text-white/80">
            Order #{order.orderId} • Placed at {order.placedAt}
          </p>
          <h2 className="mt-1 text-[22px] sm:text-[24px] font-extrabold tracking-tight">
            {ORDER_STEPS[activeStep].title}
          </h2>

          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-[13px] font-bold tabular-nums">
            <Clock className="w-4 h-4" />
            <span>Arriving in ~{minsRemaining} mins</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Progress Bar */}
          <div>
            <div className="h-2 rounded-full bg-[#E9E9EB] overflow-hidden">
              <div
                className="h-full bg-[#1BA672] transition-all duration-700 ease-out rounded-full"
                style={{ width: `${((activeStep + 1) / ORDER_STEPS.length) * 100}%` }}
              />
            </div>

            {/* 4-Step Timeline */}
            <ol className="mt-5 space-y-4">
              {ORDER_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isDone = idx < activeStep;
                const isCurrent = idx === activeStep;
                return (
                  <li key={step.id} className="flex items-start gap-3.5">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isDone || isCurrent
                          ? 'bg-[#1BA672] text-white'
                          : 'bg-[#F1F1F6] text-[#93959F]'
                      } ${isCurrent ? 'ring-4 ring-[#1BA672]/20' : ''}`}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <div className="pt-0.5">
                      <p
                        className={`text-[14px] font-bold ${
                          isDone || isCurrent ? 'text-[#282C3F]' : 'text-[#93959F]'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="text-[12px] text-[#686B78] mt-0.5">{step.subtitle}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Delivery Partner & Address */}
          <div className="rounded-2xl bg-[#F9F9FB] border border-[#E9E9EB] p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#FFF3E8] text-[#FC8019] flex items-center justify-center shrink-0">
                  <Bike className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[13.5px] font-bold text-[#282C3F]">
                    {order.deliveryPartnerName}
                  </p>
                  <p className="text-[12px] text-[#686B78] tabular-nums">
                    Delivery Partner • {order.deliveryPartnerPhone}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#1BA672] bg-[#EBF7F2] px-2.5 py-1 rounded-full">
                On Time
              </span>
            </div>

            <div className="pt-3 border-t border-[#E9E9EB] flex items-start gap-2.5 text-[12.5px] text-[#686B78]">
              <MapPin className="w-4 h-4 text-[#FC8019] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#282C3F]">Delivering to:</strong> {order.address}
              </span>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <h3 className="text-[13px] font-extrabold text-[#282C3F] uppercase tracking-wider mb-2.5">
              From {order.restaurantName}
            </h3>
            <ul className="space-y-2 text-[13px]">
              {order.items.map((item, i) => (
                <li key={i} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <VegBadge isVeg={item.isVeg} size="sm" />
                    <span className="text-[#282C3F] truncate">
                      {item.name} × {item.quantity}
                    </span>
                  </div>
                  <span className="font-semibold text-[#282C3F] tabular-nums shrink-0">
                    ₹{item.price * item.quantity}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 pt-3 border-t border-[#E9E9EB] flex justify-between text-[14px] font-extrabold text-[#282C3F] tabular-nums">
              <span>Total Paid</span>
              <span>₹{order.totalPaid}</span>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 border-t border-[#E9E9EB] bg-white shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#FC8019] hover:bg-[#E06D0D] text-white text-[14px] font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};
