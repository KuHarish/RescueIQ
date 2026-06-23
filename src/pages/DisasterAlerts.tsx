import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, ArrowRight, ShieldAlert, Phone } from 'lucide-react';
import { mockAlerts, mockShelters } from '../data/mockData';

export const DisasterAlerts: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'Cyclone' | 'Flood' | 'Heatwave' | 'Earthquake'>('Cyclone');

  const alert = mockAlerts[activeCategory];

  const categories: Array<{ id: 'Cyclone' | 'Flood' | 'Heatwave' | 'Earthquake'; label: string }> = [
    { id: 'Cyclone', label: '🌀 Cyclone' },
    { id: 'Flood', label: '🌊 Flood' },
    { id: 'Heatwave', label: '🔥 Heatwave' },
    { id: 'Earthquake', label: '🌋 Earthquake' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-gray-900">Disaster Alerts & Zones</h2>
        <p className="text-xs text-gray-500 font-semibold mt-1">Real-time local tracking and rescue coordinates</p>
      </div>

      {/* Category Tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto no-scrollbar gap-2 pb-1">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-5 py-3 text-sm font-bold whitespace-nowrap rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'text-brand-blue bg-blue-50/80' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100/50'
              }`}
            >
              {cat.label}
              {isActive && (
                <motion.div 
                  layoutId="activeCategoryBorder" 
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue" 
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Alert details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Detailed Alert Card (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
              
              {/* Alert Meta Header */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 text-[11px] font-extrabold uppercase rounded-full border ${
                    alert.severity === 'Critical' || alert.severity === 'High'
                      ? 'bg-red-50 text-brand-red border-red-200'
                      : alert.severity === 'Medium'
                      ? 'bg-orange-50 text-orange-600 border-orange-200'
                      : 'bg-green-50 text-brand-green border-green-200'
                  }`}>
                    {alert.severity} Risk
                  </span>
                  
                  {alert.status === 'Active' ? (
                    <span className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-extrabold uppercase bg-red-100 text-brand-red rounded-full animate-pulse border border-red-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                      Active Alert
                    </span>
                  ) : alert.status === 'Standby' ? (
                    <span className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-extrabold uppercase bg-amber-50 text-amber-700 rounded-full border border-amber-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      Standby Advisory
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-extrabold uppercase bg-gray-50 text-gray-500 rounded-full border border-gray-200">
                      Clear Status
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-bold">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>Impact: {alert.impactTime}</span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">{alert.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mt-2.5">
                  {alert.description}
                </p>
              </div>

              {/* Severity Progress Bar */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-bold text-gray-500">
                  <span>Severity index</span>
                  <span className={`${
                    alert.severity === 'Critical' || alert.severity === 'High'
                      ? 'text-brand-red'
                      : alert.severity === 'Medium'
                      ? 'text-orange-600'
                      : 'text-brand-green'
                  }`}>{alert.severityValue}% (Maximum Danger)</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${alert.severityValue}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className={`h-full rounded-full ${
                      alert.severity === 'Critical' || alert.severity === 'High'
                        ? 'bg-linear-to-r from-red-500 to-rose-600'
                        : alert.severity === 'Medium'
                        ? 'bg-linear-to-r from-orange-400 to-amber-500'
                        : 'bg-linear-to-r from-emerald-400 to-brand-green'
                    }`}
                  />
                </div>
              </div>

              {/* Quick Advisory list */}
              <div className="pt-3 border-t border-gray-150">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2.5">Immediate Steps Required</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                  <div className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg">
                    <span className="w-2 h-2 rounded-full bg-brand-red" />
                    <span>Evacuate coastal/low areas immediately</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg">
                    <span className="w-2 h-2 rounded-full bg-brand-red" />
                    <span>Unplug key electrical items</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg">
                    <span className="w-2 h-2 rounded-full bg-brand-red" />
                    <span>Tune in All India Radio for instructions</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-lg">
                    <span className="w-2 h-2 rounded-full bg-brand-red" />
                    <span>Pack medication & basic drinking water</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/guide"
                  className="flex-1 px-4 py-3 bg-blue-50 hover:bg-blue-100 text-brand-blue rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors border border-blue-100"
                >
                  <span>Open Safety Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/sos"
                  className="flex-1 px-4 py-3 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md shadow-red-500/10"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Send Urgent SOS</span>
                </Link>
              </div>

            </div>
          </div>

          {/* Shelters Filtered for Category (1 col) */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Dedicated Shelters</h3>
              
              <div className="space-y-4">
                {mockShelters.map((shelter) => {
                  const occupancyPercentage = Math.round((shelter.occupancy / shelter.capacity) * 100);
                  const isFull = shelter.status === 'Full';
                  
                  return (
                    <div 
                      key={shelter.name}
                      className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 flex flex-col gap-3"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-extrabold text-gray-900 text-xs sm:text-sm leading-snug">{shelter.name}</h4>
                          <p className="text-[10px] text-gray-500 font-semibold mt-0.5">{shelter.distance} away • {shelter.address}</p>
                        </div>
                        <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full ${
                          isFull 
                            ? 'bg-red-100 text-brand-red' 
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {shelter.status}
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-gray-500 font-bold">
                          <span>Occupancy ({occupancyPercentage}%)</span>
                          <span>{shelter.occupancy}/{shelter.capacity} beds</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${
                              isFull ? 'bg-brand-red' : 'bg-brand-green'
                            }`}
                            style={{ width: `${occupancyPercentage}%` }}
                          />
                        </div>
                      </div>

                      {/* Contact Details */}
                      <div className="flex items-center justify-between text-[10px] text-gray-500 font-semibold pt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gray-400" />
                          Safe Zone Location
                        </span>
                        <a 
                          href={`tel:${shelter.phone}`} 
                          className="flex items-center gap-1 text-brand-blue font-bold hover:underline"
                        >
                          <Phone className="w-3 h-3" />
                          {shelter.phone}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
