  import React,{Component}  from "react";
  import {StyleSheet} from 'react-native';
  import { NavigationContainer } from "@react-navigation/native";
  import { createStackNavigator } from "@react-navigation/stack";
  import HomeScreen from "./screen/HomeScreen";
  import AnimalScreen from "./screen/AnimalScreen";

    const Stack = createStackNavigator();

const App = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{
                headerTitleAlign: 'center',
                headerStyle: {
                    backgroundColor: '#f4511e',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                }
            }}>
                <Stack.Screen 
                    name="Home" 
                    component={HomeScreen} 
                    options={{title:'HomeScreen'}} />
                <Stack.Screen 
                    name="animal" 
                    component={AnimalScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );}

export default App;