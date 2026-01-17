import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");
const CIRCLE_SIZE = width * 1.2;

export default function IndexScreen() {
  const router = useRouter();

  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      router.push("/language");
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient colors={["#54c63b", "#3aa52a"]} style={styles.container}>
      <View style={[styles.circle, styles.circleTop]} />
      <View style={[styles.circle, styles.circleBottom]} />

      <Animated.View
        style={[
          styles.logoContainer,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <View style={styles.logoBadge}>
          <Text style={styles.logoIcon}>🌾</Text>
        </View>

        <Text style={styles.appName}>AGRIVERSE</Text>
        <Text style={styles.tagline}>
          Smart crop price & storage assistant
        </Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  circle: {
    position: "absolute",
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  circleTop: {
    top: -CIRCLE_SIZE * 0.4,
    right: -CIRCLE_SIZE * 0.2,
  },
  circleBottom: {
    bottom: -CIRCLE_SIZE * 0.3,
    left: -CIRCLE_SIZE * 0.1,
  },
  logoContainer: {
    alignItems: "center",
  },
  logoBadge: {
    width: 110,
    height: 110,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: "white",
    backgroundColor: "rgba(0,0,0,0.05)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  logoIcon: {
    fontSize: 48,
  },
  appName: {
    fontSize: 30,
    fontWeight: "800",
    color: "white",
    letterSpacing: 2,
  },
  tagline: {
    marginTop: 6,
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
  },
});
