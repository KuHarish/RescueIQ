import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MapPin, Clock, Users, Star, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SOSSuccess: React.FC = () => {
  const navigate = useNavigate();
  const { sosDetails, cancelSOS, updateRescueStatus } = useApp();
  const [statusUpdated, setStatusUpdated] = useState<string | null>(null);

  // Fallback timestamp if sosDetails hasn't been populated via SOS trigger
  const displayTimestamp = sosDetails.timestamp || (() => {
    const now = new Date();
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const month = months[now.getMonth()];
    const day = now.getDate();
    const year = now.getFullYear();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${month} ${day}, ${year} - ${hours.toString().padStart(2, '0')}:${minutes}:${seconds} ${ampm} IST`;
  })();

  const handleUpdateStatus = () => {
    // Cycle rescue ETA status
    const statuses = [
      'Request Received - ETA ~22 minutes',
      'NDRF Responder Assigned - ETA ~15 minutes',
      'Rescue Squad Dispatched - ETA ~8 minutes',
      'Responder Nearby - Ground contact initiated'
    ];
    
    const currentIndex = statuses.indexOf(sosDetails.eta);
    const nextIndex = (currentIndex + 1) % statuses.length;
    
    updateRescueStatus(statuses[nextIndex]);
    setStatusUpdated(`Status Updated to: ${statuses[nextIndex].split(' - ')[0]}`);
    
    setTimeout(() => {
      setStatusUpdated(null);
    }, 3000);
  };

  const handleReturnHome = () => {
    cancelSOS();
    navigate('/');
  };

  return (
    <div className="-mx-4 sm:-mx-6 lg:-mx-8 -my-6 min-h-screen bg-linear-to-br from-green-950 via-emerald-800 to-green-900 text-white flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative pulse waves background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <div className="w-[400px] h-[400px] rounded-full border-4 border-white animate-pulse" />
        <div className="absolute w-[600px] h-[600px] rounded-full border-2 border-white animate-ping" />
      </div>

      {/* Success Notification Toast */}
      {statusUpdated && (
        <div className="fixed top-20 right-6 left-6 sm:left-auto sm:w-80 bg-white text-gray-900 text-xs sm:text-sm font-bold px-4 py-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-green-150 animate-bounce">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-green animate-ping" />
          <span>{statusUpdated}</span>
        </div>
      )}

      <div className="max-w-md w-full mx-auto space-y-6 z-10">
        
        {/* Core Success Header */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-white/10 backdrop-blur-md rounded-full border-2 border-white/35 flex items-center justify-center text-white mb-4 shadow-lg animate-glow">
            <ShieldCheck className="w-9 h-9 text-brand-green stroke-[2.5] fill-white/10" />
          </div>
          <h2 className="text-3xl font-black tracking-wider text-white">SOS SENT</h2>
          <p className="text-xs sm:text-sm text-green-100 font-semibold tracking-wide">
            Help is on the way • Stay calm & stay safe
          </p>
        </div>

        {/* Rescue Details Glass Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 shadow-xl space-y-4">
          {/* Timestamp Info */}
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-green-300 shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] text-green-300/80 font-bold uppercase tracking-wider block">Alert Timestamp</span>
              <p className="text-xs sm:text-sm font-bold text-white">{displayTimestamp}</p>
            </div>
          </div>

          {/* Location Shared Info */}
          <div className="flex items-start gap-3 pt-3 border-t border-white/10">
            <MapPin className="w-5 h-5 text-green-300 shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] text-green-300/80 font-bold uppercase tracking-wider block">Location Shared</span>
              <p className="text-xs sm:text-sm font-bold text-white">{sosDetails.location}</p>
            </div>
          </div>

          {/* Rescue Status Info */}
          <div className="flex items-start gap-3 pt-3 border-t border-white/10">
            <RefreshCw className="w-5 h-5 text-green-300 shrink-0 mt-0.5 animate-spin" style={{ animationDuration: '4s' }} />
            <div>
              <span className="text-[9px] text-green-300/80 font-bold uppercase tracking-wider block">Rescue Status</span>
              <p className="text-xs sm:text-sm font-extrabold text-white">{sosDetails.eta}</p>
            </div>
          </div>
        </div>

        {/* Contacts Notified Glass Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 shadow-xl space-y-3.5">
          <div className="flex items-center gap-2">
            <Users className="w-4.5 h-4.5 text-green-300" />
            <h3 className="text-xs font-bold text-green-300 uppercase tracking-widest">Contacts Notified</h3>
          </div>

          <div className="space-y-2.5">
            {sosDetails.contactsNotified.length > 0 ? (
              sosDetails.contactsNotified.map((contact, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-400" />
                    <span>{contact}</span>
                  </div>
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 bg-white/10 rounded border border-white/10 text-green-200">
                    {idx === 1 ? 'SMS Fallback' : 'Internet'}
                  </span>
                </div>
              ))
            ) : (
              <>
                <div className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-400 animate-pulse" />
                    <span>Kavitha Murugan (Wife)</span>
                  </div>
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 bg-white/10 rounded border border-white/10 text-green-250">
                    Internet
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-400 animate-pulse" />
                    <span>Arjun Murugan (Son)</span>
                  </div>
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 bg-white/10 rounded border border-white/10 text-green-250">
                    SMS Fallback
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-400 animate-pulse" />
                    <span>Tamil Nadu NDRF Unit 4</span>
                  </div>
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 bg-white/10 rounded border border-white/10 text-green-250">
                    Internet
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* While You Wait Checklist Card */}
        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 shadow-xl space-y-3.5">
          <h3 className="text-xs font-bold text-green-300 uppercase tracking-widest">While You Wait</h3>
          
          <div className="space-y-2.5 text-xs font-semibold text-green-50">
            <div className="flex items-start gap-2.5">
              <Star className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0 mt-0.5" />
              <span>Stay in a safe, visible location.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Star className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0 mt-0.5" />
              <span>Keep your phone charged and powered on.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Star className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0 mt-0.5" />
              <span>Wave bright clothing or use a flashlight to signal rescuers.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Star className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0 mt-0.5" />
              <span>Do not attempt risky self-rescue across water currents.</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col gap-3 pt-2">
          {/* Update status button */}
          <button
            onClick={handleUpdateStatus}
            className="w-full py-3 bg-white text-emerald-900 hover:bg-green-50 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-brand-green" />
            <span>Update My Status</span>
          </button>

          {/* Return home button */}
          <button
            onClick={handleReturnHome}
            className="w-full py-2.5 text-center text-xs font-bold text-green-200 hover:text-white transition-colors"
          >
            Return to Home
          </button>
        </div>

      </div>
    </div>
  );
};
