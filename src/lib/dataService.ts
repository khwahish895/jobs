import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  doc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  serverTimestamp,
  orderBy,
  limit,
  count
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { Job, Application, UserProfile } from '../types';

export const jobService = {
  async getJobs(filters?: { location?: string; type?: string; title?: string }) {
    try {
      let q = query(collection(db, 'jobs'), orderBy('postedAt', 'desc'));
      
      // In a real app, we'd use multiple queries or Algolia for complex search
      // Firestore has limited multi-field filtering without excessive indexing
      const snapshot = await getDocs(q);
      let jobs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
      
      if (filters?.location) jobs = jobs.filter(j => j.location.toLowerCase().includes(filters.location!.toLowerCase()));
      if (filters?.type) jobs = jobs.filter(j => j.type === filters.type);
      if (filters?.title) jobs = jobs.filter(j => j.title.toLowerCase().includes(filters.title!.toLowerCase()));
      
      return jobs;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'jobs');
      return [];
    }
  },

  async getJob(id: string) {
    try {
      const docRef = doc(db, 'jobs', id);
      const snapshot = await getDoc(docRef);
      return snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as Job) : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `jobs/${id}`);
      return null;
    }
  },

  async createJob(jobData: Omit<Job, 'id' | 'postedAt'>) {
    try {
      const docRef = await addDoc(collection(db, 'jobs'), {
        ...jobData,
        postedAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'jobs');
    }
  },

  async getJobsByRecruiter(recruiterId: string) {
    try {
      const q = query(collection(db, 'jobs'), where('companyId', '==', recruiterId), orderBy('postedAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'jobs');
      return [];
    }
  }
};

export const applicationService = {
  async applyToJob(jobId: string, seekerId: string, resumeUrl: string) {
    try {
      const docRef = await addDoc(collection(db, 'applications'), {
        jobId,
        seekerId,
        resumeUrl,
        status: 'applied',
        appliedAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'applications');
    }
  },

  async getApplicationsBySeeker(seekerId: string) {
    try {
      const q = query(collection(db, 'applications'), where('seekerId', '==', seekerId), orderBy('appliedAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Application));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'applications');
      return [];
    }
  },

  async getApplicationsByJob(jobId: string) {
    try {
      const q = query(collection(db, 'applications'), where('jobId', '==', jobId), orderBy('appliedAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Application));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'applications');
      return [];
    }
  },

  async updateStatus(id: string, status: 'shortlisted' | 'rejected') {
    try {
      const docRef = doc(db, 'applications', id);
      await updateDoc(docRef, { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `applications/${id}`);
    }
  }
};
