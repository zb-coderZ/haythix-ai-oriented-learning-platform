import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Pointers() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>👉 Pointers in C++</Text>
                    <Text style={styles.subtitle}>Direct memory access and manipulation</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are Pointers?</Text>
                    </View>
                    <Text style={styles.description}>
                        A pointer is a variable that stores the memory address of another variable.
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Direct access to memory addresses</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Efficient for large data structures</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Required for dynamic memory allocation</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>Pointer Declaration & Initialization</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>int x = 10;</Text>
                        <Text style={styles.codeText}>int* ptr = &x;  // pointer to x</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>cout &lt;&lt; *ptr;  // 10 (value)</Text>
                        <Text style={styles.codeText}>cout &lt;&lt; ptr;   // address of x</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚙️</Text>
                        <Text style={styles.cardHeaderTitle}>Pointer Operators</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔸</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>& (Address-of):</Text> Returns memory address</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔸</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>* (Dereference):</Text> Accesses value at address</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>int num = 42;</Text>
                        <Text style={styles.codeText}>int* p = &num;    // p stores address</Text>
                        <Text style={styles.codeText}>*p = 50;          // changes num to 50</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📦</Text>
                        <Text style={styles.cardHeaderTitle}>Pointer Arithmetic</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>int arr[5] = {'{'}1, 2, 3, 4, 5{'}'};</Text>
                        <Text style={styles.codeText}>int* p = arr;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>cout &lt;&lt; *p;      // 1</Text>
                        <Text style={styles.codeText}>cout &lt;&lt; *(p+1);  // 2</Text>
                        <Text style={styles.codeText}>p++;              // move to next</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔧</Text>
                        <Text style={styles.cardHeaderTitle}>Types of Pointers</Text>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Null Pointer</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int* ptr = nullptr; // modern way</Text>
                            <Text style={styles.codeText}>int* ptr = NULL;    // old way</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Void Pointer</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>void* ptr;  // can point to any type</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Pointer to Pointer</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>int x = 10;</Text>
                            <Text style={styles.codeText}>int* p = &x;</Text>
                            <Text style={styles.codeText}>int** pp = &p;  // pointer to pointer</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚠️</Text>
                        <Text style={styles.cardHeaderTitle}>Pointer Safety Tips</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✅</Text>
                        <Text style={styles.bulletText}>Always initialize pointers</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✅</Text>
                        <Text style={styles.bulletText}>Check for nullptr before dereferencing</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>❌</Text>
                        <Text style={styles.bulletText}>Avoid dangling pointers (pointing to deleted memory)</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>❌</Text>
                        <Text style={styles.bulletText}>Don't access uninitialized pointers</Text>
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
