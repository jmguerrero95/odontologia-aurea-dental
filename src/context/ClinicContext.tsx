import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { generateAppointmentCode, getNextBusinessDays } from '../utils/format';

export interface Appointment {
  id: string;
  code: string;
  treatmentSlug: string;
  treatmentTitle: string;
  doctorId: string;
  doctorName: string;
  dateISO: string;
  timeLabel: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  insurance?: string;
  notes?: string;
  isEmergency?: boolean;
  priceEstimate: number;
  status: 'confirmada' | 'reprogramada' | 'cancelada' | 'completada';
  createdAt: string;
}

export interface EmergencyAlert {
  id: string;
  name: string;
  phone: string;
  reason: string;
  createdAt: string;
}

export interface PortalMessage {
  id: string;
  sender: 'clinic' | 'patient';
  author: string;
  text: string;
  timestamp: string;
}

export interface BookingPrefill {
  treatmentSlug?: string;
  doctorId?: string;
  dateISO?: string;
  isEmergency?: boolean;
  financingSummary?: string;
}

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface ClinicContextValue {
  appointments: Appointment[];
  lastAppointment: Appointment | null;
  emergencyAlerts: EmergencyAlert[];
  portalMessages: PortalMessage[];
  activePlanId: string | null;
  bookingPrefill: BookingPrefill;
  toasts: ToastItem[];
  setBookingPrefill: (prefill: BookingPrefill) => void;
  clearBookingPrefill: () => void;
  addAppointment: (data: Omit<Appointment, 'id' | 'code' | 'status' | 'createdAt'>) => Appointment;
  cancelAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, dateISO: string, timeLabel: string) => void;
  addEmergencyAlert: (data: Omit<EmergencyAlert, 'id' | 'createdAt'>) => EmergencyAlert;
  addPortalMessage: (text: string) => void;
  selectPlan: (planId: string) => void;
  showToast: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'aurea_dental_state_v1';

const defaultDates = getNextBusinessDays(5, false);

const SEED_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-seed-1',
    code: 'AUR-4821',
    treatmentSlug: 'diseno-de-sonrisa-3d',
    treatmentTitle: 'Prueba Mock-up 3D en Boca (Diseño de Sonrisa)',
    doctorId: 'doc-valentina',
    doctorName: 'Dra. Valentina Morales',
    dateISO: defaultDates[1] || defaultDates[0],
    timeLabel: '10:30 AM',
    patientName: 'Laura Gómez Restrepo',
    patientPhone: '+57 315 742 8890',
    patientEmail: 'laura.gomez@correo.com',
    insurance: 'SURA Salud',
    notes: 'Revisión de tono BL4 y bordes incisales.',
    priceEstimate: 120_000,
    status: 'confirmada',
    createdAt: new Date().toISOString(),
  },
];

const SEED_MESSAGES: PortalMessage[] = [
  {
    id: 'msg-1',
    sender: 'clinic',
    author: 'Dra. Valentina Morales',
    text: '¡Hola Laura! Ya tenemos listo tu diseño digital DSD v2 en tono BL4. En la próxima cita probaremos el mock-up real para que te veas al espejo.',
    timestamp: 'Ayer · 4:15 PM',
  },
  {
    id: 'msg-2',
    sender: 'patient',
    author: 'Laura Gómez',
    text: '¡Qué emoción doctora! ¿Debo llegar con alguna preparación especial?',
    timestamp: 'Ayer · 5:02 PM',
  },
  {
    id: 'msg-3',
    sender: 'clinic',
    author: 'Concierge Aurea',
    text: 'Solo llegar 10 minutos antes con tu código QR. Tendremos valet parking reservado sin costo en el sótano -2.',
    timestamp: 'Hoy · 9:10 AM',
  },
];

interface PersistedState {
  appointments: Appointment[];
  emergencyAlerts: EmergencyAlert[];
  portalMessages: PortalMessage[];
  activePlanId: string | null;
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        appointments: SEED_APPOINTMENTS,
        emergencyAlerts: [],
        portalMessages: SEED_MESSAGES,
        activePlanId: 'plan-plus',
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      appointments: Array.isArray(parsed.appointments) && parsed.appointments.length > 0 ? parsed.appointments : SEED_APPOINTMENTS,
      emergencyAlerts: Array.isArray(parsed.emergencyAlerts) ? parsed.emergencyAlerts : [],
      portalMessages: Array.isArray(parsed.portalMessages) && parsed.portalMessages.length > 0 ? parsed.portalMessages : SEED_MESSAGES,
      activePlanId: parsed.activePlanId ?? 'plan-plus',
    };
  } catch {
    return {
      appointments: SEED_APPOINTMENTS,
      emergencyAlerts: [],
      portalMessages: SEED_MESSAGES,
      activePlanId: 'plan-plus',
    };
  }
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persisted, setPersisted] = useState<PersistedState>(loadState);
  const [lastAppointment, setLastAppointment] = useState<Appointment | null>(() => loadState().appointments[0] ?? null);
  const [bookingPrefill, setBookingPrefillState] = useState<BookingPrefill>({});
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  }, [persisted]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastItem['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const setBookingPrefill = useCallback((prefill: BookingPrefill) => {
    setBookingPrefillState((prev) => ({ ...prev, ...prefill }));
  }, []);

  const clearBookingPrefill = useCallback(() => {
    setBookingPrefillState({});
  }, []);

  const addAppointment = useCallback(
    (data: Omit<Appointment, 'id' | 'code' | 'status' | 'createdAt'>): Appointment => {
      const created: Appointment = {
        ...data,
        id: `apt-${Date.now()}`,
        code: generateAppointmentCode(),
        status: 'confirmada',
        createdAt: new Date().toISOString(),
      };
      setPersisted((prev) => ({
        ...prev,
        appointments: [created, ...prev.appointments],
      }));
      setLastAppointment(created);
      showToast(`Cita #${created.code} confirmada correctamente.`, 'success');
      return created;
    },
    [showToast]
  );

  const cancelAppointment = useCallback(
    (id: string) => {
      setPersisted((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) => (a.id === id ? { ...a, status: 'cancelada' } : a)),
      }));
      showToast('Cita cancelada sin costo. Puedes reagendar cuando lo desees.', 'info');
    },
    [showToast]
  );

  const rescheduleAppointment = useCallback(
    (id: string, dateISO: string, timeLabel: string) => {
      setPersisted((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) =>
          a.id === id ? { ...a, dateISO, timeLabel, status: 'reprogramada' } : a
        ),
      }));
      showToast('Cita reprogramada. Te enviamos el nuevo recordatorio.', 'success');
    },
    [showToast]
  );

  const addEmergencyAlert = useCallback(
    (data: Omit<EmergencyAlert, 'id' | 'createdAt'>): EmergencyAlert => {
      const alert: EmergencyAlert = {
        ...data,
        id: `emg-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setPersisted((prev) => ({
        ...prev,
        emergencyAlerts: [alert, ...prev.emergencyAlerts],
      }));
      showToast('Alerta de urgencia registrada. El especialista te llamará en menos de 5 min.', 'warning');
      return alert;
    },
    [showToast]
  );

  const addPortalMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const now = new Date().toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' });
      const msg: PortalMessage = {
        id: `msg-${Date.now()}`,
        sender: 'patient',
        author: persisted.appointments[0]?.patientName || 'Laura Gómez',
        text: trimmed,
        timestamp: `Hoy · ${now}`,
      };
      setPersisted((prev) => ({
        ...prev,
        portalMessages: [...prev.portalMessages, msg],
      }));
      window.setTimeout(() => {
        setPersisted((prev) => ({
          ...prev,
          portalMessages: [
            ...prev.portalMessages,
            {
              id: `msg-reply-${Date.now()}`,
              sender: 'clinic',
              author: 'Concierge Aurea',
              text: 'Recibimos tu mensaje. La Dra. Morales o nuestra coordinadora clínica te responderá en breve por este medio y WhatsApp.',
              timestamp: `Hoy · ${now}`,
            },
          ],
        }));
      }, 900);
    },
    []
  );

  const selectPlan = useCallback(
    (planId: string) => {
      setPersisted((prev) => ({ ...prev, activePlanId: planId }));
      showToast('Membresía seleccionada para tu valoración inicial.', 'success');
    },
    [showToast]
  );

  return (
    <ClinicContext.Provider
      value={{
        appointments: persisted.appointments,
        lastAppointment,
        emergencyAlerts: persisted.emergencyAlerts,
        portalMessages: persisted.portalMessages,
        activePlanId: persisted.activePlanId,
        bookingPrefill,
        toasts,
        setBookingPrefill,
        clearBookingPrefill,
        addAppointment,
        cancelAppointment,
        rescheduleAppointment,
        addEmergencyAlert,
        addPortalMessage,
        selectPlan,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
};

export function useClinic(): ClinicContextValue {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error('useClinic must be used within ClinicProvider');
  return ctx;
}
