import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';

import HomeScreen from './src/Screens/HomeScreen';
import CartScreen from './src/Screens/CartScreen';
import ReorderScreen from './src/Screens/ReorderScreen';
import AccountScreen from './src/Screens/AccountScreen';
import ProductDetailsScreen from './src/Screens/ProductDetailsScreen';
import PaymentScreen from './src/Screens/PaymentScreen';
import PaymentConfirmedScreen from './src/Screens/PaymentConfirmedScreen';
import WelcomeScreen from './src/Screens/WelcomeScreen';
import CreateAccountScreen from './src/Screens/CreateAccountScreen';
import VerifyCodeScreen from './src/Screens/VerifyCodeScreen';
import EditProfileScreen from './src/Screens/EditProfileScreen';
import MessagesScreen from './src/Screens/MessagesScreen';
import OrderHistoryScreen from './src/Screens/OrderHistoryScreen';
import SettingsScreen from './src/Screens/SettingsScreen';

import { CartProvider, CartContext } from './src/Screens/context/CartContext';
import { FavoritesProvider } from './src/Screens/context/FavoritesContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 🟣 Home Stack
const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
  </Stack.Navigator>
);

// 🟣 Cart Stack
const CartStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Cart" component={CartScreen} />
    <Stack.Screen name="Payment" component={PaymentScreen} />
    <Stack.Screen name="PaymentConfirmed" component={PaymentConfirmedScreen} />
  </Stack.Navigator>
);

// 🟣 Account Stack (now includes EditProfile, Messages etc.)
const AccountStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AccountMain" component={AccountScreen} />
    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
    <Stack.Screen name="Messages" component={MessagesScreen} />
    <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
    <Stack.Screen name="Settings" component={SettingsScreen} />
  </Stack.Navigator>
);

// 🟣 Tab Navigator
const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: false,
      tabBarActiveTintColor: '#8C24B2',
    }}
  >
    <Tab.Screen
      name="HomeStack"
      component={HomeStack}
      options={{
        tabBarIcon: ({ size, color }) => (
          <Entypo name="home" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Reorder"
      component={ReorderScreen}
      options={{
        tabBarIcon: ({ size, color }) => (
          <MaterialIcons name="reorder" size={size} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="CartStack"
      component={CartStack}
      options={{
        tabBarIcon: CartTabIcon,
      }}
    />
    <Tab.Screen
      name="AccountStack"
      component={AccountStack}
      options={{
        tabBarIcon: ({ size, color }) => (
          <FontAwesome6 name="user" size={size} color={color} />
        ),
      }}
    />
  </Tab.Navigator>
);

// 🟣 Cart Icon with Badge
const CartTabIcon = ({ color, size }) => {
  const { carts } = useContext(CartContext);
  return (
    <View style={{ position: 'relative' }}>
      <MaterialCommunityIcons name="cart" size={size} color={color} />
      {carts.length > 0 && (
        <View
          style={{
            position: 'absolute',
            top: -5,
            right: -10,
            backgroundColor: 'red',
            borderRadius: 8,
            width: 16,
            height: 16,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontSize: 10 }}>{carts.length}</Text>
        </View>
      )}
    </View>
  );
};

// 🟣 Root Stack
const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="CreateAccount" component={CreateAccountScreen} />
    <Stack.Screen name="VerifyCode" component={VerifyCodeScreen} />
    <Stack.Screen name="App" component={TabNavigator} />
  </Stack.Navigator>
);

// ✅ App Component
const App = () => {
  return (
    <FavoritesProvider>
      <CartProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </CartProvider>
    </FavoritesProvider>
  );
};

export default App;