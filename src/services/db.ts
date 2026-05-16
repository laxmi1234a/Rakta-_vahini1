import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  Timestamp,
  addDoc
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { OperationType, Donor, EmergencyRequest, Donation, AppNotification } from '../types';

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Donors
export async function getDonorProfile(uid: string): Promise<Donor | null> {
  const path = `donors/${uid}`;
  try {
    const docRef = doc(db, 'donors', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Donor;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

export async function createDonorProfile(donor: Omit<Donor, 'id'>, uid: string) {
  const path = `donors/${uid}`;
  try {
    await setDoc(doc(db, 'donors', uid), donor);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateDonorProfile(uid: string, updates: Partial<Donor>) {
  const path = `donors/${uid}`;
  try {
    await updateDoc(doc(db, 'donors', uid), updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function searchDonors(bloodGroup?: string): Promise<Donor[]> {
  const path = 'donors';
  try {
    let q = query(collection(db, 'donors'), where('isAvailable', '==', true));
    if (bloodGroup) {
      q = query(q, where('bloodGroup', '==', bloodGroup));
    }
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Donor));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

// Emergency Requests
export async function createEmergencyRequest(requestData: Omit<EmergencyRequest, 'id' | 'createdAt' | 'status'>) {
  const path = 'emergency_requests';
  try {
    await addDoc(collection(db, 'emergency_requests'), {
      ...requestData,
      status: 'OPEN',
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToEmergencyRequests(callback: (requests: EmergencyRequest[]) => void) {
  const q = query(collection(db, 'emergency_requests'), where('status', '==', 'OPEN'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as EmergencyRequest));
    callback(requests);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'emergency_requests');
  });
}

// Donations History
export async function getDonationHistory(donorId: string): Promise<Donation[]> {
  const path = `donors/${donorId}/donations`;
  try {
    const q = query(collection(db, 'donors', donorId, 'donations'), orderBy('date', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Donation));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function logDonation(donorId: string, donation: Omit<Donation, 'id'>) {
  try {
    const donorRef = doc(db, 'donors', donorId);
    await addDoc(collection(db, 'donors', donorId, 'donations'), donation);
    await updateDoc(donorRef, {
      lastDonationDate: donation.date,
      isAvailable: false // Mark as unavailable immediately after donation
    });
    
    // Add a thank you notification
    await addDoc(collection(db, 'notifications'), {
      userId: donorId,
      title: "Thank you for saving a life!",
      message: `Your donation at ${donation.hospital} has been logged. You've earned a gold volunteer badge!`,
      type: 'thanks',
      createdAt: new Date().toISOString(),
      isRead: false
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `donors/${donorId}/donations`);
  }
}

export function isEligible(lastDonationDate: string): boolean {
  const lastDate = new Date(lastDonationDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 90;
}

// Notifications
export function subscribeToNotifications(userId: string, callback: (notifs: AppNotification[]) => void) {
  const q = query(collection(db, 'notifications'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const notifs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AppNotification));
    callback(notifs);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'notifications');
  });
}
