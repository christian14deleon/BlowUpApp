import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { layout } from '../theme/layout';

import ContentIdeasScreen from '../screens/ContentIdeasScreen';
import MyVideosScreen from '../screens/MyVideosScreen';
import RepostScreen from '../screens/RepostScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const ICONS = {
  MyVideos: { active: 'albums', inactive: 'albums-outline' },
  Ideas: { active: 'bulb', inactive: 'bulb-outline' },
  Repost: { active: 'sync', inactive: 'sync-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
};

export default function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Ideas"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.accentSoft,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabItem,
        tabBarBackground: () => <View style={styles.tabBarBg} />,
        tabBarIcon: ({ focused, color, size }) => {
          const set = ICONS[route.name];
          return (
            <Ionicons
              name={focused ? set.active : set.inactive}
              size={24}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="MyVideos" component={MyVideosScreen} />
      <Tab.Screen name="Ideas" component={ContentIdeasScreen} />
      <Tab.Screen name="Repost" component={RepostScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: layout.tabBarMargin,
    right: layout.tabBarMargin,
    bottom: layout.tabBarMargin + 8,
    height: layout.tabBarHeight,
    borderRadius: 30,
    backgroundColor: colors.cardAlt,
    borderTopWidth: 0,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingBottom: 0,
    elevation: 12,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },
  tabBarBg: {
    flex: 1,
    borderRadius: 30,
    backgroundColor: colors.cardAlt,
  },
  tabItem: { height: layout.tabBarHeight, justifyContent: 'center' },
});
