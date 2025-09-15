import React from "react";
import { View, Text, Button } from "react-native";

const App = ({route, navigation} : any) => {
    return(
        <View style={{
            flex:1, 
            justifyContent:'center', 
            alignItems:'center'}}>
                
                <View style={{paddingBottom:25}}>
                    <Button 
                        title="Chicken" 
                        onPress={() => navigation.navigate('animal',{
                            img: require('../img/chicken.png'),
                            label: 'Chicken'})
                    }/>
                </View>
                <View style={{paddingBottom:25}}>
                    <Button 
                        title="Koala" 
                        onPress={() => navigation.navigate('animal',{
                            img: require('../img/koala.png'),
                            label: 'Koala'})
                    }/>
                </View>
        </View>
    )
}

export default App;