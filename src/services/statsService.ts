import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, updateDoc, setDoc } from 'firebase/firestore';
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

const DEFAULT_SERVERS: ServerStats[] = [
  { id: 'srv-eu-1', name: 'EU-West Alpha Prime', status: 'online', version: 'v0.8.4', registeredPlayers: 4250 },
  { id: 'srv-eu-2', name: 'EU-Central Volcano', status: 'online', version: 'v0.8.4', registeredPlayers: 3120 },
  { id: 'srv-us-1', name: 'US-East Redwood Wilds', status: 'maintenance', version: 'v0.8.3', registeredPlayers: 2890 },
  { id: 'srv-as-1', name: 'AS-East Obsidian Peaks', status: 'new', version: 'v0.8.5-beta', registeredPlayers: 1450 },
];

/**
 * Fetches server stats once using getDocs (No onSnapshot, Quota protected).
 * Seeds default servers if collection is empty.
 */
export async function fetchServerStats(): Promise<{ servers: ServerStats[]; totalPlayers: number }> {
  try {
    const serversRef = collection(db, 'servers');
    const snapshot = await getDocs(serversRef);

    let servers: ServerStats[] = [];

    if (snapshot.empty) {
      // Seed default servers to Firestore for immediate out-of-the-box working experience
      for (const srv of DEFAULT_SERVERS) {
        await setDoc(doc(db, 'servers', srv.id), srv);
      }
      servers = DEFAULT_SERVERS;
    } else {
      servers = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          name: data.name || docSnap.id,
          status: data.status || 'online',
          version: data.version || 'v0.8.4',
          registeredPlayers: typeof data.registeredPlayers === 'number' ? data.registeredPlayers : 0,
        };
      });
    }

    const totalPlayers = servers.reduce((acc, srv) => acc + (srv.registeredPlayers || 0), 0);
    return { servers, totalPlayers };
  } catch (error) {
    console.warn('Firestore fetch failed, falling back to local defaults:', error);
    const totalPlayers = DEFAULT_SERVERS.reduce((acc, srv) => acc + srv.registeredPlayers, 0);
    return { servers: DEFAULT_SERVERS, totalPlayers };
  }
}

/**
 * Updates a server's registered player count in Firestore.
 */
export async function updateServerPlayers(serverId: string, registeredPlayers: number): Promise<void> {
  const serverRef = doc(db, 'servers', serverId);
  await updateDoc(serverRef, { registeredPlayers });
}
