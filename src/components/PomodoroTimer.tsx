import { useTimerStore } from "@/store/store";
import { useEffect, useRef } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import FontAwesome from '@expo/vector-icons/FontAwesome';

export const PomodoroTimer = () => {
    const { 
        time, 
        isActive, 
        mode, 
        startTimer, 
        pauseTimer, 
        resetTimer, 
        decrementTime,
        switchMode,
        getCurrentModeTime,
        adjustTime,
        getCurrentTask,
    } = useTimerStore();

    const progress = useSharedValue(0);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const currentTask = getCurrentTask();

    const totalTime = getCurrentModeTime();
    const currentProgress = 1 - (time / totalTime);

    useEffect(() => {
        progress.value = withTiming(currentProgress, { duration: 300 });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentProgress]);

    useEffect(() => {
        if (isActive && time > 0) {
            intervalRef.current = setInterval(() => {
                decrementTime();
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isActive, time, decrementTime]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const ringStyle = useAnimatedStyle(() => {
        const progressValue = progress.value;
        return {
            transform: [{ scale: 0.8 + (progressValue * 0.2) }],
        };
    });

    const getModeColor = () => {
        if (mode === 'pomodoro') return '#EF4444'; // red
        if (mode === 'shortBreak') return '#10B981'; // green
        return '#3B82F6'; // blue
    };

    const getModeLabel = () => {
        if (mode === 'pomodoro') return 'Focus Time';
        if (mode === 'shortBreak') return 'Short Break';
        return 'Long Break';
    };

    return (
        <View style={styles.container}>
            {currentTask && (
                <View style={styles.currentTaskContainer}>
                    <FontAwesome name="check-circle" size={16} color="#10B981" />
                    <Text style={styles.currentTaskText} numberOfLines={1}>
                        {currentTask.name}
                    </Text>
                </View>
            )}

            <View style={styles.timerContainer}>
                <Animated.View style={[styles.progressRing, { borderColor: getModeColor() }, ringStyle]}>
                    <View style={[styles.progressFill, { 
                        backgroundColor: getModeColor(),
                        opacity: currentProgress * 0.2,
                    }]} />
                    <View style={styles.timerContent}>
                        <Text style={[styles.modeLabel, { color: getModeColor() }]}>
                            {getModeLabel()}
                        </Text>
                        <View style={styles.timeControls}>
                            <Pressable
                                onPress={() => adjustTime(-60)}
                                style={styles.timeAdjustButton}
                                disabled={isActive}
                            >
                                <FontAwesome name="minus" size={16} color={isActive ? "#D1D5DB" : "#6B7280"} />
                            </Pressable>
                            <Text style={styles.timerText}>{formatTime(time)}</Text>
                            <Pressable
                                onPress={() => adjustTime(60)}
                                style={styles.timeAdjustButton}
                                disabled={isActive}
                            >
                                <FontAwesome name="plus" size={16} color={isActive ? "#D1D5DB" : "#6B7280"} />
                            </Pressable>
                        </View>
                        <View style={styles.progressBarContainer}>
                            <View style={[styles.progressBar, { 
                                width: `${currentProgress * 100}%`,
                                backgroundColor: getModeColor(),
                            }]} />
                        </View>
                    </View>
                </Animated.View>
            </View>

            <View style={styles.controlsContainer}>
                <Pressable
                    onPress={isActive ? pauseTimer : startTimer}
                    style={[styles.controlButton, styles.primaryButton, { backgroundColor: getModeColor() }]}
                >
                    <Text style={styles.controlButtonText}>
                        {isActive ? 'Pause' : 'Start'}
                    </Text>
                </Pressable>
                <Pressable
                    onPress={resetTimer}
                    style={[styles.controlButton, styles.secondaryButton]}
                >
                    <Text style={[styles.controlButtonText, { color: '#6B7280' }]}>
                        Reset
                    </Text>
                </Pressable>
            </View>

            <View style={styles.modeSelector}>
                <Pressable
                    onPress={() => switchMode('pomodoro')}
                    style={[
                        styles.modeButton,
                        mode === 'pomodoro' && [styles.modeButtonActive, { backgroundColor: '#EF4444' }]
                    ]}
                >
                    <Text style={[
                        styles.modeButtonText,
                        mode === 'pomodoro' && styles.modeButtonTextActive
                    ]}>
                        Pomodoro
                    </Text>
                </Pressable>
                <Pressable
                    onPress={() => switchMode('shortBreak')}
                    style={[
                        styles.modeButton,
                        mode === 'shortBreak' && [styles.modeButtonActive, { backgroundColor: '#10B981' }]
                    ]}
                >
                    <Text style={[
                        styles.modeButtonText,
                        mode === 'shortBreak' && styles.modeButtonTextActive
                    ]}>
                        Short Break
                    </Text>
                </Pressable>
                <Pressable
                    onPress={() => switchMode('longBreak')}
                    style={[
                        styles.modeButton,
                        mode === 'longBreak' && [styles.modeButtonActive, { backgroundColor: '#3B82F6' }]
                    ]}
                >
                    <Text style={[
                        styles.modeButtonText,
                        mode === 'longBreak' && styles.modeButtonTextActive
                    ]}>
                        Long Break
                    </Text>
                </Pressable>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        padding: 20,
    },
    currentTaskContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#10B981',
        maxWidth: '90%',
    },
    currentTaskText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#10B981',
        flex: 1,
    },
    timerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
    },
    progressRing: {
        width: 280,
        height: 280,
        borderRadius: 140,
        borderWidth: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F9FAFB',
        position: 'relative',
    },
    progressFill: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: 140,
    },
    timerContent: {
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
    },
    modeLabel: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    timeControls: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        marginBottom: 8,
    },
    timeAdjustButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    timerText: {
        fontSize: 56,
        fontWeight: 'bold',
        color: '#111827',
        fontFamily: 'Helvetica',
        letterSpacing: 2,
        minWidth: 140,
        textAlign: 'center',
    },
    progressBarContainer: {
        width: 120,
        height: 4,
        backgroundColor: '#E5E7EB',
        borderRadius: 2,
        marginTop: 8,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        borderRadius: 2,
    },
    controlsContainer: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 32,
    },
    controlButton: {
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 12,
        minWidth: 120,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButton: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    secondaryButton: {
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    controlButtonText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    modeSelector: {
        flexDirection: 'row',
        gap: 12,
        backgroundColor: '#F9FAFB',
        padding: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    modeButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    modeButtonActive: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    modeButtonText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#6B7280',
    },
    modeButtonTextActive: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
});
