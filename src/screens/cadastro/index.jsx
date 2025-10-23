import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import styles from "./style";
import axios from "axios";
import { API_URL } from "../../constants";

export default function Cadastro({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");

  const handleSubmit = async () => {
    try {

      const response = await axios.post(`${API_URL}/auth/register`, {
        nome,
        email,
        senha
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      })

      alert("Usuário cadastrado com sucesso!");
      navigation.navigate("Logar");

    } catch (error) {
      alert("Erro ao cadastrar usuário", error);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Cadastro</Text>


      <TextInput
        style={[styles.input, { marginTop: 131, width: 350, height: 38 }]}
        placeholder="Digite seu nome"
        placeholderTextColor="#999999"
        value={nome}
        onChangeText={(e) => setNome(e)}
      />


      <TextInput
        style={[styles.input, { marginTop: 47, width: 350, height: 38 }]}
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
        style={[styles.button, { marginTop: 40 }]}
        onPress={handleSubmit}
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
