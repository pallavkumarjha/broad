import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { responsive, spacing, typography } from '../../styles/responsive';
import type { UserProfile } from '../../data/profile';
import BottomSheet from '../common/BottomSheet';
import { ProfileService } from '../../services/profileService';
import { useAppStore } from '../../store';

interface EditProfileBottomSheetProps {
  visible: boolean;
  profile: UserProfile;
  onClose: () => void;
  onSave: (updatedProfile: Partial<UserProfile>) => void;
}

export const EditProfileBottomSheet: React.FC<EditProfileBottomSheetProps> = ({
  visible,
  profile,
  onClose,
  onSave,
}) => {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: profile.fullName,
    homeBase: profile.homeBase,
    bio: profile.bio,
  });

  const styles = useMemo(
    () => ({
      formContainer: {
        flex: 1,
        gap: spacing.lg,
      },
      fieldContainer: {
        gap: spacing.xs,
      },
      label: {
        fontSize: responsive.fontSize(14),
        fontWeight: '600' as const,
        color: colors.text,
        marginBottom: spacing.xs,
      },
      input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: spacing.md,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        fontSize: responsive.fontSize(16),
        color: colors.text,
        backgroundColor: colors.surface,
        minHeight: responsive.hp(5.5),
      },
      textArea: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: spacing.md,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        fontSize: responsive.fontSize(16),
        color: colors.text,
        backgroundColor: colors.surface,
        minHeight: responsive.hp(12),
        textAlignVertical: 'top' as const,
      },
      buttonContainer: {
        flexDirection: 'row' as const,
        gap: spacing.md,
        marginTop: spacing.lg,
      },
      button: {
        flex: 1,
        paddingVertical: spacing.md,
        borderRadius: spacing.md,
        alignItems: 'center' as const,
        justifyContent: 'center' as const,
        minHeight: responsive.hp(6),
      },
      cancelButton: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
      },
      saveButton: {
        backgroundColor: colors.primary,
        opacity: isLoading ? 0.6 : 1,
      },
      cancelButtonText: {
        fontSize: responsive.fontSize(16),
        fontWeight: '600' as const,
        color: colors.text,
      },
      saveButtonText: {
        fontSize: responsive.fontSize(16),
        fontWeight: '600' as const,
        color: colors.background,
      },
    }),
    [colors, isLoading]
  );

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    const { authSession } = useAppStore.getState();
    
    if (!authSession?.user?.id) {
      Alert.alert('Error', 'User not authenticated');
      return;
    }

    setIsLoading(true);
    try {
      const updatedProfile = await ProfileService.updateProfile(authSession.user.id, formData);
      onSave(updatedProfile);
      onClose();
    } catch (error) {
      console.error('Failed to update profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    // Reset form data to original profile values
    setFormData({
      fullName: profile.fullName,
      homeBase: profile.homeBase,
      bio: profile.bio,
    });
    onClose();
  };

  return (
    <BottomSheet
      visible={visible}
      onClose={handleCancel}
      title="Edit Profile"
      subtitle="Update your profile information"
      testID="edit-profile-bottom-sheet"
    >
      <ScrollView 
        style={styles.formContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={formData.fullName}
            onChangeText={(value) => handleInputChange('fullName', value)}
            placeholder="Enter your full name"
            placeholderTextColor={colors.textSecondary}
            autoCapitalize="words"
            testID="full-name-input"
          />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Home Base</Text>
          <TextInput
            style={styles.input}
            value={formData.homeBase}
            onChangeText={(value) => handleInputChange('homeBase', value)}
            placeholder="Enter your home base location"
            placeholderTextColor={colors.textSecondary}
            autoCapitalize="words"
            testID="home-base-input"
          />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Bio</Text>
          <TextInput
            style={styles.textArea}
            value={formData.bio}
            onChangeText={(value) => handleInputChange('bio', value)}
            placeholder="Tell us about yourself..."
            placeholderTextColor={colors.textSecondary}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            testID="bio-input"
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={handleCancel}
            testID="cancel-button"
            disabled={isLoading}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSave}
            testID="save-button"
            disabled={isLoading}
          >
            <Text style={styles.saveButtonText}>
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </BottomSheet>
  );
};

export default EditProfileBottomSheet;