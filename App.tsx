import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import BottomTab from "./Screen/BottomTab";

const Drawer = createDrawerNavigator()

const App = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen name='Home' component={BottomTab}></Drawer.Screen>
        <Drawer.Screen name='Settings' component={BottomTab}></Drawer.Screen>
      </Drawer.Navigator>
    </NavigationContainer>
  )
}

export default App