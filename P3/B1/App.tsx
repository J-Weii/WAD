import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./HomeScreen";
import ProfileScreen from "./ProfileScreen";
import AndroidScreen from "./AndroidScreen";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { Dimensions, TouchableNativeFeedback, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const bottom = createBottomTabNavigator();

const App = () => {
    
    const CustomButton = (props) => {

        const windowHeight = Dimensions.get('window').height;
        const windowWidth = Dimensions.get('window').width;

        return (
            <TouchableNativeFeedback
                onPress={props.onPress}>
                <View style={{
                    width:windowWidth * .15,
                    height:windowHeight * .1,
                    backgroundColor: '#ff00ff',
                    // justifyContent: 'center',
                    alignItems: 'center',
                }}
                >
                    {props.children}
                </View>
            </TouchableNativeFeedback>
        )
    }

    return (
        <NavigationContainer>
            <bottom.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarShowLabel: false,
                    tabBarStyle: {
                        position: "absolute",
                        backgroundColor: 'lightgrey',
                        borderTopLeftRadius: 25,
                        borderTopRightRadius: 25,
                        height: 100,
                        paddingBottom: 5,
                        paddingTop: 5,
                    },
                }}>
                <bottom.Screen
                    name="home"
                    component={HomeScreen}
                    options={{
                        tabBarIcon: ({focused,size}) => (
                            <MaterialCommunityIcons
                                name="greenhouse"
                                size={size}
                                color={focused ? "red" : "white"}/>
                            ),
                        }}
                />
                <bottom.Screen
                    name="android"
                    component={AndroidScreen}
                    options={{
                        tabBarIcon: ({focused,size}) => (
                            <MaterialCommunityIcons
                                name="android"
                                size={size}
                                color={focused ? "#00ff00" : "white"}/>
                            ),
                            tabBarButton: (props) => <CustomButton {...props} />
                        }}
                />
                <bottom.Screen
                    name="profile"
                    component={ProfileScreen}
                    options={{
                        tabBarIcon: ({focused,size}) => (
                            <MaterialCommunityIcons
                                name="profile"
                                size={size}
                                color={focused ? "red" : "white"}/>
                            ),
                        }}
                />
            </bottom.Navigator>
        </NavigationContainer>
    )
}

export default App;