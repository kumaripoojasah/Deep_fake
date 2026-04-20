
import { Stack } from "expo-router";
import { Image, View, Text, StyleSheet } from "react-native";
import './i18n'; // keep if you’re using translations (otherwise remove)
export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#0a0a19",
        },
        headerTintColor: "#fff",

        // 🔥 CUSTOM HEADER TITLE
        headerTitle: () => (
          <View style={styles.headerContainer}>
            <Image
              source={require("../assets/logo2.png")} // 👈 your logo path
              style={styles.logo}
              resizeMode="contain"
            />
            
          </View>
        ),
      }}
    />
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 100,
    height: 100,
    marginRight: 8,
  },

  title: {
    color: "#a855f7",
    fontSize: 18,
    fontWeight: "700",
  },
});
