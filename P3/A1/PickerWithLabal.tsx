import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

const App = (props:any) => {
    return (
        <View style={styles.container}>
            <Text>{props.label}</Text>
            <Picker
            {...props}
            >
                {props.items.map(item => {
                    return (
                        <Picker.Item 
                            key={item.key} 
                            label={item.value} 
                            value={item.key} 
                        />
                    );
                })}
            </Picker>
        </View>
    )
}

export default App;

const styles = StyleSheet.create({
  container: {
    height: 100,
  },
  label: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 3,
    textAlignVertical: 'center',
  },
  input: {
    flex: 3,
    // right:20,
    fontSize: 20,
    color: 'blue',
  },
  button: {
    backgroundColor: '#286090',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
});