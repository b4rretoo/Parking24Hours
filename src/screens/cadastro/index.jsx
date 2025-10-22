import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import styles from "./style";

export default function Cadastro({ navigation }) {
  return (
    <View style={styles.container}>
     
      <Text style={styles.title}>Cadastro</Text>

      
      <TextInput
        style={[styles.input, { marginTop: 131, width: 350, height: 38 }]}
        placeholder="Digite seu nome"
        placeholderTextColor="#999999"
      />

      
      <TextInput
        style={[styles.input, { marginTop: 47, width: 350, height: 38 }]}
        placeholder="Digite seu email"
        placeholderTextColor="#999999"
      />

      
      <TextInput
        style={[styles.input, { marginTop: 47, width: 350, height: 38 }]}
        placeholder="Digite sua senha"
        placeholderTextColor="#999999"
        secureTextEntry
      />

      
      <TouchableOpacity
        style={[styles.button, { marginTop: 40 }]}
        onPress={() => navigation.navigate("Lista")}
      >
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>

      
      <View style={[styles.line, { marginTop: 31 }]} />

      
      <Text style={[styles.subText, { marginTop: 37 }]}>Já possui uma conta?</Text>

      
      <TouchableOpacity onPress={() => navigation.navigate("Logar")}>
        <Text style={[styles.linkText, { marginTop: 8 }]}>Logar-se</Text>
      </TouchableOpacity>
    </View>
  );
}
