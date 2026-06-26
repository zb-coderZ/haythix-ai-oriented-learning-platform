import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get('window');

export default function Home() {

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>
                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.welcomeText}>Welcome to Haythix</Text>
                    <Text style={styles.subText}>Your AI-Powered Learning Platform</Text>
                </View>

                {/* Technology Button */}
                <TouchableOpacity style={styles.buttonContainer} activeOpacity={0.8}
                    onPress={() => router.push("/Technology")}
                >
                    <LinearGradient
                        colors={['#667eea', '#764ba2']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradientButton}
                    >
                        <View style={styles.buttonContent}>
                            <Text style={styles.buttonIcon}>💻</Text>
                            <Text style={styles.buttonTitle}>Technology</Text>
                            <Text style={styles.buttonDescription}>Learn programming, AI, ML, and cutting-edge tech skills</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Engineering Button */}
                <TouchableOpacity style={styles.buttonContainer} activeOpacity={0.8}>
                    <LinearGradient
                        colors={['#f093fb', '#f5576c']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradientButton}
                    >
                        <View style={styles.buttonContent}>
                            <View style={styles.lockContainer}>
                                <Text style={styles.buttonIcon}>⚙️</Text>
                                <Text style={styles.lockIcon}>🔒</Text>
                            </View>
                            <Text style={styles.buttonTitle}>Engineering</Text>
                            <Text style={styles.buttonDescription}>Master engineering fundamentals and advanced concepts</Text>
                            <Text style={styles.comingSoon}>Coming Soon</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Medical Button */}
                <TouchableOpacity style={styles.buttonContainer} activeOpacity={0.8}>
                    <LinearGradient
                        colors={['#4facfe', '#00f2fe']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradientButton}
                    >
                        <View style={styles.buttonContent}>
                            <View style={styles.lockContainer}>
                                <Text style={styles.buttonIcon}>🏥</Text>
                                <Text style={styles.lockIcon}>🔒</Text>
                            </View>
                            <Text style={styles.buttonTitle}>Medical</Text>
                            <Text style={styles.buttonDescription}>Study medical sciences with AI-powered assistance</Text>
                            <Text style={styles.comingSoon}>Coming Soon</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Q/A Community Button */}
                <TouchableOpacity style={styles.buttonContainer} activeOpacity={0.8}>
                    <LinearGradient
                        colors={['#fa709a', '#fee140']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradientButton}
                    >
                        <View style={styles.buttonContent}>
                            <Text style={styles.buttonIcon}>💬</Text>
                            <Text style={styles.buttonTitle}>Q/A Community</Text>
                            <Text style={styles.buttonDescription}>Get help from peers and AI-powered answers</Text>
                            <Text style={styles.comingSoon}>Coming Soon</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: '5%',
        paddingTop: height * 0.08,
        paddingBottom: '5%',
        backgroundColor: '#F0F4FF',
    },
    headerSection: {
        width: '100%',
        alignItems: 'center',
        marginBottom: height * 0.04,
        paddingHorizontal: '2%',
    },
    welcomeText: {
        fontSize: width * 0.08,
        fontWeight: 'bold',
        color: '#1E293B',
        textAlign: 'center',
        marginBottom: height * 0.01,
    },
    subText: {
        fontSize: width * 0.045,
        color: '#64748B',
        textAlign: 'center',
        fontWeight: '500',
    },
    buttonContainer: {
        width: '100%',
        marginBottom: height * 0.025,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
    },
    gradientButton: {
        width: '100%',
        minHeight: height * 0.18,
        borderRadius: 20,
        padding: '5%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonContent: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    lockContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: height * 0.01,
    },
    buttonIcon: {
        fontSize: width * 0.12,
        marginBottom: height * 0.015,
    },
    lockIcon: {
        fontSize: width * 0.06,
        marginLeft: width * 0.02,
        opacity: 0.8,
    },
    buttonTitle: {
        fontSize: width * 0.065,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        marginBottom: height * 0.01,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    buttonDescription: {
        fontSize: width * 0.038,
        color: 'rgba(255, 255, 255, 0.9)',
        textAlign: 'center',
        lineHeight: width * 0.055,
        paddingHorizontal: '3%',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 0.5, height: 0.5 },
        textShadowRadius: 1,
    },
    comingSoon: {
        fontSize: width * 0.035,
        color: 'green',
        textAlign: 'center',
        marginTop: height * 0.01,
        fontStyle: 'italic',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0.5, height: 0.5 },
        textShadowRadius: 1,
    },
})