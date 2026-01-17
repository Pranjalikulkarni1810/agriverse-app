import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "kn", label: "Kannada" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
  { code: "mr", label: "Marathi" },
];

export default function LanguageScreen() {
  const router = useRouter();

  const handleSelect = (code: string) => {
    router.push({
      pathname: "/login",
      params: { lang: code },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Choose Your Language</Text>

      <View style={styles.grid}>
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang.code}
            style={styles.tile}
            onPress={() => handleSelect(lang.code)}
          >
            <Text style={styles.tileText}>{lang.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F9F4",
    paddingTop: 80,
    alignItems: "center",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  grid: {
    width: "90%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  tile: {
    width: "45%",
    height: 60,
    backgroundColor: "#64C832",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  tileText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
