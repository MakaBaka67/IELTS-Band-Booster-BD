import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  User,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, googleProvider, db, isCloudSyncEnabled } from '../firebase/config';
import { StudentProfile, StudyPlan } from '../types/ielts';

interface AuthContextType {
  user: User | null;
  /** False when no Firebase project is configured; the app then runs fully offline. */
  cloudEnabled: boolean;
  loading: boolean;
  isSyncing: boolean;
  lastSyncedTime: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  syncCurrentDataToCloud: (data: {
    profile?: StudentProfile | null;
    plan?: StudyPlan | null;
    taskStates?: any;
    weaknessState?: any;
    streakData?: any;
  }) => Promise<void>;
  fetchCloudUserData: () => Promise<{
    profile: StudentProfile | null;
    plan: StudyPlan | null;
    taskStates: any | null;
    weaknessState: any | null;
    streakData: any | null;
  } | null>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncedTime, setLastSyncedTime] = useState<string | null>(null);

  useEffect(() => {
    if (!auth || !db) {
      setLoading(false);
      return;
    }
    const firestore = db;
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        // Automatically attempt to restore cloud data if local data is missing
        try {
          const userDocRef = doc(firestore, 'users', currentUser.uid);
          const snap = await getDoc(userDocRef);
          if (snap.exists()) {
            const cloudData = snap.data();
            setLastSyncedTime(cloudData.updatedAt || new Date().toISOString());

            // If localStorage is cleared or missing, restore from cloud immediately
            if (!localStorage.getItem('ielts_prepmaster_profile_v1') && cloudData.profile) {
              localStorage.setItem('ielts_prepmaster_profile_v1', JSON.stringify(cloudData.profile));
            }
            if (!localStorage.getItem('ielts_prepmaster_plan_v1') && cloudData.plan) {
              localStorage.setItem('ielts_prepmaster_plan_v1', JSON.stringify(cloudData.plan));
            }
            if (!localStorage.getItem('ielts_prepmaster_task_states_v2') && cloudData.taskStates) {
              localStorage.setItem('ielts_prepmaster_task_states_v2', JSON.stringify(cloudData.taskStates));
            }
            if (!localStorage.getItem('ielts_prepmaster_weakness_tracker_v2') && cloudData.weaknessState) {
              localStorage.setItem('ielts_prepmaster_weakness_tracker_v2', JSON.stringify(cloudData.weaknessState));
            }
            if (!localStorage.getItem('ielts_prepmaster_streak_data_v1') && cloudData.streakData) {
              localStorage.setItem('ielts_prepmaster_streak_data_v1', JSON.stringify(cloudData.streakData));
            }
          }
        } catch (e) {
          console.warn('Initial cloud profile fetch error:', e);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    if (!auth) return;
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
    } catch (err: any) {
      console.error('Google Sign-In failed:', err);
      // If popup was blocked or failed, alert user gracefully
      if (err?.code !== 'auth/popup-closed-by-user') {
        alert('Google Sign-In was unable to complete in this window. Please check your browser popup settings.');
      }
    }
  };

  const signOutUser = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error('Sign-Out error:', err);
    }
  };

  const syncCurrentDataToCloud = useCallback(
    async (data: {
      profile?: StudentProfile | null;
      plan?: StudyPlan | null;
      taskStates?: any;
      weaknessState?: any;
      streakData?: any;
    }) => {
      if (!auth?.currentUser || !db) return;
      setIsSyncing(true);

      try {
        const userId = auth.currentUser.uid;
        const userDocRef = doc(db, 'users', userId);
        const nowIso = new Date().toISOString();

        const payload: Record<string, any> = {
          userId,
          email: auth.currentUser.email || '',
          displayName: auth.currentUser.displayName || '',
          photoURL: auth.currentUser.photoURL || '',
          updatedAt: nowIso,
        };

        if (data.profile !== undefined) payload.profile = data.profile;
        if (data.plan !== undefined) payload.plan = data.plan;
        if (data.taskStates !== undefined) payload.taskStates = data.taskStates;
        if (data.weaknessState !== undefined) payload.weaknessState = data.weaknessState;
        if (data.streakData !== undefined) payload.streakData = data.streakData;

        await setDoc(userDocRef, payload, { merge: true });
        setLastSyncedTime(nowIso);
      } catch (e) {
        console.error('Failed to sync user data to Firestore:', e);
      } finally {
        setIsSyncing(false);
      }
    },
    []
  );

  const fetchCloudUserData = useCallback(async () => {
    if (!auth?.currentUser || !db) return null;
    try {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        const d = snap.data();
        return {
          profile: d.profile || null,
          plan: d.plan || null,
          taskStates: d.taskStates || null,
          weaknessState: d.weaknessState || null,
          streakData: d.streakData || null,
        };
      }
    } catch (e) {
      console.error('Failed to fetch user data from Firestore:', e);
    }
    return null;
  }, []);

  const value: AuthContextType = {
    user,
    cloudEnabled: isCloudSyncEnabled,
    loading,
    isSyncing,
    lastSyncedTime,
    signInWithGoogle,
    signOutUser,
    syncCurrentDataToCloud,
    fetchCloudUserData,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
