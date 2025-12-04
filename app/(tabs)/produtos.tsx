import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { supabase } from "../../lib/supabase";

export default function ProductListScreen() {
  const [products, setProducts] = useState<{ id: number; title: string; price: number; image: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  async function load() {
    setLoading(true);
    const { data } = await supabase.from("products").select("*").order("id");
    setProducts(data || []);
    setLoading(false);
  }

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#C77DFF" />
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Produtos disponíveis</Text>

      <FlatList
        data={products}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.img} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.title}</Text>
              <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2D033B", padding: 16 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2D033B",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginVertical: 7,
    backgroundColor: "#3C0A53",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#AA33FF55",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    elevation: 4,
  },
  img: { width: 90, height: 90, borderRadius: 10, marginRight: 12 },
  name: { fontSize: 16, color: "#fff", fontWeight: "600" },
  price: { fontSize: 18, color: "#E08BFF", marginTop: 5, fontWeight: "bold" },
});
