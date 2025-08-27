import {
  ImageBackground,
  Text,
  View,
  TouchableOpacity,
  Pressable,
  TextInput,
} from "react-native";

import { StatusBar } from "expo-status-bar";

import { useNavigation } from "@react-navigation/native";

// Import Styles!
import { stylesSign } from "../styles/StylesSingin";

// Import Icon!
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

// Import Component TextInput
import { setItem } from "../components/AsyncStorage";

export default function Login() {
  const navigation = useNavigation();

  const handleLogin = async () => {
    await setItem("login", "logado");
    navigation.navigate("Home");
  };
  return (
    <ImageBackground
      style={stylesSign.container}
      source={require("../assets/fundo.jpg")}
      blurRadius={15}
    >
      <View
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#00000088",
          padding: 40,
          justifyContent: "center",
        }}
      >
        <MaterialCommunityIcons
          name="flower-tulip-outline"
          size={50}
          color="white"
          style={{ marginBottom: 20 }}
        />
        <Text style={stylesSign.title}>Sign In</Text>
        <Text style={stylesSign.text}>
          Sign in now to acces your excercises and saved music
        </Text>

        <View style={{ marginTop: 80 }}>
          <TextInput placeholder="Email" />
          <TextInput placeholder="Senha" />

          <Pressable style={{ position: "absolute", right: 0, bottom: -20 }}>
            <Text style={{ color: "#8b4513" }}>Forgot password?</Text>
          </Pressable>
        </View>

        <TouchableOpacity
          style={[{ marginTop: 80, width: "100%" }]}
          onPress={handleLogin}
        >
          <Text>LOGIN</Text>
        </TouchableOpacity>

        <View>
          <Text>Don't have an account? </Text>
          <Pressable onPress={() => navigation.navigate("SignUp")}>
            <Text style={{ fontWeight: "bold", color: "#8b4513" }}>
              Sign Up
            </Text>
          </Pressable>
        </View>
      </View>
      <StatusBar hidden />
    </ImageBackground>
  );
}
