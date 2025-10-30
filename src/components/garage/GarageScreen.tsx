import React, { useCallback, useEffect, useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { createStyles } from './GarageScreen.styles';
import { GarageService } from '../../services/garageService';
import type { ApiError } from '../../services/api';

const parseApiError = (error: unknown): ApiError => {
  if (error && typeof error === 'object' && 'message' in error) {
    return error as ApiError;
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      code: 'UNKNOWN_ERROR',
    };
  }

  return {
    message: 'Unexpected error occurred. Please try again.',
    code: 'UNKNOWN_ERROR',
  };
};

const GarageScreen: React.FC = () => {
  const theme = useTheme();
  const { colors } = theme;
  const styles = createStyles({ colors });

  const [status, setStatus] = useState<{
    isPresent: boolean | null;
    garageId: string | null;
  }>({ isPresent: null, garageId: null });
  const [isLoading, setIsLoading] = useState(false);
  const [isMutating, setIsMutating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [details, setDetails] = useState<{
    found: boolean;
    garageId: string | null;
    ownerId: string | null;
    primaryBike: unknown;
    fleetBikes: unknown;
    serviceHistory: unknown;
    upcomingTasks: unknown;
    documents: unknown;
    workspaceNotes: string;
  } | null>(null);
  const [detailsError, setDetailsError] = useState<string | null>(null);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);

  const fetchStatus = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    setDetails(null);
    setDetailsError(null);

    try {
      const response = await GarageService.getStatus();
      if (!response.success) {
        setStatus({ isPresent: null, garageId: null });
        setErrorMessage(response.error?.message ?? 'Unable to determine garage status.');
        return;
      }

      const found = Boolean(response.data?.found);
      const garageId = response.data?.garageId ?? null;
      setStatus({ isPresent: found, garageId });

      if (found && garageId) {
        setIsDetailsLoading(true);
        try {
          const detailsResponse = await GarageService.getGarageDetails(garageId);
          if (!detailsResponse.success || !detailsResponse.data) {
            setDetailsError(detailsResponse.error?.message ?? 'Unable to load garage details.');
            setDetails(null);
          } else {
            const data = detailsResponse.data;
            const isFound =
              data.found === undefined ? true : Boolean(data.found);
            if (!isFound) {
              setDetails(null);
              setDetailsError('Garage data unavailable.');
              return;
            }

            setDetails({
              found: true,
              garageId: data.garageId ?? garageId,
              ownerId: data.ownerId ?? null,
              primaryBike: data.primaryBike ?? null,
              fleetBikes: data.fleetBikes ?? [],
              serviceHistory: data.serviceHistory ?? [],
              upcomingTasks: data.upcomingTasks ?? [],
              documents: data.documents ?? [],
              workspaceNotes: data.workspaceNotes ?? '',
            });
          }
        } catch (detailsError) {
          const apiError = parseApiError(detailsError);
          setDetailsError(apiError.message);
        } finally {
          setIsDetailsLoading(false);
        }
      }
    } catch (error) {
      const apiError = parseApiError(error);
      setStatus({ isPresent: null, garageId: null });
      setErrorMessage(apiError.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleCreateGarage = useCallback(async () => {
    setIsMutating(true);
    setErrorMessage(null);

    try {
      const response = await GarageService.createGarage({ label: 'My Garage' });
      if (!response.success) {
        throw new Error(response.error?.message ?? 'Unable to create garage.');
      }

      const garageId = response.data?.garageId ?? null;
      setStatus({ isPresent: true, garageId });
      if (garageId) {
        setIsDetailsLoading(true);
        try {
          const detailsResponse = await GarageService.getGarageDetails(garageId);
          if (detailsResponse.success && detailsResponse.data) {
            const data = detailsResponse.data;
            const isFound =
              data.found === undefined ? true : Boolean(data.found);
            if (!isFound) {
              setDetails(null);
              setDetailsError('Garage data unavailable.');
              return;
            }

            setDetails({
              found: true,
              garageId,
              ownerId: data.ownerId ?? null,
              primaryBike: data.primaryBike ?? null,
              fleetBikes: data.fleetBikes ?? [],
              serviceHistory: data.serviceHistory ?? [],
              upcomingTasks: data.upcomingTasks ?? [],
              documents: data.documents ?? [],
              workspaceNotes: data.workspaceNotes ?? '',
            });
            setDetailsError(null);
          } else {
            setDetails(null);
            setDetailsError(detailsResponse.error?.message ?? 'Garage details not available yet.');
          }
        } catch (detailsError) {
          const apiError = parseApiError(detailsError);
          setDetailsError(apiError.message);
        } finally {
          setIsDetailsLoading(false);
        }
      }
    } catch (error) {
      const apiError = parseApiError(error);
      setErrorMessage(apiError.message);
      Alert.alert('Garage setup failed', apiError.message);
    } finally {
      setIsMutating(false);
    }
  }, [fetchStatus]);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Garage</Text>

      {isLoading ? (
        <Text style={styles.statusText}>Checking garage status…</Text>
      ) : errorMessage ? (
        <>
          <Text style={[styles.statusText, styles.errorText]}>{errorMessage}</Text>
          <TouchableOpacity
            onPress={fetchStatus}
            style={styles.primaryButton}
            accessibilityRole="button"
            disabled={isMutating}
          >
            <Text style={styles.primaryButtonText}>Retry</Text>
          </TouchableOpacity>
        </>
      ) : status.isPresent ? (
        <>
          <Text style={styles.statusText}>Hey, we found the garage.</Text>
          {status.garageId ? (
            <Text style={styles.metaText}>Garage ID: {status.garageId}</Text>
          ) : null}
          {isDetailsLoading ? (
            <Text style={styles.statusText}>Loading garage details…</Text>
          ) : detailsError ? (
            <Text style={[styles.statusText, styles.errorText]}>{detailsError}</Text>
          ) : details ? (
            <View style={styles.detailsBlock}>
              <Text style={styles.detailsTitle}>Garage snapshot</Text>
              <Text style={styles.detailsLine}>
                Owner ID: {details.ownerId ?? 'Unknown'}
              </Text>
              <Text style={styles.detailsLine}>
                Primary bike: {details.primaryBike ? 'Configured' : 'Not set'}
              </Text>
              <Text style={styles.detailsLine}>
                Fleet bikes: {Array.isArray(details.fleetBikes) ? details.fleetBikes.length : 0}
              </Text>
              <Text style={styles.detailsLine}>
                Service history entries: {Array.isArray(details.serviceHistory) ? details.serviceHistory.length : 0}
              </Text>
              <Text style={styles.detailsLine}>
                Upcoming tasks: {Array.isArray(details.upcomingTasks) ? details.upcomingTasks.length : 0}
              </Text>
            </View>
          ) : null}
        </>
      ) : (
        <>
          <Text style={styles.statusText}>No garage found for this account.</Text>
          <TouchableOpacity
            onPress={handleCreateGarage}
            style={[styles.primaryButton, isMutating && styles.disabledButton]}
            accessibilityRole="button"
            disabled={isMutating}
          >
            <Text style={styles.primaryButtonText}>
              {isMutating ? 'Creating…' : 'Create my garage'}
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default GarageScreen;
