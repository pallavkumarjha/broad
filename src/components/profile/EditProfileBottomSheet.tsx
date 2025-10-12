import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { responsive, spacing, typography } from '../../styles/responsive';
import type { UserProfile } from '../../data/profile';
import BottomSheet from '../common/BottomSheet';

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
  
  const [formData, setFormData] = useState({
    fullName: profile.fullName,
    preferredName: profile.preferredName,
    handle: profile.handle,
    email: profile.email,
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
    [colors]
  );

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const handleCancel = () => {
    // Reset form data to original profile values
    setFormData({
      fullName: profile.fullName,
      preferredName: profile.preferredName,
      handle: profile.handle,
      email: profile.email,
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
          <Text style={styles.label}>Preferred Name</Text>
          <TextInput
            style={styles.input}
            value={formData.preferredName}
            onChangeText={(value) => handleInputChange('preferredName', value)}
            placeholder="Enter your preferred name"
            placeholderTextColor={colors.textSecondary}
            autoCapitalize="words"
            testID="preferred-name-input"
          />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Handle</Text>
          <TextInput
            style={styles.input}
            value={formData.handle}
            onChangeText={(value) => handleInputChange('handle', value)}
            placeholder="@username"
            placeholderTextColor={colors.textSecondary}
            autoCapitalize="none"
            autoCorrect={false}
            testID="handle-input"
          />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            placeholder="Enter your email"
            placeholderTextColor={colors.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            testID="email-input"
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
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSave}
            testID="save-button"
          >
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </BottomSheet>
  );
};

export default EditProfileBottomSheet;