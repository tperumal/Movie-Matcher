import { Link } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function WelcomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + 60,
          paddingBottom: insets.bottom + 32,
        },
      ]}
    >
      <View style={styles.top}>
        <Text style={[styles.kicker, { color: colors.foreground }]}>
          EST. 2026
        </Text>
        <Text style={[styles.wordmark, { color: colors.foreground }]}>B24</Text>
        <View style={[styles.rule, { backgroundColor: colors.foreground }]} />
        <Text style={[styles.tagline, { color: colors.foreground }]}>
          A catalog{"\n"}of moving{"\n"}pictures.
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Curate, score, and share your reel.
        </Text>
      </View>

      <View style={styles.bottom}>
        <Link href="/(auth)/sign-up" asChild>
          <Pressable
            style={[styles.primaryBtn, { backgroundColor: colors.foreground }]}
          >
            <Text style={[styles.primaryText, { color: colors.background }]}>
              Get Started
            </Text>
          </Pressable>
        </Link>
        <Link href="/(auth)/sign-in" asChild>
          <Pressable
            style={[styles.secondaryBtn, { borderColor: colors.foreground }]}
          >
            <Text style={[styles.secondaryText, { color: colors.foreground }]}>
              I have an account
            </Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: "space-between",
  },
  top: { gap: 0 },
  kicker: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.5,
  },
  wordmark: {
    fontSize: 120,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -5,
    lineHeight: 124,
    marginTop: 6,
  },
  rule: { height: 1, marginVertical: 28, opacity: 0.9 },
  tagline: {
    fontSize: 56,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -2.5,
    lineHeight: 56,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Fraunces_400Regular",
    fontStyle: "italic",
    marginTop: 18,
  },
  bottom: { gap: 14 },
  primaryBtn: {
    paddingVertical: 18,
    alignItems: "center",
  },
  primaryText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2.5,
    textTransform: "uppercase",
  },
  secondaryBtn: {
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 1,
  },
  secondaryText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2.5,
    textTransform: "uppercase",
  },
});
