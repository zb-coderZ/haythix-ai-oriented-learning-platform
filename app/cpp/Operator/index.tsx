import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
const { width, height } = Dimensions.get('window');

export default function Operators() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.mainTitle}>C++ Operators</Text>
                    <Text style={styles.subtitle}>Tools to Calculate, Compare & Decide</Text>
                </View>

                {/* What are Operators */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>🔧</Text>
                        <Text style={styles.cardTitle}>What are Operators?</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        In C++, <Text style={styles.bold}>operators are symbols</Text> that perform operations on variables and values.
                    </Text>
                    <Text style={styles.paragraph}>
                        They are like <Text style={styles.highlight}>tools</Text> that help your program calculate, compare, and make decisions.
                    </Text>
                </View>

                {/* Arithmetic Operators */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>➕</Text>
                        <Text style={styles.cardTitle}>1. Arithmetic Operators</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        Used for <Text style={styles.bold}>mathematical calculations</Text>.
                    </Text>

                    {/* Table */}
                    <View style={styles.tableContainer}>
                        <View style={styles.tableHeader}>
                            <Text style={styles.tableHeaderCell1}>Operator</Text>
                            <Text style={styles.tableHeaderCell2}>Meaning</Text>
                            <Text style={styles.tableHeaderCell3}>Example</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>+</Text>
                            <Text style={styles.tableDataCell2}>Addition</Text>
                            <Text style={styles.tableDataCell3}>5 + 2 = 7</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>-</Text>
                            <Text style={styles.tableDataCell2}>Subtraction</Text>
                            <Text style={styles.tableDataCell3}>5 - 2 = 3</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>*</Text>
                            <Text style={styles.tableDataCell2}>Multiplication</Text>
                            <Text style={styles.tableDataCell3}>5 * 2 = 10</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>/</Text>
                            <Text style={styles.tableDataCell2}>Division</Text>
                            <Text style={styles.tableDataCell3}>10 / 2 = 5</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>%</Text>
                            <Text style={styles.tableDataCell2}>Modulus (remainder)</Text>
                            <Text style={styles.tableDataCell3}>5 % 2 = 1</Text>
                        </View>
                    </View>

                    <View style={styles.exampleBox}>
                        <Text style={styles.exampleLabel}>Example Program:</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>#include</Text> <Text style={styles.codeString}>&lt;iostream&gt;</Text></Text>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>using namespace</Text> std;</Text>
                            <Text style={styles.codeLine}></Text>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>int</Text> <Text style={styles.codeFunction}>main</Text>() {'{'}</Text>
                            <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>int</Text> a = <Text style={styles.codeNumber}>10</Text>, b = <Text style={styles.codeNumber}>3</Text>;</Text>
                            <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Sum: "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> a + b <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                            <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Remainder: "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> a % b <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                            <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>return</Text> <Text style={styles.codeNumber}>0</Text>;</Text>
                            <Text style={styles.codeLine}>{'}'}</Text>
                        </View>
                    </View>
                </View>

                {/* Relational Operators */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>⚖️</Text>
                        <Text style={styles.cardTitle}>2. Relational Operators</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        Used to <Text style={styles.bold}>compare two values</Text>.
                    </Text>
                    <Text style={styles.paragraph}>
                        They return <Text style={styles.highlight}>true</Text> or <Text style={styles.highlight}>false</Text>.
                    </Text>

                    <View style={styles.tableContainer}>
                        <View style={styles.tableHeader}>
                            <Text style={styles.tableHeaderCell1}>Operator</Text>
                            <Text style={styles.tableHeaderCell2}>Meaning</Text>
                            <Text style={styles.tableHeaderCell3}>Example</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>==</Text>
                            <Text style={styles.tableDataCell2}>Equal to</Text>
                            <Text style={styles.tableDataCell3}>5 == 5 → true</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>!=</Text>
                            <Text style={styles.tableDataCell2}>Not equal to</Text>
                            <Text style={styles.tableDataCell3}>5 != 3 → true</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>&gt;</Text>
                            <Text style={styles.tableDataCell2}>Greater than</Text>
                            <Text style={styles.tableDataCell3}>5 &gt; 3 → true</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>&lt;</Text>
                            <Text style={styles.tableDataCell2}>Less than</Text>
                            <Text style={styles.tableDataCell3}>5 &lt; 3 → false</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>&gt;=</Text>
                            <Text style={styles.tableDataCell2}>Greater or equal</Text>
                            <Text style={styles.tableDataCell3}>5 &gt;= 5 → true</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>&lt;=</Text>
                            <Text style={styles.tableDataCell2}>Less or equal</Text>
                            <Text style={styles.tableDataCell3}>5 &lt;= 3 → false</Text>
                        </View>
                    </View>
                </View>

                {/* Logical Operators */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>🧠</Text>
                        <Text style={styles.cardTitle}>3. Logical Operators</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        Used to <Text style={styles.bold}>combine conditions</Text>.
                    </Text>

                    <View style={styles.tableContainer}>
                        <View style={styles.tableHeader}>
                            <Text style={styles.tableHeaderCell1}>Operator</Text>
                            <Text style={styles.tableHeaderCell2}>Meaning</Text>
                            <Text style={styles.tableHeaderCell3}>Example</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>&&</Text>
                            <Text style={styles.tableDataCell2}>AND</Text>
                            <Text style={styles.tableDataCell3}>(a&gt;0 && b&gt;0)</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>||</Text>
                            <Text style={styles.tableDataCell2}>OR</Text>
                            <Text style={styles.tableDataCell3}>(a&gt;0 || b&gt;0)</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>!</Text>
                            <Text style={styles.tableDataCell2}>NOT</Text>
                            <Text style={styles.tableDataCell3}>!(a&gt;0)</Text>
                        </View>
                    </View>
                </View>

                {/* Assignment Operators */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>📝</Text>
                        <Text style={styles.cardTitle}>4. Assignment Operators</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        Used to <Text style={styles.bold}>assign values</Text> to variables.
                    </Text>

                    <View style={styles.tableContainer}>
                        <View style={styles.tableHeader}>
                            <Text style={styles.tableHeaderCell1}>Operator</Text>
                            <Text style={styles.tableHeaderCell2}>Meaning</Text>
                            <Text style={styles.tableHeaderCell3}>Example</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>=</Text>
                            <Text style={styles.tableDataCell2}>Assign</Text>
                            <Text style={styles.tableDataCell3}>a = 5</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>+=</Text>
                            <Text style={styles.tableDataCell2}>Add & assign</Text>
                            <Text style={styles.tableDataCell3}>a += 2 → a = a + 2</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>-=</Text>
                            <Text style={styles.tableDataCell2}>Subtract & assign</Text>
                            <Text style={styles.tableDataCell3}>a -= 2</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>*=</Text>
                            <Text style={styles.tableDataCell2}>Multiply & assign</Text>
                            <Text style={styles.tableDataCell3}>a *= 2</Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>/=</Text>
                            <Text style={styles.tableDataCell2}>Divide & assign</Text>
                            <Text style={styles.tableDataCell3}>a /= 2</Text>
                        </View>
                    </View>
                </View>

                {/* Complete Example */}
                <View style={styles.codeCard}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>💻</Text>
                        <Text style={styles.cardTitle}>Example Program Using Multiple Operators</Text>
                    </View>

                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>#include</Text> <Text style={styles.codeString}>&lt;iostream&gt;</Text></Text>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>using namespace</Text> std;</Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>int</Text> <Text style={styles.codeFunction}>main</Text>() {'{'}</Text>
                        <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>int</Text> a = <Text style={styles.codeNumber}>10</Text>, b = <Text style={styles.codeNumber}>5</Text>;</Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Sum: "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> a + b <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Is a greater than b? "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> (a &gt; b) <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Both a&gt;0 and b&gt;0? "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> ((a&gt;<Text style={styles.codeNumber}>0</Text>) && (b&gt;<Text style={styles.codeNumber}>0</Text>)) <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                        <Text style={styles.codeLineIndent}>    a += <Text style={styles.codeNumber}>5</Text>;</Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"New value of a: "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> a <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                        <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>return</Text> <Text style={styles.codeNumber}>0</Text>;</Text>
                        <Text style={styles.codeLine}>{'}'}</Text>
                    </View>

                    <View style={styles.outputSection}>
                        <Text style={styles.outputTitle}>Output:</Text>
                        <View style={styles.outputBlock}>
                            <Text style={styles.outputText}>Sum: 15</Text>
                            <Text style={styles.outputText}>Is a greater than b? 1</Text>
                            <Text style={styles.outputText}>Both a&gt;0 and b&gt;0? 1</Text>
                            <Text style={styles.outputText}>New value of a: 15</Text>
                        </View>
                        <View style={styles.noteBox}>
                            <Text style={styles.noteText}>
                                <Text style={styles.bold}>Note:</Text> <Text style={styles.codeNumber}>1</Text> means <Text style={styles.highlight}>true</Text>, <Text style={styles.codeNumber}>0</Text> means <Text style={styles.highlight}>false</Text>.
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Practice Questions */}
                <View style={styles.practiceCard}>
                    <View style={styles.practiceHeader}>
                        <Text style={styles.practiceIcon}>⭐</Text>
                        <Text style={styles.practiceTitle}>Practice Questions</Text>
                    </View>

                    {/* Basic Level */}
                    <View style={styles.levelSection}>
                        <Text style={styles.levelBadge}>🟢 Basic</Text>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q1</Text>
                            <Text style={styles.questionText}>Write a program to take two numbers and print their sum, difference, product, and quotient.</Text>
                        </View>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q2</Text>
                            <Text style={styles.questionText}>Write a program to take two numbers and print whether they are equal or not.</Text>
                        </View>
                    </View>

                    {/* Intermediate Level */}
                    <View style={styles.levelSection}>
                        <Text style={styles.levelBadge}>🟡 Intermediate</Text>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q3</Text>
                            <Text style={styles.questionText}>Write a program to check if a number is even or odd using the modulus operator.</Text>
                        </View>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q4</Text>
                            <Text style={styles.questionText}>Write a program to check if a number is positive, negative, or zero using relational operators.</Text>
                        </View>
                    </View>

                    {/* Advanced Level */}
                    <View style={styles.levelSection}>
                        <Text style={styles.levelBadge}>🔴 Advanced</Text>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q5</Text>
                            <Text style={styles.questionText}>Write a program to take three numbers and check if all numbers are positive and at least one number is greater than 100 using logical operators.</Text>
                        </View>
                    </View>

                    <View style={styles.practiceNote}>
                        <Text style={styles.practiceNoteText}>
                            💪 Master operators to make your programs smarter!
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
    card: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 5,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        borderBottomWidth: 2,
        borderBottomColor: '#E0E7FF',
        paddingBottom: 12,
    },
    cardIcon: {
        fontSize: 32,
        marginRight: 12,
    },
    cardTitle: {
        fontSize: width * 0.055,
        color: '#1E293B',
        fontWeight: '700',
    },
    paragraph: {
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 26,
        marginBottom: 14,
    },
    bold: {
        fontWeight: '700',
        color: '#1E293B',
    },
    highlight: {
        fontWeight: '700',
        color: '#6366F1',
        fontFamily: 'monospace',
    },
    tableContainer: {
        width: '100%',
        marginTop: 12,
        marginBottom: 16,
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#6366F1',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 10,
    },
    tableHeaderCell1: {
        flex: 0.8,
        fontSize: width * 0.038,
        color: 'white',
        fontWeight: '700',
        textAlign: 'center',
    },
    tableHeaderCell2: {
        flex: 1.2,
        fontSize: width * 0.038,
        color: 'white',
        fontWeight: '700',
    },
    tableHeaderCell3: {
        flex: 1.3,
        fontSize: width * 0.038,
        color: 'white',
        fontWeight: '700',
    },
    tableRow: {
        flexDirection: 'row',
        backgroundColor: '#F8FAFC',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    tableDataCell1: {
        flex: 0.8,
        fontSize: width * 0.038,
        color: '#DC2626',
        fontWeight: '700',
        fontFamily: 'monospace',
        textAlign: 'center',
    },
    tableDataCell2: {
        flex: 1.2,
        fontSize: width * 0.037,
        color: '#475569',
    },
    tableDataCell3: {
        flex: 1.3,
        fontSize: width * 0.036,
        color: '#1E293B',
        fontFamily: 'monospace',
    },
    exampleBox: {
        backgroundColor: '#F0F4FF',
        borderRadius: 12,
        padding: 16,
        marginTop: 12,
    },
    exampleLabel: {
        fontSize: width * 0.042,
        color: '#4338CA',
        fontWeight: '700',
        marginBottom: 12,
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
    outputSection: {
        marginTop: 16,
    },
    outputTitle: {
        fontSize: width * 0.042,
        color: '#1E293B',
        fontWeight: '700',
        marginBottom: 10,
    },
    outputBlock: {
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
    },
    outputText: {
        fontSize: width * 0.038,
        color: '#1E293B',
        fontFamily: 'monospace',
        lineHeight: 24,
    },
    noteBox: {
        backgroundColor: '#FEF3C7',
        borderRadius: 8,
        padding: 12,
        marginTop: 12,
    },
    noteText: {
        fontSize: width * 0.038,
        color: '#92400E',
        lineHeight: 22,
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
