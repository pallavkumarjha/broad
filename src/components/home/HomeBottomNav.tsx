import React, { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { createStyles } from './HomeBottomNav.styles';

type HomeNavIcon = 'overview' | 'rides' | 'crew' | 'garage' | 'profile';

export type HomeBottomNavItem = {
  key: string;
  label: string;
  icon: HomeNavIcon;
  accessibilityLabel?: string;
};

type HomeBottomNavProps = {
  items: HomeBottomNavItem[];
  activeKey: string;
  onTabPress: (key: string) => void;
};

const HomeBottomNav: React.FC<HomeBottomNavProps> = ({ items, activeKey, onTabPress }) => {
  const theme = useTheme();
  const { colors, isDark } = theme;

  const styles = useMemo(() => createStyles({ colors, isDark }), [colors, isDark]);

  const renderIcon = (icon: HomeNavIcon, isActive: boolean) => {
    const tone = isActive ? colors.accent : colors.textSecondary;

    switch (icon) {
      case 'overview':
        return (
          <View style={styles.iconGrid}>
            {[0, 1, 2, 3].map((cell) => (
              <View
                key={cell}
                style={[
                  styles.iconGridCell,
                  cell % 2 === 0
                    ? { backgroundColor: tone, borderColor: tone }
                    : { borderColor: tone, opacity: 0.45 },
                ]}
              />
            ))}
          </View>
        );
      case 'rides':
        return (
          <View style={styles.iconFlag}>
            <View style={[styles.iconFlagPole, { backgroundColor: tone }]} />
            <View style={[styles.iconFlagBanner, { borderColor: tone, backgroundColor: tone }]} />
          </View>
        );
      case 'crew':
        return (
          <View style={styles.iconCrew}>
            <View style={[styles.iconCrewHead, { borderColor: tone }]} />
            <View style={[styles.iconCrewHead, { borderColor: tone }]} />
            <View style={[styles.iconCrewConnector, { backgroundColor: tone }]} />
          </View>
        );
      case 'garage':
        return (
          <View style={styles.iconGarage}>
            <View
              style={[
                styles.iconGarageRoof,
                {
                  borderBottomColor: tone,
                  borderLeftColor: tone,
                  borderRightColor: tone,
                },
              ]}
            />
            <View style={[styles.iconGarageBody, { borderColor: tone }]}>
              <View style={[styles.iconGarageDoor, { borderColor: tone }]} />
              <View style={[styles.iconGarageHandle, { backgroundColor: tone }]} />
            </View>
          </View>
        );
      case 'profile':
      default:
        return (
          <View style={styles.iconProfile}>
            <View style={[styles.iconProfileRing, { borderColor: tone }]} />
            <View style={[styles.iconProfileNode, { backgroundColor: tone }]} />
          </View>
        );
    }
  };

  return (
    <View style={styles.outerWrapper}>
      <View style={styles.navShell}>
        <View style={styles.container} accessibilityRole="tablist">
          {items.map((item) => {
            const isActive = item.key === activeKey;

            const handlePress = () => {
              if (isActive) {
                return;
              }
              onTabPress(item.key);
            };

            return (
              <TouchableOpacity
                key={item.key}
                accessibilityRole="tab"
                accessibilityLabel={item.accessibilityLabel ?? item.label}
                accessibilityState={{ selected: isActive }}
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={handlePress}
                activeOpacity={0.85}
              >
                <View style={styles.iconWrapper}>{renderIcon(item.icon, isActive)}</View>
                <View style={[styles.bottomIndicator, isActive && styles.bottomIndicatorActive]} />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default HomeBottomNav;
