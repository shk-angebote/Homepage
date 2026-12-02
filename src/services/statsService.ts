import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import firebaseConfig from '@/firebase-applet-config.json';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db =
  firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)'
    ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
    : getFirestore(app);

export interface ServerStats {
  id: string;
  name: string;
  status: 'online' | 'maintenance' | 'new';
  version: string;
  registeredPlayers: number;
}

export type GameServer = ServerStats;

/**
 * Fetches server stats once using getDocs (No onSnapshot, Quota protected).
 * Strictly queries Firestore 'servers' collection. If empty or missing, returns 0 and empty array.
 */
export async function fetchServerStats(): Promise<{
  servers: ServerStats[];
  totalPlayers: number;
  error?: string;
}> {
  try {
    const serversRef = collection(db, 'servers');
    const snapshot = await getDocs(serversRef);

    const servers: ServerStats[] = snapshot.empty
      ? []
      : snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const rp =
            typeof data.registeredPlayers === 'number' && Number.isFinite(data.registeredPlayers)
              ? Math.max(0, data.registeredPlayers)
              : 0;

          return {
            id: docSnap.id,
            name: typeof data.name === 'string' && data.name.trim() ? data.name : docSnap.id,
            status:
              data.status === 'maintenance' || data.status === 'new' ? data.status : 'online',
            version: typeof data.version === 'string' && data.version.trim() ? data.version : 'v0.8.4',
            registeredPlayers: rp,
          };
        });

    const totalPlayers = servers.reduce((acc, srv) => acc + srv.registeredPlayers, 0);
    return { servers, totalPlayers };
  } catch (error) {
    console.error('Firestore fetch failed:', error);
    return {
      servers: [],
      totalPlayers: 0,
      error: 'Live-Daten momentan nicht verfügbar',
    };
  }
}

/**
 * Updates a server's registered player count in Firestore.
 */
export async function updateServerPlayers(
  serverId: string,
  registeredPlayers: number
): Promise<void> {
  const serverRef = doc(db, 'servers', serverId);
  await updateDoc(serverRef, { registeredPlayers });
}
