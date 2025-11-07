import { useTimerStore } from "@/store/store";
import { useState, useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from '@expo/vector-icons/FontAwesome';

export const TasksScreen = ({ onClose }: { onClose: () => void }) => {
    const { tasks, addTask, deleteTask, setCurrentTask, currentTaskId, loadTasks } = useTimerStore();
    const [taskName, setTaskName] = useState('');
    const [taskNote, setTaskNote] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const handleAddTask = async () => {
        if (taskName.trim()) {
            await addTask(taskName.trim(), taskNote.trim() || undefined);
            setTaskName('');
            setTaskNote('');
            setShowAddForm(false);
        }
    };

    const handleDeleteTask = (taskId: string, taskName: string) => {
        Alert.alert(
            'Delete Task',
            `Are you sure you want to delete "${taskName}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => deleteTask(taskId),
                },
            ]
        );
    };

    const handleSelectTask = (taskId: string) => {
        if (currentTaskId === taskId) {
            setCurrentTask(null);
        } else {
            setCurrentTask(taskId);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Tasks</Text>
                <Pressable onPress={onClose} style={styles.closeButton}>
                    <FontAwesome name="times" size={24} color="#6B7280" />
                </Pressable>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {!showAddForm ? (
                    <Pressable
                        onPress={() => setShowAddForm(true)}
                        style={styles.addButton}
                    >
                        <FontAwesome name="plus" size={20} color="#FFFFFF" />
                        <Text style={styles.addButtonText}>Add New Task</Text>
                    </Pressable>
                ) : (
                    <View style={styles.addForm}>
                        <TextInput
                            style={styles.input}
                            placeholder="Task name..."
                            value={taskName}
                            onChangeText={setTaskName}
                            placeholderTextColor="#9CA3AF"
                        />
                        <TextInput
                            style={[styles.input, styles.noteInput]}
                            placeholder="Add a note (optional)..."
                            value={taskNote}
                            onChangeText={setTaskNote}
                            multiline
                            numberOfLines={3}
                            placeholderTextColor="#9CA3AF"
                        />
                        <View style={styles.formActions}>
                            <Pressable
                                onPress={() => {
                                    setShowAddForm(false);
                                    setTaskName('');
                                    setTaskNote('');
                                }}
                                style={styles.cancelButton}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </Pressable>
                            <Pressable
                                onPress={handleAddTask}
                                style={[styles.saveTaskButton, !taskName.trim() && styles.saveTaskButtonDisabled]}
                                disabled={!taskName.trim()}
                            >
                                <Text style={styles.saveTaskButtonText}>Add Task</Text>
                            </Pressable>
                        </View>
                    </View>
                )}

                {tasks.length === 0 ? (
                    <View style={styles.emptyState}>
                        <FontAwesome name="tasks" size={48} color="#D1D5DB" />
                        <Text style={styles.emptyTitle}>No Tasks Yet</Text>
                        <Text style={styles.emptyText}>
                            Create your first task to track what you're working on!
                        </Text>
                    </View>
                ) : (
                    <View style={styles.tasksList}>
                        {tasks.map((task) => (
                            <View
                                key={task.id}
                                style={[
                                    styles.taskCard,
                                    currentTaskId === task.id && styles.taskCardActive,
                                ]}
                            >
                                <Pressable
                                    onPress={() => handleSelectTask(task.id)}
                                    style={styles.taskContent}
                                >
                                    <View style={styles.taskHeader}>
                                        <View style={styles.taskInfo}>
                                            <FontAwesome
                                                name={currentTaskId === task.id ? "check-circle" : "circle-o"}
                                                size={20}
                                                color={currentTaskId === task.id ? "#10B981" : "#9CA3AF"}
                                            />
                                            <Text
                                                style={[
                                                    styles.taskName,
                                                    currentTaskId === task.id && styles.taskNameActive,
                                                ]}
                                            >
                                                {task.name}
                                            </Text>
                                        </View>
                                        <Pressable
                                            onPress={() => handleDeleteTask(task.id, task.name)}
                                            style={styles.deleteButton}
                                        >
                                            <FontAwesome name="trash" size={16} color="#EF4444" />
                                        </Pressable>
                                    </View>
                                    {task.note && (
                                        <Text style={styles.taskNote}>{task.note}</Text>
                                    )}
                                </Pressable>
                            </View>
                        ))}
                    </View>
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
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EF4444',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        marginBottom: 24,
        gap: 8,
        shadowColor: '#EF4444',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    addButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    addForm: {
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        color: '#111827',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 12,
    },
    noteInput: {
        minHeight: 80,
        textAlignVertical: 'top',
    },
    formActions: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 8,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    cancelButtonText: {
        color: '#6B7280',
        fontSize: 16,
        fontWeight: '600',
    },
    saveTaskButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: '#EF4444',
        alignItems: 'center',
    },
    saveTaskButtonDisabled: {
        opacity: 0.5,
    },
    saveTaskButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    tasksList: {
        gap: 12,
    },
    taskCard: {
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 16,
        borderWidth: 2,
        borderColor: '#E5E7EB',
    },
    taskCardActive: {
        borderColor: '#10B981',
        backgroundColor: '#F0FDF4',
    },
    taskContent: {
        flex: 1,
    },
    taskHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    taskInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    taskName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        flex: 1,
    },
    taskNameActive: {
        color: '#10B981',
    },
    taskNote: {
        fontSize: 14,
        color: '#6B7280',
        marginLeft: 32,
        marginTop: 4,
        lineHeight: 20,
    },
    deleteButton: {
        padding: 8,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
        marginTop: 16,
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
        paddingHorizontal: 40,
    },
});

