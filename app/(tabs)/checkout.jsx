import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useContext, useState } from "react";
import { CartContext } from "../../src/context/CartContext";
import { AuthContext } from "../../src/context/AuthContext";
import { createOrderApi } from "../../src/api/order";
import { router } from "expo-router";

export default function Checkout() {
  const { cart, totalPrice } = useContext(CartContext);
  const { TOKEN } = useContext(AuthContext);

  const [address, setAddress] = useState({
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  const handleOrder = async () => {
    try {
      const orderData = {
        products: cart.map((i) => ({
          productId: i._id || i.id,
          quantity: i.quantity,
        })),
        shippingAddress: address,
        paymentMethod: "card",
      };

      await createOrderApi(orderData, TOKEN);
      alert("✅ Order placed successfully!");
      router.push("/(tabs)/orders");
    } catch (e) {
      alert("❌ Order failed");
    }
  };

  const renderInput = (label, key) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={`Enter ${label}`}
        placeholderTextColor="#94a3b8"
        onChangeText={(v) => setAddress({ ...address, [key]: v })}
      />
    </View>
  );

  return (
    <View style={styles.page}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.heading}>Checkout</Text>
        <Text style={styles.subHeading}>
          Confirm delivery details & payment
        </Text>

        {/* Address Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📍 Shipping Address</Text>

          {renderInput("Address", "address")}
          {renderInput("City", "city")}
          {renderInput("State", "state")}

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              {renderInput("Postal Code", "postalCode")}
            </View>
            <View style={{ flex: 1 }}>
              {renderInput("Country", "country")}
            </View>
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>🧾 Order Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Items</Text>
            <Text style={styles.summaryValue}>{cart.length}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Payable</Text>
            <Text style={styles.totalAmount}>
              ₹ {totalPrice.toFixed(2)}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.payBtn} onPress={handleOrder}>
          <Text style={styles.payText}>
            Pay ₹ {totalPrice.toFixed(2)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },

  container: {
    padding: 18,
    paddingBottom: 120,
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
  },

  subHeading: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 24,
  },

  section: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 14,
  },

  inputGroup: {
    marginBottom: 14,
  },

  label: {
    fontSize: 12,
    color: "#475569",
    marginBottom: 6,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#f8fafc",
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    color: "#0f172a",
  },

  row: {
    flexDirection: "row",
  },

  summaryCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 6,
  },

  summaryText: {
    fontSize: 14,
    color: "#475569",
  },

  summaryValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },

  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 12,
  },

  totalLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#334155",
  },

  totalAmount: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0ea5a4",
  },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#ffffff",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#e2e8f0",
  },

  payBtn: {
    backgroundColor: "#0ea5a4",
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  payText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#ffffff",
  },
});
