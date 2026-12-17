import React, { createContext, useContext, useState } from 'react';
import { INITIAL_PERMITS, PermitApplication } from '../data/mockPermits';

export interface RegistrationDraft {
  fullName: string;
  email: string;
  phone: string;
  username: string;
  identityType: string;
  identityNumber: string;
  gender: 'Laki-Laki' | 'Perempuan';
  occupation: string;
  birthPlace: string;
  address: string;
  city: string;
  password: string;
}

interface AppContextValue {
  userName: string;
  userInitials: string;
  setUserName: (name: string) => void;
  permits: PermitApplication[];
  addPermit: (title: string, applicantType: 'PERORANGAN' | 'PERUSAHAAN', location: string) => void;
  registration: RegistrationDraft;
  updateRegistration: (patch: Partial<RegistrationDraft>) => void;
}

const DEFAULT_REGISTRATION: RegistrationDraft = {
  fullName: 'Test Update',
  email: 'pemohon@sicantik.go.id',
  phone: '081234567890',
  username: 'testupdate',
  identityType: 'Kartu Tanda Penduduk',
  identityNumber: '',
  gender: 'Laki-Laki',
  occupation: '',
  birthPlace: '',
  address: 'Jl. Pemuda No. 148',
  city: 'Kota Semarang',
  password: '',
};

const AppContext = createContext<AppContextValue | null>(null);

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TU';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userName, setUserName] = useState('Test Update');
  const [permits, setPermits] = useState<PermitApplication[]>(INITIAL_PERMITS);
  const [registration, setRegistration] = useState<RegistrationDraft>(DEFAULT_REGISTRATION);

  const updateRegistration = (patch: Partial<RegistrationDraft>) => {
    setRegistration((prev) => ({ ...prev, ...patch }));
  };

  const addPermit = (
    title: string,
    applicantType: 'PERORANGAN' | 'PERUSAHAAN',
    location: string
  ) => {
    const nextNum = 1655 + permits.length;
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate()
    )} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const newPermit: PermitApplication = {
      id: String(Date.now()),
      title,
      regNumber: `${nextNum}/555.Pendaftaran//dd/XII/2025`,
      status: 'Dalam Proses',
      currentStage: 'Menerima & Memeriksa Berkas',
      applicantType,
      submittedDate: timestamp.slice(0, 10),
      projectLocation: location || 'Kota Semarang, Jawa Tengah',
      projectValue: '-',
      applicantName: userName,
      identityNumber: registration.identityNumber || '3374012612950001',
      timeline: [
        {
          id: 't1',
          name: 'Pendaftaran',
          status: 'Selesai',
          completedAt: timestamp,
        },
        {
          id: 't2',
          name: 'Menerima & Memeriksa Berkas',
          status: 'Proses',
          completedAt: '-',
        },
        {
          id: 't3',
          name: 'Entri Data',
          status: 'Menunggu',
          completedAt: '-',
        },
        {
          id: 't4',
          name: 'Penetapan Izin',
          status: 'Menunggu',
          completedAt: '-',
        },
      ],
      requirements: [
        {
          id: 'r1',
          name: 'Kartu Tanda Penduduk (KTP) Pemohon',
          fileName: 'ktp_pemohon.pdf',
          verified: true,
        },
        {
          id: 'r2',
          name: 'Surat Permohonan Resmi',
          fileName: 'surat_permohonan.pdf',
          verified: false,
        },
      ],
    };

    setPermits((prev) => [newPermit, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        userName,
        userInitials: computeInitials(userName),
        setUserName,
        permits,
        addPermit,
        registration,
        updateRegistration,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}
