import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function ControlFlow() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>🔀 Control Flow in C++</Text>
                    <Text style={styles.subtitle}>
                        Master decision-making and repetition in your programs
                    </Text>
                </View>

                {/* Introduction */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What is Control Flow?</Text>
                    </View>
                    <Text style={styles.description}>
                        Control flow determines the order in which statements are executed in a program.
                        It allows you to make decisions and repeat actions based on conditions.
                    </Text>
                    <Text style={styles.description}>
                        There are two main types of control flow structures:
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>
                            <Text style={styles.bold}>Conditional Statements:</Text> Execute code based on conditions (if-else, switch)
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>
                            <Text style={styles.bold}>Looping Statements:</Text> Repeat code multiple times (for, while, do-while)
                        </Text>
                    </View>
                </View>

                {/* Navigation Buttons */}
                <View style={styles.navigationContainer}>

                    {/* Conditional Button */}
                    <TouchableOpacity
                        style={styles.navigationButton}
                        onPress={() => router.push("/cpp/conditionalStatements" as any)}
                    >
                        <View style={styles.buttonContent}>
                            <Text style={styles.buttonIcon}>🔀</Text>
                            <View style={styles.buttonTextContainer}>
                                <Text style={styles.buttonTitle}>Conditional Statements</Text>
                                <Text style={styles.buttonSubtitle}>if, if-else, if-else if, switch</Text>
                            </View>
                            <Text style={styles.arrow}>›</Text>
                        </View>
                    </TouchableOpacity>

                    {/* Looping Button */}
                    <TouchableOpacity
                        style={styles.navigationButton}
                        onPress={() => router.push("/cpp/LoopingStatements" as any)}
                    >
                        <View style={styles.buttonContent}>
                            <Text style={styles.buttonIcon}>🔁</Text>
                            <View style={styles.buttonTextContainer}>
                                <Text style={styles.buttonTitle}>Looping Statements</Text>
                                <Text style={styles.buttonSubtitle}>for, while, do-while</Text>
                            </View>
                            <Text style={styles.arrow}>›</Text>
                        </View>
                    </TouchableOpacity>

                </View>

                {/* Quick Comparison */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚖️</Text>
                        <Text style={styles.cardHeaderTitle}>Conditional vs Looping</Text>
                    </View>

                    <View style={styles.comparisonBox}>
                        <Text style={styles.comparisonTitle}>🔀 Conditional Statements</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Execute code once based on a condition</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Used for decision-making</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Example: "If age &gt;= 18, allow entry"</Text>
                        </View>
                    </View>

                    <View style={styles.vsBox}>
                        <Text style={styles.vsText}>VS</Text>
                    </View>

                    <View style={styles.comparisonBox}>
                        <Text style={styles.comparisonTitle}>🔁 Looping Statements</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Execute code multiple times (repetition)</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Used for automation and iteration</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Example: "Print numbers 1 to 100"</Text>
                        </View>
                    </View>
                </View>

                {/* Bottom Spacing */}
                <View style={{ height: 40 }} />

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4FF',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: width * 0.04,
    },
    header: {
        marginBottom: height * 0.03,
        alignItems: 'center',
    },
    mainTitle: {
        fontSize: width * 0.065,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: height * 0.01,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: width * 0.038,
        color: '#6B7280',
        textAlign: 'center',
        paddingHorizontal: width * 0.05,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: width * 0.045,
        marginBottom: height * 0.02,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: height * 0.015,
    },
    cardHeaderIcon: {
        fontSize: width * 0.06,
        marginRight: width * 0.025,
    },
    cardHeaderTitle: {
        fontSize: width * 0.048,
        fontWeight: 'bold',
        color: '#1F2937',
        flex: 1,
    },
    description: {
        fontSize: width * 0.038,
        color: '#4B5563',
        lineHeight: width * 0.055,
        marginBottom: height * 0.015,
    },
    bulletPoint: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: height * 0.012,
    },
    bullet: {
        fontSize: width * 0.04,
        marginRight: width * 0.02,
        color: '#6366F1',
    },
    bulletText: {
        fontSize: width * 0.038,
        color: '#4B5563',
        flex: 1,
        lineHeight: width * 0.052,
    },
    bold: {
        fontWeight: 'bold',
        color: '#1F2937',
    },
    navigationContainer: {
        marginBottom: height * 0.02,
    },
    navigationButton: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: width * 0.04,
        marginBottom: height * 0.015,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        borderWidth: 2,
        borderColor: '#6366F1',
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    buttonIcon: {
        fontSize: width * 0.08,
        marginRight: width * 0.03,
    },
    buttonTextContainer: {
        flex: 1,
    },
    buttonTitle: {
        fontSize: width * 0.045,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: height * 0.005,
    },
    buttonSubtitle: {
        fontSize: width * 0.035,
        color: '#6B7280',
    },
    arrow: {
        fontSize: width * 0.06,
        fontWeight: '500',
        color: '#6366F1',
    },
    reasonCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#F9FAFB',
        padding: width * 0.035,
        borderRadius: 12,
        marginBottom: height * 0.012,
    },
    reasonEmoji: {
        fontSize: width * 0.05,
        marginRight: width * 0.025,
    },
    reasonContent: {
        flex: 1,
    },
    reasonTitle: {
        fontSize: width * 0.04,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: height * 0.005,
    },
    reasonText: {
        fontSize: width * 0.035,
        color: '#6B7280',
        lineHeight: width * 0.048,
    },
    comparisonBox: {
        backgroundColor: '#F9FAFB',
        padding: width * 0.04,
        borderRadius: 12,
        marginBottom: height * 0.015,
    },
    comparisonTitle: {
        fontSize: width * 0.042,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: height * 0.012,
    },
    vsBox: {
        alignItems: 'center',
        marginVertical: height * 0.01,
    },
    vsText: {
        fontSize: width * 0.045,
        fontWeight: 'bold',
        color: '#6366F1',
        backgroundColor: '#EEF2FF',
        paddingHorizontal: width * 0.06,
        paddingVertical: height * 0.008,
        borderRadius: 20,
    },
});
