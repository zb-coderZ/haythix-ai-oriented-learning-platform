import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Structures() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>🏗️ Structures in C++</Text>
                    <Text style={styles.subtitle}>Group related data together</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are Structures?</Text>
                    </View>
                    <Text style={styles.description}>
                        A structure is a user-defined data type that groups related variables of different data types under one name.
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Groups different types of data</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Members are public by default</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Useful for representing real-world entities</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>Defining a Structure</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>struct Student {'{'}</Text>
                        <Text style={styles.codeText}>    string name;</Text>
                        <Text style={styles.codeText}>    int rollNo;</Text>
                        <Text style={styles.codeText}>    float marks;</Text>
                        <Text style={styles.codeText}>{'};'}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🎯</Text>
                        <Text style={styles.cardHeaderTitle}>Creating & Using Structures</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>// Create structure variable</Text>
                        <Text style={styles.codeText}>Student s1;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>// Assign values</Text>
                        <Text style={styles.codeText}>s1.name = "John";</Text>
                        <Text style={styles.codeText}>s1.rollNo = 101;</Text>
                        <Text style={styles.codeText}>s1.marks = 85.5;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>// Access members</Text>
                        <Text style={styles.codeText}>cout &lt;&lt; s1.name;</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚙️</Text>
                        <Text style={styles.cardHeaderTitle}>Initialization Methods</Text>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>Method 1: Direct Initialization</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>Student s1 = {'{'}John", 101, 85.5{'}'};</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>Method 2: Member-wise</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>Student s1;</Text>
                            <Text style={styles.codeText}>s1.name = "John";</Text>
                            <Text style={styles.codeText}>s1.rollNo = 101;</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📦</Text>
                        <Text style={styles.cardHeaderTitle}>Array of Structures</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>Student students[3];</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>students[0].name = "John";</Text>
                        <Text style={styles.codeText}>students[1].name = "Alice";</Text>
                        <Text style={styles.codeText}>students[2].name = "Bob";</Text>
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
    typeSection: { marginBottom: height * 0.02 },
    typeTitle: { fontSize: width * 0.042, fontWeight: '600', color: '#6366F1', marginBottom: height * 0.01 },
});
