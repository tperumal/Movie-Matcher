import { useAuth, useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function AccountScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isLoaded, isSignedIn, signOut } = useAuth();
  const { user } = useUser();

  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect href="/(auth)/welcome" />;

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") || "Anonymous";
  const initials =
    (user?.firstName?.[0] || email?.[0] || "B").toUpperCase() +
    (user?.lastName?.[0] || "").toUpperCase();
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
      })
    : "—";

  const handleSignOut = async () => {
    await signOut();
    router.replace("/(auth)/welcome");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 110 + bottomPad }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.header,
            {
              paddingTop: topPad + 20,
              borderBottomColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.kicker, { color: colors.foreground }]}>
            SECTION V
          </Text>
          <Text style={[styles.title, { color: colors.foreground }]}>
            Account.
          </Text>
        </View>

        <View style={styles.identity}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: colors.foreground },
            ]}
          >
            <Text style={[styles.avatarText, { color: colors.background }]}>
              {initials}
            </Text>
          </View>
          <Text style={[styles.name, { color: colors.foreground }]}>
            {fullName}
          </Text>
          {email ? (
            <Text style={[styles.email, { color: colors.mutedForeground }]}>
              {email}
            </Text>
          ) : null}
        </View>

        <View style={[styles.metaRow, { borderColor: colors.border }]}>
          <View style={styles.metaCell}>
            <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>
              MEMBER SINCE
            </Text>
            <Text style={[styles.metaValue, { color: colors.foreground }]}>
              {memberSince}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={handleSignOut}
          style={[styles.signOutBtn, { borderColor: colors.foreground }]}
        >
          <Ionicons name="log-out-outline" size={18} color={colors.foreground} />
          <Text style={[styles.signOutText, { color: colors.foreground }]}>
            Sign Out
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  kicker: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 56,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -2,
    lineHeight: 60,
  },
  identity: {
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 24,
    gap: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 36,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -1,
  },
  name: {
    fontSize: 28,
    fontFamily: "Fraunces_700Bold",
    letterSpacing: -0.5,
    textAlign: "center",
  },
  email: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
  metaRow: {
    flexDirection: "row",
    marginTop: 32,
    marginHorizontal: 24,
    borderWidth: 1,
  },
  metaCell: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 4,
  },
  metaLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2,
  },
  metaValue: {
    fontSize: 16,
    fontFamily: "Fraunces_700Bold",
    letterSpacing: -0.3,
  },
  signOutBtn: {
    marginTop: 32,
    marginHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderWidth: 1,
  },
  signOutText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
});
