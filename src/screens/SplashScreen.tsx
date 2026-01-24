import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LottieView from 'lottie-react-native';
import { ContentfulService } from '../services/ContentfulService';
import { Colors } from '../theme/colors';

interface SplashScreenProps {
    onComplete?: () => void;
    variant?: 'DTC' | 'Walmart';
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, variant = 'DTC' }) => {
    const backgroundColor = variant === 'DTC' ? Colors.dtcBackground : Colors.walmartBackground;
    const [animationSource, setAnimationSource] = React.useState<any>(null);

    React.useEffect(() => {
        const loadAnimation = async () => {
            // Fallback to local if fetch fails or while loading if we wanted instant start, 
            // but here we wait for fetch as per requirement.
            const animation = await ContentfulService.fetchSplashAnimation();
            if (animation) {
                setAnimationSource(animation);
            } else {
                console.error("Failed to fetch animation from Contentful");
            }
        };
        loadAnimation();
    }, []);

    if (!animationSource) {
        return (
            <View style={[styles.container, { backgroundColor }]}>
                <StatusBar barStyle="light-content" backgroundColor={backgroundColor} />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor }]}>
            <StatusBar barStyle="light-content" backgroundColor={backgroundColor} />
            <LottieView
                source={animationSource}
                autoPlay
                loop={false}
                resizeMode="contain"
                style={styles.lottie}
                onAnimationFinish={onComplete}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    lottie: {
        width: '100%',
        height: '100%',
    },
});

export default SplashScreen;
