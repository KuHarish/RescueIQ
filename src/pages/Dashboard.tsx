import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CloudRain, Wind, Droplets, AlertTriangle, ShieldAlert, ArrowRight, Heart, Phone, HelpCircle, Activity, BarChart3 } from 'lucide-react';
import { mockWeather, mockAlerts, mockShelters } from '../data/mockData';

export const Dashboard: React.FC = () => {
  // We can select the active alerts
  const activeAlerts = Object.values(mockAlerts).filter(a => a.status === 'Active');
  
  return (
    <div className="space-y-6">
      {/* Top Banner Grid: Location and Weather */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Location Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between md:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Node</span>
            <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-ping" />
          </div>
          <div className="flex items-start gap-3">
            <div className="p-3 bg-blue-50 text-brand-blue rounded-xl">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">{mockWeather.location}</h2>
              <p className="text-xs text-gray-500 font-semibold mt-0.5">District: Chennai Corp</p>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-semibold">
            <span>GPS: 13.0827° N, 80.2707° E</span>
            <span className="text-brand-blue cursor-pointer hover:underline">Change Node</span>
          </div>
        </div>

        {/* Weather Card */}
        <div className="bg-linear-to-br from-blue-750 to-indigo-900 bg-indigo-950 text-white rounded-2xl p-5 shadow-sm md:col-span-2 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-bold text-blue-200/80 uppercase tracking-widest">Weather Status</span>
              <p className="text-2xl font-bold mt-1">{mockWeather.condition}</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold">{mockWeather.temp}°C</span>
              <p className="text-xs text-blue-200/80 font-bold mt-0.5">Feels like {mockWeather.temp - 2}°C</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/10 rounded-lg">
                <Droplets className="w-4 h-4 text-blue-300" />
              </div>
              <div>
                <p className="text-[10px] text-blue-200 font-bold uppercase">Humidity</p>
                <p className="text-sm font-semibold">{mockWeather.humidity}%</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/10 rounded-lg">
                <Wind className="w-4 h-4 text-blue-300" />
              </div>
              <div>
                <p className="text-[10px] text-blue-200 font-bold uppercase">Wind</p>
                <p className="text-sm font-semibold">{mockWeather.windSpeed} km/h</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/10 rounded-lg">
                <CloudRain className="w-4 h-4 text-blue-300" />
              </div>
              <div>
                <p className="text-[10px] text-blue-200 font-bold uppercase">Precip</p>
                <p className="text-sm font-semibold">Rain Alert</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High Risk Alert Banner */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 bg-brand-red text-white rounded-xl shadow-md shadow-red-500/10 shrink-0">
            <ShieldAlert className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red">High Risk Alert</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-ping" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mt-0.5">Cyclone Mandous approaching coastline</h3>
            <p className="text-xs text-gray-600 mt-1 max-w-2xl font-medium">
              Landfall expected today at 04:30 PM. Winds peaking up to 120 km/h. Evacuation active for low-lying areas.
            </p>
          </div>
        </div>
        <Link 
          to="/alerts" 
          className="w-full sm:w-auto px-4 py-2.5 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-red-500/15 shrink-0"
        >
          <span>View Evacuation Plan</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Quick Action Grid */}
      <div>
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link 
            to="/alerts" 
            className="group bg-white hover:bg-red-50/20 border border-gray-150 hover:border-red-200 rounded-2xl p-4 transition-all duration-200 shadow-sm flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-100 group-hover:bg-orange-200 text-orange-600 flex items-center justify-center transition-colors">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="mt-4">
              <h4 className="font-extrabold text-gray-900 text-sm sm:text-base">Active Alerts</h4>
              <p className="text-[11px] text-gray-500 font-semibold mt-0.5">Check risk maps & advisories</p>
            </div>
          </Link>

          <Link 
            to="/sos" 
            className="group bg-linear-to-br from-red-500 to-rose-600 text-white rounded-2xl p-4 transition-all duration-200 shadow-md shadow-red-500/10 hover:shadow-lg hover:shadow-red-500/20 flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-white/20 text-white flex items-center justify-center animate-pulse">
              <Phone className="w-5 h-5" />
            </div>
            <div className="mt-4">
              <h4 className="font-extrabold text-sm sm:text-base">Emergency SOS</h4>
              <p className="text-[11px] text-red-100 font-medium mt-0.5">Broadcast rescue signal</p>
            </div>
          </Link>

          <Link 
            to="/guide" 
            className="group bg-white hover:bg-blue-50/20 border border-gray-150 hover:border-blue-200 rounded-2xl p-4 transition-all duration-200 shadow-sm flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 group-hover:bg-blue-200 text-brand-blue flex items-center justify-center transition-colors">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div className="mt-4">
              <h4 className="font-extrabold text-gray-900 text-sm sm:text-base">Survival Guide</h4>
              <p className="text-[11px] text-gray-500 font-semibold mt-0.5">Step-by-step offline protocols</p>
            </div>
          </Link>

          <Link 
            to="/contacts" 
            className="group bg-white hover:bg-emerald-50/20 border border-gray-150 hover:border-emerald-200 rounded-2xl p-4 transition-all duration-200 shadow-sm flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 group-hover:bg-emerald-200 text-brand-green flex items-center justify-center transition-colors">
              <Activity className="w-5 h-5" />
            </div>
            <div className="mt-4">
              <h4 className="font-extrabold text-gray-900 text-sm sm:text-base">Rescue Contacts</h4>
              <p className="text-[11px] text-gray-500 font-semibold mt-0.5">Hotlines & emergency response</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Main Grid: Recent Alerts, Statistics, & Shelters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Columns (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Recent Alerts Section */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Active Alerts Map</h3>
              <Link to="/alerts" className="text-xs font-bold text-brand-blue flex items-center gap-1 hover:underline">
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-3.5">
              {activeAlerts.map((alert) => (
                <div 
                  key={alert.category}
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <div className={`p-2 rounded-lg text-white ${
                    alert.severity === 'Critical' ? 'bg-brand-red' : 'bg-orange-500'
                  }`}>
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base truncate">{alert.title}</h4>
                      <span className={`px-2 py-0.5 text-[10px] font-extrabold uppercase rounded-full border ${
                        alert.severity === 'Critical' 
                          ? 'bg-red-50 text-brand-red border-red-200' 
                          : 'bg-orange-50 text-orange-600 border-orange-200'
                      }`}>
                        {alert.severity}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium mt-1">Impact: {alert.impactTime}</p>
                    <p className="text-xs text-gray-650 mt-1.5 leading-relaxed line-clamp-2">{alert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Disaster Statistics Card */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-4 h-4 text-brand-blue" />
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Disaster Statistics</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Daily rainfall trend */}
              <div className="space-y-2">
                <span className="text-xs text-gray-500 font-semibold">Weekly Rainfall (Chennai Outer)</span>
                <div className="flex items-end justify-between h-28 pt-4 gap-2">
                  {[20, 45, 95, 120, 180, 110, 85].map((val, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                      <div 
                        className={`w-full rounded-t-sm transition-all duration-500 ${
                          idx === 4 ? 'bg-brand-red' : 'bg-brand-blue'
                        }`}
                        style={{ height: `${(val / 200) * 100}%` }}
                      />
                      <span className="text-[9px] text-gray-400 font-bold">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="text-[10px] text-gray-400 font-medium flex justify-between">
                  <span>Avg: 93.5 mm</span>
                  <span className="text-brand-red font-bold">Peak (Fri): 180 mm</span>
                </div>
              </div>

              {/* Statistics details */}
              <div className="space-y-4 flex flex-col justify-center">
                <div className="p-3 bg-blue-50/50 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Response Rate</span>
                    <p className="text-lg font-extrabold text-gray-900">94.2%</p>
                  </div>
                  <span className="text-xs text-brand-blue font-bold">+2.1% this week</span>
                </div>

                <div className="p-3 bg-emerald-50/50 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Shelter Capacity</span>
                    <p className="text-lg font-extrabold text-gray-900">800 / 1200</p>
                  </div>
                  <span className="text-xs text-brand-green font-bold">400 Safe Beds</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Columns (1 col) */}
        <div className="space-y-6">
          
          {/* Nearby Shelters Section */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Nearby Shelters</h3>
            
            <div className="space-y-4">
              {mockShelters.map((shelter) => {
                const occupancyPercentage = Math.round((shelter.occupancy / shelter.capacity) * 100);
                const isFull = shelter.status === 'Full';
                
                return (
                  <div 
                    key={shelter.name}
                    className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition-all flex flex-col gap-3"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-extrabold text-gray-900 text-sm sm:text-base leading-snug">{shelter.name}</h4>
                        <p className="text-xs text-gray-500 font-semibold mt-0.5">{shelter.distance} away • {shelter.address}</p>
                      </div>
                      <span className={`px-2 py-0.5 text-[10px] font-extrabold uppercase rounded-full ${
                        isFull 
                          ? 'bg-red-100 text-brand-red' 
                          : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {shelter.status}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-gray-500 font-bold">
                        <span>Occupancy ({occupancyPercentage}%)</span>
                        <span>{shelter.occupancy}/{shelter.capacity} people</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-500 ${
                            isFull 
                              ? 'bg-brand-red' 
                              : occupancyPercentage > 80 
                              ? 'bg-amber-500' 
                              : 'bg-brand-green'
                          }`}
                          style={{ width: `${occupancyPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Services Icons */}
                    <div className="flex items-center gap-3 mt-1 pt-2.5 border-t border-gray-100 text-[11px] text-gray-500 font-semibold">
                      {shelter.hasMedicalSupport && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-brand-blue rounded-md">
                          <Heart className="w-3.5 h-3.5 text-brand-blue fill-blue-100" />
                          Medical Support
                        </span>
                      )}
                      {shelter.hasPowerBackup && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-700 rounded-md">
                          <Activity className="w-3.5 h-3.5" />
                          Power Backup
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
