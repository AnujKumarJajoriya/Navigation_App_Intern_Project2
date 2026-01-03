import { View, Text, FlatList, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from "./Home"
import Reels from "./Reels"
import Messages from "./Messages"
import Profile from "./Profile" 


const BottomTabNav = createBottomTabNavigator()

const BottomTab = () => {
    return (
        <BottomTabNav.Navigator>
            <BottomTabNav.Screen name = "Home" component={Home}></BottomTabNav.Screen>
            <BottomTabNav.Screen name = "Reels" component={Reels}></BottomTabNav.Screen>
            <BottomTabNav.Screen name = "Messages" component={Messages}></BottomTabNav.Screen>
            <BottomTabNav.Screen name = "Profile" component={Profile}></BottomTabNav.Screen>
        </BottomTabNav.Navigator>
    )
}

export default BottomTab