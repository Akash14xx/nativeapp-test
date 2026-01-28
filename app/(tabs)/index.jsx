import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import { getAllProductsApi } from "../../src/api/product";
import { router } from "expo-router";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await getAllProductsApi(1, 20);
      setProducts(res.data.data.products);
    } catch (err) {
      alert("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0ea5a4" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Explore Products</Text>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item._id}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push(`/(tabs)/product/${item._id}`)
            }
          >
            <Image source={{ uri: item.thumbnail }} style={styles.image} />

            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>

            <Text style={styles.price}>₹ {item.price}</Text>

            <Text style={styles.rating}>⭐ {item.rating}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 14,
  },

  center: {
    flex: 1,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 14,
  },

  row: {
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: "#ffffff",
    width: "48%",
    borderRadius: 16,
    padding: 10,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },

  image: {
    height: 130,
    borderRadius: 12,
    marginBottom: 8,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f172a",
  },

  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16a34a",
    marginTop: 4,
  },

  rating: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
});
