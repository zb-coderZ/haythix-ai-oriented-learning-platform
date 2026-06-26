import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
const { width, height } = Dimensions.get('window');

export default function VariableDataTypes() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.mainTitle}>Variables & Data Types</Text>
                    <Text style={styles.subtitle}>Learn How to Store and Use Data</Text>
                </View>

                {/* What is a Variable */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>📦</Text>
                        <Text style={styles.cardTitle}>What is a Variable?</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        A variable is a <Text style={styles.bold}>name given to a storage location</Text> in your computer's memory.
                    </Text>
                    <Text style={styles.paragraph}>
                        It stores data that your program can use, change, or display.
                    </Text>

                    <View style={styles.analogyBox}>
                        <Text style={styles.analogyIcon}>💡</Text>
                        <Text style={styles.analogyText}>
                            Think of it like a <Text style={styles.bold}>labeled box</Text>: you can put a number, text, or value inside it and use it whenever you want.
                        </Text>
                    </View>

                    <View style={styles.exampleBox}>
                        <Text style={styles.exampleLabel}>Example:</Text>
                        <View style={styles.miniCodeBlock}>
                            <Text style={styles.miniCode}>
                                <Text style={styles.codeKeyword}>int</Text> age = <Text style={styles.codeNumber}>20</Text>;
                                <Text style={styles.codeComment}>       // age is a variable storing the number 20</Text>
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Rules for Naming Variables */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>📝</Text>
                        <Text style={styles.cardTitle}>Rules for Naming Variables</Text>
                    </View>

                    <View style={styles.ruleItem}>
                        <Text style={styles.ruleIcon}>✓</Text>
                        <Text style={styles.ruleText}>Names must start with a letter or an underscore (_).</Text>
                    </View>

                    <View style={styles.ruleItem}>
                        <Text style={styles.ruleIcon}>✓</Text>
                        <Text style={styles.ruleText}>They cannot contain spaces.</Text>
                    </View>

                    <View style={styles.ruleItem}>
                        <Text style={styles.ruleIcon}>✓</Text>
                        <Text style={styles.ruleText}>Names are case-sensitive (<Text style={styles.highlight}>age ≠ Age</Text>).</Text>
                    </View>

                    <View style={styles.ruleItem}>
                        <Text style={styles.ruleIcon}>✓</Text>
                        <Text style={styles.ruleText}>Avoid using reserved keywords like <Text style={styles.highlight}>int, return,</Text> etc.</Text>
                    </View>
                </View>

                {/* Data Types */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>🏷️</Text>
                        <Text style={styles.cardTitle}>Data Types in C++</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        A <Text style={styles.bold}>data type</Text> defines what kind of value a variable can store.
                    </Text>
                    <Text style={styles.sectionSubtitle}>Here are the main ones:</Text>

                    {/* Data Type Table */}
                    <View style={styles.tableContainer}>
                        {/* Table Header */}
                        <View style={styles.tableHeader}>
                            <Text style={styles.tableHeaderCell1}>Data Type</Text>
                            <Text style={styles.tableHeaderCell2}>What it stores</Text>
                        </View>

                        {/* Table Rows */}
                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>int</Text>
                            <Text style={styles.tableDataCell2}>Whole numbers</Text>
                        </View>
                        <View style={styles.tableExample}>
                            <Text style={styles.tableExampleText}>
                                <Text style={styles.codeKeyword}>int</Text> age = <Text style={styles.codeNumber}>20</Text>;
                            </Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>float</Text>
                            <Text style={styles.tableDataCell2}>Decimal numbers</Text>
                        </View>
                        <View style={styles.tableExample}>
                            <Text style={styles.tableExampleText}>
                                <Text style={styles.codeKeyword}>float</Text> pi = <Text style={styles.codeNumber}>3.14</Text>;
                            </Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>double</Text>
                            <Text style={styles.tableDataCell2}>Large decimal numbers</Text>
                        </View>
                        <View style={styles.tableExample}>
                            <Text style={styles.tableExampleText}>
                                <Text style={styles.codeKeyword}>double</Text> price = <Text style={styles.codeNumber}>199.99</Text>;
                            </Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>char</Text>
                            <Text style={styles.tableDataCell2}>Single characters</Text>
                        </View>
                        <View style={styles.tableExample}>
                            <Text style={styles.tableExampleText}>
                                <Text style={styles.codeKeyword}>char</Text> grade = <Text style={styles.codeString}>'A'</Text>;
                            </Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>string</Text>
                            <Text style={styles.tableDataCell2}>Text / multiple characters</Text>
                        </View>
                        <View style={styles.tableExample}>
                            <Text style={styles.tableExampleText}>
                                <Text style={styles.codeKeyword}>string</Text> name = <Text style={styles.codeString}>"Zohaib"</Text>;
                            </Text>
                        </View>

                        <View style={styles.tableRow}>
                            <Text style={styles.tableDataCell1}>bool</Text>
                            <Text style={styles.tableDataCell2}>True or false</Text>
                        </View>
                        <View style={styles.tableExample}>
                            <Text style={styles.tableExampleText}>
                                <Text style={styles.codeKeyword}>bool</Text> isStudent = <Text style={styles.codeKeyword}>true</Text>;
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Example Program */}
                <View style={styles.codeCard}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>💻</Text>
                        <Text style={styles.cardTitle}>Example Program Using Variables</Text>
                    </View>

                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>#include</Text> <Text style={styles.codeString}>&lt;iostream&gt;</Text></Text>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>using namespace</Text> std;</Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}><Text style={styles.codeKeyword}>int</Text> <Text style={styles.codeFunction}>main</Text>() {'{'}</Text>
                        <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>string</Text> name = <Text style={styles.codeString}>"Zohaib"</Text>;</Text>
                        <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>int</Text> age = <Text style={styles.codeNumber}>20</Text>;</Text>
                        <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>float</Text> height = <Text style={styles.codeNumber}>5.8</Text>;</Text>
                        <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>bool</Text> isStudent = <Text style={styles.codeKeyword}>true</Text>;</Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Name: "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> name <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Age: "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> age <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Height: "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> height <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>" ft"</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                        <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Student: "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> isStudent <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>return</Text> <Text style={styles.codeNumber}>0</Text>;</Text>
                        <Text style={styles.codeLine}>{'}'}</Text>
                    </View>

                    {/* Output Section */}
                    <View style={styles.outputSection}>
                        <Text style={styles.outputTitle}>Output:</Text>
                        <View style={styles.outputBlock}>
                            <Text style={styles.outputText}>Name: Zohaib</Text>
                            <Text style={styles.outputText}>Age: 20</Text>
                            <Text style={styles.outputText}>Height: 5.8 ft</Text>
                            <Text style={styles.outputText}>Student: 1</Text>
                        </View>
                        <View style={styles.noteBox}>
                            <Text style={styles.noteText}>
                                <Text style={styles.bold}>Note:</Text> <Text style={styles.codeNumber}>1</Text> means <Text style={styles.highlight}>true</Text> in C++.
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Key Points */}
                <View style={styles.keyPointsCard}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>🔑</Text>
                        <Text style={styles.cardTitle}>Key Points</Text>
                    </View>

                    <View style={styles.keyPoint}>
                        <Text style={styles.keyPointIcon}>▸</Text>
                        <Text style={styles.keyPointText}>
                            Variables store data <Text style={styles.bold}>temporarily</Text> while the program runs.
                        </Text>
                    </View>

                    <View style={styles.keyPoint}>
                        <Text style={styles.keyPointIcon}>▸</Text>
                        <Text style={styles.keyPointText}>
                            Data types define <Text style={styles.bold}>what kind of value</Text> can be stored.
                        </Text>
                    </View>

                    <View style={styles.keyPoint}>
                        <Text style={styles.keyPointIcon}>▸</Text>
                        <Text style={styles.keyPointText}>
                            Always choose <Text style={styles.bold}>meaningful names</Text> for variables.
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
        flexWrap: 'wrap',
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
    analogyBox: {
        flexDirection: 'row',
        backgroundColor: '#FEF3C7',
        borderRadius: 12,
        padding: 16,
        marginTop: 8,
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#F59E0B',
    },
    analogyIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    analogyText: {
        flex: 1,
        fontSize: width * 0.04,
        color: '#92400E',
        lineHeight: 24,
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
        marginBottom: 10,
    },
    miniCodeBlock: {
        backgroundColor: '#1E293B',
        borderRadius: 8,
        padding: 12,
    },
    miniCode: {
        fontSize: width * 0.038,
        color: '#E2E8F0',
        fontFamily: 'monospace',
        lineHeight: 22,
    },
    codeKeyword: {
        color: '#C084FC',
        fontWeight: '600',
    },
    codeNumber: {
        color: '#FBBF24',
    },
    codeComment: {
        color: '#94A3B8',
        fontStyle: 'italic',
    },
    codeString: {
        color: '#34D399',
    },
    codeFunction: {
        color: '#60A5FA',
        fontWeight: '600',
    },
    codeOperator: {
        color: '#F87171',
    },
    ruleItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 14,
        paddingLeft: 8,
    },
    ruleIcon: {
        fontSize: 20,
        color: '#10B981',
        marginRight: 12,
        marginTop: 2,
        fontWeight: '700',
    },
    ruleText: {
        flex: 1,
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 24,
    },
    sectionSubtitle: {
        fontSize: width * 0.042,
        color: '#1E293B',
        fontWeight: '600',
        marginTop: 8,
        marginBottom: 16,
    },
    tableContainer: {
        width: '100%',
        marginTop: 8,
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#6366F1',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 12,
    },
    tableHeaderCell1: {
        flex: 1,
        fontSize: width * 0.04,
        color: 'white',
        fontWeight: '700',
    },
    tableHeaderCell2: {
        flex: 1.5,
        fontSize: width * 0.04,
        color: 'white',
        fontWeight: '700',
    },
    tableRow: {
        flexDirection: 'row',
        backgroundColor: '#F8FAFC',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    tableDataCell1: {
        flex: 1,
        fontSize: width * 0.038,
        color: '#6366F1',
        fontWeight: '700',
        fontFamily: 'monospace',
    },
    tableDataCell2: {
        flex: 1.5,
        fontSize: width * 0.038,
        color: '#475569',
    },
    tableExample: {
        backgroundColor: '#F1F5F9',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    tableExampleText: {
        fontSize: width * 0.036,
        color: '#475569',
        fontFamily: 'monospace',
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
    codeBlock: {
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1',
        marginBottom: 16,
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
    outputSection: {
        marginTop: 8,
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
    keyPointsCard: {
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 6,
        borderWidth: 2,
        borderColor: '#C7D2FE',
    },
    keyPoint: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 14,
        paddingLeft: 8,
    },
    keyPointIcon: {
        fontSize: 20,
        color: '#6366F1',
        marginRight: 12,
        marginTop: 2,
    },
    keyPointText: {
        flex: 1,
        fontSize: width * 0.04,
        color: '#475569',
        lineHeight: 24,
    },
});
