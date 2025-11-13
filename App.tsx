import { StyleSheet, Text, View,Button,Alert} from 'react-native';
import React from 'react';
import RazorpayCheckout from 'react-native-razorpay'
export default function App() {
    const handlePayment=()=>{
    const options={
      description:'Sample Payment',
      image:'https://your-company-logo.png',
      currency:'INR',
      key:'key',
      amount:'10000',
      name:'my-closets',
      prefill:{
        email:'user@example.com',
        contact:'999999999',
        name:'Hari',
      },
      theme:{color:'#F37254'},

    };
    RazorpayCheckout.open(options)
    .then((data)=>{
      Alert.alert(`Success: ${data.razorpay_payment_id}`)
    })
    .catch((error)=>{
      Alert.alert(`Error: ${error.code}|${error.description}`)
    })
  }
  return (
    <View style={styles.container}>
      <Text>Pay 100 INR</Text>
      <Button title='Pay Now' onPress={handlePayment}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
