import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { removeItem } from "../components/AsyncStorage";

const { width, height } = Dimensions.get("window");

export default function Home() {
  const navigation = useNavigation();

  const handleReset = async () => {
    await removeItem("login");
    navigation.push("Login");
  };

  return (
    <SafeAreaView>
      <Text style={styles.text}>home page</Text>
      <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
        <Text>reset</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Galeria")}
        style={styles.resetButton}
      >
        <Text>galeria</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  resetButton: {
    backgroundColor: "#34d399",
    padding: 10,
  },

  text: {
    fontSize: width * 0.09,
    marginBottom: 28,
  },

  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
  },

  lottie: {
    width: width * 0.9,
    height: width,
  },

  LottieView: {
    width: "100%",
    height: "100%",
  },
});
