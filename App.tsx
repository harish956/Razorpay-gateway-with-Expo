import { StyleSheet, Text, View, Button, Alert } from "react-native";
import React from "react";
import RazorpayCheckout from "react-native-razorpay";

const CREATE_ORDER_URL =
  "https://sniffly-sinusoidal-sergio.ngrok-free.dev/api/v1/payments/5/create-order";

export default function App() {
  const createOrder = async () => {
    const response = await fetch(CREATE_ORDER_URL, {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error("Failed to create order");
    }

    const result = await response.json();
    return result.data;
  };

  const handlePayment = async () => {
    try {
      const order = await createOrder();

      var options = {
        description: "Credits towards consultation",
        // image: "https://i.imgur.com/3g7nmJC.png",
        currency: "INR",
        key: "rzp_test_S9BrZwPzUGPJpP", // Your api key
        amount: order.amount,
        name: "foo",
        order_id: order.order_id,
        prefill: {
          email: "void@razorpay.com",
          contact: "9191919191",
          name: "Razorpay Software",
        },
        theme: { color: "#F37254" },
      };
      console.log("Starting payment with options:", options);

      RazorpayCheckout.open(options)
        .then((data: any) => {
          Alert.alert(
            "Payment Success",
            `Payment ID: ${data.razorpay_payment_id}`,
          );
        })
        .catch((error: any) => {
          console.log("Payment failed:", error);
          Alert.alert("Payment Failed", `${error.code} | ${error.description}`);
        });
    } catch (error) {
      Alert.alert("Error", "Unable to initiate payment");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pay 100 INR</Text>
      <Button title="Pay Now" onPress={handlePayment} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    marginBottom: 16,
  },
});
