import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import AboutScreen from '../screens/AboutScreen';
import MinistriesScreen from '../screens/MinistriesScreen';
import ServicesScreen from '../screens/ServicesScreen';
import StaffScreen from '../screens/StaffScreen';
import ContactScreen from '../screens/ContactScreen';

const Tab = createBottomTabNavigator();

const tabConfig = {
  Home: { icon: 'home', label: 'Home' },
  About: { icon: 'information-circle', label: 'About' },
  Ministries: { icon: 'people', label: 'Ministries' },
  Services: { icon: 'calendar', label: 'Services' },
  Staff: { icon: 'person', label: 'Staff' },
  Contact: { icon: 'mail', label: 'Contact' },
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            const config = tabConfig[route.name];
            return (
              <Ionicons
                name={focused ? config.icon : `${config.icon}-outline`}
                size={20}
                color={color}
              />
            );
          },
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.textLight,
          tabBarStyle: {
            backgroundColor: colors.cream,
            borderTopColor: colors.border,
            borderTopWidth: 1,
            paddingTop: 6,
            paddingBottom: 6,
            height: 60,
          },
          tabBarLabelStyle: {
            fontFamily: 'Outfit_500Medium',
            fontSize: 10,
            letterSpacing: 0.3,
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="About" component={AboutScreen} />
        <Tab.Screen name="Ministries" component={MinistriesScreen} />
        <Tab.Screen name="Services" component={ServicesScreen} />
        <Tab.Screen name="Staff" component={StaffScreen} />
        <Tab.Screen name="Contact" component={ContactScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
