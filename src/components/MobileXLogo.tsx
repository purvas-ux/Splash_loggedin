import React from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';
import Animated, {
    useAnimatedStyle,
    interpolate,
    SharedValue
} from 'react-native-reanimated';
import { Colors } from '../theme/colors';

interface MobileXLogoProps {
    mobileAnim: SharedValue<number>; // 0 to 1
    xSize?: number;
}

const MobileXLogo: React.FC<MobileXLogoProps> = ({ mobileAnim, xSize = 90 }) => {
    // Strategy:
    // 1. Initially (value 0): 'mobile' text is absolute and visually hidden for layout purposes.
    //    Layout Center = Center of X.
    // 2. Finally (value 1): 'mobile' text is visible. We shift the container RIGHT.
    //    Layout Center = Center of (Text + X).

    // Estimated visual shift needed to re-center the final lockup
    // Text ~140px, X ~90px. 
    // Center change is approx 70px.
    const CENTER_SHIFT = 70;

    const containerStyle = useAnimatedStyle(() => {
        const translateX = interpolate(mobileAnim.value, [0, 1], [0, CENTER_SHIFT]);
        return {
            transform: [{ translateX }]
        };
    });

    const mobileStyle = useAnimatedStyle(() => {
        // "slides out to the left" -> Moves from Right (approx center/behind X) to Left (0)
        // Adjust 80 to make it start overlapping the X
        const translateX = interpolate(mobileAnim.value, [0, 1], [80, 0]);
        const opacity = interpolate(mobileAnim.value, [0, 0.3, 1], [0, 1, 1]);
        return {
            opacity,
            transform: [{ translateX }],
        };
    });

    return (
        <Animated.View style={[styles.container, containerStyle]}>
            <Animated.View style={[styles.mobileContainer, mobileStyle]}>
                <Text style={styles.mobileText}>mobile</Text>
            </Animated.View>
            <View style={styles.xContainer}>
                <Image
                    source={require('../../assets/x_logo.png')}
                    style={{ width: xSize, height: xSize, resizeMode: 'contain' }}
                />
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        // justify content not needed as we shift with transform
    },
    mobileContainer: {
        position: 'absolute',
        right: '100%', // Position to the left of the X
        marginRight: 0,
        height: 80,
        justifyContent: 'center',
        alignItems: 'flex-end',
        width: 300, // Wide wrapper for text
        paddingRight: 10,
    },
    mobileText: {
        color: Colors.white,
        fontSize: 42,
        fontWeight: 'bold',
        letterSpacing: -1,
    },
    xContainer: {
        // X is the static anchor in the immediate flow
    },
});

export default MobileXLogo;
