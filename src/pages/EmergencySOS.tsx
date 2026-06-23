import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ShieldAlert, MapPin, Wifi, MessageSquare, Bluetooth, Check, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockFamilyContacts, mockResponseTeams } from '../data/mockData';

export const EmergencySOS: React.FC = () => {
  const navigate = useNavigate();
  const { triggerSOS, networkStatus } = useApp();

  // Multi-select for transmission methods
  const [selectedMethods, setSelectedMethods] = useState<string[]>(['Internet', 'SMS Gateway']);
  // Multi-select for contacts
  const [selectedContacts, setSelectedContacts] = useState<string[]>([
    'Kavitha Murugan (Wife)',
    'Arjun Murugan (Son)',
    'Tamil Nadu NDRF Unit 4'
  ]);

  const toggleMethod = (method: string) => {
    setSelectedMethods(prev => 
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  const toggleContact = (contactName: string) => {
    setSelectedContacts(prev => 
      prev.includes(contactName) ? prev.filter(c => c !== contactName) : [...prev, contactName]
    );
  };

  const handleActivateSOS = () => {
    // Register the SOS event in context
    triggerSOS(selectedContacts, selectedMethods);
    // Redirect to Success page
    navigate('/sos-success');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="text-center sm:text-left">
        <h2 className="text-2xl font-extrabold text-gray-900">Emergency Dispatch Portal</h2>
        <p className="text-xs text-gray-500 font-semibold mt-1">Broadcast high-priority distress signals instantly</p>
      </div>

      {/* SOS Button Section */}
      <div className="flex flex-col items-center justify-center py-6 bg-white rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
        {/* Decorative Ring background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-56 h-56 rounded-full border border-red-100 animate-ripple-1" />
          <div className="absolute w-72 h-72 rounded-full border border-red-100 animate-ripple-2" />
          <div className="absolute w-[360px] h-[360px] rounded-full border border-red-100/50 animate-ripple-3" />
        </div>

        {/* Circular pulsing SOS Button */}
        <button
          onClick={handleActivateSOS}
          className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 bg-linear-to-tr from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white rounded-full flex flex-col items-center justify-center shadow-xl shadow-red-500/30 transition-all duration-300 animate-sos-pulse active:scale-95"
        >
          <ShieldAlert className="w-10 h-10 animate-bounce" />
          <span className="text-2xl sm:text-3xl font-black tracking-widest mt-1">SOS</span>
          <span className="text-[10px] uppercase font-bold text-red-100 tracking-wider mt-0.5">Press to trigger</span>
        </button>

        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-6 z-10">
          Instant Dispatch Mode Enabled
        </p>
      </div>

      {/* GPS Location Placeholder */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 text-brand-blue rounded-xl">
            <MapPin className="w-5 h-5 text-brand-blue" />
          </div>
          <div>
            <span className="text-[9px] text-gray-450 font-bold uppercase tracking-wider block">Lock Status</span>
            <span className="text-xs sm:text-sm font-extrabold text-gray-900">13.0827° N, 80.2707° E – Chennai</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-brand-green border border-emerald-100 rounded-full text-[10px] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
          <span>GPS Locked (±4m)</span>
        </div>
      </div>

      {/* Grid: Transmission Methods and Contacts List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Transmission Methods */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-bold text-gray-450 uppercase tracking-widest">Transmission Methods</h3>
            <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Select pathways for signal broadcast</p>
          </div>

          <div className="space-y-2.5">
            {/* Internet Method */}
            <div 
              onClick={() => toggleMethod('Internet')}
              className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedMethods.includes('Internet') 
                  ? 'border-brand-blue bg-blue-50/20' 
                  : 'border-gray-150 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${networkStatus.internet ? 'bg-emerald-150 text-emerald-800 bg-emerald-50' : 'bg-red-50 text-brand-red'}`}>
                  <Wifi className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900">Web / Internet Protocol</h4>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5">
                    {networkStatus.internet ? 'Connected - High speed sync' : 'Disconnected - Offline'}
                  </p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                selectedMethods.includes('Internet') ? 'bg-brand-blue border-brand-blue text-white' : 'border-gray-300'
              }`}>
                {selectedMethods.includes('Internet') && <Check className="w-3.5 h-3.5 stroke-3" />}
              </div>
            </div>

            {/* SMS Fallback */}
            <div 
              onClick={() => toggleMethod('SMS Gateway')}
              className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedMethods.includes('SMS Gateway') 
                  ? 'border-brand-blue bg-blue-50/20' 
                  : 'border-gray-150 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-brand-blue rounded-lg">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900">SMS Gateway Fallback</h4>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Cellular network text backup</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                selectedMethods.includes('SMS Gateway') ? 'bg-brand-blue border-brand-blue text-white' : 'border-gray-300'
              }`}>
                {selectedMethods.includes('SMS Gateway') && <Check className="w-3.5 h-3.5 stroke-3" />}
              </div>
            </div>

            {/* Bluetooth Mesh */}
            <div 
              onClick={() => toggleMethod('Bluetooth Mesh')}
              className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedMethods.includes('Bluetooth Mesh') 
                  ? 'border-brand-blue bg-blue-50/20' 
                  : 'border-gray-150 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                  <Bluetooth className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900">Bluetooth Mesh Relay</h4>
                  <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Offline local peer-to-peer ping</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                selectedMethods.includes('Bluetooth Mesh') ? 'bg-brand-blue border-brand-blue text-white' : 'border-gray-300'
              }`}>
                {selectedMethods.includes('Bluetooth Mesh') && <Check className="w-3.5 h-3.5 stroke-3" />}
              </div>
            </div>

          </div>
        </div>

        {/* Contacts to Notify */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-bold text-gray-450 uppercase tracking-widest">Contacts to Notify</h3>
            <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Select recipients of the SOS broadcast</p>
          </div>

          <div className="space-y-2">
            {/* Family Contacts */}
            {mockFamilyContacts.map((c) => {
              const fullName = `${c.name} (${c.role})`;
              const isChecked = selectedContacts.includes(fullName);
              
              return (
                <div 
                  key={c.name}
                  onClick={() => toggleContact(fullName)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all duration-150 ${
                    isChecked ? 'border-brand-blue bg-blue-50/10' : 'border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${c.color} text-white flex items-center justify-center text-xs font-bold`}>
                      {c.initial}
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900">{c.name}</h4>
                      <p className="text-[10px] text-gray-450 font-semibold mt-0.5">{c.role} • {c.phone}</p>
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    isChecked ? 'bg-brand-blue border-brand-blue text-white' : 'border-gray-300'
                  }`}>
                    {isChecked && <Check className="w-3 h-3 stroke-3" />}
                  </div>
                </div>
              );
            })}

            {/* Official Response */}
            {mockResponseTeams.slice(0, 1).map((c) => {
              const fullName = c.name;
              const isChecked = selectedContacts.includes(fullName);
              
              return (
                <div 
                  key={c.name}
                  onClick={() => toggleContact(fullName)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all duration-150 ${
                    isChecked ? 'border-brand-blue bg-blue-50/10' : 'border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                      NDRF
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900">{c.name}</h4>
                      <p className="text-[10px] text-gray-450 font-semibold mt-0.5">Emergency Command Center</p>
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    isChecked ? 'bg-brand-blue border-brand-blue text-white' : 'border-gray-300'
                  }`}>
                    {isChecked && <Check className="w-3 h-3 stroke-3" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Warnings & Instructions */}
      <div className="bg-red-50 border border-red-100 rounded-xl p-4">
        <h4 className="text-xs font-bold text-brand-red uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Shield className="w-4 h-4" />
          Critical Emergency Instruction
        </h4>
        <p className="text-xs text-gray-600 font-medium leading-relaxed">
          Warning: Initiating SOS will broadcast your exact coordinates to emergency services and your designated guardians. It will continuously transmit telemetry reports using available transport pathways. Pressing the button will initiate the alert sequence.
        </p>
      </div>

      {/* Bottom Dispatch Button */}
      <button
        onClick={handleActivateSOS}
        disabled={selectedContacts.length === 0 || selectedMethods.length === 0}
        className="w-full py-3.5 bg-brand-red hover:bg-brand-red-hover disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors shadow-md shadow-red-500/15"
      >
        <ShieldAlert className="w-5 h-5" />
        <span>Activate Emergency SOS</span>
      </button>

    </div>
  );
};
