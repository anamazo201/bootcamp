import React from 'react';
import { View, Text } from 'react-native';
export default function ProfileScreen({ route }: any) {
  const userId = route.params?.userId;
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Profile of user: {userId}</Text>
    </View>
  );
}
