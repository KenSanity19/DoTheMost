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

    // Check if credentials match
    if (email === "user" && password === "12345") {
      console.log("Email:", email);
      console.log("Password:", password);

      // Navigate to HomePage
      navigation.navigate("HomePage");
    } else {
      Alert.alert("Error", "Invalid email or password.");
    }
  };

  return (
    <View style={loginStyles.container}>
      <Image
        source={require("../assets/images/logo1.png")}
        style={loginStyles.titleImage}
        resizeMode="contain"
      />
      {/* Email Input Field with Icon */}
      <TextInput
        label="Email"
        mode="outlined"
        value={email}
        onChangeText={setEmail}
        style={loginStyles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        left={<TextInput.Icon icon="email" />}
      />
      {/* Password Input Field with Icon */}
      <TextInput
        label="Password"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        style={loginStyles.input}
        secureTextEntry
        left={<TextInput.Icon icon="lock" />}
        right={
          <TextInput.Icon
            icon="eye"
            onPress={() => {
              Alert.alert("Info", "Password visibility toggle can be added.");
            }}
          />
        }
      />
      {/* Login Button */}
      <Button
        mode="contained"
        onPress={handleLogin}
        style={loginStyles.button}
        labelStyle={loginStyles.buttonText}
      >
        Login
      </Button>
      {/* Register Link */}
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
