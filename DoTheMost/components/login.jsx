import React, { useState } from "react";
import { View, Image, Alert } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import loginStyles from "../styles/loginStyles";

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Validate input fields
    if (!email || !password) {
      Alert.alert("Error", "Please fill out all fields.");
      return;
    }

    Alert.alert("Success", "Login successful!");
    console.log("Email:", email);
    console.log("Password:", password);

    // Navigate to another screen if necessary
    navigation.navigate("HomePage");
  };

  return (
    <View style={loginStyles.container}>
      <Image
        source={require("../assets/images/logo1.png")}
        style={loginStyles.titleImage}
        resizeMode="contain"
      />
      <TextInput
        label="Email"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        style={loginStyles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        label="Password"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        style={loginStyles.input}
        secureTextEntry
      />
      <Button
        mode="contained"
        onPress={handleLogin}
        style={loginStyles.button}
        labelStyle={loginStyles.buttonText}
      >
        Login
      </Button>

      <Button
        onPress={() => navigation.navigate("Registration")}
        style={loginStyles.link}
        labelStyle={loginStyles.registerText}
      >
        Don’t have an account?{" "}
        <Text style={loginStyles.highlight}>Register</Text>
      </Button>
    </View>
  );
};

export default LoginScreen;
