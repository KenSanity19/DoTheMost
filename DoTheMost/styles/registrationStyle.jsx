import { StyleSheet } from "react-native";

const regStyles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#8B5DFF",
  },
  topSection: {
    height: "20%",
    backgroundColor: "#8B5DFF",
  },
  formContainer: {
    marginTop: 130,
    flex: 1,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    elevation: 5,
  },
  topImage: {
    width: "100%",
    height: 100,
    alignSelf: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333333",
  },
  input: {
    marginBottom: 15,
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: -5,
    marginRight: -5,
  },
  rowInput: {
    flex: 1,
    marginHorizontal: 5,
  },
  button: {
    marginTop: 10,
    paddingVertical: 5,
    backgroundColor: "#333333",
    fontSize: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  link: {
    marginTop: 10,
    alignSelf: "center",
  },
  highlight: {
    fontSize: 18,
    color: "#4635B1",
    fontWeight: "bold",
  },
});

export default regStyles;
