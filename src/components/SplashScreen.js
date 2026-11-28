import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Easing,
} from 'react-native';
import { colors, spacing } from '../constants/theme';

const { height } = Dimensions.get('window');
const SPLASH_DURATION = 2600;

export default function SplashScreen({ onFinish }) {
  const crossScale = useRef(new Animated.Value(0.6)).current;
  const crossOpacity = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslate = useRef(new Animated.Value(20)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;
  const finished = useRef(false);

  useEffect(() => {
    const complete = () => {
      if (finished.current) return;
      finished.current = true;
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 350,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }).start(() => {
        if (onFinish) onFinish();
      });
    };

    // Fallback timer guarantees the splash always finishes,
    // even if the animation is interrupted by a re-render.
    const timer = setTimeout(complete, SPLASH_DURATION);

    Animated.parallel([
      Animated.timing(crossOpacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(crossScale, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
      Animated.timing(glowOpacity, {
        toValue: 1,
        duration: 1200,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(textTranslate, {
          toValue: 0,
          duration: 600,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      {/* Subtle decorative circles */}
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      {/* Cross */}
      <Animated.View
        style={[
          styles.crossContainer,
          {
            opacity: crossOpacity,
            transform: [{ scale: crossScale }],
          },
        ]}
      >
        <Animated.View style={[styles.crossGlow, { opacity: glowOpacity }]} />
        <View style={styles.crossVertical} />
        <View style={styles.crossHorizontal} />
      </Animated.View>

      {/* Text */}
      <Animated.View
        style={[
          styles.textContent,
          {
            opacity: textOpacity,
            transform: [{ translateY: textTranslate }],
          },
        ]}
      >
        <Text style={styles.churchName}>Trinity Baptist</Text>
        <Text style={styles.tagline}>GQEBERHA, SOUTH AFRICA</Text>
        <View style={styles.divider} />
        <Text style={styles.motto}>
          Knowing Jesus{'\n'}and Making Him Known
        </Text>
      </Animated.View>

      {/* Loading bar */}
      <View style={styles.loadingTrack}>
        <Animated.View style={styles.loadingBar} />
      </View>
      <Text style={styles.loadingText}>Est. 1959</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    zIndex: 100,
  },
  circleTopRight: {
    position: 'absolute',
    top: -height * 0.18,
    right: -height * 0.18,
    width: height * 0.42,
    height: height * 0.42,
    borderRadius: height * 0.21,
    backgroundColor: 'rgba(199,148,74,0.06)',
  },
  circleBottomLeft: {
    position: 'absolute',
    bottom: -height * 0.14,
    left: -height * 0.14,
    width: height * 0.34,
    height: height * 0.34,
    borderRadius: height * 0.17,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  crossContainer: {
    width: 88,
    height: 118,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
  },
  crossGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.accent,
    opacity: 0.12,
  },
  crossVertical: {
    position: 'absolute',
    width: 16,
    height: 108,
    backgroundColor: colors.accent,
    borderRadius: 3,
    top: 0,
  },
  crossHorizontal: {
    position: 'absolute',
    width: 72,
    height: 16,
    backgroundColor: colors.accent,
    borderRadius: 3,
    top: 34,
  },
  textContent: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  churchName: {
    fontFamily: 'DM_Serif_Display_400Regular',
    fontSize: 34,
    color: colors.cream,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  tagline: {
    fontFamily: 'Outfit_500Medium',
    fontSize: 11,
    color: colors.accent,
    letterSpacing: 3,
    marginTop: 10,
  },
  divider: {
    width: 40,
    height: 2,
    backgroundColor: colors.accent,
    borderRadius: 1,
    marginVertical: 24,
  },
  motto: {
    fontFamily: 'Outfit_300Light',
    fontSize: 15,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 24,
  },
  loadingTrack: {
    width: 120,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    marginTop: 56,
    overflow: 'hidden',
  },
  loadingBar: {
    height: 3,
    width: '100%',
    backgroundColor: colors.accent,
    borderRadius: 2,
  },
  loadingText: {
    fontFamily: 'Outfit_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: 2,
    marginTop: 14,
  },
});
