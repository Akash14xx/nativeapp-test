import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useContext, useState, useCallback } from "react";
import { AuthContext } from "../../src/context/AuthContext";
import { getMyOrdersApi } from "../../src/api/order";
import { router, useFocusEffect } from "expo-router";

export default function Orders() {
  const { TOKEN } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const res = await getMyOrdersApi(TOKEN);
      setOrders(res.data.data.orders);
    } catch (e) {
      alert("Failed to load orders");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  if (orders.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>📦 No orders yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Orders</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() =>
              router.push(`/(tabs)/order/${item._id}`)
            }
          >
            {/* Top Row */}
            <View style={styles.row}>
              <Text style={styles.orderId}>
                Order #{item._id.slice(-6)}
              </Text>

              <View
                style={[
                  styles.badge,
                  item.status === "pending"
                    ? styles.pendingBadge
                    : styles.deliveredBadge,
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    item.status === "pending"
                      ? styles.pendingText
                      : styles.deliveredText,
                  ]}
                >
                  {item.status}
                </Text>
              </View>
            </View>

            {/* Middle */}
            <Text style={styles.items}>
              {item.totalQuantity} item
              {item.totalQuantity > 1 ? "s" : ""}
            </Text>

            {/* Bottom */}
            <View style={styles.bottomRow}>
              <Text style={styles.total}>₹ {Number(item.grandTotal).toFixed(2)}</Text>
              <Text style={styles.arrow}>›</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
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
    fontSize: 26,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 16,
  },

  emptyText: {
    fontSize: 16,
    color: "#64748b",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 5,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  orderId: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0ea5a4",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  pendingBadge: {
    backgroundColor: "#fff7ed",
  },

  deliveredBadge: {
    backgroundColor: "#ecfdf5",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "capitalize",
  },

  pendingText: {
    color: "#f59e0b",
  },

  deliveredText: {
    color: "#16a34a",
  },

  items: {
    marginTop: 8,
    fontSize: 14,
    color: "#475569",
  },

  bottomRow: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  total: {
    fontSize: 18,
    fontWeight: "800",
    color: "#16a34a",
  },

  arrow: {
    fontSize: 26,
    color: "#94a3b8",
  },
});
