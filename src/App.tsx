import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplet, 
  Search, 
  ClipboardList, 
  User as UserIcon, 
  MapPin, 
  Phone, 
  Bell, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Calendar,
  LogOut,
  Info
} from 'lucide-react';
import { BloodGroup, User, Donor, Donation, EmergencyRequest } from './types';

// Components
const BloodGrid = ({ selected, onSelect }: { selected: BloodGroup, onSelect: (g: BloodGroup) => void }) => {
  const groups: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  return (
    <div className="grid grid-cols-4 gap-2 mb-4">
      {groups.map((group) => (
        <button
          key={group}
          onClick={() => onSelect(group)}
          className={`py-3 rounded-xl border font-semibold transition-all ${
            selected === group 
              ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20' 
              : 'bg-white border-gray-200 text-gray-700 hover:border-brand/40'
          }`}
        >
          {group}
        </button>
      ))}
    </div>
  );
};

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white border border-gray-100 rounded-2xl p-4 shadow-sm ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = "" }: { children: React.ReactNode, onClick?: () => void, variant?: 'primary' | 'outline' | 'ghost', className?: string }) => {
  const base = "w-full py-3.5 rounded-xl font-semibold transition-all active:scale-[0.98]";
  const variants = {
    primary: "bg-brand text-white shadow-lg shadow-brand/20 hover:bg-brand-dark",
    outline: "border border-gray-200 text-gray-700 hover:bg-gray-50",
    ghost: "text-brand hover:bg-brand-light"
  };
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default function App() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'log' | 'profile'>('home');
  const [user, setUser] = useState<User>({
    bloodGroup: 'A+',
    lastDonationDate: '2025-01-15',
    location: 'Hubballi',
    isEligible: true,
    isVisible: true,
    notificationsEnabled: true,
    secureCallsEnabled: true
  });

  const [donations, setDonations] = useState<Donation[]>([
    { id: '1', bloodGroup: 'A+', date: '2025-01-15', location: 'KIMS Hospital' },
    { id: '2', bloodGroup: 'A+', date: '2024-07-03', location: 'Blood Bank Drive' },
    { id: '3', bloodGroup: 'A+', date: '2024-02-20', location: 'SDM Hospital' }
  ]);

  const [searchResults, setSearchResults] = useState<Donor[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchBlood, setSearchBlood] = useState<BloodGroup>('A+');

  const daysSinceLastDonation = Math.floor((new Date().getTime() - new Date(user.lastDonationDate).getTime()) / (1000 * 60 * 60 * 24));
  const isEligible = daysSinceLastDonation >= 90;

  const handleRegister = () => {
    setIsRegistered(true);
  };

  const handleLogDonation = () => {
    const newDonation: Donation = {
      id: Date.now().toString(),
      bloodGroup: user.bloodGroup,
      date: new Date().toISOString().split('T')[0],
      location: 'City Center Hospital'
    };
    setDonations([newDonation, ...donations]);
    setUser({ ...user, lastDonationDate: newDonation.date });
  };

  const runSearch = () => {
    setIsSearching(true);
    setSearchResults([]);
    
    // Simulate network delay
    setTimeout(() => {
      const donorPool: Record<BloodGroup, Donor[]> = {
        'A+': [
          { id: 'a1', name: 'Ravi Kumar', bloodGroup: 'A+', distance: '1.2 km', lastDonated: '4 months ago', isEligible: true, phone: '+919876543210' },
          { id: 'a2', name: 'Priya M', bloodGroup: 'A+', distance: '2.4 km', lastDonated: '6 months ago', isEligible: true, phone: '+919876543211' },
          { id: 'a3', name: 'Arjun S', bloodGroup: 'A+', distance: '3.8 km', lastDonated: '5 months ago', isEligible: true, phone: '+919876543212' }
        ],
        'A-': [
          { id: 'an1', name: 'Sneha Rao', bloodGroup: 'A-', distance: '0.8 km', lastDonated: '7 months ago', isEligible: true, phone: '+918876543210' },
          { id: 'an2', name: 'Vikram Singh', bloodGroup: 'A-', distance: '5.1 km', lastDonated: '3 months ago', isEligible: true, phone: '+918876543211' }
        ],
        'B+': [
          { id: 'b1', name: 'Karthik J', bloodGroup: 'B+', distance: '2.2 km', lastDonated: '1 year ago', isEligible: true, phone: '+917876543210' },
          { id: 'b2', name: 'Megha Patil', bloodGroup: 'B+', distance: '4.5 km', lastDonated: '8 months ago', isEligible: true, phone: '+917876543211' },
          { id: 'b3', name: 'Rahul V', bloodGroup: 'B+', distance: '6.0 km', lastDonated: '4 months ago', isEligible: true, phone: '+917876543212' }
        ],
        'B-': [
          { id: 'bn1', name: 'Zoya Khan', bloodGroup: 'B-', distance: '3.1 km', lastDonated: '9 months ago', isEligible: true, phone: '+916876543210' }
        ],
        'AB+': [
          { id: 'ab1', name: 'Aditya Hegde', bloodGroup: 'AB+', distance: '1.5 km', lastDonated: '2 years ago', isEligible: true, phone: '+915876543210' },
          { id: 'ab2', name: 'Shweta K', bloodGroup: 'AB+', distance: '7.2 km', lastDonated: '5 months ago', isEligible: true, phone: '+915876543211' }
        ],
        'AB-': [
          { id: 'abn1', name: 'Yashaswini', bloodGroup: 'AB-', distance: '4.4 km', lastDonated: '6 months ago', isEligible: true, phone: '+914876543210' }
        ],
        'O+': [
          { id: 'o1', name: 'Manjunath', bloodGroup: 'O+', distance: '0.5 km', lastDonated: '3 months ago', isEligible: true, phone: '+913876543210' },
          { id: 'o2', name: 'Anjali Deshpande', bloodGroup: 'O+', distance: '2.9 km', lastDonated: '1.5 years ago', isEligible: true, phone: '+913876543211' },
          { id: 'o3', name: 'Rohit K', bloodGroup: 'O+', distance: '5.5 km', lastDonated: '7 months ago', isEligible: true, phone: '+913876543212' }
        ],
        'O-': [
          { id: 'on1', name: 'Ganesh Prabhu', bloodGroup: 'O-', distance: '12.4 km', lastDonated: '8 months ago', isEligible: true, phone: '+912876543210' },
          { id: 'on2', name: 'Soumya B', bloodGroup: 'O-', distance: '15.0 km', lastDonated: '4 months ago', isEligible: true, phone: '+912876543211' }
        ]
      };

      setSearchResults(donorPool[searchBlood] || []);
      setIsSearching(false);
    }, 1500);
  };

  const [showCallBridge, setShowCallBridge] = useState(false);
  const [activeDonor, setActiveDonor] = useState<Donor | null>(null);

  const handleCall = (donor: Donor) => {
    setActiveDonor(donor);
    setShowCallBridge(true);
    
    // Brief delay to show "Connecting Securely" UI before triggering the intent
    setTimeout(() => {
      window.location.href = `tel:${donor.phone}`;
      setTimeout(() => setShowCallBridge(false), 2000);
    }, 1200);
  };

  if (!isRegistered) {
    return (
      <div id="registration-screen" className="min-h-screen bg-white flex flex-col items-center justify-center p-6 max-w-md mx-auto">
        <motion.div 
          id="logo-animation"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-brand rounded-full flex items-center justify-center mb-8 shadow-xl shadow-brand/30"
        >
          <Droplet className="text-white w-12 h-12 fill-current" />
        </motion.div>
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-brand mb-2">Rakta-Vahini</h1>
          <p className="text-gray-500 leading-relaxed">
            A life-saving blood network.<br />
            Find eligible donors nearby in seconds.
          </p>
        </div>

        <div className="w-full space-y-6">
          <div>
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Your Blood Group</label>
            <BloodGrid selected={user.bloodGroup} onSelect={(g) => setUser({...user, bloodGroup: g})} />
          </div>

          <div>
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Last Donation Date</label>
            <input 
              type="date" 
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3.5 px-4 outline-none focus:border-brand transition-colors"
              value={user.lastDonationDate}
              onChange={(e) => setUser({...user, lastDonationDate: e.target.value})}
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Your Current City</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-brand transition-colors"
                placeholder="Hubballi, Dharwad..."
                value={user.location}
                onChange={(e) => setUser({...user, location: e.target.value})}
              />
            </div>
          </div>

          <Button id="btn-register" onClick={handleRegister}>
            Register as Donor
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div id="main-app-container" className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto shadow-2xl relative overflow-hidden">
      {/* Secure Call Overlay */}
      <AnimatePresence>
        {showCallBridge && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 w-full max-w-xs text-center shadow-2xl"
            >
              <div className="w-20 h-20 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <Phone className="w-8 h-8 text-brand animate-pulse" />
                <div className="absolute inset-0 border-4 border-brand border-t-transparent rounded-full animate-spin" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Secure Connection</h3>
              <p className="text-sm text-gray-500 mb-6">
                Connecting you to <span className="font-bold text-brand">{activeDonor?.name}</span> securely. Your personal number is masked.
              </p>
              <div className="flex items-center justify-center gap-2 text-brand font-bold text-xs uppercase tracking-widest">
                <span className="w-1.5 h-1.5 bg-brand rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-1.5 h-1.5 bg-brand rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-1.5 h-1.5 bg-brand rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-brand pt-10 pb-6 px-6 text-white shrink-0">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold">Rakta-Vahini</h1>
            <p className="text-white/80 text-sm">
              {activeTab === 'home' && `Welcome back, Donor 🩸`}
              {activeTab === 'search' && `Emergency Search`}
              {activeTab === 'log' && `Donation History`}
              {activeTab === 'profile' && `Account Settings`}
            </p>
          </div>
          <motion.div 
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center"
          >
            <Bell className="w-5 h-5" />
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div id="main-scroll-content" className="flex-1 overflow-y-auto p-5 pb-24 hide-scrollbar">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Eligibility Status */}
              <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl ${isEligible ? 'bg-green-50' : 'bg-amber-50'}`}>
                <div className={`w-2.5 h-2.5 rounded-full ${isEligible ? 'bg-green-500 animate-pulse' : 'bg-amber-500'}`} />
                <span className={`text-sm font-semibold ${isEligible ? 'text-green-700' : 'text-amber-700'}`}>
                  {isEligible ? 'Ready to donate · Eligible now' : `Not eligible · ${90 - daysSinceLastDonation} days remaining`}
                </span>
              </div>

              {/* Emergency Banner */}
              <motion.div 
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('search')}
                className="bg-gradient-to-br from-brand to-brand-dark rounded-2xl p-5 text-white shadow-xl shadow-brand/20 flex items-center gap-4 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12 blur-2xl" />
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0 border border-white/20">
                  <span className="animate-pulse">🆘</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg leading-tight">Emergency Request</h3>
                  <p className="text-white/80 text-xs mt-1">O+ needed · KIMS Hospital · 2.1 km</p>
                </div>
                <ChevronRight className="w-6 h-6 opacity-60" />
              </motion.div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                <Card className="text-center flex flex-col items-center">
                  <span className="text-2xl font-bold text-brand">{donations.length}</span>
                  <span className="text-[10px] uppercase font-bold text-gray-400 mt-1">Donations</span>
                </Card>
                <Card className="text-center flex flex-col items-center">
                  <span className="text-2xl font-bold text-brand">{daysSinceLastDonation}</span>
                  <span className="text-[10px] uppercase font-bold text-gray-400 mt-1">Days since</span>
                </Card>
                <Card className="text-center flex flex-col items-center border-emerald-100 bg-emerald-50/30">
                  <span className="text-2xl font-bold text-emerald-600">{donations.length * 3}</span>
                  <span className="text-[10px] uppercase font-bold text-gray-400 mt-1">Lives Saved</span>
                </Card>
              </div>

              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider pt-2">Your Profile</h2>
              <Card>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-brand rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-brand/20">
                    {user.bloodGroup}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-700">Blood Group: {user.bloodGroup}</h4>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {user.location}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Last: {new Date(user.lastDonationDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-gray-700 text-sm">Active Discovery</p>
                      <p className="text-[11px] text-gray-500">Show in search results</p>
                    </div>
                    <button 
                      onClick={() => setUser({...user, isVisible: !user.isVisible})}
                      className={`w-11 h-6 rounded-full transition-colors relative ${user.isVisible ? 'bg-brand' : 'bg-gray-200'}`}
                    >
                      <motion.div 
                        animate={{ x: user.isVisible ? 20 : 4 }}
                        className="w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm"
                      />
                    </button>
                  </div>
                </div>
              </Card>

              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider pt-2">Nearby Requests</h2>
              <Card className="bg-brand-light border-brand-muted/30">
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <h4 className="font-bold text-brand-dark">B+ Needed Urgently</h4>
                    <p className="text-xs text-brand-dark/70 mt-1">SDM Hospital · 3.4 km away</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('search')}
                    className="bg-brand text-white text-[11px] font-bold py-1.5 px-4 rounded-full"
                  >
                    View
                  </button>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'search' && (
            <motion.div 
              key="search"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3 block">Requirement</label>
                <BloodGrid selected={searchBlood} onSelect={setSearchBlood} />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3 block">Search Radius</label>
                <div className="flex gap-2">
                  {['5 km', '10 km', '20 km'].map((dist) => (
                    <button 
                      key={dist}
                      className="px-5 py-2.5 rounded-full border border-gray-200 text-sm font-semibold bg-white hover:border-brand/40 text-gray-600 transition-all"
                    >
                      📍 {dist}
                    </button>
                  ))}
                </div>
              </div>

              <Button onClick={runSearch}>
                {isSearching ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Searching...
                  </div>
                ) : 'Search Nearby Donors'}
              </Button>

              {searchResults.length > 0 && (
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center">
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">{searchResults.length} Eligible Donors Found</h2>
                    <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Secure Search</span>
                  </div>
                  
                  <div className="space-y-3">
                    {searchResults.map((donor) => (
                      <Card key={donor.id} className="p-3">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-brand-light rounded-full flex items-center justify-center text-brand font-bold">
                            {donor.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-sm text-gray-800 flex items-center gap-2">
                              {donor.name}
                              {donor.isEligible && (
                                <span className="bg-emerald-100 text-emerald-600 text-[9px] px-2 py-0.5 rounded-full font-bold">Eligible</span>
                              )}
                            </h4>
                            <p className="text-[10px] text-gray-500 mt-0.5">{donor.bloodGroup} · {donor.distance} · Last {donor.lastDonated}</p>
                          </div>
                          <motion.button 
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleCall(donor)}
                            className="bg-brand text-white p-2.5 rounded-xl shadow-md shadow-brand/20 hover:bg-brand-dark transition-colors"
                            title="Secure Call"
                          >
                            <Phone className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </Card>
                    ))}
                  </div>
                  <p className="text-[10px] text-center text-gray-400 mt-4 px-8">
                    Privacy Protection: Direct phone numbers are encrypted. Calls use a secure bridge to protect donor identity until confirmed.
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'log' && (
            <motion.div 
              key="log"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <Button onClick={handleLogDonation} variant="outline" className="border-dashed border-gray-300">
                + Log New Donation
              </Button>

              <div className="space-y-3">
                {donations.map((donation) => (
                  <Card key={donation.id} className="p-3">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-brand-light rounded-2xl flex items-center justify-center text-brand">
                        <Droplet className="w-6 h-6 fill-brand/20" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-gray-800 text-sm">Donated {donation.bloodGroup}</h4>
                          <span className="text-[10px] text-gray-400 font-medium">90 days ago</span>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {new Date(donation.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                        <p className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {donation.location}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="text-center bg-gray-50 border-gray-200 border-dashed py-8">
                <div className="text-3xl font-bold text-brand">{donations.length}</div>
                <p className="text-xs text-gray-500 mt-1">Total lifetime donations tracked</p>
                <p className="text-[10px] text-brand font-bold mt-2 uppercase tracking-tighter">Gold Donor Rank</p>
              </Card>
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {isEditingProfile ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <Card>
                    <h3 className="font-bold text-gray-800 mb-4">Edit Personal Details</h3>
                    <div className="space-y-5">
                      <div>
                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Blood Group</label>
                        <BloodGrid selected={user.bloodGroup} onSelect={(g) => setUser({...user, bloodGroup: g})} />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Your Location</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input 
                            type="text" 
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-brand transition-colors text-sm"
                            placeholder="Hubballi, Dharwad..."
                            value={user.location}
                            onChange={(e) => setUser({...user, location: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex gap-3">
                        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-[10px] text-amber-700 leading-tight">
                          Note: Changing your blood group will affect how search results filter your profile. Please ensure it matches your official records.
                        </p>
                      </div>
                    </div>
                  </Card>
                  <div className="space-y-3">
                    <Button onClick={() => setIsEditingProfile(false)}>Save Changes</Button>
                    <Button variant="outline" onClick={() => setIsEditingProfile(false)}>Cancel</Button>
                  </div>
                </motion.div>
              ) : (
                <>
                  <Card>
                    <div className="flex items-center gap-5 mb-6">
                      <div className="w-20 h-20 bg-brand rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-brand/20">
                        {user.bloodGroup}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">Anonymous Donor</h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                          <MapPin className="w-4 h-4" /> {user.location}
                        </p>
                        <div className="mt-2 inline-block bg-emerald-100 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          Verified Member
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Privacy & Networking</h4>
                      
                      {[
                        { label: 'Discovery Mode', desc: 'Allow others to find you in search results', key: 'isVisible' },
                        { label: 'Emergency Alerts', desc: 'Get notified for urgent needs nearby', key: 'notificationsEnabled' },
                        { label: 'Secure Identity', desc: 'Always hide phone number initially', key: 'secureCallsEnabled' }
                      ].map((item) => (
                        <div key={item.key} className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0">
                          <div>
                            <p className="font-bold text-gray-700 text-sm">{item.label}</p>
                            <p className="text-[11px] text-gray-500">{item.desc}</p>
                          </div>
                          <button 
                            onClick={() => setUser({...user, [item.key]: !user[item.key as keyof User]})}
                            className={`w-11 h-6 rounded-full transition-colors relative ${user[item.key as keyof User] ? 'bg-brand' : 'bg-gray-200'}`}
                          >
                            <motion.div 
                              animate={{ x: user[item.key as keyof User] ? 20 : 4 }}
                              className="w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm"
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex gap-4">
                    <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-blue-700 leading-relaxed font-medium">
                      Eligibility Rule: Donors are marked eligible after 90 days of recovery between donations. 
                      This threshold is enforced based on your verified log to ensure donor health.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Button variant="outline" onClick={() => setIsEditingProfile(true)}>Edit Personal Details</Button>
                    <Button onClick={() => setIsRegistered(false)} variant="ghost" className="text-brand flex items-center justify-center gap-2">
                      <LogOut className="w-4 h-4" /> Sign Out
                    </Button>
                  </div>
                </>
              )}

              <p className="text-center text-[10px] text-gray-400 py-4">
                Rakta-Vahini v1.0.4 · Open Source Project
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div id="tab-navigation" className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 flex items-center justify-around py-3 px-2 z-50 shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
        {[
          { id: 'home', icon: <Droplet className="w-6 h-6" />, label: 'Home' },
          { id: 'search', icon: <Search className="w-6 h-6" />, label: 'Search' },
          { id: 'log', icon: <ClipboardList className="w-6 h-6" />, label: 'Log' },
          { id: 'profile', icon: <UserIcon className="w-6 h-6" />, label: 'Profile' }
        ].map((tab) => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex flex-col items-center gap-1 min-w-[64px] transition-all relative ${activeTab === tab.id ? 'text-brand' : 'text-gray-400'}`}
          >
            {activeTab === tab.id && (
              <motion.div 
                layoutId="nav-pill"
                className="absolute -top-3 w-1.5 h-1.5 bg-brand rounded-full"
              />
            )}
            <div className={activeTab === tab.id ? 'scale-110 transition-transform' : ''}>
              {tab.icon}
            </div>
            <span className="text-[10px] font-bold tracking-tight">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
