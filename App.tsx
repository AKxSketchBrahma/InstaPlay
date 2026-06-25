/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, View } from 'react-native';
import { useState } from "react";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { createMMKV } from 'react-native-mmkv';
import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SigninScreen from './src/Screens/SigninScreen/SigninScreen';
import HomeScreen from './src/Screens/HomeScreen/HomeScreen';
import AppHeader from './src/components/AppHeader/AppHeader';
import SearchScreen from './src/Screens/SearchScreen/SearchScreen';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import MovieDetailsScreen from './src/Screens/MovieDetailsScreen/MovieDetailsScreen';
import ProfileBottomSheet from './src/components/ProfileBottomSheet/ProfileBottomSheet';
import GenericModal from './src/components/Modal/GenericModal';

export const storage = createMMKV();

const Tab = createBottomTabNavigator();

const EmptyScreen = () => <View style={{ flex: 1, backgroundColor: '#0d1b2a' }} />;

function BottomTabs() {
  const navigation = useNavigation();
  const [sheetVisible, setSheetVisible] = useState(false);
  const [modalState, setModalState] = useState(false);

  const handleLogout = () => {
    console.log("handle logout")
    storage.clearAll();
    setModalState(false);
    navigation.replace('Signin')
  };

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#1a2744',
            borderTopColor: '#243256',
            borderTopWidth: 1,
          },
          tabBarActiveTintColor: '#FF6B35',
          tabBarInactiveTintColor: '#8fa0c0',
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />

        <Tab.Screen
          name="Search"
          component={SearchScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="search" size={size} color={color} />
            ),
          }}
        />

        <Tab.Screen
          name="Profile"
          component={EmptyScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-circle-outline" size={size} color={color} />
            ),
          }}
          listeners={{
            tabPress: e => {
              e.preventDefault();
              setSheetVisible(true);
            },
          }}
        />
      </Tab.Navigator>

      <ProfileBottomSheet
        visible={sheetVisible}
        onClose={() => { setSheetVisible(false)}}
        setModalState={setModalState}
      />

      <GenericModal
        visible={modalState}
        title="Are you sure want to logout?"
        confirmText="Yes"
        cancelText="No"
        onConfirm={handleLogout}
        onCancel={() => setModalState(false)}
      />
    </>
  );
}

const RootStack = createNativeStackNavigator({
  initialRouteName: 'Signin',
  screenOptions: {
    header: () => <AppHeader />,
  },
  screens: {
    Signin: {
      screen: SigninScreen,
    },
    MovieDetails: {
      screen: MovieDetailsScreen
    },
    MainTabs: {
      screen: BottomTabs,
    },
  },
});

const Navigation = createStaticNavigation(RootStack);

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const _insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Navigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;