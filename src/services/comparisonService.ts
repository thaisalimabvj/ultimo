import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

export interface Comparison {
  id: string;
  avoidImage: string;
  avoidTitle: string;
  avoidDesc: string;
  chooseImage: string;
  chooseTitle: string;
  chooseDesc: string;
  whyBetter: string;
  createdAt: any;
}

const COLLECTION_NAME = 'comparisons';

export const subscribeToComparisons = (callback: (comparisons: Comparison[]) => void) => {
  const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
  
  return onSnapshot(q, (snapshot) => {
    const comparisons = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Comparison[];
    callback(comparisons);
  }, (error) => {
    console.error('Error fetching comparisons:', error);
  });
};

export const addComparison = async (data: Omit<Comparison, 'id' | 'createdAt'>) => {
  return await addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    createdAt: serverTimestamp()
  });
};

export const updateComparison = async (id: string, data: Partial<Comparison>) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  return await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp()
  });
};

export const deleteComparison = async (id: string) => {
  const docRef = doc(db, COLLECTION_NAME, id);
  return await deleteDoc(docRef);
};
