import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import homepageStyles from "../styles/homepageStyle";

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

  return (
    <View style={homepageStyles.container}>
      {/* Header */}

      <View style={homepageStyles.header}>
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
  );
};

export default HomePageScreen;
