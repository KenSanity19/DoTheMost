import React, { useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  DrawerLayoutAndroid,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import homepageStyles from "../styles/homePageStyle";

/* Product Lists*/
const products = [
  {
    id: "1",
    name: "T-Shirt",
    price: "₱250",
    image: require("../assets/images/tshirt.png"),
  },
  {
    id: "2",
    name: "Jeans",
    price: "₱200",
    image: require("../assets/images/jeans.png"),
  },
  {
    id: "3",
    name: "Jacket",
    price: "₱300",
    image: require("../assets/images/jacket.png"),
  },
  {
    id: "6",
    name: "Sweater",
    price: "₱300",
    image: require("../assets/images/sweater1.png"),
  },
];

const HomePageScreen = ({ navigation }) => {
  const drawerRef = useRef(null);

  const openDrawer = () => {
    drawerRef.current.openDrawer();
  };

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log Out",
          onPress: () => {
            navigation.replace("Login");
          },
        },
      ],
      { cancelable: true }
    );
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={homepageStyles.productCard}
      onPress={() => alert(`Selected: ${item.name}`)}
    >
      <Image source={item.image} style={homepageStyles.productImage} />
      <Text style={homepageStyles.productName}>{item.name}</Text>
      <Text style={homepageStyles.productPrice}>{item.price}</Text>
    </TouchableOpacity>
  );

  const navigationView = (
    <View style={homepageStyles.drawerContainer}>
      <TouchableOpacity
        style={homepageStyles.drawerItem}
        onPress={() => alert("Home clicked")}
      >
        <Icon name="home-outline" size={20} color="#333" />
        <Text style={homepageStyles.drawerText}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={homepageStyles.drawerItem}
        onPress={() => alert("Profile clicked")}
      >
        <Icon name="person-outline" size={20} color="#333" />
        <Text style={homepageStyles.drawerText}>Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={homepageStyles.drawerItem}
        onPress={() => alert("Settings clicked")}
      >
        <Icon name="settings-outline" size={20} color="#333" />
        <Text style={homepageStyles.drawerText}>Settings</Text>
      </TouchableOpacity>

      {/* Log Out Button */}
      <TouchableOpacity
        style={homepageStyles.logoutButton}
        onPress={handleLogout}
      >
        <Icon name="log-out-outline" size={20} color="red" />
        <Text style={homepageStyles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <DrawerLayoutAndroid
      ref={drawerRef}
      drawerWidth={250}
      drawerPosition="left"
      renderNavigationView={() => navigationView}
    >
      <View style={homepageStyles.container}>
        {/* Header */}
        <View style={homepageStyles.header}>
          {/* Navigation Icon */}
          <TouchableOpacity
            onPress={openDrawer}
            style={homepageStyles.menuIcon}
          >
            <Icon name="menu" size={50} color="#333" />
          </TouchableOpacity>

          {/* Logo */}
          <Image
            source={require("../assets/images/logo1.png")}
            style={homepageStyles.titleImage}
            resizeMode="contain"
          />
        </View>

        {/* Product Grid */}
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={homepageStyles.productGrid}
          showsVerticalScrollIndicator={false}
        />

        {/* Arrows */}
        <View style={homepageStyles.arrowContainer}>
          <TouchableOpacity style={homepageStyles.arrowButton}>
            <Icon name="chevron-back" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={homepageStyles.arrowButton}>
            <Icon name="chevron-forward" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        <Image
          source={require("../assets/images/topBackground.png")}
          style={homepageStyles.topImage}
          resizeMode="contain"
        />
      </View>
    </DrawerLayoutAndroid>
  );
};

export default HomePageScreen;
