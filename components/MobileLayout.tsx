import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { Calendar, TrendingUp, ChevronRight } from 'lucide-react-native';

type Props = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
};

const NAV_ROUTES = ['/', '/calendar', '/reports', '/settings'];

export function MobileLayout({ children, title = 'Behavior Tracker', subtitle = 'Understanding patterns together' }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  const go = (path: string) => {
    if (pathname !== path) router.push(path as any);
  };

  return (
    <View className="flex-1 bg-stone-100 pb-20">
      <View className="bg-stone-50 pt-3 pb-2 px-6">
        <View className="flex flex-row justify-between items-center">
          <Text className="font-semibold">9:41</Text>
          <View className="flex flex-row items-center gap-1">
            <View className="w-4 h-3 border border-black rounded-sm relative" />
          </View>
        </View>
      </View>

      <View className="bg-stone-50 border-b border-stone-200 px-6 py-4">
        <Text className="text-2xl font-bold text-gray-900">{title}</Text>
        <Text className="text-sm text-gray-600 mt-1">{subtitle}</Text>
      </View>

      <View style={{ flex: 1 }}>{children}</View>

      <View className="absolute bottom-0 left-0 right-0 bg-stone-50 border-t border-stone-200 z-50">
        <View className="flex flex-row justify-between px-4 py-2">
          <Pressable onPress={() => go('/')} className="items-center justify-center py-2 flex-1">
            <TrendingUp size={24} color={pathname === '/' ? '#047857' : '#9CA3AF'} />
            <Text className={`text-xs ${pathname === '/' ? 'font-medium text-emerald-700' : 'text-gray-400'}`}>Home</Text>
          </Pressable>
          <Pressable onPress={() => go('/calendar')} className="items-center justify-center py-2 flex-1">
            <Calendar size={24} color={pathname === '/calendar' ? '#047857' : '#9CA3AF'} />
            <Text className={`text-xs ${pathname === '/calendar' ? 'font-medium text-emerald-700' : 'text-gray-400'}`}>Calendar</Text>
          </Pressable>
          <Pressable onPress={() => go('/reports')} className="items-center justify-center py-2 flex-1">
            <TrendingUp size={24} color={pathname === '/reports' ? '#047857' : '#9CA3AF'} />
            <Text className={`text-xs ${pathname === '/reports' ? 'font-medium text-emerald-700' : 'text-gray-400'}`}>Insights</Text>
          </Pressable>
          <Pressable onPress={() => go('/settings')} className="items-center justify-center py-2 flex-1">
            <ChevronRight size={24} color={pathname === '/settings' ? '#047857' : '#9CA3AF'} />
            <Text className={`text-xs ${pathname === '/settings' ? 'font-medium text-emerald-700' : 'text-gray-400'}`}>More</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
