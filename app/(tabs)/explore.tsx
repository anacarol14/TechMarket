import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Button,
  Alert,
  Keyboard,
} from "react-native";
import { router } from "expo-router";
import { supabase } from "../../lib/supabase";

export default function ProductManagementScreen() {
  const [productId, setId] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  function clear() {
    setId("");
    setTitle("");
    setPrice("");
    setDescription("");
    setImage("");
    Keyboard.dismiss();
  }

  async function insert() {
    if (!title || !price || !description || !image)
      return Alert.alert("Preencha tudo!");
    await supabase
      .from("products")
      .insert([{ title, price: parseFloat(price), description, image }]);
    Alert.alert("Adicionado!");
    clear();
  }
  async function update() {
    if (!productId) return Alert.alert("ID obrigatório!");
    await supabase
      .from("products")
      .update({ title, price: parseFloat(price), description, image })
      .eq("id", productId);
    Alert.alert("Atualizado!");
    clear();
  }
  async function del() {
    await supabase.from("products").delete().eq("id", productId);
    Alert.alert("Excluído!");
    clear();
  }

  return (
    <View style={styles.container}>
      <Button
        title="Voltar ao início"
        onPress={() => router.navigate("/")}
        color="#A020F0"
      />

      <ScrollView contentContainerStyle={styles.form}>
        <Text style={styles.header}>Painel Administrativo</Text>

        <TextInput
          style={styles.input}
          placeholder="ID (ALTERAR/EXCLUIR)"
          value={productId}
          onChangeText={setId}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Título"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Preço"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />
        <TextInput
          style={[styles.input, { height: 90, textAlignVertical: "top" }]}
          placeholder="Descrição"
          value={description}
          multiline
          onChangeText={setDescription}
        />
        <TextInput
          style={styles.input}
          placeholder="URL da Imagem"
          value={image}
          onChangeText={setImage}
          autoCapitalize="none"
        />

        <View style={styles.buttons}>
          <Button title="Adicionar" onPress={insert} color="#9A03FF" />
          <Button title="Atualizar" onPress={update} color="#FF6EFD" />
          <Button title="Excluir" onPress={del} color="#FF007A" />
          <Button title="Limpar" onPress={clear} color="#6b6b6b" />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#20002c" },
  form: { padding: 20 },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#ffffff10",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ffffff33",
    color: "#fff",
  },
  buttons: { gap: 10, marginTop: 10 },
});
