import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import DrawerNavigator from "./Screen/DrawerNavigator";
import Reels from "./Screen//Reels"
import Messages from "./Screen//Messages"
import Profile from "./Screen//Profile"


const BottomTabNav = createBottomTabNavigator()

const App = () => {
  return (
    <NavigationContainer>
      <BottomTabNav.Navigator>
        <BottomTabNav.Screen name="Home" component={DrawerNavigator} options={{ headerShown: false }}></BottomTabNav.Screen>
        <BottomTabNav.Screen name="Reels" component={Reels}></BottomTabNav.Screen>
        <BottomTabNav.Screen name="Messages" component={Messages}></BottomTabNav.Screen>
        <BottomTabNav.Screen name="Profile" component={Profile}></BottomTabNav.Screen>
      </BottomTabNav.Navigator>

    </NavigationContainer>
  )
}

export default App