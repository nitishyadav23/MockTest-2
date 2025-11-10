import { Image } from 'expo-image';
import { Platform, StyleSheet, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Home from '../../components/screens/Home'
import Library from '../../components/screens/Library'
import Playlists from '../../components/screens/Playlists'
import Profile from '../../components/screens/Profile'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function HomeScreen() {
  return (
    <Tab.Navigator>
       <Tab.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, }) => (
            <View>
              <Feather
                name="home"
                size={28}
                color={color}
              />
            </View>
          ),
          tabBarShowLabel: true,
        }}
      />
      <Tab.Screen
        name="Library"
        component={Library}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, }) => (
            <View>
              <Feather
                name="book"
                size={28}
                color={color}
              />
            </View>
          ),
          tabBarShowLabel: true,
        }}
      />
      <Tab.Screen
        name="Playlist"
        component={Playlists}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, }) => (
            <View>
              <Feather
                name="list"
                size={28}
                color={color}
              />
            </View>
          ),
          tabBarShowLabel: true,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, }) => (
            <View>
              <Feather
                name="user"
                size={28}
                color={color}
              />
            </View>
          ),
          tabBarShowLabel: true,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
