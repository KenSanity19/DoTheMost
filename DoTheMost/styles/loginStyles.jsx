import { StyleSheet } from "react-native";

const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#ffffff",
  },
  titleImage: {
    width: 400,
    height: 250,
    alignSelf: "center",
    marginTop: -150,
  },
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
    paddingVertical: 5,
    backgroundColor: "#333333",
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
  },
  link: {
    marginTop: 20,
    alignSelf: "center",
  },
  registerText: {
    fontSize: 14,
    color: "black",
  },
  highlight: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4635B1",
  },
});

export default loginStyles;
