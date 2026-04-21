import { ScrollView, View, Text } from "react-native";
import { styles } from "../components/styles";

export default function Cards() {
  const dados = [
    {
      titulo: "A Empregada",
      autor: "Freida McFadden",
      descricao:
        "Um livro de suspense psicológico de leitura rápida e viciante.",
    },
    {
      titulo: "O Segredo da Empregada",
      autor: "Freida McFadden",
      descricao:
        "Um thriller psicológico viciante e a sequência de 'A Empregada'.",
    },
    {
      titulo: "A Empregada Está de Olho",
      autor: "Freida McFadden",
      descricao:
        "Thriller psicológico com a escrita fluida da autora, reviravoltas no final e um tom de mistério constante.",
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {dados.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.title}>{item.titulo}</Text>

          <View style={styles.line} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>✍️ Autor:</Text>
            <Text style={styles.infoText}>{item.autor}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>📖 Resumo:</Text>
            <Text style={styles.descriptionText}>{item.descricao}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
