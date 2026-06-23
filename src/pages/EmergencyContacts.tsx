import React, { useState } from 'react';
import { Shield, Activity, Flame, AlertTriangle, Phone, MessageSquare } from 'lucide-react';
import { mockHotlines, mockFamilyContacts, mockResponseTeams } from '../data/mockData';

export const EmergencyContacts: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerCallSimulate = (name: string, number: string) => {
    setToastMessage(`Dialing ${name} (${number})...`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const triggerMessageSimulate = (name: string, number: string) => {
    setToastMessage(`Opening SMS gateway to ${name} (${number})...`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const getHotlineIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return Shield;
      case 'Activity':
        return Activity;
      case 'Flame':
        return Flame;
      case 'AlertTriangle':
      default:
        return AlertTriangle;
    }
  };

  const getHotlineColors = (theme: 'blue' | 'red' | 'orange' | 'green') => {
    switch (theme) {
      case 'blue':
        return {
          bg: 'bg-blue-50/70 border-blue-100 hover:bg-blue-50 text-brand-blue',
          iconBg: 'bg-blue-100 text-brand-blue',
          numColor: 'text-brand-blue'
        };
      case 'red':
        return {
          bg: 'bg-red-50/70 border-red-100 hover:bg-red-50 text-brand-red',
          iconBg: 'bg-red-100 text-brand-red',
          numColor: 'text-brand-red'
        };
      case 'orange':
        return {
          bg: 'bg-orange-50/70 border-orange-100 hover:bg-orange-50 text-orange-600',
          iconBg: 'bg-orange-100 text-orange-600',
          numColor: 'text-orange-600'
        };
      case 'green':
        return {
          bg: 'bg-emerald-50/70 border-emerald-100 hover:bg-emerald-50 text-brand-green',
          iconBg: 'bg-emerald-100 text-brand-green',
          numColor: 'text-brand-green'
        };
    }
  };

  return (
    <div className="space-y-6 relative">
      {/* Toast Alert overlay */}
      {toastMessage && (
        <div className="fixed top-20 right-6 left-6 sm:left-auto sm:w-80 bg-gray-900/95 backdrop-blur-md text-white text-xs sm:text-sm font-bold px-4 py-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-white/10 animate-bounce">
          <div className="w-2 h-2 rounded-full bg-brand-green animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-gray-900">Emergency Directory</h2>
        <p className="text-xs text-gray-500 font-semibold mt-1">Direct hotlines and response coordinates</p>
      </div>

      {/* Emergency Hotlines Grid */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Emergency Hotlines</h3>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {mockHotlines.map((hotline) => {
            const Icon = getHotlineIcon(hotline.iconName);
            const style = getHotlineColors(hotline.colorTheme);
            return (
              <div
                key={hotline.name}
                onClick={() => triggerCallSimulate(hotline.name, hotline.number)}
                className={`p-4 rounded-xl border cursor-pointer select-none transition-all duration-200 flex items-center justify-between gap-3 ${style.bg}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg shrink-0 ${style.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-550 leading-tight">{hotline.name}</h4>
                    <span className={`text-sm sm:text-base font-black ${style.numColor}`}>{hotline.number}</span>
                  </div>
                </div>
                <Phone className="w-4 h-4 text-gray-400 shrink-0 hidden sm:block" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Family & Personal Contacts Section */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Family & Personal</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockFamilyContacts.map((contact) => (
            <div 
              key={contact.name}
              className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${contact.color} text-white flex items-center justify-center text-sm font-bold shadow-sm`}>
                  {contact.initial}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">{contact.name}</h4>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5">{contact.role}</p>
                  <p className="text-[10px] text-gray-450 font-bold font-mono mt-0.5">{contact.phone}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {/* Call Button */}
                <button
                  onClick={() => triggerCallSimulate(contact.name, contact.phone)}
                  className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-brand-red flex items-center justify-center border border-red-100 transition-colors"
                  title="Call Contact"
                >
                  <Phone className="w-3.5 h-3.5" />
                </button>
                {/* Message Button */}
                <button
                  onClick={() => triggerMessageSimulate(contact.name, contact.phone)}
                  className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 text-brand-blue flex items-center justify-center border border-blue-100 transition-colors"
                  title="Send Message"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Response Teams Section */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Response Teams</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockResponseTeams.map((team) => {
            const isAvailable = team.status === 'Available';
            return (
              <div 
                key={team.name}
                className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${team.color} text-white flex items-center justify-center text-sm font-bold shrink-0 shadow-sm`}>
                    {team.initial}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">{team.name}</h4>
                    <p className="text-[10px] text-gray-500 font-semibold mt-0.5">{team.role}</p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-brand-green animate-pulse' : 'bg-purple-500'}`} />
                      <span className={`text-[9px] font-extrabold uppercase rounded-full px-1.5 py-0.5 border ${
                        isAvailable 
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-100' 
                          : 'bg-purple-50 text-purple-700 border-purple-150'
                      }`}>
                        {team.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dial Button */}
                <button
                  onClick={() => triggerCallSimulate(team.name, team.phone)}
                  className="w-9 h-9 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-brand-green flex items-center justify-center transition-colors"
                  title="Call Response Team"
                >
                  <Phone className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
