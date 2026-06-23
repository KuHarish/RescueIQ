import React, { createContext, useContext, useState } from 'react';
import { mockStoredMessages } from '../data/mockData';
import type { StoredMessage } from '../data/mockData';

interface NetworkState {
  internet: boolean;
  sms: boolean;
  bluetooth: boolean;
}

interface SOSDetails {
  active: boolean;
  timestamp: string;
  location: string;
  contactsNotified: string[];
  methods: string[];
  eta: string;
}

interface AppContextType {
  networkStatus: NetworkState;
  toggleNetwork: (type: keyof NetworkState) => void;
  offlineMessages: StoredMessage[];
  queueMessage: (text: string, transport: 'SMS' | 'BT Mesh') => void;
  sosDetails: SOSDetails;
  triggerSOS: (contacts: string[], methods: string[]) => void;
  updateRescueStatus: (statusText: string) => void;
  cancelSOS: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Simulated Network State
  const [networkStatus, setNetworkStatus] = useState<NetworkState>({
    internet: true,
    sms: true,
    bluetooth: true,
  });

  // Offline Messages State (pre-populated)
  const [offlineMessages, setOfflineMessages] = useState<StoredMessage[]>(mockStoredMessages);

  // SOS state
  const [sosDetails, setSosDetails] = useState<SOSDetails>({
    active: false,
    timestamp: '',
    location: '13.0827° N, 80.2707° E - Chennai',
    contactsNotified: [],
    methods: [],
    eta: 'Request Received - ETA ~22 minutes',
  });

  // Toggle single network channel
  const toggleNetwork = (type: keyof NetworkState) => {
    setNetworkStatus((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  // Add new offline message to queue
  const queueMessage = (text: string, transport: 'SMS' | 'BT Mesh') => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    const timeStr = `${hours.toString().padStart(2, '0')}:${minutes} ${ampm}`;

    const newMsg: StoredMessage = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      status: networkStatus.internet ? 'Sent' : 'Pending',
      transport,
      time: timeStr,
      date: 'Today',
    };

    setOfflineMessages((prev) => [newMsg, ...prev]);
  };

  // Trigger SOS dispatch
  const triggerSOS = (contacts: string[], methods: string[]) => {
    const now = new Date();
    // Format: "June 20, 2026 - 09:44:32 AM IST"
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
    const dateStr = `${month} ${day}, ${year} - ${hours.toString().padStart(2, '0')}:${minutes}:${seconds} ${ampm} IST`;

    setSosDetails({
      active: true,
      timestamp: dateStr,
      location: '13.0827° N, 80.2707° E - Chennai',
      contactsNotified: contacts,
      methods: methods,
      eta: 'Request Received - ETA ~22 minutes',
    });
  };

  // Update rescue ETA or message
  const updateRescueStatus = (statusText: string) => {
    setSosDetails((prev) => ({
      ...prev,
      eta: statusText,
    }));
  };

  // Reset SOS dispatch
  const cancelSOS = () => {
    setSosDetails((prev) => ({
      ...prev,
      active: false,
    }));
  };

  return (
    <AppContext.Provider
      value={{
        networkStatus,
        toggleNetwork,
        offlineMessages,
        queueMessage,
        sosDetails,
        triggerSOS,
        updateRescueStatus,
        cancelSOS,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
