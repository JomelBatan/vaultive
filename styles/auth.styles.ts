import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 32,
    textAlign: "center",
  },
  oauthButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 14,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1, // Instead of 'border'
    borderColor: "black",
    backgroundColor: "#fff", // Optional: white button background
  },
  buttonText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
    marginLeft: 12,
  },

  brandSection: {
    alignItems: "center",
    marginBottom: 32,
  },

  logoContainer: {
    width: "100%",
    height: 100,
    marginBottom: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: "100%",
    height: "100%",
  },

  tagline: {
    fontSize: 16,
    color: "#555",
    fontStyle: "italic",
  },
});
