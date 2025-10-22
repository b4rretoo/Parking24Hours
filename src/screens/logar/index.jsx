import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import styles from "./style";

export default function Logar({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={[styles.input, { marginTop: 130, width: 350, height: 38 }]}
        placeholder="Digite seu email"
        placeholderTextColor="#999999"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={[styles.input, { marginTop: 47, width: 350, height: 38 }]}
        placeholder="Digite sua senha"
        placeholderTextColor="#999999"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={[styles.button, { marginTop: 101 }]}
        onPress={() => navigation.navigate("Lista")}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <View style={[styles.line, { marginTop: 54 }]} />

      <Text style={[styles.textSmall, { marginTop: 37 }]}>
        Ainda não possui conta?
      </Text>

      <TouchableOpacity onPress={() => navigation.navigate("Cadastro")}>
        <Text style={[styles.textLink, { marginTop: 8 }]}>Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}
