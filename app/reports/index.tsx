import React from 'react';
import { View, Text } from 'react-native';
import { MobileLayout } from '../../components/MobileLayout';

export default function ReportsScreen() {
  return (
    <MobileLayout title="Reports" subtitle="Insights and summaries">
      <View className="p-4">
        <Text className="text-gray-600">Reports to be ported.</Text>
      </View>
    </MobileLayout>
  );
}

