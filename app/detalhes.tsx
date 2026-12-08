import { View, Text, Image, Button, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

const POSTER = "https://play-lh.googleusercontent.com/HMgn-pzb5UgbJEHHp_KeuOAHJEunKoUOAlgxqMe2qX84EX4RQlrEWH6oRPju1i_BxYNelRC7zFLqcujceQ";

export default function TelaDetalhes() {
  return (
    <LinearGradient
      colors={["#140a04", "#4a2210", "#b5501c", "#f0b45a"]}
      locations={[0, 0.4, 0.75, 1]}
      style={styles.container}
    >
      <Text style={styles.titulo}>Três Homens em Conflito (1966)</Text>

      <Image style={styles.imagem} source={{ uri: POSTER }} />

      <Text style={styles.texto}>
Três Homens em Conflito (The good the bad and the ugly, 1966) é um faroeste dirigido por Sergio Leone, o terceiro da chamada Trilogia dos Dólares, depois de Por um Punhado de Dólares e Por uns Dólares a Mais. É um dos maiores clássicos do faroeste "spaghetti", como ficou conhecido o gênero feito por produções italianas.

Enredo: O filme se passa durante a Guerra Civil Americana. Três homens disputam o paradeiro de um baú com 200 mil dólares em moedas de ouro, escondido em um cemitério:

Blondie, "o Bom" (Clint Eastwood): um pistoleiro calmo e esperto, que não é nenhum santo, só é menos cruel que os outros.
Sentenza, "o Mau" (Lee Van Cleef): um assassino frio e implacável, que mata por dinheiro e cumpre o contrato até o fim.
Tuco, "o Feio" (Eli Wallach): um bandido mexicano falastrão e trapaceiro, procurado por vários crimes.

Blondie e Tuco formam uma parceria de conveniência. Eles aplicam um golpe em que Blondie entrega Tuco às autoridades para receber a recompensa e depois o liberta com um tiro na corda da forca, dividindo o dinheiro. A sociedade se desfaz, e a história vira uma disputa de traições entre os três, cada um sabendo apenas uma parte do segredo de onde está o ouro. A guerra aparece ao fundo, mostrando como é absurda e cruel, e culmina em um duelo a três no cemitério.

Pontos que fizeram o filme famoso:

A trilha sonora de Ennio Morricone, com o tema principal que imita o uivo de um coiote.
A direção de Leone, com closes extremos nos olhos e longas cenas de tensão antes dos tiroteios.
O duelo final, considerado uma das sequências mais marcantes do cinema.

Informações rápidas:

Ano: 1966 (Itália)
Direção: Sergio Leone
Elenco: Clint Eastwood, Eli Wallach e Lee Van Cleef
Duração: cerca de 2h40 a 3h, conforme a versão
Gênero: faroeste
      </Text>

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
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#f7e3b5",
    fontFamily: "serif",
  },
  imagem: {
    width: 180,
    height: 270,
    alignSelf: "center",
    marginBottom: 15,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#f0b45a",
  },
  texto: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 15,
    color: "#f7e3b5",
  },
  botao: {
    marginVertical: 8,
  },
});