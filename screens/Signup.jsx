import { Button, StyleSheet, Text, View } from "react-native";

export default function Signup({ navigation }) {

  return (
    <View >
        <Text>Signup Screen</Text>
        <Button title="Sign In" onPress={() => {
            alert('Sign In pressed')
            navigation.navigate('Signin');
        }} />
    </View>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });