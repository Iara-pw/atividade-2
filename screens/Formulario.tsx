import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Keyboard,
} from "react-native";
import { styles } from "../components/styles";

export default function Formulario() {
  const [nome, setNome] = useState("");
  const [livro, setLivro] = useState("");
  const [mensagem, setMensagem] = useState("");

  function enviar() {
    // Validação: verifica se os campos estão vazios ou apenas com espaços
    if (!nome.trim() || !livro.trim()) {
      Alert.alert(
        "Atenção",
        "Por favor, preencha todos os campos antes de continuar!",
      );
      return;
    }

    // Sucesso
    setMensagem(
      ` Olá ${nome}! O livro "${livro}" foi registrado como seu favorito.`,
    );

    // Esconde o teclado e limpa os campos
    Keyboard.dismiss();
    setNome("");
    setLivro("");
  }

  return (
    <View style={styles.container}>
      <View style={styles.formBox}>
        <Text style={styles.formTitle}>Clube de Leitura</Text>

        <TextInput
          placeholder="Seu lindo nome"
          placeholderTextColor="#999"
          onChangeText={setNome}
          value={nome}
          style={styles.input}
        />

        <TextInput
          placeholder="Qual seu livro favorito?"
          placeholderTextColor="#999"
          onChangeText={setLivro}
          value={livro}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.7}
          onPress={enviar}
        >
          <Text style={styles.buttonText}>ENVIAR AGORA</Text>
        </TouchableOpacity>

        {mensagem ? (
          <View>
            <Text style={styles.mensagem}>{mensagem}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}
