import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Image,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { createStyles } from '../home/HomeScreen.styles';
import EditProfileBottomSheet from './EditProfileBottomSheet';
import type { UserProfile } from '../../data/profile';
import { useProfile, useAppStore } from '../../store';
import { ProfileService } from '../../services/profileService';

type ProfileScreenProps = {
  onLogout: () => void;
};

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onLogout }) => {
  const theme = useTheme();
  const { colors } = theme;
  const styles = useMemo(() => createStyles({ colors }), [colors]);
  const isWeb = Platform.OS === 'web';
  
  const [isEditProfileModalVisible, setEditProfileModalVisible] = useState(false);
  const profile = useProfile();
  const setProfile = useAppStore((state) => state.setProfile);
  const userId = useAppStore((state) => state.user.id);
  const isAuthenticated = useAppStore((state) => state.user.isAuthenticated);
  const authSessionUserId = useAppStore((state) => state.authSession?.user?.id ?? null);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    const targetProfileId = userId ?? authSessionUserId ?? profile.id;

    if (!targetProfileId) {
      return;
    }

    let isMounted = true;

    const loadProfile = async () => {
      try {
        const apiProfile = await ProfileService.getProfile(targetProfileId);

        if (!isMounted || !apiProfile || Object.keys(apiProfile).length === 0) {
          return;
        }

        const currentProfile = useAppStore.getState().profile;
        setProfile({
          ...currentProfile,
          ...apiProfile,
        });
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      }
    };

    void loadProfile();

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, userId, authSessionUserId, setProfile, profile.id]);

  const openEditProfileModal = useCallback(() => {
    setEditProfileModalVisible(true);
  }, []);

  const closeEditProfileModal = useCallback(() => {
    setEditProfileModalVisible(false);
  }, []);

  const handleProfileSave = useCallback((updatedProfile: Partial<UserProfile>) => {
    setProfile({ ...profile, ...updatedProfile });
    setEditProfileModalVisible(false);
  }, [profile, setProfile]);

  const displayName = profile.fullName;
  const profileStats = useMemo(
    () => [
      { label: 'Completed', value: profile.stats.completedRides.toString() },
      { label: 'Upcoming', value: profile.stats.upcomingRides.toString() },
      { label: 'Created', value: profile.stats.createdRides.toString() },
    ],
    [profile.stats]
  );

  const profileInitials = useMemo(() => {
    if (!profile.fullName) {
      return 'BC';
    }
    const parts = profile.fullName.split(' ').filter(Boolean);
    const letters = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '');
    return letters.join('') || 'BC';
  }, [profile.fullName]);

  const membershipMeta = useMemo(
    () => [
      { label: 'Joined', value: new Date(profile.membership.joinedISO).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) },
      { label: 'Chapter', value: profile.membership.chapter },
      { label: 'Roles', value: profile.membership.roles.join(' • ') },
    ],
    [profile.membership]
  );

  const preferenceChips = useMemo(
    () => [
      profile.preferences.pace,
      ...profile.preferences.favoriteTerrain,
    ],
    [profile.preferences]
  );

  const communicationChips = useMemo(
    () => profile.preferences.communicationChannels,
    [profile.preferences.communicationChannels]
  );

  const primaryBike = useMemo(
    () =>
      profile.garage.bikes.find((bike) => bike.id === profile.garage.primaryBikeId),
    [profile.garage]
  );

  const backupBike = useMemo(
    () =>
      profile.garage.bikes.find((bike) => bike.id === profile.garage.backupBikeId),
    [profile.garage]
  );

  const additionalGarageBikes = useMemo(
    () =>
      profile.garage.bikes.filter(
        (bike) =>
          bike.id !== profile.garage.primaryBikeId &&
          bike.id !== profile.garage.backupBikeId
      ),
    [profile.garage]
  );

  const primaryBikeLabel = useMemo(() => {
    if (!primaryBike) {
      return 'Assign primary ride';
    }
    const descriptor = primaryBike.nickname ? primaryBike.nickname : primaryBike.model;
    return `${descriptor} • ${primaryBike.year}`;
  }, [primaryBike]);

  const backupBikeLabel = useMemo(() => {
    if (!backupBike) {
      return 'Add backup build';
    }
    const descriptor = backupBike.nickname ? backupBike.nickname : backupBike.model;
    return `${descriptor} • ${backupBike.year}`;
  }, [backupBike]);

  return (
    <>
      <View
        style={[styles.profileScreen, isWeb ? styles.webContainer : null]}
      >
        <View
          style={[
            styles.profileHeaderSticky,
            isWeb ? styles.webContainer : null,
          ]}
        >
          <Text style={styles.profileHeaderTitle}>Profile</Text>
        </View>
        <ScrollView
          style={styles.fill}
          contentContainerStyle={[
            styles.profileScrollContent,
            isWeb ? styles.webScrollContent : null,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <LinearGradient
            colors={[colors.primaryDark, colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.profileHero}
          >
            <View style={styles.profileHeroRow}>
              <View style={styles.profileAvatarShell}>
                {profile.avatarUrl ? (
                  <Image
                    source={{ uri: profile.avatarUrl }}
                    style={styles.profileAvatarImage}
                  />
                ) : (
                  <View style={styles.profileAvatarFallback}>
                    <Text style={styles.profileAvatarInitials}>{profileInitials}</Text>
                  </View>
                )}
              </View>
              <View style={styles.profileHeroText}>
                <Text style={styles.profileHeroBadge}>Crew Lead</Text>
                <Text style={styles.profileHeroName}>{displayName}</Text>
                <Text style={styles.profileHeroHandle}>{profile.handle}</Text>
                <View style={styles.profileLocationPill}>
                  <Text style={styles.profileLocationText}>{profile.homeBase}</Text>
                </View>
              </View>
            </View>

            <Text style={styles.profileHeroBio}>{profile.bio}</Text>

            <View style={styles.profileHeroStatsRow}>
              {profileStats.map((stat) => (
                <View key={stat.label} style={styles.profileHeroStat}>
                  <Text style={styles.profileHeroStatValue}>{stat.value}</Text>
                  <Text style={styles.profileHeroStatLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.profileHeroActions}>
              <TouchableOpacity
                accessibilityRole="button"
                activeOpacity={0.85}
                style={styles.profilePrimaryAction}
              >
                <Text style={styles.profilePrimaryActionText}>Message</Text>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                activeOpacity={0.85}
                style={styles.profileSecondaryAction}
                onPress={openEditProfileModal}
              >
                <Text style={styles.profileSecondaryActionText}>Edit profile</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>

          <View style={styles.profileSectionCard}>
            <Text style={styles.profileSectionTitle}>Membership</Text>
            <View style={styles.profileInfoGrid}>
              {membershipMeta.map((item) => (
                <View key={item.label} style={styles.profileInfoItem}>
                  <Text style={styles.profileInfoLabel}>{item.label}</Text>
                  <Text style={styles.profileInfoValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.profileSectionCard}>
            <Text style={styles.profileSectionTitle}>Preferences</Text>
            <View style={styles.profilePillRow}>
              {preferenceChips.map((chip) => (
                <View key={chip} style={styles.profilePreferencePill}>
                  <Text style={styles.profilePreferenceText}>{chip}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.profileSectionHint}>Preferred comms</Text>
            <View style={styles.profilePillRow}>
              {communicationChips.map((channel) => (
                <View key={channel} style={styles.profileCommPill}>
                  <Text style={styles.profileCommText}>{channel}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.profileSectionCard}>
            <Text style={styles.profileSectionTitle}>Garage lineup</Text>
            <View style={styles.profileGarageColumn}>
              <View style={styles.profileGarageCard}>
                <View style={styles.profileGarageLabelRow}>
                  <Text style={styles.profileGarageLabel}>Primary ride</Text>
                  <Text style={styles.profileGarageBadge}>Ready</Text>
                </View>
                <Text style={styles.profileGarageValue}>{primaryBikeLabel}</Text>
              </View>
              <View style={styles.profileGarageCard}>
                <View style={styles.profileGarageLabelRow}>
                  <Text style={styles.profileGarageLabel}>Backup ride</Text>
                  <Text style={styles.profileGarageBadgeMuted}>On deck</Text>
                </View>
                <Text style={styles.profileGarageValue}>{backupBikeLabel}</Text>
              </View>
              {additionalGarageBikes.length ? (
                <View style={styles.profileGarageCardAlt}>
                  <Text style={styles.profileGarageLabel}>Other builds</Text>
                  <View style={styles.profilePillRow}>
                    {additionalGarageBikes.map((bike) => (
                      <View key={bike.id} style={styles.profileCommPill}>
                        <Text style={styles.profileCommText}>
                          {bike.nickname ?? bike.model}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              ) : null}
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.logoutButton}
            onPress={onLogout}
          >
            <Text style={styles.logoutLabel}>Log out</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <EditProfileBottomSheet
        visible={isEditProfileModalVisible}
        profile={profile}
        onClose={closeEditProfileModal}
        onSave={handleProfileSave}
      />
    </>
  );
};

export default ProfileScreen;
