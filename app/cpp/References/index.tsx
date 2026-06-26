import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function References() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>🔗 References in C++</Text>
                    <Text style={styles.subtitle}>Alias to existing variables</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are References?</Text>
                    </View>
                    <Text style={styles.description}>
                        A reference is an alias (another name) for an existing variable. It provides a safer alternative to pointers.
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Must be initialized when declared</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Cannot be reassigned to another variable</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}>Safer than pointers (no null references)</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>Reference Declaration</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>int x = 10;</Text>
                        <Text style={styles.codeText}>int& ref = x;  // ref is alias of x</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>ref = 20;      // changes x to 20</Text>
                        <Text style={styles.codeText}>cout &lt;&lt; x;   // Output: 20</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📤</Text>
                        <Text style={styles.cardHeaderTitle}>Pass by Reference</Text>
                    </View>
                    <Text style={styles.description}>
                        References are commonly used to pass arguments to functions efficiently.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>void swap(int& a, int& b) {'{'}</Text>
                        <Text style={styles.codeText}>    int temp = a;</Text>
                        <Text style={styles.codeText}>    a = b;</Text>
                        <Text style={styles.codeText}>    b = temp;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>int x = 5, y = 10;</Text>
                        <Text style={styles.codeText}>swap(x, y);  // x=10, y=5</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚖️</Text>
                        <Text style={styles.cardHeaderTitle}>Reference vs Pointer</Text>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔗 References</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Must be initialized</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Cannot be null</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Cannot be reassigned</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Cleaner syntax</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>👉 Pointers</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>Can be uninitialized</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>Can be null</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>Can be reassigned</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>Requires dereference operator</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔄</Text>
                        <Text style={styles.cardHeaderTitle}>Const References</Text>
                    </View>
                    <Text style={styles.description}>
                        Use const references to pass large objects efficiently without allowing modifications.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>void display(const string& str) {'{'}</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; str;</Text>
                        <Text style={styles.codeText}>    // str = "new"; // Error!</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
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
