import { View, Text, FlatList, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { createDrawerNavigator } from "@react-navigation/drawer";
import Settings from "./Settings"
import Home from "./Home"
import Notification from "./Notifications"

const Drawer = createDrawerNavigator()

const DrawerNavigator = () => {
    return (
       <Drawer.Navigator>
        <Drawer.Screen name="MainScreen"component={Home} ></Drawer.Screen>
        <Drawer.Screen name='Settings' component={Settings}></Drawer.Screen>
        <Drawer.Screen name='Notifications' component={Notification}></Drawer.Screen>
        
      </Drawer.Navigator>
    )
}

export default DrawerNavigator