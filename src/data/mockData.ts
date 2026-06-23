export interface WeatherInfo {
  location: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  status: 'Severe' | 'Moderate' | 'Normal';
}

export interface DisasterAlert {
  category: 'Cyclone' | 'Flood' | 'Heatwave' | 'Earthquake';
  title: string;
  severity: 'High' | 'Critical' | 'Medium' | 'Low';
  status: 'Active' | 'Standby' | 'None';
  impactTime: string;
  description: string;
  severityValue: number; // 0 to 100
}

export interface Shelter {
  name: string;
  distance: string;
  status: 'Open' | 'Full';
  occupancy: number;
  capacity: number;
  phone: string;
  hasMedicalSupport: boolean;
  hasPowerBackup: boolean;
  address: string;
}

export interface SurvivalStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: string;
}

export interface StoredMessage {
  id: string;
  text: string;
  status: 'Pending' | 'Delayed' | 'Sent';
  transport: 'SMS' | 'BT Mesh';
  time: string;
  date: string;
}

export interface Contact {
  name: string;
  role: string;
  phone: string;
  initial: string;
  status?: string;
  color: string;
}

export interface Hotline {
  name: string;
  number: string;
  iconName: string;
  colorTheme: 'blue' | 'red' | 'orange' | 'green';
}

export const mockWeather: WeatherInfo = {
  location: "Chennai, Tamil Nadu",
  temp: 31,
  condition: "Stormy & Heavy Winds",
  humidity: 84,
  windSpeed: 18,
  status: "Severe"
};

export const mockAlerts: Record<string, DisasterAlert> = {
  Cyclone: {
    category: "Cyclone",
    title: "Cyclone Mandous",
    severity: "High",
    status: "Active",
    impactTime: "Today 04:30 PM",
    description: "A severe tropical cyclone with wind speeds up to 120 km/h is moving towards the north Tamil Nadu coast, bringing heavy rain, gale winds, and storm surges. Citizens are advised to secure homes, stay indoors, and follow safety protocols.",
    severityValue: 85
  },
  Flood: {
    category: "Flood",
    title: "Chennai Urban Flood Warning",
    severity: "Critical",
    status: "Active",
    impactTime: "In 2 hours",
    description: "Heavy discharge of water from Chembarambakkam reservoir is expected to trigger floods along the Adyar river basin. Low-lying areas in Velachery, Saidapet, and Kotturpuram must evacuate immediately.",
    severityValue: 95
  },
  Heatwave: {
    category: "Heatwave",
    title: "Heatwave Advisory",
    severity: "Medium",
    status: "Standby",
    impactTime: "Next 3 Days",
    description: "Temperatures are forecasted to climb above 42°C across northern districts. Drink plenty of water, wear light clothing, and avoid direct exposure to sunlight between 11:00 AM and 04:00 PM.",
    severityValue: 55
  },
  Earthquake: {
    category: "Earthquake",
    title: "Seismic Advisory",
    severity: "Low",
    status: "None",
    impactTime: "None",
    description: "Minor seismic tremors (Magnitude 2.4) recorded 100km off the coast. No threat of tsunami. Keep emergency kits accessible and stay alert.",
    severityValue: 15
  }
};

export const mockShelters: Shelter[] = [
  {
    name: "Velachery Community Center",
    distance: "1.2 km",
    status: "Open",
    occupancy: 205,
    capacity: 250,
    phone: "044-22223333",
    hasMedicalSupport: true,
    hasPowerBackup: true,
    address: "12, Gandhi Salai, Velachery, Chennai"
  },
  {
    name: "Mylapore High School",
    distance: "2.8 km",
    status: "Open",
    occupancy: 180,
    capacity: 400,
    phone: "044-22224444",
    hasMedicalSupport: true,
    hasPowerBackup: false,
    address: "45, Kutchery Road, Mylapore, Chennai"
  },
  {
    name: "T-Nagar Relief Camp",
    distance: "3.5 km",
    status: "Full",
    occupancy: 150,
    capacity: 150,
    phone: "044-22225555",
    hasMedicalSupport: false,
    hasPowerBackup: true,
    address: "8, Usman Road, T-Nagar, Chennai"
  }
];

export const mockSurvivalSteps: SurvivalStep[] = [
  {
    stepNumber: 1,
    title: "Secure all windows and doors",
    description: "Shut all windows, lock external doors securely, and use heavy curtains or tape to reinforce glass panes.",
    iconName: "Shield"
  },
  {
    stepNumber: 2,
    title: "Keep emergency kit ready",
    description: "Pack drinking water (3 liters/day per person), canned food, first-aid, key medicines, flashlights, and extra batteries.",
    iconName: "Briefcase"
  },
  {
    stepNumber: 3,
    title: "Disconnect electrical appliances",
    description: "Unplug high-power appliances and turn off the main switchboard if water enters the house to prevent electrocution.",
    iconName: "Power"
  },
  {
    stepNumber: 4,
    title: "Identify a safe interior room",
    description: "Move to a small, windowless interior room, hallway, or closet on the lowest level that is safe from flooding.",
    iconName: "Home"
  },
  {
    stepNumber: 5,
    title: "Monitor All India Radio for updates",
    description: "Keep a battery-powered radio tuned to local frequencies. Real-time emergency broadcasts and official instructions will be shared here.",
    iconName: "Radio"
  },
  {
    stepNumber: 6,
    title: "Conserve phone battery",
    description: "Turn off background sync, lower brightness, and keep calls strictly for life-threatening reports. Use SMS instead.",
    iconName: "BatteryCharging"
  },
  {
    stepNumber: 7,
    title: "Avoid flooded roads and waters",
    description: "Do not attempt to cross moving water. Less than 6 inches of rushing water can sweep you off your feet, and 2 feet can float a car.",
    iconName: "AlertTriangle"
  },
  {
    stepNumber: 8,
    title: "Notify family of your safe location",
    description: "Send a pre-formatted quick message or status check using RescueIQ to let relatives know your safety status and location.",
    iconName: "Phone"
  }
];

export const mockReminders = [
  { text: "Do NOT use elevators during cyclone", type: "dont" },
  { text: "Do NOT go near the ocean or flooded streets", type: "dont" },
  { text: "Keep phone charged at all times", type: "do" },
  { text: "Buddy system - don't evacuate alone", type: "do" }
];

export const mockStoredMessages: StoredMessage[] = [
  {
    id: "1",
    text: "EMERGENCY: Need immediate evacuation. Location: 13.0827° N, 80.2707° E",
    status: "Pending",
    transport: "SMS",
    time: "09:42 AM",
    date: "Today"
  },
  {
    id: "2",
    text: "SOS Alert sent by Selvam Krishnan – Cyclone shelter needed, 3 family members",
    status: "Delayed",
    transport: "BT Mesh",
    time: "09:28 AM",
    date: "Today"
  },
  {
    id: "3",
    text: "Alert broadcast: Cyclone Mandous – HIGH SEVERITY – Tamil Nadu coastline",
    status: "Sent",
    transport: "SMS",
    time: "08:15 AM",
    date: "Today"
  }
];

export const mockHotlines: Hotline[] = [
  { name: "Police", number: "100", iconName: "Shield", colorTheme: "blue" },
  { name: "Ambulance", number: "108", iconName: "Activity", colorTheme: "red" },
  { name: "Fire", number: "101", iconName: "Flame", colorTheme: "orange" },
  { name: "Disaster", number: "1078", iconName: "AlertTriangle", colorTheme: "green" }
];

export const mockFamilyContacts: Contact[] = [
  { name: "Kavitha Murugan", role: "Wife", phone: "+91 98765 43210", initial: "K", color: "bg-red-500" },
  { name: "Arjun Murugan", role: "Son", phone: "+91 87654 32109", initial: "A", color: "bg-blue-600" },
  { name: "Dr. Meena Rajendran", role: "Family Doctor", phone: "+91 76543 21098", initial: "M", color: "bg-teal-600" }
];

export const mockResponseTeams: Contact[] = [
  { name: "Tamil Nadu NDRF Unit 4", role: "National Disaster Response", phone: "+91 94440 00108", initial: "N", status: "Available", color: "bg-emerald-600" },
  { name: "Chennai SDRF Team", role: "State Disaster Response", phone: "+91 94440 00109", initial: "S", status: "Deployed", color: "bg-purple-600" }
];
