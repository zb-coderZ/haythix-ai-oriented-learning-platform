import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function ExceptionHandling() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>⚠️ Exception Handling</Text>
                    <Text style={styles.subtitle}>Handle runtime errors gracefully</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What is Exception Handling?</Text>
                    </View>
                    <Text style={styles.description}>
                        Exception handling allows you to handle runtime errors and prevent program crashes.
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Separates error handling from normal code</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Prevents abrupt program termination</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Makes code cleaner and more maintainable</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔑</Text>
                        <Text style={styles.cardHeaderTitle}>Keywords</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔸</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>try:</Text> Block that might throw exception</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔸</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>catch:</Text> Handles the exception</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔸</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>throw:</Text> Throws an exception</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>Basic Syntax</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>try {'{'}</Text>
                        <Text style={styles.codeText}>    // code that might throw</Text>
                        <Text style={styles.codeText}>    throw 404;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}>catch (int error) {'{'}</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; "Error: " &lt;&lt; error;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔢</Text>
                        <Text style={styles.cardHeaderTitle}>Example: Division by Zero</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>try {'{'}</Text>
                        <Text style={styles.codeText}>    int a = 10, b = 0;</Text>
                        <Text style={styles.codeText}>    if (b == 0) {'{'}</Text>
                        <Text style={styles.codeText}>        throw "Division by zero!";</Text>
                        <Text style={styles.codeText}>    {'}'}</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; a / b;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}>catch (const char* msg) {'{'}</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; "Error: " &lt;&lt; msg;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔄</Text>
                        <Text style={styles.cardHeaderTitle}>Multiple Catch Blocks</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>try {'{'}</Text>
                        <Text style={styles.codeText}>    throw 100;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}>catch (int e) {'{'}</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; "Int exception";</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}>catch (double e) {'{'}</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; "Double exception";</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}>catch (...) {'{'}</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; "Default exception";</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📚</Text>
                        <Text style={styles.cardHeaderTitle}>Standard Exceptions</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>std::exception - Base class for all standard exceptions</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>std::runtime_error - Runtime errors</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>•</Text>
                        <Text style={styles.bulletText}>std::out_of_range - Out of range access</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>#include &lt;stdexcept&gt;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>throw runtime_error("Error!");</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>✅</Text>
                        <Text style={styles.cardHeaderTitle}>Best Practices</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>Use exceptions for exceptional cases only</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>Catch specific exceptions before general ones</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>Always clean up resources in catch blocks</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>Use standard exception classes when possible</Text>
                    </View>
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F0F4FF' },
    scrollView: { flex: 1 },
    scrollContent: { padding: width * 0.05, paddingBottom: height * 0.05 },
    header: { marginBottom: height * 0.03, alignItems: 'center' },
    mainTitle: { fontSize: width * 0.07, fontWeight: 'bold', color: '#1E293B', textAlign: 'center', marginBottom: height * 0.01 },
    subtitle: { fontSize: width * 0.04, color: '#64748B', textAlign: 'center' },
    card: { backgroundColor: 'white', borderRadius: 16, padding: width * 0.05, marginBottom: height * 0.02, shadowColor: '#6366F1', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: height * 0.015 },
    cardHeaderIcon: { fontSize: width * 0.06, marginRight: width * 0.02 },
    cardHeaderTitle: { fontSize: width * 0.05, fontWeight: 'bold', color: '#1E293B' },
    description: { fontSize: width * 0.04, color: '#64748B', lineHeight: width * 0.06, marginBottom: height * 0.01 },
    bulletPoint: { flexDirection: 'row', marginBottom: height * 0.01, paddingLeft: width * 0.02 },
    bullet: { fontSize: width * 0.04, color: '#6366F1', marginRight: width * 0.02 },
    bulletText: { flex: 1, fontSize: width * 0.04, color: '#64748B', lineHeight: width * 0.06 },
    bold: { fontWeight: 'bold', color: '#1E293B' },
    codeBlock: { backgroundColor: '#1E293B', borderRadius: 12, padding: width * 0.04, marginTop: height * 0.01 },
    codeText: { fontFamily: 'monospace', fontSize: width * 0.035, color: '#A5F3FC', lineHeight: width * 0.055 },
});
