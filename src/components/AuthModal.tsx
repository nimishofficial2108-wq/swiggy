import React, { useState } from 'react';
import { X, LogOut, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SwiggyLogoIcon } from './Navbar';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { user, loginUser, logoutUser } = useCart();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetAndClose = () => {
    setError('');
    setStep('details');
    setOtp('');
    onClose();
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.replace(/\D/g, '').length !== 4) {
      setError('Enter any 4-digit OTP (e.g. 1234) to continue.');
      return;
    }
    const finalName = name.trim() || 'Aarav Sharma';
    const parts = finalName.split(/\s+/);
    const initials = (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
    loginUser({
      name: finalName,
      phone: phone.replace(/\D/g, ''),
      initials,
    });
    resetAndClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] animate-fade-in"
        onClick={resetAndClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'login' ? 'Login' : 'Sign up'}
        className="relative z-10 w-full max-w-[420px] h-full bg-white flex flex-col shadow-2xl p-6 sm:p-8 overflow-y-auto animate-slide-in-right"
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close sign in drawer"
          className="self-start p-2 -ml-2 rounded-full hover:bg-[#F1F1F6] text-[#282C3F] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {user ? (
          <div className="mt-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#282C3F] text-white text-xl font-extrabold flex items-center justify-center">
                {user.initials}
              </div>
              <div>
                <h2 className="text-[22px] font-extrabold text-[#282C3F]">{user.name}</h2>
                <p className="text-[14px] text-[#686B78] tabular-nums">+91 {user.phone}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#EBF7F2] border border-[#1BA672]/20 p-4 flex items-center gap-3 text-[#1BA672]">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <p className="text-[13px] font-semibold">
                You are signed in and ready for express checkout.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                logoutUser();
                resetAndClose();
              }}
              className="w-full py-3.5 rounded-xl border border-[#E43B4F] text-[#E43B4F] text-[14px] font-extrabold uppercase tracking-wide hover:bg-[#FFF5F6] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[28px] font-extrabold text-[#282C3F] tracking-tight">
                  {step === 'otp'
                    ? 'Enter OTP'
                    : mode === 'login'
                      ? 'Login'
                      : 'Sign up'}
                </h2>
                {step === 'details' ? (
                  <p className="mt-1 text-[13.5px] text-[#686B78]">
                    or{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode((prev) => (prev === 'login' ? 'signup' : 'login'));
                        setError('');
                      }}
                      className="text-[#FC8019] font-bold hover:underline cursor-pointer"
                    >
                      {mode === 'login' ? 'create an account' : 'login to your account'}
                    </button>
                  </p>
                ) : (
                  <p className="mt-1 text-[13.5px] text-[#686B78] tabular-nums">
                    Sent to +91 {phone}{' '}
                    <button
                      type="button"
                      onClick={() => setStep('details')}
                      className="text-[#FC8019] font-bold hover:underline cursor-pointer"
                    >
                      Change
                    </button>
                  </p>
                )}
                <div className="w-8 h-[2px] bg-[#282C3F] mt-4" />
              </div>

              <SwiggyLogoIcon className="w-16 h-16 shrink-0" />
            </div>

            {step === 'details' ? (
              <form onSubmit={handleSendOtp} className="mt-8 space-y-4">
                <div>
                  <label className="block text-[12px] font-bold text-[#686B78] uppercase tracking-wider mb-1.5">
                    Phone number
                  </label>
                  <div className="flex rounded-xl border border-[#D4D4DA] overflow-hidden focus-within:border-[#FC8019] focus-within:ring-2 focus-within:ring-[#FC8019]/30">
                    <span className="px-3.5 py-3.5 bg-[#F9F9FB] text-[14px] font-bold text-[#686B78] border-r border-[#E9E9EB]">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="10-digit mobile number"
                      autoFocus
                      className="flex-1 px-4 py-3.5 text-[15px] font-semibold text-[#282C3F] placeholder:font-normal placeholder:text-[#93959F] focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label className="block text-[12px] font-bold text-[#686B78] uppercase tracking-wider mb-1.5">
                      Full name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3.5 rounded-xl border border-[#D4D4DA] text-[15px] font-medium text-[#282C3F] placeholder:text-[#93959F] focus:outline-none focus:border-[#FC8019] focus:ring-2 focus:ring-[#FC8019]/30"
                    />
                  </div>
                )}

                {error && <p className="text-[12.5px] font-semibold text-[#E43B4F]">{error}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#FC8019] hover:bg-[#E06D0D] text-white text-[14px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {mode === 'login' ? 'Send OTP' : 'Continue'}
                </button>

                <p className="text-[11.5px] text-[#686B78] leading-relaxed">
                  Demo sign-in: enter any 10-digit phone number and verify with any 4-digit OTP.
                </p>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="mt-8 space-y-4">
                <div>
                  <label className="block text-[12px] font-bold text-[#686B78] uppercase tracking-wider mb-1.5">
                    4-Digit One Time Password
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="1234"
                    autoFocus
                    className="w-full px-4 py-3.5 rounded-xl border border-[#D4D4DA] text-[20px] font-extrabold tracking-[0.5em] text-center text-[#282C3F] placeholder:text-[#C2C4CC] focus:outline-none focus:border-[#FC8019] focus:ring-2 focus:ring-[#FC8019]/30 tabular-nums"
                  />
                </div>

                {error && <p className="text-[12.5px] font-semibold text-[#E43B4F]">{error}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#1BA672] hover:bg-[#169162] text-white text-[14px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Verify OTP
                </button>

                <p className="text-[12px] text-[#686B78] text-center">
                  Use demo OTP <strong className="text-[#282C3F]">1234</strong>
                </p>
              </form>
            )}
          </>
        )}
      </aside>
    </div>
  );
};
