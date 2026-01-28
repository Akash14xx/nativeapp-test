import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState, useContext } from "react";
import { getSingleProductApi } from "../../../src/api/product.js";
import { CartContext } from "../../../src/context/CartContext.js";

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      const res = await getSingleProductApi(id);
      setProduct(res.data.data);
    } catch (err) {
      alert("Failed to load product");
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

  if (!product) return null;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.title}>{product.title}</Text>

        <View style={styles.row}>
          <Text style={styles.price}>₹ {product.price}</Text>
          <Text style={styles.rating}>⭐ {product.rating}</Text>
        </View>

        <Text style={styles.section}>Description</Text>
        <Text style={styles.desc}>{product.description}</Text>

        <View style={styles.infoRow}>
          <View>
            <Text style={styles.sectionSmall}>Brand</Text>
            <Text style={styles.infoText}>{product.brand}</Text>
          </View>

          <View>
            <Text style={styles.sectionSmall}>Stock</Text>
            <Text style={styles.stock}>
              {product.stock} available
            </Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => addToCart(product)}
      >
        <Text style={styles.addText}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },

  center: {
    flex: 1,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },

  card: {
    backgroundColor: "#ffffff",
    margin: 16,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },

  price: {
    fontSize: 20,
    fontWeight: "700",
    color: "#16a34a",
  },

  rating: {
    fontSize: 14,
    color: "#475569",
  },

  section: {
    marginTop: 18,
    fontSize: 16,
    fontWeight: "700",
    color: "#0ea5a4",
  },

  sectionSmall: {
    fontSize: 14,
    fontWeight: "600",
    color: "#64748b",
  },

  desc: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 22,
    color: "#334155",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },

  infoText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
    marginTop: 2,
  },

  stock: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0284c7",
    marginTop: 2,
  },

  addBtn: {
    backgroundColor: "#0ea5a4",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 30,
  },

  addText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
  },
});
