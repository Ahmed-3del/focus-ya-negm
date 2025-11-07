import { useTimerStore } from "@/store/store";
import { useState, useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from '@expo/vector-icons/FontAwesome';

export const SettingsScreen = ({ onClose }: { onClose: () => void }) => {
    const { pomodoroTime, shortBreakTime, longBreakTime, updateTimerSettings } = useTimerStore();
    
    const [pomodoroMinutes, setPomodoroMinutes] = useState(Math.floor(pomodoroTime / 60).toString());
    const [shortBreakMinutes, setShortBreakMinutes] = useState(Math.floor(shortBreakTime / 60).toString());
    const [longBreakMinutes, setLongBreakMinutes] = useState(Math.floor(longBreakTime / 60).toString());

    const handleSave = async () => {
        const pomodoro = parseInt(pomodoroMinutes) || 25;
        const shortBreak = parseInt(shortBreakMinutes) || 5;
        const longBreak = parseInt(longBreakMinutes) || 15;

        // Validate: ensure values are between 1 and 60 minutes
        const validPomodoro = Math.max(1, Math.min(60, pomodoro));
        const validShortBreak = Math.max(1, Math.min(60, shortBreak));
        const validLongBreak = Math.max(1, Math.min(60, longBreak));

        await updateTimerSettings(
            validPomodoro * 60,
            validShortBreak * 60,
            validLongBreak * 60
        );
        onClose();
    };

    const TimeInput = ({ 
        label, 
        value, 
        onChange, 
        icon 
    }: { 
        label: string; 
        value: string; 
        onChange: (value: string) => void;
        icon: string;
    }) => {
        const handleIncrement = () => {
            const num = parseInt(value) || 0;
            if (num < 60) {
                onChange((num + 1).toString());
            }
        };

        const handleDecrement = () => {
            const num = parseInt(value) || 1;
            if (num > 1) {
                onChange((num - 1).toString());
            }
        };

        return (
            <View style={styles.timeInputContainer}>
                <View style={styles.timeInputHeader}>
                    <FontAwesome name={icon as any} size={20} color="#6B7280" />
                    <Text style={styles.timeInputLabel}>{label}</Text>
                </View>
                <View style={styles.timeInputRow}>
                    <Pressable
                        onPress={handleDecrement}
                        style={styles.timeButton}
                    >
                        <FontAwesome name="minus" size={16} color="#6B7280" />
                    </Pressable>
                    <TextInput
                        style={styles.timeInput}
                        value={value}
                        onChangeText={onChange}
                        keyboardType="numeric"
                        selectTextOnFocus
                    />
                    <Text style={styles.timeUnit}>min</Text>
                    <Pressable
                        onPress={handleIncrement}
                        style={styles.timeButton}
                    >
                        <FontAwesome name="plus" size={16} color="#6B7280" />
                    </Pressable>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Timer Settings</Text>
                <Pressable onPress={onClose} style={styles.closeButton}>
                    <FontAwesome name="times" size={24} color="#6B7280" />
                </Pressable>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <TimeInput
                    label="Pomodoro Duration"
                    value={pomodoroMinutes}
                    onChange={setPomodoroMinutes}
                    icon="clock-o"
                />
                <TimeInput
                    label="Short Break Duration"
                    value={shortBreakMinutes}
                    onChange={setShortBreakMinutes}
                    icon="coffee"
                />
                <TimeInput
                    label="Long Break Duration"
                    value={longBreakMinutes}
                    onChange={setLongBreakMinutes}
                    icon="bed"
                />

                <View style={styles.infoBox}>
                    <FontAwesome name="info-circle" size={16} color="#3B82F6" />
                    <Text style={styles.infoText}>
                        Timer durations can be set between 1 and 60 minutes. Changes will be saved automatically.
                    </Text>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <Pressable
                    onPress={handleSave}
                    style={styles.saveButton}
                >
                    <Text style={styles.saveButtonText}>Save Settings</Text>
                </Pressable>
            </View>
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
    timeInputContainer: {
        backgroundColor: '#F9FAFB',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    timeInputHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    timeInputLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
    },
    timeInputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
    },
    timeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
    },
    timeInput: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#111827',
        textAlign: 'center',
        minWidth: 60,
        paddingHorizontal: 8,
    },
    timeUnit: {
        fontSize: 18,
        color: '#6B7280',
        fontWeight: '500',
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#EFF6FF',
        borderRadius: 12,
        padding: 16,
        gap: 12,
        marginTop: 8,
    },
    infoText: {
        flex: 1,
        fontSize: 14,
        color: '#1E40AF',
        lineHeight: 20,
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    saveButton: {
        backgroundColor: '#EF4444',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#EF4444',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
});

