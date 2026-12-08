import { View, Text, Button, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function TelaSobre() {
  return (
    <LinearGradient
      colors={["#140a04", "#4a2210", "#b5501c", "#f0b45a"]}
      locations={[0, 0.4, 0.75, 1]}
      style={styles.container}
    >
      <Text style={styles.titulo}>Sobre</Text>

      <View style={styles.painel_info}>
        <Text style={styles.texto}>Data da versão: 06/12/2026</Text>
        <Text style={styles.texto}>Número da versão: 1</Text>
        <Text style={styles.texto}>Feito por: [Pedro Otávio]</Text>
      </View>

      <View style={styles.botao}>
        <Button
          title="Voltar"
          color="#8a3d14"
          onPress={() => router.back()}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#f7e3b5",
    fontFamily: "serif",
  },
  painel_info: {
    borderWidth: 1,
    borderColor: "#f0b45a",
    borderRadius: 10,
    backgroundColor: "rgba(0,0,0,0.35)",
    padding: 15,
    marginBottom: 15,
  },
  texto: {
    fontSize: 16,
    marginBottom: 8,
    color: "#f7e3b5",
  },
  botao: {
    marginVertical: 8,
  },
});