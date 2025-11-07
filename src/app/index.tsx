
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PomodoroTimer } from '../components/PomodoroTimer';
import { CompletionAnimation } from '../components/CompletionAnimation';
import { SettingsScreen } from '../components/SettingsScreen';
import { StatisticsScreen } from '../components/StatisticsScreen';
import { TasksScreen } from '../components/TasksScreen';
import { HomeNavigationBar } from '@/components/specific/HomeNavigationBar';
import { useTimerStore } from '@/store/store';

export default function App() {
    const { loadInitialData, completedSessions } = useTimerStore();
    const [showSettings, setShowSettings] = useState(false);
    const [showStatistics, setShowStatistics] = useState(false);
    const [showTasks, setShowTasks] = useState(false);

    useEffect(() => {
        loadInitialData();
    }, [loadInitialData]);

    if (showSettings) {
        return <SettingsScreen onClose={() => setShowSettings(false)} />;
    }

    if (showStatistics) {
        return <StatisticsScreen onClose={() => setShowStatistics(false)} />;
    }

    if (showTasks) {
        return <TasksScreen onClose={() => setShowTasks(false)} />;
    }

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <HomeNavigationBar 
                    onSettingsPress={() => setShowSettings(true)}
                    onStatsPress={() => setShowStatistics(true)}
                    onTasksPress={() => setShowTasks(true)}
                    completedSessions={completedSessions}
                />
                <View style={styles.content}>
                    <PomodoroTimer />
                </View>
                <CompletionAnimation />
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
});

