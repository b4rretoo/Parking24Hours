import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";
import styles from "./style";

export default function Entrada({ navigation, route, vagas, setVagas }) {
  const vagaId = route.params?.vagaId;

  const [placa, setPlaca] = useState("");

  const confirmar = () => {
    if (!placa || vagaId == null) return;

    const novasVagas = vagas.map((vaga) =>
      vaga.id === vagaId ? { ...vaga, placa, data: "10/10/25", hora: "09:00" } : vaga
    );

    setVagas(novasVagas);
    setPlaca("");
    navigation.navigate("Lista");
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate("Lista")} style={styles.logoTouchable}>
        <Image
          source={require("../../../image/Group 10.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text style={styles.title}>Registrar Veículo</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite a placa"
        placeholderTextColor="#999999"
        value={placa}
        onChangeText={setPlaca}
      />

      <TouchableOpacity style={styles.button} onPress={confirmar}>
        <Text style={styles.buttonText}>Confirmar</Text>
      </TouchableOpacity>
    </View>
  );
}
