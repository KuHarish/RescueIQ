import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, WifiOff, MessageSquare, Bluetooth, Send, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OfflineCommunication: React.FC = () => {
  const { networkStatus, toggleNetwork, offlineMessages, queueMessage } = useApp();
  const [customMsg, setCustomMsg] = useState('EMERGENCY: I am safe at [location]. Need assistance. – Sent via RescueIQ');
  const [selectedTransport, setSelectedTransport] = useState<'SMS' | 'BT Mesh'>('SMS');

  const handleQueueMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) return;

    // Queue the message
    queueMessage(customMsg, selectedTransport);
    
    // Clear input or reset to template
    setCustomMsg('EMERGENCY: I am safe at [location]. Need assistance. – Sent via RescueIQ');
  };

  const getStatusStyle = (status: 'Pending' | 'Delayed' | 'Sent') => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-50 text-amber-700 border-amber-250';
      case 'Delayed':
        return 'bg-purple-50 text-purple-700 border-purple-250';
      case 'Sent':
        return 'bg-emerald-50 text-emerald-800 border-emerald-250';
    }
  };

  const getTransportIcon = (transport: 'SMS' | 'BT Mesh') => {
    return transport === 'SMS' ? MessageSquare : Bluetooth;
  };

  const pendingCount = offlineMessages.filter(m => m.status === 'Pending' || m.status === 'Delayed').length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-gray-900">Offline Message Sync</h2>
        <p className="text-xs text-gray-500 font-semibold mt-1">Simulate local networks, SMS gateways, and Bluetooth mesh routing</p>
      </div>

      {/* Network Status Toggles Grid */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-gray-450 uppercase tracking-widest">Network Toggles (Simulate Connectivity)</h3>
          <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Click any card below to connect/disconnect that pathway</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Internet Toggle */}
          <div 
            onClick={() => toggleNetwork('internet')}
            className={`p-4 rounded-xl border cursor-pointer select-none transition-all duration-200 flex flex-col gap-2 ${
              networkStatus.internet 
                ? 'bg-emerald-50/20 border-emerald-350 text-emerald-800' 
                : 'bg-red-50/20 border-red-300 text-brand-red'
            }`}
          >
            <div className="flex justify-between items-center">
              {networkStatus.internet ? <Wifi className="w-6 h-6" /> : <WifiOff className="w-6 h-6" />}
              <span className={`w-2.5 h-2.5 rounded-full ${networkStatus.internet ? 'bg-brand-green' : 'bg-brand-red animate-pulse'}`} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-gray-900">Cellular / WiFi</h4>
              <p className="text-[10px] text-gray-500 font-semibold mt-0.5">{networkStatus.internet ? 'Internet Connected' : 'Internet Offline'}</p>
            </div>
          </div>

          {/* SMS Toggle */}
          <div 
            onClick={() => toggleNetwork('sms')}
            className={`p-4 rounded-xl border cursor-pointer select-none transition-all duration-200 flex flex-col gap-2 ${
              networkStatus.sms 
                ? 'bg-blue-50/25 border-blue-350 text-brand-blue' 
                : 'bg-gray-100 border-gray-300 text-gray-400'
            }`}
          >
            <div className="flex justify-between items-center">
              <MessageSquare className="w-6 h-6" />
              <span className={`w-2.5 h-2.5 rounded-full ${networkStatus.sms ? 'bg-brand-blue' : 'bg-gray-350'}`} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-gray-900">SMS Channel</h4>
              <p className="text-[10px] text-gray-500 font-semibold mt-0.5">{networkStatus.sms ? 'Carrier Network OK' : 'No Signal'}</p>
            </div>
          </div>

          {/* Bluetooth Toggle */}
          <div 
            onClick={() => toggleNetwork('bluetooth')}
            className={`p-4 rounded-xl border cursor-pointer select-none transition-all duration-200 flex flex-col gap-2 ${
              networkStatus.bluetooth 
                ? 'bg-purple-50/25 border-purple-350 text-purple-700' 
                : 'bg-gray-100 border-gray-300 text-gray-400'
            }`}
          >
            <div className="flex justify-between items-center">
              <Bluetooth className="w-6 h-6" />
              <span className={`w-2.5 h-2.5 rounded-full ${networkStatus.bluetooth ? 'bg-purple-500' : 'bg-gray-350'}`} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-gray-900">Bluetooth Mesh</h4>
              <p className="text-[10px] text-gray-500 font-semibold mt-0.5">{networkStatus.bluetooth ? 'Mesh Relay Node OK' : 'Mesh Disabled'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sync Status Banner */}
      <div className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
        pendingCount === 0 
          ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
          : 'bg-amber-50 border-amber-100 text-amber-800'
      }`}>
        <div className="flex items-center gap-2.5">
          {pendingCount === 0 ? (
            <CheckCircle2 className="w-5 h-5 text-brand-green" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-600 animate-bounce" />
          )}
          <span className="text-xs sm:text-sm font-bold">
            {pendingCount === 0 
              ? 'All emergency messages successfully synced to remote server.' 
              : `Pending Sync: ${pendingCount} offline message(s) queued for transmission.`
            }
          </span>
        </div>
        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 bg-white rounded-md border shadow-sm shrink-0">
          {pendingCount === 0 ? 'Restored' : 'Pending'}
        </span>
      </div>

      {/* Stored Emergency Messages Timeline */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-gray-450 uppercase tracking-widest">Stored Emergency Messages</h3>
        
        <div className="space-y-3.5 max-h-96 overflow-y-auto no-scrollbar pr-1">
          <AnimatePresence initial={false}>
            {offlineMessages.map((msg) => {
              const TransportIcon = getTransportIcon(msg.transport);
              return (
                <motion.div 
                  key={msg.id}
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 14 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-xl border border-gray-100 bg-gray-50/30 flex flex-col gap-2.5"
                >
                  <p className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">{msg.text}</p>
                  
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-[10px] text-gray-500 font-semibold">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full border ${getStatusStyle(msg.status)}`}>
                        {msg.status}
                      </span>
                      <span className="flex items-center gap-1">
                        <TransportIcon className="w-3.5 h-3.5" />
                        {msg.transport}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-gray-405">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{msg.date}, {msg.time}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Quick Message Input Form */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-gray-450 uppercase tracking-widest">Quick Message Composer</h3>
          <p className="text-[10px] text-gray-500 font-semibold mt-0.5">Assemble a quick message template or type below to queue</p>
        </div>

        <form onSubmit={handleQueueMessage} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 block">Message Content</label>
            <textarea
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              rows={3}
              placeholder="Type urgent status update..."
              className="w-full rounded-xl border border-gray-200 p-3.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-brand-blue"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Pathway Selection */}
            <div>
              <span className="text-xs font-bold text-gray-500 block mb-2">Transport Gateway</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTransport('SMS')}
                  className={`flex-1 py-2 px-3 border rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    selectedTransport === 'SMS' 
                      ? 'bg-blue-50 border-brand-blue text-brand-blue' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  SMS Channel
                </button>
                
                <button
                  type="button"
                  onClick={() => setSelectedTransport('BT Mesh')}
                  className={`flex-1 py-2 px-3 border rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    selectedTransport === 'BT Mesh' 
                      ? 'bg-purple-50 border-purple-400 text-purple-700' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Bluetooth className="w-4 h-4" />
                  Bluetooth Mesh
                </button>
              </div>
            </div>

            {/* Submit Action */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={!customMsg.trim()}
                className="w-full py-2.5 bg-brand-blue hover:bg-brand-blue-hover disabled:bg-gray-200 disabled:cursor-not-allowed text-white rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-500/10"
              >
                <Send className="w-4 h-4" />
                <span>Queue Message</span>
              </button>
            </div>
          </div>
        </form>
      </div>

    </div>
  );
};
