import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MobileLayout } from '../components/MobileLayout';

export default function HomeScreen() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [incidents, setIncidents] = useState([
    {
      id: 1,
      type: 'Meltdown',
      severity: 'High',
      duration: '15 min',
      trigger: 'Loud noises',
      date: '2025-10-15',
      time: '14:30',
      notes: 'Fire alarm went off during lunch',
    },
    {
      id: 2,
      type: 'Sensory Overload',
      severity: 'Medium',
      duration: '8 min',
      trigger: 'Bright lights',
      date: '2025-10-14',
      time: '10:15',
      notes: 'Shopping mall fluorescent lighting',
    },
    {
      id: 3,
      type: 'Anxiety',
      severity: 'Low',
      duration: '5 min',
      trigger: 'Schedule change',
      date: '2025-10-13',
      time: '16:45',
      notes: 'Unexpected visitor',
    },
  ]);

  const [formData, setFormData] = useState({
    type: '',
    severity: '',
    duration: '',
    trigger: '',
    notes: '',
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'High':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <MobileLayout>
      <ScrollView contentContainerStyle={{ padding: 16 }} className="space-y-4">
        <View className="flex flex-row gap-3">
          <View className="flex-1 bg-stone-50 rounded-xl p-4 shadow-sm border border-stone-200">
            <Text className="text-2xl font-bold text-gray-900">{incidents.length}</Text>
            <Text className="text-xs text-gray-600 mt-1">This Week</Text>
          </View>
          <View className="flex-1 bg-stone-50 rounded-xl p-4 shadow-sm border border-stone-200">
            <Text className="text-2xl font-bold text-gray-900">6.2</Text>
            <Text className="text-xs text-gray-600 mt-1">Avg Duration</Text>
          </View>
          <View className="flex-1 bg-stone-50 rounded-xl p-4 shadow-sm border border-stone-200">
            <Text className="text-2xl font-bold text-emerald-700">12%</Text>
            <Text className="text-xs text-gray-600 mt-1">vs Last Week</Text>
          </View>
        </View>

        <LinearGradient
          colors={["#047857", "#065f46"]}
          start={{ x: 0.2, y: 0.1 }}
          end={{ x: 1, y: 1 }}
          className={`${isExpanded ? 'p-6' : 'p-4'} rounded-xl shadow-lg overflow-hidden`}
          style={{ maxHeight: isExpanded ? 2000 : 70 }}
        >
          {!isExpanded && (
            <Pressable
              onPress={() => setIsExpanded(true)}
              className="w-full bg-stone-50 text-emerald-800 rounded-lg py-3 px-4 font-semibold flex flex-row items-center justify-center gap-2 active:bg-stone-100"
            >
              <Plus size={20} className="mr-2" color="#065f46" />
              <Text className="text-emerald-800 font-semibold">Log New Incident</Text>
            </Pressable>
          )}

          {isExpanded && (
            <View className="space-y-4">
              <View className="flex flex-row items-center justify-between mb-4">
                <Text className="text-xl font-bold text-stone-50">Log Incident</Text>
                <Pressable
                  onPress={() => {
                    setIsExpanded(false);
                    setFormData({ type: '', severity: '', duration: '', trigger: '', notes: '' });
                  }}
                >
                  <Text className="text-stone-50">Close</Text>
                </Pressable>
              </View>

              {/* Form fields would be implemented with RN inputs in follow-up */}
            </View>
          )}
        </LinearGradient>

        <View className="space-y-2">
          {incidents.map((incident) => (
            <View key={incident.id} className="bg-stone-50 rounded-xl p-4 shadow-sm border border-stone-200">
              <View className="flex flex-row items-center justify-between">
                <View>
                  <Text className="font-semibold text-gray-900">{incident.type}</Text>
                  <Text className="text-xs text-gray-600">{incident.date} • {incident.time}</Text>
                </View>
                <Text className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(incident.severity)}`}>
                  {incident.severity}
                </Text>
              </View>
              <View className="mt-2">
                <Text className="text-sm text-gray-700">Trigger: {incident.trigger}</Text>
                <Text className="text-xs text-gray-500 mt-1">{incident.notes}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </MobileLayout>
  );
}
