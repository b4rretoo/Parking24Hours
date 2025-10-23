import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import styles from "./style";

export default function Lista({ navigation, vagas, setVagas }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Inicial")}
      >
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Lista de Veículos</Text>

      <ScrollView style={{ marginTop: 56 }}>
        {vagas.map((vaga) => (
          <TouchableOpacity
            key={vaga.id}
            style={styles.card}
            onPress={() => {
              if (vaga.placa === "") {
               
                navigation.navigate("Entrada", { vagas, setVagas, vagaId: vaga.id });
              } else {
                
                navigation.navigate("Saida", { vagas, setVagas });
              }
            }}
          >
            <Text style={styles.placa}>
              Vaga {vaga.id} - {vaga.placa || "Vaga disponível"}
            </Text>

            {vaga.placa !== "" && (
              <View style={styles.info}>
                <Text style={styles.data}>{vaga.data}</Text>
                <Text style={styles.hora}>{vaga.hora}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
