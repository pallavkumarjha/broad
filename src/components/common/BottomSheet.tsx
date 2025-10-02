import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { createStyles } from './BottomSheet.styles';
import { responsive } from '../../styles/responsive';

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  testID?: string;
};

const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  title,
  subtitle,
  children,
  testID,
}) => {
  const theme = useTheme();
  const { colors } = theme;
  const styles = useMemo(() => createStyles({ colors }), [colors]);

  const [isMounted, setIsMounted] = useState(visible);
  const translateY = useRef(new Animated.Value(responsive.hp(100))).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setIsMounted(true);
      Animated.parallel([
        Animated.timing(overlayOpacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          stiffness: 320,
          damping: 30,
          mass: 1,
          useNativeDriver: true,
        }),
      ]).start();
      return;
    }

    if (!isMounted) {
      return;
    }

    Animated.parallel([
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: responsive.hp(100),
        duration: 240,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setIsMounted(false);
      }
    });
  }, [isMounted, overlayOpacity, translateY, visible]);

  const handleClose = () => {
    if (!visible) {
      return;
    }
    onClose();
  };

  if (!isMounted) {
    return null;
  }

  return (
    <Modal
      visible={isMounted}
      transparent
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <View style={styles.container}>
        <TouchableWithoutFeedback
          accessibilityRole="button"
          accessibilityLabel="Dismiss details"
          onPress={handleClose}
        >
          <Animated.View style={[styles.backdrop, { opacity: overlayOpacity }]} />
        </TouchableWithoutFeedback>

        <KeyboardAvoidingView
          style={styles.keyboardAvoider}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Animated.View
            testID={testID}
            accessibilityViewIsModal
            style={[styles.sheet, { transform: [{ translateY }] }]}
          >
            <View
              accessible={false}
              pointerEvents="none"
              style={styles.grabber}
            />

            {(title || subtitle) && (
              <View style={styles.header}>
                {title ? <Text style={styles.title}>{title}</Text> : null}
                {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
              </View>
            )}

            <View style={styles.content}>{children}</View>
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

export default BottomSheet;
