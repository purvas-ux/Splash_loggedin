import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import Animated, {
    useSharedValue,
    withTiming,
    withDelay,
    withSequence,
    useAnimatedStyle,
    interpolate,
    Easing,
    runOnJS,
    SharedValue
} from 'react-native-reanimated';
import { Colors } from '../theme/colors';
import MobileXLogo from '../components/MobileXLogo';

interface SplashScreenProps {
    onComplete?: () => void;
    variant?: 'DTC' | 'Walmart';
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, variant = 'DTC' }) => {
    // 3. Upward Trail Animation
    const logoScale = useSharedValue(50); // Re-added
    const mobileAnim = useSharedValue(0);   // Re-added

    const logoY = useSharedValue(0);
    const trail1Y = useSharedValue(0);
    const trail2Y = useSharedValue(0);
    const trailOpacity = useSharedValue(0);

    const backgroundColor = variant === 'DTC' ? Colors.dtcBackground : Colors.walmartBackground; // Re-added

    const renderTrail = (yValue: SharedValue<number>, opacityScale: number) => {
        const animatedStyle = useAnimatedStyle(() => ({
            transform: [
                { scale: logoScale.value }, // Match main scale
                { translateY: yValue.value }
            ],
            opacity: trailOpacity.value * opacityScale,
            position: 'absolute',
            zIndex: 5, // Behind main logo (10)
        }));
        return (
            <Animated.View style={[styles.logoWrapper, animatedStyle]}>
                <MobileXLogo mobileAnim={mobileAnim} />
            </Animated.View>
        );
    };

    useEffect(() => {
        // 1. Zoom Out (0s - 1.5s)
        logoScale.value = withTiming(1, {
            duration: 1500,
            easing: Easing.out(Easing.cubic)
        });

        // 2. Separation (1.6s - 2.4s)
        mobileAnim.value = withDelay(1600, withTiming(1, {
            duration: 800,
            easing: Easing.out(Easing.quad)
        }));

        // 3. Upward Trail (2.6s+)
        // Main Logo moves up
        const UP_DISTANCE = -200;
        const UP_DURATION = 1000;
        const START_DELAY = 2800;

        logoY.value = withDelay(START_DELAY, withTiming(UP_DISTANCE, {
            duration: UP_DURATION,
            easing: Easing.inOut(Easing.cubic)
        }, (finished) => {
            if (finished && onComplete) {
                runOnJS(onComplete)();
            }
        }));

        // Trails follow with slight delays
        trailOpacity.value = withDelay(START_DELAY, withSequence(
            withTiming(0.4, { duration: 200 }), // Appear quickly
            withDelay(UP_DURATION - 400, withTiming(0, { duration: 300 })) // Fade out at end
        ));

        trail1Y.value = withDelay(START_DELAY + 50, withTiming(UP_DISTANCE, {
            duration: UP_DURATION,
            easing: Easing.inOut(Easing.cubic)
        }));

        trail2Y.value = withDelay(START_DELAY + 100, withTiming(UP_DISTANCE, {
            duration: UP_DURATION,
            easing: Easing.inOut(Easing.cubic)
        }));

    }, []);

    const logoContainerStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { scale: logoScale.value },
                { translateY: logoY.value }, // Apply upward move
            ],
            zIndex: 10,
        };
    });

    return (
        <View style={[styles.container, { backgroundColor }]}>
            <StatusBar barStyle="light-content" backgroundColor={backgroundColor} />

            {/* Trail Layers */}
            {renderTrail(trail1Y, 0.6)}
            {renderTrail(trail2Y, 0.3)}

            {/* Main Logo Layer */}
            <Animated.View style={[styles.logoWrapper, logoContainerStyle]}>
                <MobileXLogo mobileAnim={mobileAnim} />
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoWrapper: {
        zIndex: 10,
    },
});

export default SplashScreen;
