import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Enumerations() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>🔢 Enumerations & Type Aliasing</Text>
                    <Text style={styles.subtitle}>Create custom data types for better code</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are Enumerations?</Text>
                    </View>
                    <Text style={styles.description}>
                        An enumeration (enum) is a user-defined data type consisting of named integer constants.
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Makes code more readable</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Assigns names to integral values</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>Enum Declaration</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>enum Color {'{'}</Text>
                        <Text style={styles.codeText}>    RED,    // 0</Text>
                        <Text style={styles.codeText}>    GREEN,  // 1</Text>
                        <Text style={styles.codeText}>    BLUE    // 2</Text>
                        <Text style={styles.codeText}>{'};'}</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>Color c = RED;</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🎯</Text>
                        <Text style={styles.cardHeaderTitle}>Custom Values</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>enum Status {'{'}</Text>
                        <Text style={styles.codeText}>    PENDING = 1,</Text>
                        <Text style={styles.codeText}>    APPROVED = 2,</Text>
                        <Text style={styles.codeText}>    REJECTED = 3</Text>
                        <Text style={styles.codeText}>{'};'}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔧</Text>
                        <Text style={styles.cardHeaderTitle}>Type Aliasing with typedef</Text>
                    </View>
                    <Text style={styles.description}>Create alternative names for existing types:</Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>typedef unsigned long ulong;</Text>
                        <Text style={styles.codeText}>typedef int* IntPtr;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>ulong age = 25;</Text>
                        <Text style={styles.codeText}>IntPtr ptr;</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>✨</Text>
                        <Text style={styles.cardHeaderTitle}>Modern 'using' Keyword</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>using ulong = unsigned long;</Text>
                        <Text style={styles.codeText}>using StringVector = vector&lt;string&gt;;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>StringVector names;</Text>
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
    codeBlock: { backgroundColor: '#1E293B', borderRadius: 12, padding: width * 0.04, marginTop: height * 0.01 },
    codeText: { fontFamily: 'monospace', fontSize: width * 0.035, color: '#A5F3FC', lineHeight: width * 0.055 },
});
