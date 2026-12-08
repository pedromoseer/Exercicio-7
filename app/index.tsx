import { View, Text, Button, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function TelaInicio() {
  return (
    <LinearGradient
      colors={["#140a04", "#4a2210", "#b5501c", "#f0b45a"]}
      locations={[0, 0.4, 0.75, 1]}
      style={styles.container}
    >
      <Text style={styles.titulo}>Bem vindo! te indico esse filme:</Text>

      <View style={styles.botao}>
        <Button
          title="Ir para Detalhes"
          color="#8a3d14"
          onPress={() => router.push("/detalhes")}
        />
      </View>

      <View style={styles.botao}>
        <Button
          title="Ir para Sobre"
          color="#8a3d14"
          onPress={() => router.push("/sobre")}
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
    marginBottom: 20,
    color: "#f7e3b5",
    fontFamily: "serif",
  },
  botao: {
    marginVertical: 8,
  },
});