import React from 'react';
import { View, Text } from 'react-native';
import { MobileLayout } from '../../components/MobileLayout';

export default function CalendarScreen() {
  return (
    <MobileLayout title="Calendar" subtitle="View incidents by date">
      <View className="p-4">
        <Text className="text-gray-600">Calendar view to be ported.</Text>
      </View>
    </MobileLayout>
  );
}

