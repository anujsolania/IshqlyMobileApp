import { Button, Text, View } from "react-native";

export default function Signin({ navigation }) {

  return (
    <View >
        <Text>SignIN Screen</Text>
        <Button title="Sign Up" onPress={() => {
            alert('Sign Up pressed')
            navigation.navigate('Signup');
        }} />
    </View>
  );
}