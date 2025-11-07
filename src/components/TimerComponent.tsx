

import { useTimerStore } from "@/store/store";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
interface TimerComponentProps {
    initialTime: number;
}

type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

export const TimerComponent = () => {
    const { time, isActive, decrementTime, incrementCompletedSessions, loadInitialSessions, completedSessions, resetTimer, startTimer, pauseTimer, switchMode, mode } = useTimerStore();
    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | undefined = undefined;
        const handleTimerFinish = async () => {
            if (time === 0) {
                console.log("Timer finished!");
                await incrementCompletedSessions();
                resetTimer(1 * 60);
            }
        };

        if (isActive && time > 0) {
            interval = setInterval(() => {
                decrementTime();
            }, 1000);
        } else if (!isActive || time === 0) {
            clearInterval(interval);
            handleTimerFinish();
        }

        return () => clearInterval(interval);
    }, [decrementTime, incrementCompletedSessions, isActive, resetTimer, time]);
    useEffect(() => {
        loadInitialSessions();
    }, []);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }


    if (isActive) {
        return (
            <View className="w-full flex flex-col justify-center items-center gap-4">
                <Text style={styles.timerText}>{formatTime(time)}</Text>
                <Pressable onPress={pauseTimer} className="p-2 px-4 border border-0.5 border-gray-300 rounded-lg flex  items-center justify-center" >
                    <Text style={styles.timerText} className="text-pretty text-center leading-tight">Pause</Text>
                </Pressable>
            </View>
        );
    }
    return (
        <View className="w-full flex flex-col justify-center items-center gap-4">

            <View className="">
                <Pressable onPress={startTimer} className="p-2 px-4 border border-0.5 border-gray-300 rounded-lg flex  items-center justify-center" >
                    <Text style={styles.timerText} className="text-pretty text-center leading-tight">Start</Text>
                </Pressable>
            </View>


            {/* <Text style={styles.timerText}>{formatTime(time)}</Text> */}
            {/* <Text>
                 mode:{}
            </Text> */}
        </View>
    );
}

const styles = StyleSheet.create({

    timerText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        fontFamily: 'Helvetica',
        width: 100,
        alignContent: 'center',
        textAlign: 'center',
        justifyContent: 'center',
        letterSpacing: 2,
    },
});