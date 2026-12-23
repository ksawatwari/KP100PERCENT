'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { firebaseEnabled, getAuthKit } from '@/lib/firebase';

export interface AppUser { uid: string; name: string | null; photo: string | null }
interface Ctx { enabled: boolean; ready: boolean; user: AppUser | null; signIn: () => Promise<void>; signOut: () => Promise<void> }

const AuthCtx = createContext<Ctx>({ enabled: false, ready: true, user: null, signIn: async () => {}, signOut: async () => {} });
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [ready, setReady] = useState(!firebaseEnabled);

  useEffect(() => {
    if (!firebaseEnabled) return;
    let dead = false;
    let unsub = () => {};
    // หน่วงเล็กน้อยให้หน้าเว็บแสดงผลก่อน แล้วค่อยโหลด Firebase
    const id = setTimeout(() => {
      getAuthKit()
        .then(({ auth, m }) => {
          if (dead) return;
          unsub = m.onAuthStateChanged(auth, (u) => {
            setUser(u ? { uid: u.uid, name: u.displayName, photo: u.photoURL } : null);
            setReady(true);
          });
        })
        .catch(() => setReady(true));
    }, 600);
    return () => { dead = true; clearTimeout(id); unsub(); };
  }, []);

  const value = useMemo<Ctx>(() => ({
    enabled: firebaseEnabled, ready, user,
    signIn: async () => { const { auth, m } = await getAuthKit(); await m.signInWithPopup(auth, new m.GoogleAuthProvider()); },
    signOut: async () => { const { auth, m } = await getAuthKit(); await m.signOut(auth); },
  }), [user, ready]);

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
