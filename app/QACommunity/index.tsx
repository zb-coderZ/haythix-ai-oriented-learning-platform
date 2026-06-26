import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function QACommunity() {
    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerIcon}>💬</Text>
                    <Text style={styles.title}>Q/A Community</Text>
                    <Text style={styles.subtitle}>Coming Soon!</Text>
                </View>

                <View style={styles.content}>
                    <Text style={styles.description}>
                        Our Q/A Community is under construction! Soon you'll be able to ask questions, share knowledge, and connect with fellow learners.
                    </Text>

                    <View style={styles.featureCard}>
                        <Text style={styles.featureTitle}>🌟 What's Coming:</Text>
                        <Text style={styles.featureItem}>• Ask Questions & Get Answers</Text>
                        <Text style={styles.featureItem}>• Share Your Knowledge</Text>
                        <Text style={styles.featureItem}>• Vote on Best Answers</Text>
                        <Text style={styles.featureItem}>• Follow Topics You Love</Text>
                        <Text style={styles.featureItem}>• Connect with Experts</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Navigation Bar */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/')}>
                    <Text style={styles.navIcon}>🏠</Text>
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/Technology')}>
                    <Text style={styles.navIcon}>💻</Text>
                    <Text style={styles.navText}>Technology</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/Medical')}>
                    <Text style={styles.navIcon}>🏥</Text>
                    <Text style={styles.navText}>Medical</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/Engineering')}>
                    <Text style={styles.navIcon}>⚙️</Text>
                    <Text style={styles.navText}>Engineering</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
                    <Text style={styles.navIcon}>💬</Text>
                    <Text style={[styles.navText, styles.navTextActive]}>Q/A</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem} onPress={() => router.push('/Profile')}>
                    <Text style={styles.navIcon}>👤</Text>
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FF',
    },
    header: {
        alignItems: 'center',
        paddingVertical: 40,
        backgroundColor: 'white',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    headerIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#6366F1',
        fontWeight: '600',
    },
    content: {
        padding: 20,
    },
    description: {
        fontSize: 16,
        color: '#64748B',
        lineHeight: 24,
        textAlign: 'center',
        marginBottom: 24,
    },
    featureCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    featureTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 16,
    },
    featureItem: {
        fontSize: 16,
        color: '#64748B',
        marginBottom: 8,
        lineHeight: 24,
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
});
