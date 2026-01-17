import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// -------------------- TRANSLATIONS --------------------
const translations = {
  en: {
    welcome: "Welcome",
    subtitle: "Log into your account",
    phoneLabel: "PHONE NUMBER",
    phonePlaceholder: "Enter phone number",
    pinLabel: "PIN",
    pinPlaceholder: "Enter pin",
    loginButton: "LOG IN",
  },
  hi: {
    welcome: "स्वागत है",
    subtitle: "अपने खाते में लॉगिन करें",
    phoneLabel: "मोबाइल नंबर",
    phonePlaceholder: "मोबाइल नंबर दर्ज करें",
    pinLabel: "पिन",
    pinPlaceholder: "पिन दर्ज करें",
    loginButton: "लॉगिन",
  },
  kn: {
    welcome: "ಸ್ವಾಗತ",
    subtitle: "ನಿಮ್ಮ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆಗಿ",
    phoneLabel: "ಫೋನ್ ನಂಬರ್",
    phonePlaceholder: "ಫೋನ್ ನಂಬರ್ ನಮೂದಿಸಿ",
    pinLabel: "ಪಿನ್",
    pinPlaceholder: "ಪಿನ್ ನಮೂದಿಸಿ",
    loginButton: "ಲಾಗಿನ್",
  },
  ta: {
    welcome: "வரவேற்பு",
    subtitle: "உங்கள் கணக்கில் உள்நுழைக",
    phoneLabel: "பேசி எண்",
    phonePlaceholder: "பேசி எண்ணை உள்ளிடவும்",
    pinLabel: "பின்",
    pinPlaceholder: "பினை உள்ளிடவும்",
    loginButton: "உள்நுழை",
  },
  te: {
    welcome: "స్వాగతం",
    subtitle: "మీ ఖాతాలో లాగిన్ అవ్వండి",
    phoneLabel: "ఫోన్ నంబర్",
    phonePlaceholder: "ఫోన్ నంబర్ నమోదు చేయండి",
    pinLabel: "పిన్",
    pinPlaceholder: "పిన్ నమోదు చేయండి",
    loginButton: "లాగిన్",
  },
  mr: {
    welcome: "स्वागत आहे",
    subtitle: "तुमच्या खात्यात लॉगिन करा",
    phoneLabel: "मोबाइल क्रमांक",
    phonePlaceholder: "मोबाइल क्रमांक टाका",
    pinLabel: "पिन",
    pinPlaceholder: "पिन टाका",
    loginButton: "लॉगिन",
  },
} as const;

type LangKey = keyof typeof translations;

// -------------------- MAIN COMPONENT --------------------
export default function LoginScreen() {
  const params = useLocalSearchParams<{ lang?: string }>();

  let langCode: LangKey = "en";
  if (typeof params.lang === "string" && params.lang in translations) {
    langCode = params.lang as LangKey;
  }
  const t = translations[langCode];

  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [statusColor, setStatusColor] = useState<string>("#555");

  // -------------------- LOGIN HANDLER --------------------
  const handleLogin = async () => {
    if (!phone || !pin) {
      const msg = "Please enter both phone and PIN.";
      setStatus(msg);
      setStatusColor("#d9534f");
      Alert.alert("Error", msg);
      return;
    }

    try {
      setStatus("Connecting to server...");
      setStatusColor("#555");

      const response = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone,
          pin,
          lang: langCode,
        }),
      });

      const data = await response.json();

      if (!data.ok) {
        const msg = `Login failed: ${data.message}`;
        setStatus(msg);
        setStatusColor("#d9534f");
        Alert.alert("Login Failed", data.message);
        return;
      }

      // ⭐ SUCCESS MESSAGE WITHOUT LANGUAGE
      const msg = `Login successful! Phone: ${data.user.phone}`;
      setStatus(msg);
      setStatusColor("#28a745");
      Alert.alert("Success", msg);

    } catch (error) {
      console.error(error);
      const msg = "Unable to connect to backend";
      setStatus(msg);
      setStatusColor("#d9534f");
      Alert.alert("Server Error", msg);
    }
  };

  // -------------------- FAKE VOICE INPUT --------------------
  const handleVoiceInput = (field: "phone" | "pin") => {
    if (field === "phone") {
      setPhone("9876543210");
      Alert.alert("Voice Input", "Simulated phone number from voice.");
    } else {
      setPin("1234");
      Alert.alert("Voice Input", "Simulated PIN from voice.");
    }
  };

  // -------------------- UI --------------------
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t.welcome}</Text>
      <Text style={styles.subtitle}>{t.subtitle}</Text>

      {/* PHONE FIELD */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>{t.phoneLabel}</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder={t.phonePlaceholder}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => handleVoiceInput("phone")}
          >
            <Ionicons name="mic-outline" size={22} color="#64C832" />
          </TouchableOpacity>
        </View>
      </View>

      {/* PIN FIELD */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>{t.pinLabel}</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder={t.pinPlaceholder}
            secureTextEntry
            value={pin}
            onChangeText={setPin}
          />
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => handleVoiceInput("pin")}
          >
            <Ionicons name="mic-outline" size={22} color="#64C832" />
          </TouchableOpacity>
        </View>
      </View>

      {/* LOGIN BUTTON */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>{t.loginButton}</Text>
      </TouchableOpacity>

      {/* STATUS MESSAGE */}
      {status && (
        <Text style={[styles.statusText, { color: statusColor }]}>
          {status}
        </Text>
      )}
    </View>
  );
}

// -------------------- STYLES --------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: 80,
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2D3A2E",
  },
  subtitle: {
    fontSize: 16,
    color: "#6A756B",
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4A4A4A",
    marginBottom: 5,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#F4F8FF",
  },
  iconButton: {
    marginLeft: 8,
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F7F7F7",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#64C832",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
  statusText: {
    marginTop: 15,
    fontSize: 14,
  },
});
