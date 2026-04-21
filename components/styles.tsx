import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F2F5",
    padding: 15,
  },

  // ===== CARD SIMPLES =====
  card: {
    backgroundColor: "#E3F2FD",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderColor: "black",
    borderWidth: 1,

    elevation: 3,
  },

  line: {
    height: 1,
    backgroundColor: "black", // Cor da linha
    width: "100%",
    marginBottom: 15,
  },

  infoRow: {
    flexDirection: "row",
    marginBottom: 6,
    alignItems: "flex-start",
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "black",
    marginRight: 5,
  },
  infoText: {
    fontSize: 14,
    color: "black",
    flex: 1,
  },

  descriptionText: {
    fontSize: 14,
    color: "black",
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },

  autor: {
    fontSize: 13,
    color: "#0055A4",
    marginBottom: 5,
  },

  descricao: {
    fontSize: 14,
    color: "#444",
  },

  // ===== IMAGENS =====
  imageCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 20,
    borderColor: "#170969",
    borderWidth: 1,
    overflow: "hidden",

    width: "95%",

    elevation: 5,
  },

  // ===== IMAGEM EM CIMA =====
  imageTop: {
    width: "100%",
    height: 180,
  },

  // ===== CONTEÚDO =====
  imageContent: {
    padding: 15,
    alignItems: "center",
  },

  stars: {
    fontSize: 20,
    marginBottom: 8,
  },

  imageText: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
  },
  // ===== FORM =====
  formBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    marginVertical: 20,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    // Sombra para dar profundidade
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },

  formTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0055A4",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#F9F9F9",
    borderWidth: 1.5,
    borderColor: "#E3E3E3",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    color: "#333",
  },

  button: {
    backgroundColor: "#0055A4",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    // Efeito de brilho no botão
    shadowColor: "#0055A4",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },

  mensagem: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#E3F2FD",
    borderRadius: 10,
    color: "#0055A4",
    textAlign: "center",
    fontWeight: "600",
    borderLeftWidth: 5,
    borderLeftColor: "#0055A4",
  },
});
