import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Radio, Heart } from 'lucide-react';

export const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-900 via-blue-800 to-indigo-950 flex flex-col items-center justify-center text-white px-6 relative overflow-hidden">
      {/* Background Ripple effects */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <div className="w-96 h-96 rounded-full border-4 border-white animate-pulse" />
        <div className="absolute w-[500px] h-[500px] rounded-full border-2 border-white animate-ping" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="flex flex-col items-center z-10 text-center"
      >
        {/* Animated Shield Logo */}
        <div className="relative mb-6">
          <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-brand-blue shadow-2xl relative z-10">
            <Shield className="w-14 h-14 stroke-[2.5]" />
          </div>
          <div className="absolute inset-0 bg-blue-400 rounded-3xl filter blur-xl opacity-30 animate-pulse z-0" />
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">
          Rescue<span className="text-blue-400">IQ</span>
        </h1>

        {/* Subtitle */}
        <p className="text-blue-100 font-medium max-w-xs mb-8 text-sm sm:text-base leading-relaxed">
          Intelligent Offline Disaster Response & Emergency Coordination
        </p>

        {/* Loading Spinner */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex gap-1.5 items-center justify-center">
            <span className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <span className="text-xs text-blue-200/80 font-bold uppercase tracking-widest">
            Initializing Safety Node
          </span>
        </div>
      </motion.div>

      {/* Footer Branding */}
      <div className="absolute bottom-10 z-10 flex flex-col items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-blue-200">
          <Radio className="w-3.5 h-3.5 text-blue-400" />
          <span>Offline Sync Enabled</span>
          <span className="w-1 h-1 rounded-full bg-blue-400" />
          <Heart className="w-3 h-3 text-brand-red animate-pulse" />
          <span>Made for Chennai</span>
        </div>
        <button 
          onClick={() => navigate('/')} 
          className="mt-2 text-xs font-semibold underline text-blue-300 hover:text-white transition-colors"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
};
