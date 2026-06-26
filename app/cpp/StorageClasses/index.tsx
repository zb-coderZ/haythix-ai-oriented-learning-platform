import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function StorageClasses() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>🗄️ Storage Classes</Text>
                    <Text style={styles.subtitle}>Variable lifetime and scope</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are Storage Classes?</Text>
                    </View>
                    <Text style={styles.description}>
                        Storage classes define the scope, visibility, and lifetime of variables in a program.
                    </Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>1️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>auto (default)</Text>
                    </View>
                    <Text style={styles.description}>
                        Default storage class for local variables. Scope is limited to the block.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>void function() {'{'}</Text>
                        <Text style={styles.codeText}>    auto int x = 10; // auto is implicit</Text>
                        <Text style={styles.codeText}>    int y = 20;      // same as auto</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>2️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>static</Text>
                    </View>
                    <Text style={styles.description}>
                        Preserves value between function calls. Initialized only once.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>void counter() {'{'}</Text>
                        <Text style={styles.codeText}>    static int count = 0;</Text>
                        <Text style={styles.codeText}>    count++;</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; count;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>counter(); // 1</Text>
                        <Text style={styles.codeText}>counter(); // 2</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>3️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>extern</Text>
                    </View>
                    <Text style={styles.description}>
                        Declares a variable defined in another file. Provides global visibility.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>// file1.cpp</Text>
                        <Text style={styles.codeText}>int globalVar = 100;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>// file2.cpp</Text>
                        <Text style={styles.codeText}>extern int globalVar;</Text>
                        <Text style={styles.codeText}>cout &lt;&lt; globalVar; // 100</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>4️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>register</Text>
                    </View>
                    <Text style={styles.description}>
                        Suggests compiler to store variable in CPU register for faster access (rarely used in modern C++).
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>register int counter;</Text>
                        <Text style={styles.codeText}>// Note: Modern compilers optimize automatically</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>5️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>mutable</Text>
                    </View>
                    <Text style={styles.description}>
                        Allows modification of class members even in const member functions.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>class Counter {'{'}</Text>
                        <Text style={styles.codeText}>    mutable int count;</Text>
                        <Text style={styles.codeText}>public:</Text>
                        <Text style={styles.codeText}>    void increment() const {'{'}</Text>
                        <Text style={styles.codeText}>        count++; // allowed</Text>
                        <Text style={styles.codeText}>    {'}'}</Text>
                        <Text style={styles.codeText}>{'};'}</Text>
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
