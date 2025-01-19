import React, { useState } from "react";
import { View, Alert, Image } from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import regStyles from "../styles/registrationStyle";

const RegistrationScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const handleRegister = () => {
    // Check if any field is empty
    if (!name || !email || !password || !confirmPassword || !age || !gender) {
      Alert.alert("Error", "All fields are required.");
      return;
    }

    // Check if passwords match
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    // Registration is successful
    Alert.alert("Success", "Registration successful!");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Age:", age);
    console.log("Gender:", gender);

    // Navigate to Login screen
    navigation.navigate("Login");
  };

  return (
    <View style={regStyles.outerContainer}>
      <View style={regStyles.formContainer}>
        <Image
          source={require("../assets/images/topBackground.png")}
          style={regStyles.topImage}
          resizeMode="contain"
        />
        <TextInput
          label="Name"
          mode="outlined"
          value={name}
          onChangeText={setName}
          style={regStyles.input}
          left={<TextInput.Icon icon="account" />}
        />
        <TextInput
          label="Email"
          mode="outlined"
          value={email}
          onChangeText={setEmail}
          style={regStyles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          left={<TextInput.Icon icon="email" />}
        />
        <View style={regStyles.rowContainer}>
          <TextInput
            label="Age"
            mode="outlined"
            value={age}
            onChangeText={setAge}
            style={[regStyles.input, regStyles.rowInput]}
            keyboardType="numeric"
            left={<TextInput.Icon icon="calendar" />}
          />
          <TextInput
            label="Gender"
            mode="outlined"
            value={gender}
            onChangeText={setGender}
            style={[regStyles.input, regStyles.rowInput]}
            left={<TextInput.Icon icon="gender-male-female" />}
          />
        </View>
        <TextInput
          label="Password"
          mode="outlined"
          value={password}
          onChangeText={setPassword}
          style={regStyles.input}
          secureTextEntry
          left={<TextInput.Icon icon="lock" />}
        />
        <TextInput
          label="Confirm Password"
          mode="outlined"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          style={regStyles.input}
          secureTextEntry
          left={<TextInput.Icon icon="lock" />}
          right={<TextInput.Icon icon="eye" />}
        />
        <Button
          mode="contained"
          onPress={handleRegister}
          style={regStyles.button}
        >
          <Text style={regStyles.buttonText}>Register</Text>
        </Button>
        <Button
          onPress={() => navigation.navigate("Login")}
          style={regStyles.link}
          textColor="#333333"
        >
          Already have an account?{" "}
          <Text style={regStyles.highlight}>Login</Text>
        </Button>
      </View>
    </View>
  );
};

export default RegistrationScreen;
