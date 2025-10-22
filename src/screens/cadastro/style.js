import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101114",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 79, 
  },
  input: {
    width: "88%",           
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 10,
    color: "#000",
    fontSize: 16,
  },
  button: {
    width: 287,
    height: 63,
    backgroundColor: "#041D31",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600", 
  },
  line: {
    width: "100%",
    height: 1,
    backgroundColor: "#fff",
  },
  subText: {
    color: "#fff",
    fontSize: 10,      
    fontWeight: "400",
    textAlign: "center",
  },
  linkText: {
    color: "#2CA9BC",
    fontSize: 10,
    fontWeight: "400",
    textAlign: "center",
  },
});
