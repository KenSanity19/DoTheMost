import { StyleSheet } from "react-native";

const homepageStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(101, 65, 211)",
  },
  titleImage: {
    width: 220,
    height: 180,
    alignSelf: "center",
    marginTop: -50,
    marginBottom: -45,
  },
  header: {
    backgroundColor: "#ffffff",
    paddingVertical: 25,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  productGrid: {
    padding: 16,
  },
  productCard: {
    backgroundColor: "#fff",
    flex: 1,
    margin: 8,
    borderRadius: 10,
    overflow: "hidden",
    elevation: 4,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  productImage: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginVertical: 8,
    marginHorizontal: 8,
    textAlign: "center",
  },
  productPrice: {
    fontSize: 14,
    color: "#4CAF50",
    marginBottom: 8,
    marginHorizontal: 8,
    textAlign: "center",
  },
  arrowContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  arrowButton: {
    backgroundColor: "#fff",
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 50,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  arrowText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  topImage: {
    width: 350,
    height: 100,
    alignSelf: "center",
  },
  drawerContainer: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  drawerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },

  drawerText: {
    fontSize: 18,
    marginLeft: 10,
  },

  menuIcon: {
    position: "absolute",
    left: 10,
    top: 10,
    zIndex: 1,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    marginTop: 20,
  },

  logoutText: {
    fontSize: 18,
    color: "red",
    marginLeft: 10,
    fontWeight: "bold",
  },
});

export default homepageStyles;
