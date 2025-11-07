import { useTimerStore } from "@/store/store";
import LottieView from "lottie-react-native";
import { useEffect, useRef } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export const CompletionAnimation = () => {
    const animationRef = useRef<LottieView>(null);
    const { showCompletionAnimation, setShowCompletionAnimation, mode, switchMode, resetTimer } = useTimerStore();

    useEffect(() => {
        if (showCompletionAnimation && animationRef.current) {
            animationRef.current.play();
        }
    }, [showCompletionAnimation]);

    const handleClose = () => {
        setShowCompletionAnimation(false);
        if (mode === 'pomodoro') {
            // Auto switch to short break after pomodoro
            switchMode('shortBreak');
        } else {
            // Auto switch back to pomodoro after break
            switchMode('pomodoro');
        }
        resetTimer();
    };

    const getCompletionMessage = () => {
        if (mode === 'pomodoro') {
            return {
                title: 'Great Job! 🎉',
                message: 'Pomodoro session completed!',
                buttonText: 'Take a Break',
            };
        } else if (mode === 'shortBreak') {
            return {
                title: 'Break Complete! ☕',
                message: 'Ready to focus again?',
                buttonText: 'Start Focus',
            };
        } else {
            return {
                title: 'Long Break Done! 🌴',
                message: 'You\'re refreshed and ready!',
                buttonText: 'Start Focus',
            };
        }
    };

    const completionInfo = getCompletionMessage();

    return (
        <Modal
            visible={showCompletionAnimation}
            transparent={true}
            animationType="fade"
            onRequestClose={handleClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <LottieView
                        ref={animationRef}
                        source={require('../../assets/animations/Hatch.json')}
                        style={styles.animation}
                        loop={false}
                        autoPlay={false}
                    />
                    <Text style={styles.title}>{completionInfo.title}</Text>
                    <Text style={styles.message}>{completionInfo.message}</Text>
                    <Pressable
                        onPress={handleClose}
                        style={styles.button}
                    >
                        <Text style={styles.buttonText}>{completionInfo.buttonText}</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        justifyContent: 'center',
        width: '85%',
        maxWidth: 400,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    animation: {
        width: 200,
        height: 200,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 12,
        textAlign: 'center',
    },
    message: {
        fontSize: 16,
        color: '#6B7280',
        marginBottom: 24,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#EF4444',
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 12,
        minWidth: 180,
        alignItems: 'center',
        shadowColor: '#EF4444',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
});

