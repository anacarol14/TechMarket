import { Stack, router } from "expo-router";
import React, { useState, useRef } from "react";
import {ActivityIndicator,Alert,Animated,Pressable,StyleSheet,Text,TextInput,View,} from "react-native";

import { supabase } from "@/lib/supabase";

export default function AccessScreen() {
  const [adminUsername, setAdminUsername] = useState("");
  const [senha, setSenha] = useState("");
  const [showAdminInput, setShowAdminInput] = useState(false);
  const [loading, setLoading] = useState(false);

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(20)).current;

  const revealAdminBox = () => {
    setShowAdminInput(!showAdminInput);
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleClientAccess = () => router.replace("/(tabs)/produtos");

  const handleAdminLogin = async () => {
    if (!adminUsername || !senha)
      return Alert.alert("Preencha todos os campos!");

    setLoading(true);
    try {
      const { data } = await supabase
        .from("usersadim")
        .select("nome")
        .eq("nome", adminUsername)
        .eq("senha", senha)
        .maybeSingle();

      if (data) router.replace("/explore");
      else Alert.alert("Credenciais incorretas.");
    } catch {
      Alert.alert("Erro ao conectar com servidor.");
    } finally {
      setLoading(false);
      setSenha("");
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={{ marginBottom: 20 }}>
        <Text style={styles.logo}>TechMarket</Text>
      </View>

      <Pressable style={styles.buttonClient} onPress={handleClientAccess}>
        <Text style={[styles.buttonText, { textAlign: "center" }]}>
          Acessar como Cliente
        </Text>
      </Pressable>

      <Pressable style={styles.buttonAdminToggle} onPress={revealAdminBox}>
        <Text style={styles.buttonText}>🔐 Acesso Administrativo</Text>
      </Pressable>

      {showAdminInput && (
        <Animated.View
          style={[
            styles.adminBox,
            { opacity: fade, transform: [{ translateY: slide }] },
          ]}
        >
          <TextInput
            style={styles.input}
            placeholder="Usuário"
            value={adminUsername}
            onChangeText={setAdminUsername}
          />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <Pressable
            style={styles.buttonAdmin}
            onPress={handleAdminLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Entrar</Text>
            )}
          </Pressable>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 28,
    backgroundColor: "#2D033B",
  }, // Roxo escuro principal
  logo: { fontSize: 40, fontWeight: "900", color: "#E5ACE5" },
  tagline: { color: "#fff", marginBottom: 30, fontSize: 16, opacity: 0.85 },
  buttonClient: {
    width: "85%",
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: "#A020F0",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    elevation: 5,
  },
  buttonText: { color: "#fff", fontSize: 17, fontWeight: "700" },
  adminToggle: {
    color: "#CFA3FF",
    marginBottom: 8,
    fontWeight: "600",
    fontSize: 15,
    textDecorationLine: "underline",
  },
  adminBox: {
    width: "90%",
    padding: 16,
    borderRadius: 14,
    backgroundColor: "#3C0A53",
    borderWidth: 1,
    borderColor: "#ad52ff66",
    marginTop: 10,
  },
  buttonAdminToggle: {
    width: "85%",
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: "#5A189A",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    elevation: 5,
    alignItems: "center",
  },
  input: {
    backgroundColor: "#ffffff15",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ffffff33",
    color: "#fff",
    marginBottom: 12,
    textAlign: "center",
  },
  buttonAdmin: {
    backgroundColor: "#7F00FF",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});
