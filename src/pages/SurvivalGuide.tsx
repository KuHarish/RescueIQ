import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Briefcase, Power, Home, Radio, BatteryCharging, AlertTriangle, Phone, Volume2, ShieldAlert, CheckCircle2, XCircle, VolumeX } from 'lucide-react';
import { mockSurvivalSteps, mockReminders } from '../data/mockData';

export const SurvivalGuide: React.FC = () => {
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  // Map icon names to components
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Shield: Shield,
    Briefcase: Briefcase,
    Power: Power,
    Home: Home,
    Radio: Radio,
    BatteryCharging: BatteryCharging,
    AlertTriangle: AlertTriangle,
    Phone: Phone,
  };

  const handleVoiceToggle = () => {
    setIsPlayingVoice(!isPlayingVoice);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-gray-900">Safety & Survival Guides</h2>
        <p className="text-xs text-gray-500 font-semibold mt-1">Access medical and survival guides offline</p>
      </div>

      {/* Main Protocol Header Card */}
      <div className="bg-linear-to-r from-blue-700 to-indigo-800 text-white rounded-2xl p-5 sm:p-6 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-emerald-500 text-white rounded-full">
              Offline Available
            </span>
            <span className="text-xs text-blue-200 font-bold">Updated 2 hours ago</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold mt-2">Cyclone Mandous – Survival Protocol</h3>
          <p className="text-xs text-blue-100/90 font-medium mt-1">8 sequential safety steps • 12 min read • Voice navigation loaded</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-white/10 px-3.5 py-2 rounded-xl border border-white/15">
          <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
          <span className="text-xs font-bold">Auto-Sync Safe</span>
        </div>
      </div>

      {/* Voice Assistant Playing Overlay Banner */}
      {isPlayingVoice && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2.5 text-brand-blue">
            <Volume2 className="w-5 h-5 text-brand-blue" />
            <div className="text-xs font-bold">
              <span>Reading Step {activeStep || 1}: {mockSurvivalSteps[(activeStep || 1) - 1].title}</span>
              <p className="text-[10px] text-blue-600 font-medium">Use headphone or volume controls</p>
            </div>
          </div>
          <button 
            onClick={handleVoiceToggle} 
            className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100 hover:bg-blue-200 px-3 py-1.5 rounded-lg"
          >
            Mute
          </button>
        </div>
      )}

      {/* Step by step instructions grid */}
      <div>
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Step-by-Step Instructions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockSurvivalSteps.map((step) => {
            const IconComponent = iconMap[step.iconName] || Shield;
            const isStepActive = activeStep === step.stepNumber;
            
            return (
              <div 
                key={step.stepNumber}
                onClick={() => setActiveStep(step.stepNumber)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex gap-4 ${
                  isStepActive 
                    ? 'bg-blue-50/50 border-brand-blue shadow-sm' 
                    : 'bg-white border-gray-150 hover:bg-gray-50/30'
                }`}
              >
                {/* Step Icon Badge */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isStepActive ? 'bg-brand-blue text-white' : 'bg-blue-50 text-brand-blue'
                }`}>
                  <IconComponent className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 text-[9px] font-extrabold uppercase rounded-md ${
                      step.stepNumber === 5
                        ? 'bg-red-100 text-brand-red'
                        : step.stepNumber === 8
                        ? 'bg-blue-100 text-brand-blue'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      Step {step.stepNumber}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-gray-900 text-sm sm:text-base leading-snug">{step.title}</h4>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed mt-1">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Critical Reminders section */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Critical Reminders</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mockReminders.map((reminder, idx) => {
            const isDont = reminder.type === 'dont';
            return (
              <div 
                key={idx}
                className={`flex items-start gap-3 p-3.5 rounded-xl border ${
                  isDont 
                    ? 'bg-red-50/30 border-red-100 text-gray-800' 
                    : 'bg-emerald-50/20 border-emerald-100 text-gray-800'
                }`}
              >
                {isDont ? (
                  <XCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                )}
                <span className="text-xs sm:text-sm font-bold">{reminder.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Sticky Action Buttons */}
      <div className="flex gap-4 pt-2">
        <button
          onClick={handleVoiceToggle}
          className={`flex-1 px-4 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors border ${
            isPlayingVoice 
              ? 'bg-red-50 border-red-200 text-brand-red hover:bg-red-100' 
              : 'bg-white border-gray-250 text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm'
          }`}
        >
          {isPlayingVoice ? (
            <>
              <VolumeX className="w-4 h-4 text-brand-red" />
              <span>Stop Voice Guide</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-gray-500" />
              <span>Voice Guide</span>
            </>
          )}
        </button>

        <Link
          to="/sos"
          className="flex-1 px-4 py-3 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md shadow-red-500/10"
        >
          <ShieldAlert className="w-4 h-4 animate-pulse" />
          <span>Send SOS</span>
        </Link>
      </div>

    </div>
  );
};
