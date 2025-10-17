import React from 'react';
import { View, Text } from 'react-native';
import { MobileLayout } from '../../components/MobileLayout';

export default function SettingsScreen() {
  return (
    <MobileLayout title="Settings" subtitle="App preferences">
      <View className="p-4">
        <Text className="text-gray-600">Settings to be ported.</Text>
      </View>
    </MobileLayout>
  );
}

