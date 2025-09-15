import React, {Component} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
import HomeScreen from './lab05/screens/HomeScreen';
import ViewScreen from './lab05/screens/ViewScreen';
import CreateScreen from './lab05/screens/CreateScreen';
import EditScreen from './lab05/screens/EditScreen';

const Stack = createStackNavigator();

export default class App extends Component {
  render() {
    return (
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="HomeScreen"
            component={HomeScreen}
            //@ts-ignore
            options={myStyle.HomeHeader}>
          </Stack.Screen>
          <Stack.Screen
            name="ViewScreen"
            component={ViewScreen}
            //@ts-ignore
            options={myStyle.HomeHeader}>
          </Stack.Screen>
          <Stack.Screen
            name="CreateScreen"
            component={CreateScreen}
            //@ts-ignore
            options={myStyle.HomeHeader}>
          </Stack.Screen>
          <Stack.Screen
            name="EditScreen"
            component={EditScreen}
            //@ts-ignore
            options={myStyle.HomeHeader}>
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
}

const myStyle = ({
  HomeHeader: {
    headerStyle: {
      backgroundColor: '#7b68ee',
    },
    headerTitleAlign: 'center',
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontWeight: 'bold',
      color: '#f5fffa',
    },
  },
});