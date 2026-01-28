// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
// } from "react-native";
// import { useContext } from "react";
// import { CartContext } from "../../src/context/CartContext";

// export default function Cart() {
//   const {
//     cart,
//     increaseQty,
//     decreaseQty,
//     removeFromCart,
//     totalPrice,
//   } = useContext(CartContext);

//   if (cart.length === 0) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.emptyText}>🛒 Your cart is empty</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={cart}
//         keyExtractor={(item) => item._id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{ paddingBottom: 140 }}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Image source={{ uri: item.thumbnail }} style={styles.image} />

//             <View style={styles.info}>
//               <Text style={styles.title} numberOfLines={2}>
//                 {item.title}
//               </Text>
//               <Text style={styles.price}>₹ {item.price}</Text>

//               <View style={styles.row}>
//                 <TouchableOpacity
//                   style={styles.qtyBtn}
//                   onPress={() => decreaseQty(item._id)}
//                 >
//                   <Text style={styles.qtyBtnText}>−</Text>
//                 </TouchableOpacity>

//                 <Text style={styles.qty}>{item.quantity}</Text>

//                 <TouchableOpacity
//                   style={styles.qtyBtn}
//                   onPress={() => increaseQty(item._id)}
//                 >
//                   <Text style={styles.qtyBtnText}>+</Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   onPress={() => removeFromCart(item._id)}
//                 >
//                   <Text style={styles.remove}>Remove</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </View>
//         )}
//       />

//       {/* Footer */}
//       <View style={styles.footer}>
//         <View style={styles.totalRow}>
//           <Text style={styles.totalLabel}>Total</Text>
//           <Text style={styles.total}>₹ {totalPrice.toFixed(2)}</Text>
//         </View>

//         <TouchableOpacity style={styles.checkout}>
//           <Text style={styles.checkoutText}>Proceed to Checkout</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f8fafc",
//   },

//   center: {
//     flex: 1,
//     backgroundColor: "#f8fafc",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   emptyText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#64748b",
//   },

//   card: {
//     flexDirection: "row",
//     backgroundColor: "#ffffff",
//     marginHorizontal: 14,
//     marginTop: 14,
//     padding: 12,
//     borderRadius: 14,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 6,
//     elevation: 3,
//   },

//   image: {
//     width: 80,
//     height: 80,
//     borderRadius: 12,
//     marginRight: 12,
//   },

//   info: {
//     flex: 1,
//   },

//   title: {
//     fontSize: 15,
//     fontWeight: "600",
//     color: "#0f172a",
//   },

//   price: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#16a34a",
//     marginTop: 4,
//   },

//   row: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 10,
//   },

//   qtyBtn: {
//     width: 32,
//     height: 32,
//     borderRadius: 8,
//     backgroundColor: "#e2e8f0",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   qtyBtnText: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#0f172a",
//   },

//   qty: {
//     marginHorizontal: 12,
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#0f172a",
//   },

//   remove: {
//     marginLeft: 14,
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#ef4444",
//   },

//   footer: {
//     position: "absolute",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: "#ffffff",
//     padding: 16,
//     borderTopWidth: 1,
//     borderColor: "#e5e7eb",
//   },

//   totalRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 12,
//   },

//   totalLabel: {
//     fontSize: 15,
//     color: "#64748b",
//     fontWeight: "600",
//   },

//   total: {
//     fontSize: 20,
//     fontWeight: "800",
//     color: "#0ea5a4",
//   },

//   checkout: {
//     backgroundColor: "#0ea5a4",
//     padding: 16,
//     borderRadius: 14,
//     alignItems: "center",
//   },

//   checkoutText: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#ffffff",
//   },
// });





import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useContext } from "react";
import { CartContext } from "../../src/context/CartContext";
import { router } from "expo-router";

export default function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
  } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <Text style={styles.emptySub}>Add items to get started</Text>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />

            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>

              <Text style={styles.price}>₹ {item.price}</Text>

              <View style={styles.actions}>
                {/* Quantity Controller */}
                <View style={styles.qtyBox}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => decreaseQty(item._id)}
                  >
                    <Text style={styles.qtyText}>−</Text>
                  </TouchableOpacity>

                  <Text style={styles.qty}>{item.quantity}</Text>

                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => increaseQty(item._id)}
                  >
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                </View>

                {/* Remove */}
                <TouchableOpacity
                  onPress={() => removeFromCart(item._id)}
                >
                  <Text style={styles.remove}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      {/* Sticky Checkout Bar */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.total}>₹ {totalPrice.toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          style={styles.checkout}
          onPress={() => router.push("/(tabs)/checkout")}
        >
          <Text style={styles.checkoutText}>Checkout</Text>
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

  /* Empty State */
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
  },

  emptyIcon: {
    fontSize: 48,
    marginBottom: 10,
  },

  emptyText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },

  emptySub: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },

  /* Cart Card */
  card: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    marginHorizontal: 16,
    marginTop: 16,
    padding: 14,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },

  image: {
    width: 88,
    height: 88,
    borderRadius: 16,
    marginRight: 14,
    backgroundColor: "#e2e8f0",
  },

  info: {
    flex: 1,
    justifyContent: "space-between",
  },

  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
  },

  price: {
    fontSize: 16,
    fontWeight: "800",
    color: "#16a34a",
    marginTop: 4,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  /* Quantity */
  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#e2e8f0",
    justifyContent: "center",
    alignItems: "center",
  },

  qtyText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },

  qty: {
    marginHorizontal: 12,
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
  },

  remove: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ef4444",
  },

  /* Footer */
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderColor: "#e2e8f0",
  },

  totalLabel: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "600",
  },

  total: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0ea5a4",
  },

  checkout: {
    backgroundColor: "#0ea5a4",
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
  },

  checkoutText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#ffffff",
  },
});
