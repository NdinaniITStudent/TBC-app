import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import AboutScreen from '../screens/AboutScreen';
import MinistriesScreen from '../screens/MinistriesScreen';
import ServicesScreen from '../screens/ServicesScreen';
import StaffScreen from '../screens/StaffScreen';
import ContactScreen from '../screens/ContactScreen';

const Tab = createBottomTabNavigator();

const tabIcons = {
  Home: { active: 'home', inactive: 'home-outline' },
  About: { active: 'information-circle', inactive: 'information-circle-outline' },
  Ministries: { active: 'people', inactive: 'people-outline' },
  Services: { active: 'calendar', inactive: 'calendar-outline' },
  Staff: { active: 'person', inactive: 'person-outline' },
  Contact: { active: 'mail', inactive: 'mail-outline' },
};

export default function AppNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color }) => {
            const icons = tabIcons[route.name];
            return (
              <Ionicons
                name={focused ? icons.active : icons.inactive}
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
            paddingBottom: insets.bottom > 0 ? insets.bottom : 6,
            height: 58 + insets.bottom,
            elevation: 8,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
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
