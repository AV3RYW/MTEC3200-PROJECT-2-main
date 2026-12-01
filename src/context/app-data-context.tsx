import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

import {
  sampleAppointments,
  type AppointmentRecord,
  type DiabetesContextLog,
} from '../../lib/sample-data';

export type LocalUserProfile = {
  id: string;
  preferredName: string;
  diabetesType: string;
  preferences: string[];
};

type AppData = {
  profile: LocalUserProfile | null;
  appointments: AppointmentRecord[];
  contextLogs: SavedContextLog[];
};

export type SavedContextLog = DiabetesContextLog & {
  id: string;
};

type AppDataContextValue = {
  profile: LocalUserProfile | null;
  appointments: AppointmentRecord[];
  contextLogs: SavedContextLog[];
  isLoading: boolean;
  storageError: string | null;
  saveProfile: (profile: Omit<LocalUserProfile, 'id'>) => Promise<void>;
  clearProfile: () => Promise<void>;
  addAppointment: (appointmentDate: string, providerLabel: string) => Promise<void>;
  addContextLog: (entry: DiabetesContextLog) => Promise<void>;
};

const STORAGE_FILE = 'diabetes-care-app-data.json';
const storageKey = 'diabetes-care-app-data';
const AppDataContext = createContext<AppDataContextValue | null>(null);

function getSampleContextLogs(appointments: AppointmentRecord[]) {
  return appointments.flatMap((appointment) =>
    appointment.contextLogs.map((entry, index) => ({
      ...entry,
      id: `${appointment.id}-log-${index + 1}`,
    })),
  );
}

function getInitialData(): AppData {
  return {
    profile: null,
    appointments: sampleAppointments,
    contextLogs: getSampleContextLogs(sampleAppointments),
  };
}

function getStorageFile() {
  return FileSystem.documentDirectory
    ? `${FileSystem.documentDirectory}${STORAGE_FILE}`
    : null;
}

async function readStoredData(): Promise<AppData> {
  const initialData = getInitialData();
  if (Platform.OS === 'web') {
    const saved = globalThis.localStorage.getItem(storageKey);
    if (!saved) {
      return initialData;
    }
    const parsed = JSON.parse(saved) as Partial<AppData>;
    const appointments = parsed.appointments ?? initialData.appointments;
    return {
      profile: parsed.profile ?? null,
      appointments,
      contextLogs: parsed.contextLogs ?? getSampleContextLogs(appointments),
    };
  }

  const file = getStorageFile();
  if (!file) {
    return initialData;
  }
  const info = await FileSystem.getInfoAsync(file);
  if (!info.exists) {
    return initialData;
  }
  const parsed = JSON.parse(await FileSystem.readAsStringAsync(file)) as Partial<AppData>;
  const appointments = parsed.appointments ?? initialData.appointments;
  return {
    profile: parsed.profile ?? null,
    appointments,
    contextLogs: parsed.contextLogs ?? getSampleContextLogs(appointments),
  };
}

async function writeStoredData(data: AppData) {
  const serialized = JSON.stringify(data);
  if (Platform.OS === 'web') {
    globalThis.localStorage.setItem(storageKey, serialized);
    return;
  }

  const file = getStorageFile();
  if (file) {
    await FileSystem.writeAsStringAsync(file, serialized);
  }
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<LocalUserProfile | null>(null);
  const [appointments, setAppointments] =
    useState<AppointmentRecord[]>(sampleAppointments);
  const [contextLogs, setContextLogs] = useState<SavedContextLog[]>(
    () => getSampleContextLogs(sampleAppointments),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    readStoredData().then((stored) => {
      if (!isMounted) {
        return;
      }
      setProfile(stored.profile);
      setAppointments(stored.appointments);
      setContextLogs(stored.contextLogs);
    }).catch((error: unknown) => {
      if (isMounted) {
        setStorageError(
          error instanceof Error ? error.message : 'Saved data could not be loaded.',
        );
      }
    }).finally(() => {
      if (isMounted) {
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const saveProfile = async (details: Omit<LocalUserProfile, 'id'>) => {
    const nextProfile: LocalUserProfile = {
      id: profile?.id ?? `local-profile-${Date.now()}`,
      ...details,
    };
    const nextData = { profile: nextProfile, appointments, contextLogs };
    await writeStoredData(nextData);
    setProfile(nextProfile);
  };

  const clearProfile = async () => {
    const nextData = { profile: null, appointments, contextLogs };
    await writeStoredData(nextData);
    setProfile(null);
  };

  const addAppointment = async (appointmentDate: string, providerLabel: string) => {
    const nextAppointment: AppointmentRecord = {
      id: `appointment-${Date.now()}`,
      appointmentDate,
      providerLabel: providerLabel.trim(),
      preparationStatus: 'not_started',
      summary: {
        concerns: [],
        questions: [],
        symptoms: [],
        goals: [],
      },
      contextLogs: [],
      visitNotes: {
        providerRecommendations: [],
        medicationChanges: [],
        followUpTasks: [],
      },
    };
    const nextAppointments = [...appointments, nextAppointment].sort((a, b) =>
      a.appointmentDate.localeCompare(b.appointmentDate),
    );
    await writeStoredData({ profile, appointments: nextAppointments, contextLogs });
    setAppointments(nextAppointments);
  };

  const addContextLog = async (entry: DiabetesContextLog) => {
    const nextLogs = [{ ...entry, id: `context-log-${Date.now()}` }, ...contextLogs];
    await writeStoredData({ profile, appointments, contextLogs: nextLogs });
    setContextLogs(nextLogs);
  };

  return (
    <AppDataContext.Provider
      value={{
        profile,
        appointments,
        contextLogs,
        isLoading,
        storageError,
        saveProfile,
        clearProfile,
        addAppointment,
        addContextLog,
      }}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData must be used within AppDataProvider');
  }
  return context;
}
