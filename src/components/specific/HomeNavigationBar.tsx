import { Animated, Pressable, SafeAreaView, Text, View } from 'react-native';
import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';

interface HomeNavigationBarProps {
    onSettingsPress: () => void;
    onStatsPress: () => void;
    onTasksPress: () => void;
    completedSessions: number;
}

export const HomeNavigationBar = ({ onSettingsPress, onStatsPress, onTasksPress, completedSessions }: HomeNavigationBarProps) => {
    return (
        <SafeAreaView className="w-full px-4 py-2">
            <Animated.View className="w-full py-4 gap-4 flex flex-row justify-between items-center">
                <View className="flex-1">
                    <Text className="text-2xl font-bold text-gray-900">
                        Focus ya negm
                    </Text>
                    {completedSessions > 0 && (
                        <Text className="text-sm text-gray-500 mt-1">
                            {completedSessions} session{completedSessions !== 1 ? 's' : ''} completed
                        </Text>
                    )}
                </View>
                <View className="flex flex-row gap-3">
                    <Pressable 
                        onPress={onTasksPress}
                        className="p-3 border border-gray-300 rounded-lg flex items-center justify-center bg-white"
                    >
                        <FontAwesome name="tasks" size={20} color="#6B7280" />
                    </Pressable>
                    <Pressable 
                        onPress={onStatsPress}
                        className="p-3 border border-gray-300 rounded-lg flex items-center justify-center bg-white"
                    >
                        <FontAwesome name="bar-chart" size={20} color="#6B7280" />
                    </Pressable>
                    <Pressable 
                        onPress={onSettingsPress}
                        className="p-3 border border-gray-300 rounded-lg flex items-center justify-center bg-white"
                    >
                        <FontAwesome name="cog" size={20} color="#6B7280" />
                    </Pressable>
                </View>
            </Animated.View>
        </SafeAreaView>
    );
};
