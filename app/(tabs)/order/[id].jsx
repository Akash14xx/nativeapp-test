import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { getOrderByIdApi } from "../../../src/api/order";
import { AuthContext } from "../../../src/context/AuthContext";

export default function OrderDetail() {
  const { id } = useLocalSearchParams();
  const { TOKEN } = useContext(AuthContext);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    loadOrder();
  }, []);

  const loadOrder = async () => {
    try {
      const res = await getOrderByIdApi(id, TOKEN);
      setOrder(res.data.data);
    } catch {
      alert("Failed to load order");
    }
  };

  if (!order) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0ea5a4" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Order Details</Text>

      {/* Order Summary */}
      <View style={styles.card}>
        <Text style={styles.label}>Order ID</Text>
        <Text style={styles.value}>{order._id}</Text>

        <Text style={styles.label}>Status</Text>
        <Text style={styles.status}>{order.status}</Text>

        <Text style={styles.label}>Payment</Text>
        <Text style={styles.value}>{order.paymentStatus}</Text>

        <Text style={styles.label}>Total Amount</Text>
        <Text style={styles.total}>₹ {order.grandTotal}</Text>
      </View>

      {/* Shipping Address */}
      <View style={styles.card}>
        <Text style={styles.section}>Shipping Address</Text>
        <Text style={styles.value}>
          {order.shippingAddress.address},{" "}
          {order.shippingAddress.city},{" "}
          {order.shippingAddress.state}
        </Text>
      </View>

      {/* Items */}
      <View style={styles.card}>
        <Text style={styles.section}>Ordered Items</Text>
        {order.products.map((p, i) => (
          <Text key={i} style={styles.item}>
            • {p.title} × {p.quantity}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    padding: 16,
  },

  center: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 16,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },

  section: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0284c7",
    marginBottom: 6,
  },

  label: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 8,
  },

  value: {
    fontSize: 15,
    color: "#0f172a",
    fontWeight: "500",
  },

  status: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0ea5a4",
  },

  total: {
    fontSize: 18,
    fontWeight: "700",
    color: "#16a34a",
    marginTop: 4,
  },

  item: {
    fontSize: 14,
    color: "#334155",
    marginTop: 6,
  },
});
