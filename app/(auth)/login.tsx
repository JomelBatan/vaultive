import { COLORS } from "@/constants/theme";
import { useSSO } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../../styles/auth.styles";

export default function Login() {
  const { startSSOFlow } = useSSO();
  const router = useRouter();
  const handleOAuth = async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: `oauth_google`,
      });

      if (setActive && createdSessionId) {
        setActive({ session: createdSessionId });
        router.replace("/(tabs)");
      }
    } catch (err) {
      console.error("OAuth error: ", err);
    }
  };

  return (
    <View style={styles.container}>
      {/**BRAND SECTION */}
      <View style={styles.brandSection}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={styles.logo}
            resizeMode="cover"
          />
        </View>
        <Text style={styles.tagline}>Stack Like Beaver</Text>
      </View>

      <Text style={styles.title}>Sign in to Your Account</Text>

      <TouchableOpacity
        style={[styles.oauthButton]}
        onPress={() => handleOAuth()}
      >
        <Ionicons name="logo-google" size={20} color={COLORS.surface} />
        <Text style={styles.buttonText}>Continue with Google</Text>
      </TouchableOpacity>
    </View>
  );
}
