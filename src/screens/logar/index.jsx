import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import styles from "./style";
import axios from "axios";
import { API_URL } from "../../constants";


export default function Logar({ navigation }) {
  const [email, setEmail] = useState("");
const [senha, setSenha] = useState("");

const handleSubmit = async () => {
  try {

      const response = await axios.post(`${API_URL}/auth/login`, {
        email,
        senha
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      })
      alert ("Login realizado com sucesso:");
      navigation.navigate("Lista");
  } catch (error) {
   
      alert("Erro ao realizar login", error);
  }
};
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={[styles.input, { marginTop: 130, width: 350, height: 38 }]}
        placeholder="Digite seu email"
        placeholderTextColor="#999999"
        value={email}
        onChangeText={(e) => setEmail(e)}
      />

      <TextInput
        style={[styles.input, { marginTop: 47, width: 350, height: 38 }]}
        placeholder="Digite sua senha"
        placeholderTextColor="#999999"
        secureTextEntry
        value={senha}
        onChangeText={(e) => setSenha(e)}
      />

      <TouchableOpacity
        style={[styles.button, { marginTop: 101 }]}
        onPress={handleSubmit}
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
};
