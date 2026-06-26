import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function DynamicMemory() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>💾 Dynamic Memory Allocation</Text>
                    <Text style={styles.subtitle}>Runtime memory management</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What is Dynamic Memory?</Text>
                    </View>
                    <Text style={styles.description}>
                        Dynamic memory allocation allows you to allocate memory during runtime using the heap.
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Memory allocated from heap (not stack)</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Size can be determined at runtime</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Must be manually freed</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🆕</Text>
                        <Text style={styles.cardHeaderTitle}>new Operator</Text>
                    </View>
                    <Text style={styles.description}>
                        Allocates memory on the heap and returns a pointer.
                    </Text>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>Single Variable</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int* ptr = new int;</Text>
                            <Text style={styles.codeText}>*ptr = 42;</Text>
                            <Text style={styles.codeText}></Text>
                            <Text style={styles.codeText}>int* p = new int(100); // with value</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>Array Allocation</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int* arr = new int[5];</Text>
                            <Text style={styles.codeText}>arr[0] = 10;</Text>
                            <Text style={styles.codeText}>arr[1] = 20;</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🗑️</Text>
                        <Text style={styles.cardHeaderTitle}>delete Operator</Text>
                    </View>
                    <Text style={styles.description}>
                        Frees dynamically allocated memory to prevent memory leaks.
                    </Text>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>Delete Single Variable</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int* ptr = new int(42);</Text>
                            <Text style={styles.codeText}>delete ptr;</Text>
                            <Text style={styles.codeText}>ptr = nullptr; // good practice</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>Delete Array</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int* arr = new int[5];</Text>
                            <Text style={styles.codeText}>delete[] arr;  // use delete[]</Text>
                            <Text style={styles.codeText}>arr = nullptr;</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💻</Text>
                        <Text style={styles.cardHeaderTitle}>Complete Example</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>// Allocate</Text>
                        <Text style={styles.codeText}>int* ptr = new int(50);</Text>
                        <Text style={styles.codeText}>int* arr = new int[3]{'{'}1, 2, 3{'}'};</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>// Use</Text>
                        <Text style={styles.codeText}>cout &lt;&lt; *ptr;</Text>
                        <Text style={styles.codeText}>cout &lt;&lt; arr[0];</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>// Deallocate</Text>
                        <Text style={styles.codeText}>delete ptr;</Text>
                        <Text style={styles.codeText}>delete[] arr;</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚠️</Text>
                        <Text style={styles.cardHeaderTitle}>Important Rules</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✅</Text>
                        <Text style={styles.bulletText}>Always delete dynamically allocated memory</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✅</Text>
                        <Text style={styles.bulletText}>Use delete[] for arrays, delete for single variables</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✅</Text>
                        <Text style={styles.bulletText}>Set pointers to nullptr after deletion</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>❌</Text>
                        <Text style={styles.bulletText}>Don't delete the same memory twice</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>❌</Text>
                        <Text style={styles.bulletText}>Avoid memory leaks (forgetting to delete)</Text>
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
