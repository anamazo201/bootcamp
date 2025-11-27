import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeList({ navigation }: any) {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Home List</Text>
      <Button title="Open detail id=42" onPress={() => navigation.navigate('HomeDetail', { id: '42' })}/>
    </View>
  );
}
