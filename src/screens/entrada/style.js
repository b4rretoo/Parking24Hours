import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101114",
    alignItems: "center",
  },
  logoTouchable: {
    position: "absolute",
    top: 35,
    left: 15,
    width: 70,
    height: 45,
    zIndex: 10,
  },
  logo: {
    width: "100%",
    height: "100%",
  },
  title: {
    marginTop: 120,
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  input: {
    width: 350,
    height: 38,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 14,
    marginTop: 178,
    color: "#000000",
  },
  button: {
    backgroundColor: "#041D31",
    width: 100,
    height: 30,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 67,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
});
