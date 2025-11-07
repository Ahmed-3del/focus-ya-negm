import { useTimerStore } from "@/store/store";
import { StyleSheet, Text, View, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import LottieView from "lottie-react-native";

export const StatisticsScreen = ({ onClose }: { onClose: () => void }) => {
    const { completedSessions } = useTimerStore();

    const getStatsCards = () => {
        const pomodorosToday = completedSessions; // Simplified - in real app, track by date
        const totalMinutes = completedSessions * 25; // Assuming 25 min pomodoros
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;

        return [
            {
                title: 'Total Sessions',
                value: completedSessions.toString(),
                icon: 'check-circle',
                color: '#EF4444',
                subtitle: 'Pomodoros completed',
            },
            {
                title: 'Focus Time',
                value: hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`,
                icon: 'clock-o',
                color: '#10B981',
                subtitle: 'Total focused time',
            },
            {
                title: 'Today',
                value: pomodorosToday.toString(),
                icon: 'calendar',
                color: '#3B82F6',
                subtitle: 'Sessions today',
            },
        ];
    };

    const stats = getStatsCards();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Statistics</Text>
                <Pressable onPress={onClose} style={styles.closeButton}>
                    <FontAwesome name="times" size={24} color="#6B7280" />
                </Pressable>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {completedSessions === 0 ? (
                    <View style={styles.emptyState}>
                        <LottieView
                            source={require('../../assets/animations/Little Chicken.json')}
                            style={styles.emptyAnimation}
                            autoPlay
                            loop
                        />
                        <Text style={styles.emptyTitle}>No Sessions Yet</Text>
                        <Text style={styles.emptyText}>
                            Complete your first Pomodoro session to see your statistics here!
                        </Text>
                    </View>
                ) : (
                    <>
                        <View style={styles.statsGrid}>
                            {stats.map((stat, index) => (
                                <View key={index} style={styles.statCard}>
                                    <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}15` }]}>
                                        <FontAwesome name={stat.icon as any} size={24} color={stat.color} />
                                    </View>
                                    <Text style={styles.statValue}>{stat.value}</Text>
                                    <Text style={styles.statTitle}>{stat.title}</Text>
                                    <Text style={styles.statSubtitle}>{stat.subtitle}</Text>
                                </View>
                            ))}
                        </View>

                        <View style={styles.achievementSection}>
                            <Text style={styles.sectionTitle}>Achievements</Text>
                            <View style={styles.achievementCard}>
                                <LottieView
                                    source={require('../../assets/animations/Chicken.json')}
                                    style={styles.achievementAnimation}
                                    autoPlay
                                    loop
                                />
                                <View style={styles.achievementContent}>
                                    <Text style={styles.achievementTitle}>
                                        {completedSessions >= 10 ? '🎉 Master Focuser!' : 'Keep Going!'}
                                    </Text>
                                    <Text style={styles.achievementText}>
                                        {completedSessions >= 10
                                            ? 'You\'ve completed 10+ sessions! Amazing work!'
                                            : `Complete ${10 - completedSessions} more sessions to unlock your first achievement!`}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
    },
    closeButton: {
        padding: 8,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        marginBottom: 32,
    },
    statCard: {
        flex: 1,
        minWidth: '45%',
        backgroundColor: '#F9FAFB',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    statIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    statValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    statTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 4,
    },
    statSubtitle: {
        fontSize: 12,
        color: '#6B7280',
        textAlign: 'center',
    },
    achievementSection: {
        marginTop: 8,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 16,
    },
    achievementCard: {
        backgroundColor: '#FEF3C7',
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FDE68A',
    },
    achievementAnimation: {
        width: 80,
        height: 80,
        marginRight: 16,
    },
    achievementContent: {
        flex: 1,
    },
    achievementTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#92400E',
        marginBottom: 8,
    },
    achievementText: {
        fontSize: 14,
        color: '#78350F',
        lineHeight: 20,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyAnimation: {
        width: 200,
        height: 200,
        marginBottom: 24,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 12,
    },
    emptyText: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 20,
    },
});

