import React from "react";
import { View, Text, Button } from "react-native";
import homepageStyles from "../styles/homepageStyle";

const HomePageScreen = ({ navigation }) => {
    return (
        <View style={loginStyles.container}>
            <Text style={loginStyles.title}>Welcome to the Login Screen</Text>
            <Button 
                title="Go to Registration" 
                onPress={() => navigation.navigate("Registration")} 
            />
        </View>
    );
};

export default HomePageScreen;
