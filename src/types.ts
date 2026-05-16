export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface User {
  bloodGroup: BloodGroup;
  lastDonationDate: string;
  location: string;
  isEligible: boolean;
  isVisible: boolean;
  notificationsEnabled: boolean;
  secureCallsEnabled: boolean;
}

export interface Donor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  distance: string;
  lastDonated: string;
  isEligible: boolean;
  phone: string;
}

export interface Donation {
  id: string;
  bloodGroup: BloodGroup;
  date: string;
  location: string;
}

export interface EmergencyRequest {
  id: string;
  bloodGroup: BloodGroup;
  hospital: string;
  distance: string;
  isUrgent: boolean;
}
