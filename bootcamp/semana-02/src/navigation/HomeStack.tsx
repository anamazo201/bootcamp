import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeList from '../screens/HomeList';
import HomeDetail from '../screens/HomeDetail';

export type HomeStackParamList = {
  HomeList: undefined;
  HomeDetail: { id: string };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
  return (
    <Stack.Navigator initialRouteName="HomeList">
      <Stack.Screen name="HomeList" component={HomeList} />
      <Stack.Screen name="HomeDetail" component={HomeDetail} />
    </Stack.Navigator>
  );
}
