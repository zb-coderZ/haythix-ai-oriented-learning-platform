import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Preprocessor() {
    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>⚙️ Preprocessor Directives</Text>
                    <Text style={styles.subtitle}>Commands processed before compilation</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What is Preprocessor?</Text>
                    </View>
                    <Text style={styles.description}>
                        The preprocessor processes directives before actual compilation. All directives start with #.
                    </Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>📥</Text>
                        <Text style={styles.cardHeaderTitle}>#include Directive</Text>
                    </View>
                    <Text style={styles.description}>
                        Includes header files in your program.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>#include &lt;iostream&gt;  // system header</Text>
                        <Text style={styles.codeText}>#include "myfile.h"   // user header</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🏷️</Text>
                        <Text style={styles.cardHeaderTitle}>#define Directive</Text>
                    </View>
                    <Text style={styles.description}>
                        Defines constants and macros.
                    </Text>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>Constants</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>#define PI 3.14159</Text>
                            <Text style={styles.codeText}>#define MAX_SIZE 100</Text>
                            <Text style={styles.codeText}></Text>
                            <Text style={styles.codeText}>cout &lt;&lt; PI;</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>Macros</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>#define SQUARE(x) ((x) * (x))</Text>
                            <Text style={styles.codeText}>#define MAX(a,b) ((a) &gt; (b) ? (a) : (b))</Text>
                            <Text style={styles.codeText}></Text>
                            <Text style={styles.codeText}>int result = SQUARE(5); // 25</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔀</Text>
                        <Text style={styles.cardHeaderTitle}>Conditional Compilation</Text>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>#ifdef / #ifndef</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>#define DEBUG</Text>
                            <Text style={styles.codeText}></Text>
                            <Text style={styles.codeText}>#ifdef DEBUG</Text>
                            <Text style={styles.codeText}>    cout &lt;&lt; "Debug mode";</Text>
                            <Text style={styles.codeText}>#endif</Text>
                        </View>
                    </View>
                    <View style={styles.typeSection}>
                        <Text style={styles.typeTitle}>#if / #else / #elif</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeText}>#define VERSION 2</Text>
                            <Text style={styles.codeText}></Text>
                            <Text style={styles.codeText}>#if VERSION == 1</Text>
                            <Text style={styles.codeText}>    // version 1 code</Text>
                            <Text style={styles.codeText}>#elif VERSION == 2</Text>
                            <Text style={styles.codeText}>    // version 2 code</Text>
                            <Text style={styles.codeText}>#else</Text>
                            <Text style={styles.codeText}>    // other version</Text>
                            <Text style={styles.codeText}>#endif</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🛡️</Text>
                        <Text style={styles.cardHeaderTitle}>Include Guards</Text>
                    </View>
                    <Text style={styles.description}>
                        Prevents multiple inclusions of the same header file.
                    </Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>#ifndef MYHEADER_H</Text>
                        <Text style={styles.codeText}>#define MYHEADER_H</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>// header content here</Text>
                        <Text style={styles.codeText}></Text>
                        <Text style={styles.codeText}>#endif</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔧</Text>
                        <Text style={styles.cardHeaderTitle}>Other Useful Directives</Text>
                    </View>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeText}>#undef MAX_SIZE   // undefine macro</Text>
                        <Text style={styles.codeText}>#pragma once      // modern include guard</Text>
                        <Text style={styles.codeText}>#error "Error"    // generate error</Text>
                        <Text style={styles.codeText}>#warning "Warn"   // generate warning</Text>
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
    codeBlock: { backgroundColor: '#1E293B', borderRadius: 12, padding: width * 0.04, marginTop: height * 0.01 },
    codeText: { fontFamily: 'monospace', fontSize: width * 0.035, color: '#A5F3FC', lineHeight: width * 0.055 },
    typeSection: { marginBottom: height * 0.02 },
    typeTitle: { fontSize: width * 0.042, fontWeight: '600', color: '#6366F1', marginBottom: height * 0.01 },
});
