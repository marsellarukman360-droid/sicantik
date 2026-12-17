import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { Colors } from '../theme/colors';

interface SicantikLogoProps {
  compact?: boolean;
}

export function SicantikLogo({ compact = false }: SicantikLogoProps) {
  const iconSize = compact ? 54 : 74;

  return (
    <View style={styles.container}>
      <Svg
        width={iconSize}
        height={iconSize * 1.15}
        viewBox="0 0 100 115"
        fill="none"
      >
        <Defs>
          <LinearGradient id="topBlue" x1="15" y1="5" x2="85" y2="55" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#083B82" />
            <Stop offset="60%" stopColor="#0D63B8" />
            <Stop offset="100%" stopColor="#1496E5" />
          </LinearGradient>
          <LinearGradient id="midCyan" x1="10" y1="35" x2="65" y2="75" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#19B5FE" />
            <Stop offset="100%" stopColor="#0082D6" />
          </LinearGradient>
          <LinearGradient id="botGold" x1="80" y1="45" x2="10" y2="110" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#FBBF24" />
            <Stop offset="60%" stopColor="#F59E0B" />
            <Stop offset="100%" stopColor="#D97706" />
          </LinearGradient>
        </Defs>

        {/* Top Navy-Blue Ribbon */}
        <Path
          d="M84 8 C54 22, 24 34, 18 58 C34 45, 58 40, 79 31 C86 27, 88 18, 84 8 Z"
          fill="url(#topBlue)"
        />
        {/* Middle Cyan Curve */}
        <Path
          d="M18 58 C14 70, 26 78, 52 72 C64 69, 72 60, 74 49 C55 56, 36 53, 18 58 Z"
          fill="url(#midCyan)"
        />
        {/* Bottom Golden-Yellow Ribbon */}
        <Path
          d="M82 40 C66 56, 54 68, 28 79 C13 85, 10 98, 12 110 C38 96, 68 85, 82 64 C88 55, 87 46, 82 40 Z"
          fill="url(#botGold)"
        />
      </Svg>

      <View style={styles.textBlock}>
        <Text style={[styles.brandTitle, compact && styles.brandTitleCompact]}>
          SICANTIK
        </Text>
        <Text style={[styles.brandSub, compact && styles.brandSubCompact]}>
          CLOUD
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  textBlock: {
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.primaryNavy,
    letterSpacing: 1.5,
    lineHeight: 36,
  },
  brandTitleCompact: {
    fontSize: 24,
    lineHeight: 28,
  },
  brandSub: {
    fontSize: 16,
    fontWeight: '500',
    color: '#334155',
    letterSpacing: 8,
    marginTop: 2,
  },
  brandSubCompact: {
    fontSize: 12,
    letterSpacing: 6,
  },
});
