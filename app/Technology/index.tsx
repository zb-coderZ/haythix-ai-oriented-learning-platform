import { router } from 'expo-router';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get('window');

export default function Technology() {

    return (
        <View style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
                <View style={styles.container}>
                    {/* Header Section */}
                    <View style={styles.headerSection}>
                        <Text style={styles.welcomeText}>Welcome to Technology</Text>
                        <Text style={styles.subText}>Explore Programming, AI, and Future Tech Skills</Text>

                    </View>
                    {/* Button Container */}
                    <View style={styles.buttonContainer}>
                        {/* Programming & Fundamentals */}
                        <TouchableOpacity style={styles.button} activeOpacity={0.8}
                            onPress={() => router.push("/ProgrammingLanguage")}
                        >
                            <View style={styles.buttonContent}>
                                <Text style={styles.buttonDescription}>Programming Language & Development</Text>
                            </View>
                        </TouchableOpacity>
                        {/* Software Engineering & System Skills */}
                        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
                            <View style={styles.buttonContent}>
                                <Text style={styles.buttonDescription}>Software Engineering & System Skills</Text>
                            </View>
                        </TouchableOpacity>
                        {/* Web & Mobile Development */}
                        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
                            <View style={styles.buttonContent}>
                                <Text style={styles.buttonDescription}>Web & Mobile Development</Text>
                            </View>
                        </TouchableOpacity>
                        {/* Artificial Intelligence & Data */}
                        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
                            <View style={styles.buttonContent}>
                                <Text style={styles.buttonDescription}>Artificial Intelligence & Data</Text>
                            </View>
                        </TouchableOpacity>
                        {/* Cybersecurity */}
                        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
                            <View style={styles.buttonContent}>
                                <Text style={styles.buttonDescription}>Cybersecurity</Text>
                            </View>
                        </TouchableOpacity>
                        {/* Networking & Hardware */}
                        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
                            <View style={styles.buttonContent}>
                                <Text style={styles.buttonDescription}>Networking & Hardware</Text>
                            </View>
                        </TouchableOpacity>
                        {/* Creative & Emerging Tech */}
                        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
                            <View style={styles.buttonContent}>
                                <Text style={styles.buttonDescription}>Creative & Emerging Tech (Game dev,Web3)</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                </View>
            </ScrollView>

            {/* Bottom Navigation Bar */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/')}>
                    <Text style={styles.navIcon}>🏠</Text>
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
                    <Text style={styles.navIcon}>💻</Text>
                    <Text style={[styles.navText, styles.navTextActive]}>Technology</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/Medical')}>
                    <Text style={styles.navIcon}>🏥</Text>
                    <Text style={styles.navText}>Medical</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/Engineering')}>
                    <Text style={styles.navIcon}>⚙️</Text>
                    <Text style={styles.navText}>Engineering</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/QACommunity')}>
                    <Text style={styles.navIcon}>💬</Text>
                    <Text style={styles.navText}>Q/A</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/Profile')}>
                    <Text style={styles.navIcon}>👤</Text>
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
            </View>
        </View>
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
        flexDirection: 'column',
        justifyContent: 'center',
    },
    button: {
        width: '100%',
        borderRadius: 20,
        padding: '5%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#6366F1',
        marginBottom: height * 0.015,
        shadowColor: '#6366F1',
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 10,
    },
    buttonContent: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonDescription: {
        fontSize: width * 0.044,
        color: 'rgba(255, 255, 255, 0.95)',
        textAlign: 'center',
        lineHeight: width * 0.055,
        fontWeight: '600',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 0.5, height: 0.5 },
        textShadowRadius: 1,
    },
    bottomNav: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
        paddingVertical: 8,
        paddingHorizontal: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 10,
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 6,
        borderRadius: 12,
    },
    navItemActive: {
        backgroundColor: '#EEF2FF',
    },
    navIcon: {
        fontSize: 22,
        marginBottom: 2,
    },
    navText: {
        fontSize: 10,
        color: '#64748B',
        fontWeight: '500',
    },
    navTextActive: {
        color: '#6366F1',
        fontWeight: '700',
    },
})