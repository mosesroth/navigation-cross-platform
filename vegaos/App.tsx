import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';

/**
 * Combined react-navigation demo (Vega / v6) WITH DRAWER. Exercises:
 *   - @react-navigation/native        (NavigationContainer)
 *   - @react-navigation/drawer         (outer drawer — uses keplerscript-reanimated)
 *   - @react-navigation/material-top-tabs (inner tabs — tab-view PanResponderAdapter)
 *   - @react-navigation/devtools       (useReduxDevToolsExtension hook)
 *
 * Drawer requires reanimated. The keplerscript-react-native-reanimated port aliases
 * react-native-reanimated@2.1.0 EXACTLY — upstream must be pinned to 2.1.0 or VMRP
 * skips the swap (3.5.4 → SIGABRT in installCoreFunctions).
 */
const Drawer = createDrawerNavigator();
const Tabs = createMaterialTopTabNavigator();

function Screen({ name, color }: { name: string; color: string }) {
  return (
    <View style={[styles.screen, { backgroundColor: color }]}>
      <Text style={styles.screenText}>{name}</Text>
    </View>
  );
}

function TabsScreen() {
  return (
    <Tabs.Navigator
      screenOptions={{
        tabBarStyle: { backgroundColor: '#16213e' },
        tabBarActiveTintColor: '#60a5fa',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarIndicatorStyle: { backgroundColor: '#60a5fa' },
      }}
    >
      <Tabs.Screen name="Overview">
        {() => <Screen name="Top Tab: Overview" color="#1a1a2e" />}
      </Tabs.Screen>
      <Tabs.Screen name="Details">
        {() => <Screen name="Top Tab: Details" color="#202040" />}
      </Tabs.Screen>
      <Tabs.Screen name="Activity">
        {() => <Screen name="Top Tab: Activity" color="#24244a" />}
      </Tabs.Screen>
    </Tabs.Navigator>
  );
}

export default function App() {
  const navRef = useNavigationContainerRef();
  useReduxDevToolsExtension(navRef);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer ref={navRef}>
        <Drawer.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#16213e' },
            headerTintColor: '#e0e0e0',
            drawerActiveTintColor: '#60a5fa',
            drawerInactiveTintColor: '#94a3b8',
            drawerStyle: { backgroundColor: '#16213e' },
          }}
        >
          <Drawer.Screen name="Home (Tabs)" component={TabsScreen} />
          <Drawer.Screen name="Settings">
            {() => <Screen name="Drawer: Settings" color="#1a1a2e" />}
          </Drawer.Screen>
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  screenText: { color: '#e0e0e0', fontSize: 20, fontWeight: '600' },
});
