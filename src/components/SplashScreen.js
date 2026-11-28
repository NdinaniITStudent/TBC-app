import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Easing,
  StatusBar,
} from 'react-native';
import { colors, spacing } from '../constants/theme';

const { height } = Dimensions.get('window');

export default function SplashScreen({ onFinish }) {
  const crossScale = useRef(new Animated.Value(0.6)).current;
  const crossOpacity = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslate = useRef(new Animated.Value(20)).current;
  const progressWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    StatusBar.setHidden(true);

    Animated.sequence([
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
      ]),
      Animated.parallel([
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
      Animated.timing(progressWidth, {
        toValue: 1,
        duration: 1400,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: false,
      }),
    ]).start(() => {
      StatusBar.setHidden(false);
      if (onFinish) onFinish();
    });
  }, []);

  return (
    <View style={styles.container}>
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
      <Animated.View
        style={[
          styles.loadingBar,
          {
            width: progressWidth.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '28%'],
            }),
          },
        ]}
      />
      <Text style={styles.loadingText}>Est. 1959</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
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
  loadingBar: {
    height: 3,
    backgroundColor: colors.accent,
    borderRadius: 2,
    marginTop: 56,
  },
  loadingText: {
    fontFamily: 'Outfit_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: 2,
    marginTop: 14,
  },
});
