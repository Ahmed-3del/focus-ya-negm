// app/details.tsx
import { View, Text } from 'react-native';
import { useNavigation } from 'expo-router';

export default function DetailsScreen() {
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 24 }}>This is the Details Screen</Text>
        </View>
    );
}