import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Strings() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>📝 Strings in C++</Text>
                    <Text style={styles.subtitle}>Working with text and character sequences</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are Strings?</Text>
                    </View>
                    <Text style={styles.description}>
                        Strings are sequences of characters. C++ offers two ways to work with strings:
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>C-style strings:</Text> Arrays of characters ending with '\0'</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>C++ string class:</Text> Modern, safer, and feature-rich</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>String Declaration</Text>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>C++ String Class</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>#include &lt;string&gt;</Text>
                            <Text style={styles.codeText}></Text>
                            <Text style={styles.codeText}>string name = "Haythix";</Text>
                            <Text style={styles.codeText}>string empty; // empty string</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>C-style String</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>char name[] = "Hello";</Text>
                            <Text style={styles.codeText}>char name[10] = "World";</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⚙️</Text>
                        <Text style={styles.cardHeaderTitle}>Common String Operations</Text>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Input/Output</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>string name;</Text>
                            <Text style={styles.codeText}>cin &gt;&gt; name;  // single word</Text>
                            <Text style={styles.codeText}>getline(cin, name);  // full line</Text>
                            <Text style={styles.codeText}>cout &lt;&lt; name;</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 Concatenation</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>string first = "Hello";</Text>
                            <Text style={styles.codeText}>string last = "World";</Text>
                            <Text style={styles.codeText}>string full = first + " " + last;</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>🔹 String Functions</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>string str = "Hello";</Text>
                            <Text style={styles.codeText}>str.length();    // returns 5</Text>
                            <Text style={styles.codeText}>str.size();      // same as length()</Text>
                            <Text style={styles.codeText}>str.empty();     // checks if empty</Text>
                            <Text style={styles.codeText}>str.clear();     // clears the string</Text>
                            <Text style={styles.codeText}>str[0];          // access character</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔍</Text>
                        <Text style={styles.cardHeaderTitle}>String Search & Manipulation</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>string str = "Hello World";</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>str.find("World");    // finds position</Text>
                        <Text style={styles.codeText}>str.substr(0, 5);     // "Hello"</Text>
                        <Text style={styles.codeText}>str.replace(0, 5, "Hi"); // "Hi World"</Text>
                        <Text style={styles.codeText}>str.insert(5, " C++");   // insert text</Text>
                        <Text style={styles.codeText}>str.erase(0, 5);      // remove chars</Text>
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
