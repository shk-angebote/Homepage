import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import firebaseConfig from '@/firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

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
export async function fetchServerStats(): Promise<{ servers: ServerStats[]; totalPlayers: number; error?: string }> {
  try {
    const serversRef = collection(db, 'servers');
    const snapshot = await getDocs(serversRef);

    let servers: ServerStats[] = [];

    if (snapshot.empty) {
      servers = [];
    } else {
      servers = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const rp = typeof data.registeredPlayers === 'number' ? data.registeredPlayers : 0;
        return {
          id: docSnap.id,
          name: data.name || docSnap.id,
          status: data.status || 'online',
          version: data.version || 'v0.8.4',
          registeredPlayers: rp,
        };
      });
    }

    const totalPlayers = servers.reduce((acc, srv) => acc + (typeof srv.registeredPlayers === 'number' ? srv.registeredPlayers : 0), 0);
    return { servers, totalPlayers };
  } catch (error: any) {
    console.error('Firestore fetch failed:', error);
    return { 
      servers: [], 
      totalPlayers: 0, 
      error: 'Live-Daten momentan nicht verfügbar' 
    };
  }
}

/**
 * Updates a server's registered player count in Firestore.
 */
export async function updateServerPlayers(serverId: string, registeredPlayers: number): Promise<void> {
  const serverRef = doc(db, 'servers', serverId);
  await updateDoc(serverRef, { registeredPlayers });
}
