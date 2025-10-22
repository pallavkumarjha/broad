import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore, useGarageDashboard, useProfile } from '../../store';
import { createStyles } from './GarageScreen.styles';
import type {
  GarageDocument,
  GarageServiceEntry,
  GarageUpcomingTask,
} from '../../data/garage';
import type { GarageBike } from '../../data/profile';
import { GarageAPI } from '../../services/garage';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const formatShortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

const DOCUMENT_STATUS_LABEL: Record<GarageDocument['status'], string> = {
  valid: 'Valid',
  expiring: 'Renew soon',
  expired: 'Expired',
};

type PrimaryStats = {
  id: string;
  nickname: string | null;
  model: string;
  year: number;
  colorway: string;
  odometer: number;
  plate: string;
  lastServiceISO: string;
  nextServiceISO: string;
  lastServiceFocus: string;
};

type ModalType =
  | 'editPrimary'
  | 'addFleet'
  | 'editFleet'
  | 'addService'
  | 'editService'
  | 'addTask'
  | 'editTask'
  | 'addDocument'
  | 'editDocument'
  | 'deleteTask'
  | 'deleteDocument'
  | 'editNotes';

type ModalState = {
  type: ModalType;
  payload?: unknown;
  initial?: Record<string, string>;
};

type FieldConfig = {
  key: string;
  label: string;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: 'default' | 'numeric';
};

const modalConfigs: Record<ModalType, { title: string; fields: FieldConfig[] }> = {
  editPrimary: {
    title: 'Edit primary ride',
    fields: [
      { key: 'nickname', label: 'Nickname' },
      { key: 'colorway', label: 'Colorway' },
      { key: 'odometer', label: 'Odometer (km)', keyboardType: 'numeric' },
      { key: 'plate', label: 'Plate' },
      { key: 'nextServiceISO', label: 'Next service (YYYY-MM-DD)' },
      { key: 'lastServiceISO', label: 'Last service (YYYY-MM-DD)' },
      { key: 'lastServiceFocus', label: 'Service focus' },
    ],
  },
  addFleet: {
    title: 'Add new ride',
    fields: [
      { key: 'nickname', label: 'Nickname' },
      { key: 'model', label: 'Model' },
      { key: 'year', label: 'Year', keyboardType: 'numeric' },
      { key: 'category', label: 'Category' },
      { key: 'mileageKm', label: 'Mileage (km)', keyboardType: 'numeric' },
      { key: 'plate', label: 'Plate' },
      { key: 'nextServiceISO', label: 'Next service (YYYY-MM-DD)' },
    ],
  },
  editFleet: {
    title: 'Edit ride',
    fields: [
      { key: 'nickname', label: 'Nickname' },
      { key: 'model', label: 'Model' },
      { key: 'year', label: 'Year', keyboardType: 'numeric' },
      { key: 'category', label: 'Category' },
      { key: 'mileageKm', label: 'Mileage (km)', keyboardType: 'numeric' },
      { key: 'plate', label: 'Plate' },
      { key: 'nextServiceISO', label: 'Next service (YYYY-MM-DD)' },
    ],
  },
  addService: {
    title: 'Add service entry',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'dateISO', label: 'Date (YYYY-MM-DD)' },
      { key: 'summary', label: 'Summary', multiline: true },
    ],
  },
  editService: {
    title: 'Edit service entry',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'dateISO', label: 'Date (YYYY-MM-DD)' },
      { key: 'summary', label: 'Summary', multiline: true },
    ],
  },
  addTask: {
    title: 'Add checklist task',
    fields: [{ key: 'label', label: 'Task label' }],
  },
  editTask: {
    title: 'Edit checklist task',
    fields: [{ key: 'label', label: 'Task label' }],
  },
  addDocument: {
    title: 'Add document',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'status', label: 'Status (valid/expiring/expired)' },
      { key: 'updatedISO', label: 'Updated (YYYY-MM-DD)' },
      { key: 'expiresISO', label: 'Expires (YYYY-MM-DD)' },
      { key: 'storage', label: 'Storage location' },
    ],
  },
  editDocument: {
    title: 'Edit document',
    fields: [
      { key: 'title', label: 'Title' },
      { key: 'status', label: 'Status (valid/expiring/expired)' },
      { key: 'updatedISO', label: 'Updated (YYYY-MM-DD)' },
      { key: 'expiresISO', label: 'Expires (YYYY-MM-DD)' },
      { key: 'storage', label: 'Storage location' },
    ],
  },
  deleteTask: {
    title: 'Delete checklist task',
    fields: [],
  },
  deleteDocument: {
    title: 'Delete document',
    fields: [],
  },
  editNotes: {
    title: 'Edit workspace notes',
    fields: [{ key: 'workspaceNotes', label: 'Notes', multiline: true }],
  },
};

const GarageScreen: React.FC = () => {
  const theme = useTheme();
  const { colors } = theme;
  const styles = useMemo(() => createStyles({ colors }), [colors]);

  const profile = useProfile();
  const garageDashboard = useGarageDashboard();
  const updateGarageDashboard = useAppStore(
    (state) => state.updateGarageDashboard
  );
  const { garage } = profile;
  const garageIdRef = useRef<string | null>(null);

  const primaryBike = useMemo(
    () => garage.bikes.find((bike) => bike.id === garage.primaryBikeId),
    [garage]
  );

  const [primaryStats, setPrimaryStats] = useState<PrimaryStats | null>(() =>
    primaryBike
      ? {
          id: primaryBike.id,
          nickname: primaryBike.nickname ?? null,
          model: primaryBike.model,
          year: primaryBike.year,
          colorway: primaryBike.colorway,
          odometer: primaryBike.mileageKm,
          plate: primaryBike.plate,
          lastServiceISO: primaryBike.service.lastServiceISO,
          nextServiceISO: primaryBike.service.nextServiceISO,
          lastServiceFocus: primaryBike.service.focus?.[0] ?? '',
        }
      : null
  );

  const [fleetBikesState, setFleetBikesState] = useState<GarageBike[]>(() =>
    garage.bikes.filter((bike) => bike.id !== garage.primaryBikeId)
  );

  const serviceHistory = garageDashboard.serviceHistory;
  const upcomingTasks = garageDashboard.upcomingTasks;
  const documents = garageDashboard.documents;
  const workspaceNotes = garageDashboard.workspaceNotes;

  const updateServiceHistory = (
    updater: (entries: GarageServiceEntry[]) => GarageServiceEntry[]
  ) =>
    updateGarageDashboard((current) => ({
      ...current,
      serviceHistory: updater(current.serviceHistory),
    }));

  const updateUpcomingTasks = (
    updater: (tasks: GarageUpcomingTask[]) => GarageUpcomingTask[]
  ) =>
    updateGarageDashboard((current) => ({
      ...current,
      upcomingTasks: updater(current.upcomingTasks),
    }));

  const updateDocuments = (
    updater: (docs: GarageDocument[]) => GarageDocument[]
  ) =>
    updateGarageDashboard((current) => ({
      ...current,
      documents: updater(current.documents),
    }));

  const updateWorkspaceNotes = (notes: string) =>
    updateGarageDashboard((current) => ({
      ...current,
      workspaceNotes: notes,
    }));

  const [activeModal, setActiveModal] = useState<ModalState | null>(null);
  const [formState, setFormState] = useState<Record<string, string>>({});

  // Initial load from API
  useEffect(() => {
    (async () => {
      try {
        // Ensure a garage exists and fetch dashboard
        const list = await GarageAPI.listMyGarages();
        let gId = list.garages?.[0]?.id as string | undefined;
        if (!gId) {
          const created = await GarageAPI.createGarage({ label: 'Main Garage' });
          gId = created.garage.id;
        }
        garageIdRef.current = gId!;
        const dashboard = await GarageAPI.getDashboard(gId!);

        // Populate dashboard store
        updateGarageDashboard((current) => ({
          ...current,
          serviceHistory: dashboard.serviceHistory.map((e) => ({
            id: e.id,
            title: e.title,
            dateISO: e.date,
            summary: e.summary ?? '',
          })),
          upcomingTasks: dashboard.upcomingTasks,
          documents: dashboard.documents.map((d) => ({
            id: d.id,
            title: d.title,
            status: d.status as GarageDocument['status'],
            updatedISO: d.updatedOn,
            expiresISO: d.expiryDate ?? undefined,
            storage: d.storage,
          })),
          workspaceNotes: dashboard.workspaceNotes ?? '',
        }));

        // Populate primary and fleet from motorcycles
        const primaryId = dashboard.primaryBikeId;
        const bikes = dashboard.motorcycles ?? [];
        const primary = bikes.find((b: any) => b.id === primaryId) || bikes[0];
        if (primary) {
          setPrimaryStats({
            id: primary.id,
            nickname: primary.nickname ?? null,
            model: primary.model,
            year: Number(primary.year ?? new Date().getFullYear()),
            colorway: primary.colorway ?? '—',
            odometer: Number(primary.odometer_km ?? 0),
            plate: primary.plate ?? '',
            lastServiceISO: primary.last_serviced_at ?? new Date().toISOString().slice(0, 10),
            nextServiceISO: primary.next_service_on ?? new Date().toISOString().slice(0, 10),
            lastServiceFocus: '',
          });
        }
        const fleet = bikes
          .filter((b: any) => !primary || b.id !== primary.id)
          .map((b: any) => ({
            id: b.id,
            model: b.model,
            nickname: b.nickname ?? undefined,
            year: Number(b.year ?? new Date().getFullYear()),
            category: b.category ?? 'Custom',
            colorway: b.colorway ?? '—',
            mileageKm: Number(b.odometer_km ?? 0),
            plate: b.plate ?? '',
            setup: {
              tires: 'TBD',
              suspension: 'TBD',
              drivetrain: 'TBD',
              brakes: 'TBD',
            },
            service: {
              lastServiceISO:
                b.last_serviced_at ?? new Date().toISOString().slice(0, 10),
              nextServiceISO:
                b.next_service_on ?? new Date().toISOString().slice(0, 10),
              odometerAtServiceKm: Number(b.odometer_km ?? 0),
              focus: [],
              nextChecklist: [],
              history: [],
            },
            mods: [],
            highlights: [],
          })) as GarageBike[];
        setFleetBikesState(fleet);
      } catch (e) {
        // ignore and keep mock data
      }
    })();
  }, []);

  useEffect(() => {
    if (activeModal?.initial) {
      setFormState(activeModal.initial);
    } else {
      setFormState({});
    }
  }, [activeModal]);

  const heroData: PrimaryStats | null = primaryStats;
  const totalBuilds = (heroData ? 1 : 0) + fleetBikesState.length;

  const closeModal = () => setActiveModal(null);

  const openEditPrimary = () => {
    if (!heroData) {
      return;
    }
    setActiveModal({
      type: 'editPrimary',
      payload: heroData,
      initial: {
        nickname: heroData.nickname ?? '',
        colorway: heroData.colorway,
        odometer: String(heroData.odometer ?? 0),
        plate: heroData.plate ?? '',
        nextServiceISO: heroData.nextServiceISO,
        lastServiceISO: heroData.lastServiceISO,
        lastServiceFocus: heroData.lastServiceFocus,
      },
    });
  };

  const openAddFleet = () =>
    setActiveModal({
      type: 'addFleet',
      initial: {
        nickname: '',
        model: '',
        year: String(new Date().getFullYear()),
        category: '',
        mileageKm: '0',
        plate: '',
        nextServiceISO: new Date().toISOString().slice(0, 10),
      },
    });

  const openEditFleet = (bike: GarageBike) =>
    setActiveModal({
      type: 'editFleet',
      payload: bike,
      initial: {
        nickname: bike.nickname ?? '',
        model: bike.model,
        year: String(bike.year),
        category: bike.category,
        mileageKm: String(bike.mileageKm),
        plate: bike.plate,
        nextServiceISO: bike.service.nextServiceISO,
      },
    });

  const openAddService = () =>
    setActiveModal({
      type: 'addService',
      initial: {
        title: '',
        dateISO: new Date().toISOString().slice(0, 10),
        summary: '',
      },
    });

  const openEditService = (entry: GarageServiceEntry) =>
    setActiveModal({
      type: 'editService',
      payload: entry,
      initial: {
        title: entry.title,
        dateISO: entry.dateISO,
        summary: entry.summary,
      },
    });

  const openAddTask = () =>
    setActiveModal({ type: 'addTask', initial: { label: '' } });

  const openEditTask = (task: GarageUpcomingTask) =>
    setActiveModal({
      type: 'editTask',
      payload: task,
      initial: { label: task.label },
    });

  const openDeleteTask = (task: GarageUpcomingTask) =>
    setActiveModal({
      type: 'deleteTask',
      payload: task,
    });

  const openAddDocument = () =>
    setActiveModal({
      type: 'addDocument',
      initial: {
        title: '',
        status: 'valid',
        updatedISO: new Date().toISOString().slice(0, 10),
        expiresISO: '',
        storage: '',
      },
    });

  const openEditDocument = (doc: GarageDocument) =>
    setActiveModal({
      type: 'editDocument',
      payload: doc,
      initial: {
        title: doc.title,
        status: doc.status,
        updatedISO: doc.updatedISO,
        expiresISO: doc.expiresISO ?? '',
        storage: doc.storage,
      },
    });

  const openDeleteDocument = (doc: GarageDocument) =>
    setActiveModal({
      type: 'deleteDocument',
      payload: doc,
    });

  const openEditNotes = () =>
    setActiveModal({
      type: 'editNotes',
      initial: { workspaceNotes },
    });

  const sortServiceHistory = (entries: GarageServiceEntry[]) =>
    [...entries].sort(
      (a, b) =>
        new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime()
    );

  const deleteTask = (id: string) =>
    updateUpcomingTasks((prev) => prev.filter((task) => task.id !== id));

  const deleteDocument = (id: string) =>
    updateDocuments((prev) => prev.filter((doc) => doc.id !== id));

  const handleSubmit = () => {
    if (!activeModal) {
      return;
    }

    const { type, payload } = activeModal;

    switch (type) {
      case 'editPrimary': {
        if (!heroData) {
          break;
        }
        const odometer = Number(formState.odometer ?? heroData.odometer);
        // Persist to API (best-effort)
        if (garageIdRef.current) {
          const updates: any = {
            nickname: formState.nickname ?? heroData.nickname,
            colorway: formState.colorway ?? heroData.colorway,
            plate: formState.plate ?? heroData.plate,
            next_service_on: formState.nextServiceISO || heroData.nextServiceISO,
          };
          GarageAPI.updateMotorcycle(heroData.id, updates).catch(() => {});
          if (!Number.isNaN(odometer)) {
            GarageAPI.updateOdometer(heroData.id, odometer).catch(() => {});
          }
        }
        setPrimaryStats({
          id: heroData.id,
          nickname: formState.nickname ?? heroData.nickname,
          model: heroData.model,
          year: heroData.year,
          colorway: formState.colorway ?? heroData.colorway,
          odometer: Number.isNaN(odometer) ? heroData.odometer : odometer,
          plate: formState.plate ?? heroData.plate,
          lastServiceISO: formState.lastServiceISO || heroData.lastServiceISO,
          nextServiceISO: formState.nextServiceISO || heroData.nextServiceISO,
          lastServiceFocus:
            formState.lastServiceFocus || heroData.lastServiceFocus,
        });
        break;
      }
      case 'addFleet': {
        const mileage = Number(formState.mileageKm ?? '0');
        const nextServiceISO =
          formState.nextServiceISO || new Date().toISOString().slice(0, 10);
        const localBike: GarageBike = {
          id: `fleet-${Date.now()}`,
          model: formState.model || formState.nickname || 'Custom Build',
          nickname: formState.nickname?.trim() || undefined,
          year: Number(formState.year ?? new Date().getFullYear()),
          category: formState.category || 'Custom',
          colorway: 'TBD',
          mileageKm: Number.isNaN(mileage) ? 0 : mileage,
          plate: formState.plate || 'Pending',
          setup: {
            tires: 'TBD',
            suspension: 'TBD',
            drivetrain: 'TBD',
            brakes: 'TBD',
          },
          service: {
            lastServiceISO: nextServiceISO,
            nextServiceISO,
            odometerAtServiceKm: Number.isNaN(mileage) ? 0 : mileage,
            focus: [],
            nextChecklist: [],
            history: [],
          },
          mods: [],
          highlights: [],
        };
        setFleetBikesState((prev) => [...prev, localBike]);
        if (garageIdRef.current) {
          const payload = {
            model: localBike.model,
            nickname: localBike.nickname,
            year: localBike.year,
            category: localBike.category,
            colorway: localBike.colorway,
            odometer_km: localBike.mileageKm,
            plate: localBike.plate,
            next_service_on: localBike.service.nextServiceISO,
          };
          GarageAPI.createMotorcycle(garageIdRef.current, payload).catch(() => {});
        }
        break;
      }
      case 'editFleet': {
        const bike = payload as GarageBike;
        setFleetBikesState((prev) =>
          prev.map((item) =>
            item.id === bike.id
              ? {
                  ...item,
                  nickname: formState.nickname || item.nickname,
                  model: formState.model || item.model,
                  year: Number(formState.year || item.year),
                  category: formState.category || item.category,
                  mileageKm: Number(formState.mileageKm ?? item.mileageKm),
                  plate: formState.plate || item.plate,
                  service: {
                    ...item.service,
                    nextServiceISO:
                      formState.nextServiceISO || item.service.nextServiceISO,
                  },
                }
              : item
          )
        );
        if (garageIdRef.current) {
          const payload = {
            nickname: formState.nickname || undefined,
            model: formState.model || undefined,
            year: formState.year ? Number(formState.year) : undefined,
            category: formState.category || undefined,
            plate: formState.plate || undefined,
            next_service_on: formState.nextServiceISO || undefined,
          };
          GarageAPI.updateMotorcycle(bike.id, payload).catch(() => {});
          const od = Number(formState.mileageKm);
          if (!Number.isNaN(od)) {
            GarageAPI.updateOdometer(bike.id, od).catch(() => {});
          }
        }
        break;
      }
      case 'addService': {
        const newEntry: GarageServiceEntry = {
          id: `svc-${Date.now()}`,
          title: formState.title || 'Service update',
          dateISO:
            formState.dateISO || new Date().toISOString().slice(0, 10),
          summary: formState.summary || 'Details recorded.',
        };
        updateServiceHistory((prev) => sortServiceHistory([newEntry, ...prev]));
        break;
      }
      case 'editService': {
        const entry = payload as GarageServiceEntry;
        updateServiceHistory((prev) =>
          sortServiceHistory(
            prev.map((item) =>
              item.id === entry.id
                ? {
                    ...item,
                    title: formState.title || item.title,
                    dateISO:
                      formState.dateISO !== undefined &&
                      formState.dateISO.length > 0
                        ? formState.dateISO
                        : item.dateISO,
                    summary: formState.summary || item.summary,
                  }
                : item
            )
          )
        );
        break;
      }
      case 'addTask': {
        const label = formState.label?.trim();
        if (label) {
          if (garageIdRef.current) {
            GarageAPI.addTask(garageIdRef.current, label)
              .then((res) => {
                updateUpcomingTasks((prev) => [...prev, { id: res.task.id, label: res.task.label }]);
              })
              .catch(() => {
                updateUpcomingTasks((prev) => [
                  ...prev,
                  { id: `task-${Date.now()}`, label },
                ]);
              });
          } else {
            updateUpcomingTasks((prev) => [
              ...prev,
              { id: `task-${Date.now()}`, label },
            ]);
          }
        }
        break;
      }
      case 'editTask': {
        const task = payload as GarageUpcomingTask;
        updateUpcomingTasks((prev) =>
          prev.map((item) =>
            item.id === task.id
              ? { ...item, label: formState.label?.trim() || item.label }
              : item
          )
        );
        GarageAPI.updateTask(task.id, formState.label?.trim() || task.label).catch(() => {});
        break;
      }
      case 'addDocument': {
        const rawStatus = (formState.status || 'valid').toLowerCase();
        const status: GarageDocument['status'] =
          rawStatus === 'expiring'
            ? 'expiring'
            : rawStatus === 'expired'
            ? 'expired'
            : 'valid';
        const newDoc: GarageDocument = {
          id: `doc-${Date.now()}`,
          title: formState.title || 'Untitled document',
          status,
          updatedISO:
            formState.updatedISO || new Date().toISOString().slice(0, 10),
          expiresISO:
            formState.expiresISO && formState.expiresISO.trim().length
              ? formState.expiresISO
              : undefined,
          storage: formState.storage || 'Storage not noted',
        };
        updateDocuments((prev) => [...prev, newDoc]);
        if (garageIdRef.current) {
          GarageAPI.addDocument(garageIdRef.current, {
            title: newDoc.title,
            status: newDoc.status,
            updatedOn: newDoc.updatedISO,
            expiryDate: newDoc.expiresISO ?? null,
            storage: newDoc.storage,
          }).catch(() => {});
        }
        break;
      }
      case 'editDocument': {
        const doc = payload as GarageDocument;
        const rawStatus = (formState.status || doc.status).toLowerCase();
        const status: GarageDocument['status'] =
          rawStatus === 'expiring'
            ? 'expiring'
            : rawStatus === 'expired'
            ? 'expired'
            : 'valid';
        updateDocuments((prev) =>
          prev.map((item) =>
            item.id === doc.id
              ? {
                  ...item,
                  title: formState.title || item.title,
                  status,
                  updatedISO:
                    formState.updatedISO || item.updatedISO,
                  expiresISO:
                    formState.expiresISO && formState.expiresISO.trim().length
                      ? formState.expiresISO
                      : item.expiresISO,
                  storage: formState.storage || item.storage,
                }
              : item
          )
        );
        GarageAPI.updateDocument(doc.id, {
          title: formState.title || doc.title,
          status,
          updatedOn: formState.updatedISO || doc.updatedISO,
          expiryDate: formState.expiresISO || doc.expiresISO || null,
          storage: formState.storage || doc.storage,
        }).catch(() => {});
        break;
      }
      case 'deleteTask': {
        const task = payload as GarageUpcomingTask | undefined;
        if (task) {
          deleteTask(task.id);
          GarageAPI.deleteTask(task.id).catch(() => {});
        }
        break;
      }
      case 'deleteDocument': {
        const doc = payload as GarageDocument | undefined;
        if (doc) {
          deleteDocument(doc.id);
          GarageAPI.deleteDocument(doc.id).catch(() => {});
        }
        break;
      }
      case 'editNotes': {
        updateWorkspaceNotes(formState.workspaceNotes ?? workspaceNotes);
        if (garageIdRef.current) {
          GarageAPI.updateNotes(garageIdRef.current, formState.workspaceNotes ?? workspaceNotes).catch(() => {});
        }
        break;
      }
      default:
        break;
    }

    closeModal();
  };

  const renderModal = () => {
    if (!activeModal) {
      return null;
    }

    const config = modalConfigs[activeModal.type];
    if (!config) {
      return null;
    }

    let modalDescription: string | null = null;
    const isDeleteModal =
      activeModal.type === 'deleteTask' || activeModal.type === 'deleteDocument';
    if (activeModal.type === 'deleteTask') {
      const task = activeModal.payload as GarageUpcomingTask | undefined;
      modalDescription = task
        ? `Are you sure you want to delete "${task.label}"?`
        : 'Are you sure you want to delete this task?';
    } else if (activeModal.type === 'deleteDocument') {
      const doc = activeModal.payload as GarageDocument | undefined;
      modalDescription = doc
        ? `Are you sure you want to delete "${doc.title}"?`
        : 'Are you sure you want to delete this document?';
    }

    return (
      <Modal
        transparent
        animationType="fade"
        visible
        onRequestClose={closeModal}
      >
        <Pressable style={styles.modalOverlay} onPress={closeModal}>
          <KeyboardAvoidingView
            style={styles.modalOuter}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            <Pressable
              style={styles.modalCard}
              onPress={(event) => event.stopPropagation()}
            >
              <Text style={styles.modalTitle}>{config.title}</Text>
              {config.fields.map((field) => (
                <View key={field.key} style={styles.modalField}>
                  <Text style={styles.modalLabel}>{field.label}</Text>
                  <TextInput
                    value={formState[field.key] ?? ''}
                    onChangeText={(value) =>
                      setFormState((prev) => ({
                        ...prev,
                        [field.key]: value,
                      }))
                    }
                    placeholder={field.placeholder}
                    placeholderTextColor={colors.textTertiary}
                    style={[
                      styles.modalInput,
                      field.multiline && styles.modalInputMultiline,
                    ]}
                    multiline={field.multiline}
                    keyboardType={field.keyboardType ?? 'default'}
                  />
                </View>
              ))}
              {modalDescription ? (
                <Text style={styles.modalDescription}>{modalDescription}</Text>
              ) : null}
              <View style={styles.modalActions}>
                <TouchableOpacity
                  onPress={closeModal}
                  style={styles.modalButton}
                  accessibilityRole="button"
                >
                  <Text style={styles.modalButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleSubmit}
                  style={[styles.modalButton, styles.modalButtonPrimary]}
                  accessibilityRole="button"
                >
                  <Text style={styles.modalButtonTextPrimary}>
                    {isDeleteModal ? 'Delete' : 'Save'}
                  </Text>
                </TouchableOpacity>
              </View>
            </Pressable>
          </KeyboardAvoidingView>
        </Pressable>
      </Modal>
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.pageHeaderSticky}>
        <Text style={styles.pageTitle}>Garage</Text>
      </View>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {heroData ? (
          <LinearGradient
            colors={[colors.primaryDark, colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroGradient}
          >
            <View style={styles.heroGlow} />

            <View style={styles.heroHeader}>
              <Text style={styles.heroBadge}>Primary ride</Text>
              <Text style={styles.heroTitle}>
                {heroData.nickname ?? heroData.model}
              </Text>
              <Text style={styles.heroSubtitle}>
                {heroData.year} • {heroData.model}
              </Text>
              {heroData.colorway ? (
                <Text style={styles.heroMeta}>{heroData.colorway}</Text>
              ) : null}
            </View>

            <View style={styles.heroStatsRow}>
              <View style={styles.heroStat}>
                <Text style={styles.heroStatLabel}>Odometer</Text>
                <Text style={styles.heroStatValue}>
                  {`${heroData.odometer.toLocaleString()} km`}
                </Text>
                {heroData.plate ? (
                  <Text style={styles.heroStatMeta}>Plate {heroData.plate}</Text>
                ) : null}
              </View>
              <View style={styles.heroStat}>
                <Text style={styles.heroStatLabel}>Last service</Text>
                <Text style={styles.heroStatValue}>
                  {formatShortDate(heroData.lastServiceISO)}
                </Text>
                {heroData.lastServiceFocus ? (
                  <Text style={styles.heroStatMeta}>
                    {heroData.lastServiceFocus}
                  </Text>
                ) : null}
              </View>
              <View style={styles.heroStat}>
                <Text style={styles.heroStatLabel}>Next due</Text>
                <Text style={styles.heroStatValue}>
                  {formatShortDate(heroData.nextServiceISO)}
                </Text>
                <Text style={styles.heroStatMeta}>
                  {upcomingTasks.length} open tasks
                </Text>
              </View>
            </View>

            <View style={styles.heroActions}>
              <TouchableOpacity
                onPress={openEditPrimary}
                style={styles.heroIconButton}
                accessibilityRole="button"
                accessibilityLabel="Edit primary ride"
              >
                <Text style={styles.heroIconText}>✎</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        ) : null}

        {fleetBikesState.length ? (
          <View style={styles.sectionGroup}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionHeading}>
                <View style={styles.sectionIconDot} />
                <Text style={styles.sectionTitle}>Fleet overview</Text>
              </View>
              <View style={styles.sectionTitleRight}>
                <Text style={styles.sectionCaption}>{totalBuilds} builds</Text>
                <TouchableOpacity
                  onPress={openAddFleet}
                  style={styles.iconButton}
                  accessibilityRole="button"
                  accessibilityLabel="Add ride"
                >
                  <Text style={styles.iconText}>＋</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.sectionBody}>
              {fleetBikesState.map((bike) => (
                <View key={bike.id} style={styles.bikeRow}>
                  <View style={styles.bikeMarker} />
                  <View style={styles.bikeContent}>
                    <View style={styles.bikeRowHeader}>
                      <Text style={styles.bikeTitle}>
                        {bike.nickname ?? bike.model}
                      </Text>
                      <Text style={styles.bikeChip}>{bike.year}</Text>
                      <TouchableOpacity
                        onPress={() => openEditFleet(bike)}
                        style={styles.iconButtonSmall}
                        accessibilityRole="button"
                        accessibilityLabel={`Edit ${bike.nickname ?? bike.model}`}
                      >
                        <Text style={styles.iconText}>✎</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.bikeMeta}>{bike.category}</Text>
                    <View style={styles.bikeMetaRow}>
                      <Text style={styles.bikeStatLabel}>Mileage</Text>
                      <Text style={styles.bikeStatText}>
                        {bike.mileageKm.toLocaleString()} km
                      </Text>
                      <Text style={styles.bikeStatLabel}>Plate</Text>
                      <Text style={styles.bikeStatText}>{bike.plate}</Text>
                      <Text style={styles.bikeStatLabel}>Next</Text>
                      <Text style={styles.bikeStatText}>
                        {formatShortDate(bike.service.nextServiceISO)}
                      </Text>
                    </View>
                    <Text style={styles.bikeSummary}>
                      Mods: {bike.mods.slice(0, 2).join(' • ')}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {heroData ? (
          <View style={styles.sectionGroup}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionHeading}>
                <View style={styles.sectionIconDot} />
                <Text style={styles.sectionTitle}>Service cadence</Text>
              </View>
              <View style={styles.sectionTitleRight}>
                <Text style={styles.sectionCaption}>
                  Last {formatShortDate(heroData.lastServiceISO)}
                </Text>
                <TouchableOpacity
                  onPress={openAddService}
                  style={styles.iconButton}
                  accessibilityRole="button"
                  accessibilityLabel="Add service entry"
                >
                  <Text style={styles.iconText}>＋</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.sectionBody}>
              <View style={styles.serviceHistoryList}>
                {serviceHistory.slice(0, 4).map((entry, index) => (
                  <View key={entry.id} style={styles.serviceHistoryRow}>
                    <View style={styles.serviceHistoryMarker}>
                      <View style={styles.serviceHistoryDot} />
                      {index < serviceHistory.slice(0, 4).length - 1 ? (
                        <View style={styles.serviceHistoryStem} />
                      ) : null}
                    </View>
                    <View style={styles.serviceHistoryContent}>
                      <Text style={styles.serviceHistoryDate}>
                        {formatDate(entry.dateISO)}
                      </Text>
                      <Text style={styles.serviceHistoryTitle}>{entry.title}</Text>
                      <Text style={styles.serviceHistorySummary}>
                        {entry.summary}
                      </Text>
                      <View style={styles.rowActionsInline}>
                        <TouchableOpacity
                          onPress={() => openEditService(entry)}
                          style={styles.iconButtonSmall}
                          accessibilityRole="button"
                          accessibilityLabel={`Edit service ${entry.title}`}
                        >
                          <Text style={styles.iconText}>✎</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                ))}
              </View>

              {upcomingTasks.length ? (
                <View style={styles.serviceNextBlock}>
                  <View style={styles.serviceNextHeading}>
                    <Text style={styles.serviceNextTitle}>Next checklist</Text>
                    <Text style={styles.serviceNextCount}>
                      {upcomingTasks.length} tasks
                    </Text>
                    <TouchableOpacity
                      onPress={openAddTask}
                      style={styles.iconButtonSmall}
                      accessibilityRole="button"
                      accessibilityLabel="Add checklist task"
                    >
                      <Text style={styles.iconText}>＋</Text>
                    </TouchableOpacity>
                  </View>
                  {upcomingTasks.map((task, index) => (
                    <View key={task.id} style={styles.serviceNextRow}>
                      <Text style={styles.serviceNextIndex}>{index + 1}</Text>
                      <Text style={styles.serviceNextText}>{task.label}</Text>
                      <View style={styles.rowActionsInline}>
                        <TouchableOpacity
                          onPress={() => openEditTask(task)}
                          style={styles.iconButtonSmall}
                          accessibilityRole="button"
                          accessibilityLabel={`Edit task ${task.label}`}
                        >
                          <Text style={styles.iconText}>✎</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => openDeleteTask(task)}
                          style={styles.iconButtonSmall}
                          accessibilityRole="button"
                          accessibilityLabel={`Delete task ${task.label}`}
                        >
                          <Text style={styles.iconText}>🗑</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          </View>
        ) : null}

        {documents.length ? (
          <View style={styles.sectionGroup}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionHeading}>
                <View style={styles.sectionIconDot} />
                <Text style={styles.sectionTitle}>Important documents</Text>
              </View>
              <View style={styles.sectionTitleRight}>
                <Text style={styles.sectionCaption}>Stay current</Text>
                <TouchableOpacity
                  onPress={openAddDocument}
                  style={styles.iconButton}
                  accessibilityRole="button"
                  accessibilityLabel="Add document"
                >
                  <Text style={styles.iconText}>＋</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.documentList}>
              {documents.map((doc) => {
                const statusColor =
                  doc.status === 'valid'
                    ? colors.success
                    : doc.status === 'expiring'
                    ? colors.warning
                    : colors.error;

                return (
                  <View key={doc.id} style={styles.documentRow}>
                    <View
                      style={[
                        styles.documentAccentBar,
                        { backgroundColor: statusColor },
                      ]}
                    />
                    <View style={styles.documentContent}>
                      <View style={styles.documentHeaderRow}>
                        <Text style={styles.documentTitle}>{doc.title}</Text>
                        <Text
                          style={[
                            styles.documentStatusBadge,
                            { color: statusColor },
                          ]}
                        >
                          {DOCUMENT_STATUS_LABEL[doc.status]}
                        </Text>
                      </View>
                      <View style={styles.documentMetaRow}>
                        <Text style={styles.documentMetaLabel}>Updated</Text>
                        <Text style={styles.documentMetaValue}>
                          {formatShortDate(doc.updatedISO)}
                        </Text>
                        {doc.expiresISO ? (
                          <>
                            <Text style={styles.documentMetaLabel}>Expires</Text>
                            <Text style={styles.documentMetaValue}>
                              {formatShortDate(doc.expiresISO)}
                            </Text>
                          </>
                        ) : null}
                      </View>
                      <Text style={styles.documentStorage}>{doc.storage}</Text>
                      <View style={styles.rowActionsInline}>
                        <TouchableOpacity
                          onPress={() => openEditDocument(doc)}
                          style={styles.iconButtonSmall}
                          accessibilityRole="button"
                          accessibilityLabel={`Edit document ${doc.title}`}
                        >
                          <Text style={styles.iconText}>✎</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => openDeleteDocument(doc)}
                          style={styles.iconButtonSmall}
                          accessibilityRole="button"
                          accessibilityLabel={`Delete document ${doc.title}`}
                        >
                          <Text style={styles.iconText}>🗑</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ) : null}

        <View style={styles.workspaceBlock}>
          <View style={styles.sectionHeading}>
            <View style={styles.sectionIconDot} />
            <Text style={styles.workspaceTitle}>Workspace notes</Text>
          </View>
          <Text style={styles.workspaceCopy}>{workspaceNotes}</Text>
          <View style={styles.rowActionsInline}>
            <TouchableOpacity
              onPress={openEditNotes}
              style={styles.iconButtonSmall}
              accessibilityRole="button"
              accessibilityLabel="Edit workspace notes"
            >
              <Text style={styles.iconText}>✎</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.workspaceSpacer} />
      </ScrollView>
      {renderModal()}
    </View>
  );
};

export default GarageScreen;
