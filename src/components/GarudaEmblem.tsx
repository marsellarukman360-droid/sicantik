import React from 'react';
import Svg, { Circle, Path, Polygon, Rect } from 'react-native-svg';

interface GarudaEmblemProps {
  size?: number;
}

/**
 * Simplified crisp vector silhouette of the Indonesian Garuda Pancasila emblem
 * for the official document preview header.
 */
export function GarudaEmblem({ size = 56 }: GarudaEmblemProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Left & Right Wings */}
      <Path
        d="M50 38 C35 20, 12 18, 6 26 C14 31, 20 34, 24 38 C14 38, 10 42, 10 46 C18 46, 24 47, 29 49 C18 51, 15 55, 16 59 C23 58, 30 57, 36 57 L44 62 Z"
        fill="#1E293B"
      />
      <Path
        d="M50 38 C65 20, 88 18, 94 26 C86 31, 80 34, 76 38 C86 38, 90 42, 90 46 C82 46, 76 47, 71 49 C82 51, 85 55, 84 59 C77 58, 70 57, 64 57 L56 62 Z"
        fill="#1E293B"
      />
      {/* Head & Neck */}
      <Path
        d="M46 28 C44 20, 48 13, 55 13 C58 13, 60 15, 62 17 C59 18, 57 19, 56 22 C55 24, 54 27, 54 30 Z"
        fill="#1E293B"
      />
      {/* Shield */}
      <Path
        d="M38 35 H62 V52 C62 63, 50 70, 50 70 C50 70, 38 63, 38 52 Z"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="3"
      />
      {/* Shield quadrants & center star */}
      <Path d="M50 35 V70 M38 50 H62" stroke="#1E293B" strokeWidth="2" />
      <Rect x="45" y="45" width="10" height="10" fill="#1E293B" />
      <Polygon points="50,46 51.5,49 54.5,49 52,51 53,54 50,52 47,54 48,51 45.5,49 48.5,49" fill="#FFFFFF" />
      {/* Tail & Scroll Banner */}
      <Path d="M44 70 L39 84 L50 88 L61 84 L56 70 Z" fill="#1E293B" />
      <Path
        d="M25 76 Q50 86 75 76 L78 82 Q50 93 22 82 Z"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="2.2"
      />
      <Circle cx="36" cy="75" r="2" fill="#1E293B" />
      <Circle cx="64" cy="75" r="2" fill="#1E293B" />
    </Svg>
  );
}
