import { ScrollView, Image, Text, View } from "react-native";
import { styles } from "../components/styles";

export default function Imagens() {
  const dados = [
    {
      imagem: require("../assets/images/imagem1.jpg"),
      texto: "Mistério envolvente que prende até o fim.",
    },
    {
      imagem: require("../assets/images/imagem2.webp"),
      texto: "Leitura leve e impossível de parar.",
    },
    {
      imagem: require("../assets/images/imagem3.jpg"),
      texto: "Uma história cheia de reviravoltas.",
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ alignItems: "center" }}
      showsVerticalScrollIndicator={false}
    >
      {dados.map((item, index) => (
        <View key={index} style={styles.imageCard}>
          {/* IMAGEM EM CIMA */}
          <Image
            source={item.imagem}
            style={styles.imageTop}
            resizeMode="contain" // 🔥 mostra a imagem inteira
          />

          {/* CONTEÚDO EMBAIXO */}
          <View style={styles.imageContent}>
            <Text style={styles.imageText}>{item.texto}</Text>

            <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
