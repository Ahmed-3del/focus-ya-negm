import { useTimerStore } from "@/store/store";
import LottieView from "lottie-react-native";
import { useRef } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { TimerComponent } from "./TimerComponent";
export const ProgressShow = () => {
    const animationRef = useRef<LottieView>(null);
    const time = useTimerStore((state) => state.time);
    const mode = useTimerStore((state) => state.mode);
    const completedSessions = useTimerStore((state) => state.completedSessions);
    // const incrementCompletedSessions = useTimerStore((state) => state.incrementCompletedSessions);
    const POMODORO_DURATION = 1 * 60;

    const progress = 1 - (time / POMODORO_DURATION);
    console.log(progress, "progress")
    if (mode !== 'pomodoro') {
        return null;
    }
    // useEffect(() => {
    //     if (progress === 1 && animationRef.current) {
    //         incrementCompletedSessions();
    //     }
    // }, [progress]);

    return (
        <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 20 }}>

            <View className="w-full flex flex-col justify-center items-center gap-6  h-full" >
                {
                    progress < 100 ? <LottieView
                        ref={animationRef}
                        progress={progress}
                        source={require('../../assets/animations/Little Chicken.json')}
                        style={{ width: 300, height: 300 }}
                        loop={false}
                        autoPlay={false}
                    />
                        : <LottieView
                            ref={animationRef}
                            progress={progress}
                            source={require('../../assets/animations/Little Chicken.json')}
                            style={{ width: 300, height: 300 }}
                            loop={false}
                            autoPlay={false}
                        />
                }
                <TimerComponent />

            </View>


            {/* <View className="w-full flex flex-col justify-center items-center gap-6">
                <Text style={styles.completedSessionsText}>Completed Sessions: {completedSessions}</Text>
                <Text style={styles.progressText}>{Math.floor(progress * 100)}%</Text>
            </View> */}
        </SafeAreaView>


    );
}
