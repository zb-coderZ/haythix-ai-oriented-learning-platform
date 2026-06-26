import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function FileHandling() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>📁 File Handling</Text>
                    <Text style={styles.subtitle}>Read from and write to files</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What is File Handling?</Text>
                    </View>
                    <Text style={styles.description}>
                        File handling allows programs to store data permanently and read data from files.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>#include &lt;fstream&gt;</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📝</Text>
                        <Text style={styles.cardHeaderTitle}>File Stream Classes</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>ifstream:</Text> Input file stream (reading)</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>ofstream:</Text> Output file stream (writing)</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔹</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>fstream:</Text> Both input and output</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>✍️</Text>
                        <Text style={styles.cardHeaderTitle}>Writing to a File</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>#include &lt;fstream&gt;</Text>
                        <Text style={styles.codeText}>using namespace std;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>ofstream outFile("data.txt");</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>if (outFile.is_open()) {'{'}</Text>
                        <Text style={styles.codeText}>    outFile &lt;&lt; "Hello World!";</Text>
                        <Text style={styles.codeText}>    outFile &lt;&lt; endl;</Text>
                        <Text style={styles.codeText}>    outFile.close();</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📖</Text>
                        <Text style={styles.cardHeaderTitle}>Reading from a File</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>ifstream inFile("data.txt");</Text>
                        <Text style={styles.codeText}>string line;</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>if (inFile.is_open()) {'{'}</Text>
                        <Text style={styles.codeText}>    while (getline(inFile, line)) {'{'}</Text>
                        <Text style={styles.codeText}>        cout &lt;&lt; line &lt;&lt; endl;</Text>
                        <Text style={styles.codeText}>    {'}'}</Text>
                        <Text style={styles.codeText}>    inFile.close();</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔧</Text>
                        <Text style={styles.cardHeaderTitle}>File Opening Modes</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>📄</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>ios::in:</Text> Open for reading</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✏️</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>ios::out:</Text> Open for writing</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>➕</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>ios::app:</Text> Append to end</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>🔄</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>ios::trunc:</Text> Truncate file</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>ofstream file;</Text>
                        <Text style={styles.codeText}>file.open("data.txt", ios::app);</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>✅</Text>
                        <Text style={styles.cardHeaderTitle}>Complete Example</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>// Write</Text>
                        <Text style={styles.codeText}>ofstream out("data.txt");</Text>
                        <Text style={styles.codeText}>out &lt;&lt; "Line 1" &lt;&lt; endl;</Text>
                        <Text style={styles.codeText}>out &lt;&lt; "Line 2" &lt;&lt; endl;</Text>
                        <Text style={styles.codeText}>out.close();</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>// Read</Text>
                        <Text style={styles.codeText}>ifstream in("data.txt");</Text>
                        <Text style={styles.codeText}>string text;</Text>
                        <Text style={styles.codeText}>while (in &gt;&gt; text) {'{'}</Text>
                        <Text style={styles.codeText}>    cout &lt;&lt; text;</Text>
                        <Text style={styles.codeText}>{'}'}</Text>
                        <Text style={styles.codeText}>in.close();</Text>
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
