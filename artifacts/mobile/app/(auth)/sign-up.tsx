import { useAuth, useSignUp, useSSO } from "@clerk/expo";
import * as AuthSession from "expo-auth-session";
import { Link, useRouter, type Href } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

WebBrowser.maybeCompleteAuthSession();

function useWarmUpBrowser() {
  useEffect(() => {
    if (Platform.OS !== "android") return;
    void WebBrowser.warmUpAsync();
    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);
}

export default function SignUpScreen() {
  useWarmUpBrowser();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();
  const { startSSOFlow } = useSSO();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [oauthLoading, setOauthLoading] = useState(false);

  const handleSubmit = async () => {
    const { error } = await signUp.password({ emailAddress, password });
    if (error) {
      console.error(JSON.stringify(error, null, 2));
      return;
    }
    await signUp.verifications.sendEmailCode();
  };

  const handleVerify = async () => {
    await signUp.verifications.verifyEmailCode({ code });
    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: ({ session, decorateUrl }) => {
          if (session?.currentTask) {
            console.log(session.currentTask);
            return;
          }
          const url = decorateUrl("/(tabs)");
          router.replace(url as Href);
        },
      });
    } else {
      console.error("Sign-up not complete:", signUp);
    }
  };

  const handleGoogle = useCallback(async () => {
    try {
      setOauthLoading(true);
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl: AuthSession.makeRedirectUri({ scheme: "b24" }),
      });
      if (createdSessionId && setActive) {
        await setActive({
          session: createdSessionId,
          navigate: ({ session, decorateUrl }) => {
            if (session?.currentTask) {
              console.log(session.currentTask);
              return;
            }
            const url = decorateUrl("/(tabs)");
            router.replace(url as Href);
          },
        });
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
    } finally {
      setOauthLoading(false);
    }
  }, [startSSOFlow, router]);

  const submitting = fetchStatus === "fetching";
  const rawError = (errors?.raw?.[0] ?? {}) as {
    longMessage?: string;
    message?: string;
  };
  const formError =
    errors?.fields?.emailAddress?.message ||
    errors?.fields?.password?.message ||
    errors?.fields?.code?.message ||
    rawError.longMessage ||
    rawError.message;

  if (signUp.status === "complete" || isSignedIn) return null;

  const inVerification =
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields?.includes("email_address") &&
    signUp.missingFields?.length === 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 32 },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={[styles.kicker, { color: colors.foreground }]}>
            EST. 2026
          </Text>
          <Text style={[styles.wordmark, { color: colors.foreground }]}>B24</Text>
          <View style={[styles.rule, { backgroundColor: colors.foreground }]} />

          {inVerification ? (
            <>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Check your inbox.
              </Text>
              <Text
                style={[styles.subtitle, { color: colors.mutedForeground }]}
              >
                Enter the 6-digit code we sent to {emailAddress}.
              </Text>

              <Text style={[styles.label, { color: colors.foreground }]}>
                VERIFICATION CODE
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { borderColor: colors.foreground, color: colors.foreground },
                ]}
                value={code}
                onChangeText={setCode}
                placeholder="123456"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="numeric"
                autoComplete="one-time-code"
              />

              {formError && (
                <Text style={[styles.error, { color: colors.destructive }]}>
                  {formError}
                </Text>
              )}

              <Pressable
                onPress={handleVerify}
                disabled={!code || submitting}
                style={[
                  styles.primaryBtn,
                  {
                    backgroundColor: colors.foreground,
                    opacity: !code || submitting ? 0.45 : 1,
                  },
                ]}
              >
                {submitting ? (
                  <ActivityIndicator color={colors.background} />
                ) : (
                  <Text
                    style={[styles.primaryText, { color: colors.background }]}
                  >
                    Verify
                  </Text>
                )}
              </Pressable>

              <Pressable
                onPress={() => signUp.verifications.sendEmailCode()}
                style={styles.resendBtn}
              >
                <Text
                  style={[
                    styles.footerLink,
                    { color: colors.foreground, textAlign: "center" },
                  ]}
                >
                  Resend code
                </Text>
              </Pressable>
            </>
          ) : (
            <>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Begin your reel.
              </Text>
              <Text
                style={[styles.subtitle, { color: colors.mutedForeground }]}
              >
                Create an account to keep your watchlist.
              </Text>

              <Pressable
                onPress={handleGoogle}
                disabled={oauthLoading}
                style={[
                  styles.oauthBtn,
                  {
                    borderColor: colors.foreground,
                    opacity: oauthLoading ? 0.5 : 1,
                  },
                ]}
              >
                <Text
                  style={[styles.oauthText, { color: colors.foreground }]}
                >
                  {oauthLoading ? "Opening..." : "Continue with Google"}
                </Text>
              </Pressable>

              <View style={styles.divider}>
                <View
                  style={[
                    styles.dividerLine,
                    { backgroundColor: colors.border },
                  ]}
                />
                <Text
                  style={[styles.dividerText, { color: colors.mutedForeground }]}
                >
                  OR
                </Text>
                <View
                  style={[
                    styles.dividerLine,
                    { backgroundColor: colors.border },
                  ]}
                />
              </View>

              <Text style={[styles.label, { color: colors.foreground }]}>
                EMAIL
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { borderColor: colors.foreground, color: colors.foreground },
                ]}
                value={emailAddress}
                onChangeText={setEmailAddress}
                placeholder="you@b24.film"
                placeholderTextColor={colors.mutedForeground}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
              />

              <Text style={[styles.label, { color: colors.foreground }]}>
                PASSWORD
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { borderColor: colors.foreground, color: colors.foreground },
                ]}
                value={password}
                onChangeText={setPassword}
                placeholder="At least 8 characters"
                placeholderTextColor={colors.mutedForeground}
                secureTextEntry
                autoComplete="new-password"
              />

              {formError && (
                <Text style={[styles.error, { color: colors.destructive }]}>
                  {formError}
                </Text>
              )}

              <Pressable
                onPress={handleSubmit}
                disabled={!emailAddress || !password || submitting}
                style={[
                  styles.primaryBtn,
                  {
                    backgroundColor: colors.foreground,
                    opacity:
                      !emailAddress || !password || submitting ? 0.45 : 1,
                  },
                ]}
              >
                {submitting ? (
                  <ActivityIndicator color={colors.background} />
                ) : (
                  <Text
                    style={[styles.primaryText, { color: colors.background }]}
                  >
                    Create account
                  </Text>
                )}
              </Pressable>

              <View style={styles.footer}>
                <Text
                  style={[styles.footerText, { color: colors.mutedForeground }]}
                >
                  Already have an account?{" "}
                </Text>
                <Link href="/(auth)/sign-in" replace>
                  <Text
                    style={[styles.footerLink, { color: colors.foreground }]}
                  >
                    Sign in
                  </Text>
                </Link>
              </View>
            </>
          )}

          {/* Required for sign-up flows. Clerk's bot sign-up protection is enabled by default */}
          <View nativeID="clerk-captcha" />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 28 },
  kicker: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2.5,
  },
  wordmark: {
    fontSize: 84,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -3,
    lineHeight: 88,
    marginTop: 4,
  },
  rule: { height: 1, marginVertical: 24, opacity: 0.9 },
  title: {
    fontSize: 40,
    fontFamily: "Fraunces_900Black",
    letterSpacing: -1.5,
    lineHeight: 44,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Fraunces_400Regular",
    fontStyle: "italic",
    marginTop: 6,
    marginBottom: 28,
  },
  oauthBtn: {
    borderWidth: 1,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  oauthText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  dividerLine: { flex: 1, height: 1 },
  dividerText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2,
  },
  label: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 2,
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 15,
    fontFamily: "Inter_500Medium",
    marginBottom: 16,
  },
  error: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginBottom: 12,
    marginTop: -4,
  },
  primaryBtn: {
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  primaryText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 28,
  },
  footerText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  footerLink: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    textDecorationLine: "underline",
  },
  resendBtn: { marginTop: 20, paddingVertical: 8 },
});
