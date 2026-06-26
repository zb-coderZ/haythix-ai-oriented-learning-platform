import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
const { width, height } = Dimensions.get('window');

export default function cppSyntax() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.mainTitle}>C++ Syntax / Program Structure</Text>
                    <Text style={styles.subtitle}>Understanding the Basic Layout</Text>
                </View>

                {/* Introduction */}
                <View style={styles.introCard}>
                    <Text style={styles.introText}>
                        Every C++ program follows a simple structure. Think of it as the <Text style={styles.bold}>basic layout</Text> that tells the computer where the program starts and what it should do.
                    </Text>
                </View>

                {/* Code Example */}
                <View style={styles.codeCard}>
                    <View style={styles.codeHeader}>
                        <Text style={styles.codeIcon}>💻</Text>
                        <Text style={styles.codeTitle}>The Simplest C++ Program</Text>
                    </View>

                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>#include</Text> <Text style={styles.codeString}>&lt;iostream&gt;</Text></Text>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>using namespace</Text> std;</Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>int</Text> <Text style={styles.codeFunction}>main</Text>() {'{'}</Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Hello World!"</Text>;</Text>
                        <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>return</Text> <Text style={styles.codeNumber}>0</Text>;</Text>
                        <Text style={styles.codeLine}>{'}'}</Text>
                    </View>
                </View>

                {/* Explanation Title */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>📚 Let's Understand Each Part</Text>
                </View>

                {/* Part 1 */}
                <View style={styles.explanationCard}>
                    <View style={styles.partHeader}>
                        <Text style={styles.partNumber}>1</Text>
                        <Text style={styles.partTitle}>#include &lt;iostream&gt;</Text>
                    </View>
                    <Text style={styles.explanationText}>
                        This line tells the compiler to include a built-in library.
                    </Text>
                    <Text style={styles.explanationText}>
                        <Text style={styles.highlight}>iostream</Text> allows us to use input/output commands like <Text style={styles.highlight}>cout</Text>.
                    </Text>
                </View>

                {/* Part 2 */}
                <View style={styles.explanationCard}>
                    <View style={styles.partHeader}>
                        <Text style={styles.partNumber}>2</Text>
                        <Text style={styles.partTitle}>using namespace std;</Text>
                    </View>
                    <Text style={styles.explanationText}>
                        This lets us use standard C++ features without writing <Text style={styles.highlight}>std::</Text> every time.
                    </Text>
                    <View style={styles.exampleBox}>
                        <Text style={styles.exampleLabel}>Example:</Text>
                        <Text style={styles.exampleText}>
                            We can write <Text style={styles.highlight}>cout</Text> instead of <Text style={styles.highlight}>std::cout</Text>.
                        </Text>
                    </View>
                </View>

                {/* Part 3 */}
                <View style={styles.explanationCard}>
                    <View style={styles.partHeader}>
                        <Text style={styles.partNumber}>3</Text>
                        <Text style={styles.partTitle}>int main() {'{ ... }'}</Text>
                    </View>
                    <Text style={styles.explanationText}>
                        This is the <Text style={styles.bold}>main function</Text>.
                    </Text>
                    <Text style={styles.explanationText}>
                        It is the <Text style={styles.highlight}>starting point</Text> of every C++ program.
                    </Text>
                    <Text style={styles.explanationText}>
                        When you run a program, the computer begins executing code inside <Text style={styles.highlight}>main()</Text>.
                    </Text>
                </View>

                {/* Part 4 */}
                <View style={styles.explanationCard}>
                    <View style={styles.partHeader}>
                        <Text style={styles.partNumber}>4</Text>
                        <Text style={styles.partTitle}>cout &lt;&lt; "Hello World!";</Text>
                    </View>
                    <Text style={styles.explanationText}>
                        This prints text on the screen.
                    </Text>
                    <Text style={styles.explanationText}>
                        <Text style={styles.highlight}>cout</Text> means <Text style={styles.bold}>"print output"</Text>.
                    </Text>
                </View>

                {/* Part 5 */}
                <View style={styles.explanationCard}>
                    <View style={styles.partHeader}>
                        <Text style={styles.partNumber}>5</Text>
                        <Text style={styles.partTitle}>return 0;</Text>
                    </View>
                    <Text style={styles.explanationText}>
                        This tells the system that the program ran <Text style={styles.highlight}>successfully</Text>.
                    </Text>
                </View>

                {/* Summary */}
                <View style={styles.summaryCard}>
                    <View style={styles.summaryHeader}>
                        <Text style={styles.summaryIcon}>⭐</Text>
                        <Text style={styles.summaryTitle}>In Simple Words</Text>
                    </View>
                    <Text style={styles.summaryIntro}>A C++ program always includes:</Text>

                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryBullet}>✓</Text>
                        <Text style={styles.summaryText}><Text style={styles.bold}>Header files</Text> (libraries)</Text>
                    </View>

                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryBullet}>✓</Text>
                        <Text style={styles.summaryText}><Text style={styles.bold}>Namespace declaration</Text></Text>
                    </View>

                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryBullet}>✓</Text>
                        <Text style={styles.summaryText}><Text style={styles.bold}>Main function</Text></Text>
                    </View>

                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryBullet}>✓</Text>
                        <Text style={styles.summaryText}><Text style={styles.bold}>Statements</Text> inside the main function</Text>
                    </View>

                    <View style={styles.summaryItem}>
                        <Text style={styles.summaryBullet}>✓</Text>
                        <Text style={styles.summaryText}><Text style={styles.bold}>Return statement</Text></Text>
                    </View>

                    <View style={styles.conclusionBox}>
                        <Text style={styles.conclusionText}>
                            Once you understand this structure, you can write any C++ program easily! 🎯
                        </Text>
                    </View>
                </View>

                {/* Practice Questions */}
                <View style={styles.practiceCard}>
                    <View style={styles.practiceHeader}>
                        <Text style={styles.practiceIcon}>✏️</Text>
                        <Text style={styles.practiceTitle}>Practice Questions</Text>
                    </View>

                    {/* Easy Level */}
                    <View style={styles.levelSection}>
                        <Text style={styles.levelBadge}>🟢 Easy</Text>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q1</Text>
                            <Text style={styles.questionText}>Write a C++ program that prints your name.</Text>
                        </View>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q2</Text>
                            <Text style={styles.questionText}>Write a C++ program that prints the sum of two numbers.</Text>
                        </View>
                    </View>

                    {/* Intermediate Level */}
                    <View style={styles.levelSection}>
                        <Text style={styles.levelBadge}>🟡 Intermediate</Text>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q3</Text>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.questionText}>Write a C++ program to print the following pattern:</Text>
                                <View style={styles.patternBox}>
                                    <Text style={styles.patternText}>Hello</Text>
                                    <Text style={styles.patternText}>World</Text>
                                    <Text style={styles.patternText}>Hello World</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q4</Text>
                            <Text style={styles.questionText}>Write a C++ program that prints your name 5 times using separate cout statements.</Text>
                        </View>
                    </View>

                    {/* Advanced Level */}
                    <View style={styles.levelSection}>
                        <Text style={styles.levelBadge}>🔴 Advanced</Text>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q5</Text>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.questionText}>Write a C++ program that prints your name and age in a single line in the format:</Text>
                                <View style={styles.formatBox}>
                                    <Text style={styles.formatText}>Name: &lt;your name&gt;, Age: &lt;your age&gt;</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    <View style={styles.practiceNote}>
                        <Text style={styles.practiceNoteText}>
                            💪 Try solving these questions to strengthen your understanding!
                        </Text>
                    </View>
                </View>

            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: '5%',
        paddingTop: height * 0.06,
        paddingBottom: '5%',
        backgroundColor: '#F0F4FF',
    },
    headerSection: {
        width: '100%',
        alignItems: 'center',
        marginBottom: height * 0.03,
        paddingHorizontal: '2%',
    },
    mainTitle: {
        fontSize: width * 0.065,
        color: '#1E293B',
        textAlign: 'center',
        fontWeight: '700',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: width * 0.042,
        color: '#6366F1',
        textAlign: 'center',
        fontWeight: '600',
    },
    introCard: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    introText: {
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 26,
        textAlign: 'center',
    },
    bold: {
        fontWeight: '700',
        color: '#1E293B',
    },
    codeCard: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 5,
    },
    codeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        paddingBottom: 12,
        borderBottomWidth: 2,
        borderBottomColor: '#E0E7FF',
    },
    codeIcon: {
        fontSize: 28,
        marginRight: 10,
    },
    codeTitle: {
        fontSize: width * 0.048,
        color: '#1E293B',
        fontWeight: '700',
    },
    codeBlock: {
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1',
    },
    codeLine: {
        fontSize: width * 0.038,
        color: '#E2E8F0',
        fontFamily: 'monospace',
        lineHeight: 24,
    },
    codeLineIndent: {
        fontSize: width * 0.038,
        color: '#E2E8F0',
        fontFamily: 'monospace',
        lineHeight: 24,
        paddingLeft: 20,
    },
    codeKeyword: {
        color: '#C084FC',
        fontWeight: '600',
    },
    codeFunction: {
        color: '#60A5FA',
        fontWeight: '600',
    },
    codeString: {
        color: '#34D399',
    },
    codeOperator: {
        color: '#F87171',
    },
    codeNumber: {
        color: '#FBBF24',
    },
    sectionHeader: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 16,
        marginTop: 8,
    },
    sectionTitle: {
        fontSize: width * 0.052,
        color: '#1E293B',
        fontWeight: '700',
    },
    explanationCard: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    partHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    partNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#6366F1',
        color: 'white',
        fontSize: width * 0.042,
        fontWeight: '700',
        textAlign: 'center',
        lineHeight: 32,
        marginRight: 12,
    },
    partTitle: {
        flex: 1,
        fontSize: width * 0.042,
        color: '#1E293B',
        fontWeight: '700',
        fontFamily: 'monospace',
    },
    explanationText: {
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 24,
        marginBottom: 10,
    },
    highlight: {
        color: '#6366F1',
        fontWeight: '700',
        fontFamily: 'monospace',
    },
    exampleBox: {
        backgroundColor: '#F0F4FF',
        borderRadius: 10,
        padding: 12,
        marginTop: 8,
        borderLeftWidth: 3,
        borderLeftColor: '#6366F1',
    },
    exampleLabel: {
        fontSize: width * 0.038,
        color: '#4338CA',
        fontWeight: '700',
        marginBottom: 6,
    },
    exampleText: {
        fontSize: width * 0.038,
        color: '#4338CA',
        lineHeight: 22,
    },
    summaryCard: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        marginTop: 12,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 6,
        borderWidth: 2,
        borderColor: '#C7D2FE',
    },
    summaryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        paddingBottom: 12,
        borderBottomWidth: 2,
        borderBottomColor: '#E0E7FF',
    },
    summaryIcon: {
        fontSize: 28,
        marginRight: 10,
    },
    summaryTitle: {
        fontSize: width * 0.052,
        color: '#1E293B',
        fontWeight: '700',
    },
    summaryIntro: {
        fontSize: width * 0.042,
        color: '#475569',
        fontWeight: '600',
        marginBottom: 16,
    },
    summaryItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        paddingLeft: 8,
    },
    summaryBullet: {
        fontSize: 20,
        color: '#10B981',
        marginRight: 12,
        fontWeight: '700',
    },
    summaryText: {
        flex: 1,
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 24,
    },
    conclusionBox: {
        backgroundColor: '#DCFCE7',
        borderRadius: 12,
        padding: 16,
        marginTop: 16,
        borderWidth: 2,
        borderColor: '#86EFAC',
    },
    conclusionText: {
        fontSize: width * 0.04,
        color: '#166534',
        textAlign: 'center',
        fontWeight: '600',
        lineHeight: 24,
    },
    practiceCard: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        marginTop: 12,
        marginBottom: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 6,
    },
    practiceHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        paddingBottom: 16,
        borderBottomWidth: 2,
        borderBottomColor: '#E0E7FF',
    },
    practiceIcon: {
        fontSize: 32,
        marginRight: 12,
    },
    practiceTitle: {
        fontSize: width * 0.055,
        color: '#1E293B',
        fontWeight: '700',
    },
    levelSection: {
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 16,
    },
    levelBadge: {
        fontSize: width * 0.042,
        fontWeight: '700',
        paddingHorizontal: 20,
        paddingVertical: 8,
        backgroundColor: '#F0F4FF',
        borderRadius: 20,
        color: '#1E293B',
        overflow: 'hidden',
    },
    questionCard: {
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1',
    },
    questionHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    questionNumber: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#6366F1',
        color: 'white',
        fontSize: width * 0.04,
        fontWeight: '700',
        textAlign: 'center',
        lineHeight: 36,
        marginRight: 12,
    },
    questionText: {
        flex: 1,
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 24,
    },
    patternBox: {
        backgroundColor: '#1E293B',
        borderRadius: 8,
        padding: 12,
        marginTop: 8,
    },
    patternText: {
        fontSize: width * 0.038,
        color: '#E2E8F0',
        fontFamily: 'monospace',
        lineHeight: 22,
    },
    formatBox: {
        backgroundColor: '#1E293B',
        borderRadius: 8,
        padding: 12,
        marginTop: 8,
    },
    formatText: {
        fontSize: width * 0.038,
        color: '#34D399',
        fontFamily: 'monospace',
    },
    practiceNote: {
        backgroundColor: '#FEF3C7',
        borderRadius: 12,
        padding: 16,
        marginTop: 16,
        borderWidth: 2,
        borderColor: '#FCD34D',
    },
    practiceNoteText: {
        fontSize: width * 0.04,
        color: '#92400E',
        textAlign: 'center',
        fontWeight: '600',
    },
});