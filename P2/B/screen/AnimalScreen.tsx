import React, {use, useEffect} from "react";
import {View, Text, Image } from "react-native";

const App = ({route, navigation} : any) => {

    //const {img, label} = route.params;
    //route.params.img; / route.params.label;

    useEffect(() => {}, []);
    
    return(
        <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
            <Text>
                {route.params.label}
                <Image 
                    source={route.params.img}
                />
            </Text>
        </View>
    )
}

export default App;