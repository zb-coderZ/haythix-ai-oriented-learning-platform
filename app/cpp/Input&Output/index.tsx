import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
const { width, height } = Dimensions.get('window');

export default function InputOutput() {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 20, backgroundColor: '#F0F4FF' }}>
            <View style={styles.container}>

                {/* Header Section */}
                <View style={styles.headerSection}>
                    <Text style={styles.mainTitle}>C++ Input & Output</Text>
                    <Text style={styles.subtitle}>Learn How Programs Talk to Users</Text>
                </View>

                {/* What is Input and Output */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>💬</Text>
                        <Text style={styles.cardTitle}>What is Input and Output?</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        In C++, <Text style={styles.bold}>input</Text> means taking data from the user, and <Text style={styles.bold}>output</Text> means showing data on the screen.
                    </Text>
                    <Text style={styles.paragraph}>
                        This is how your program <Text style={styles.highlight}>interacts with the user</Text>.
                    </Text>
                </View>

                {/* Output Section */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>📤</Text>
                        <Text style={styles.cardTitle}>Output in C++</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        We use <Text style={styles.highlight}>cout</Text> (console output) to display text or values.
                    </Text>

                    <View style={styles.exampleBox}>
                        <Text style={styles.exampleLabel}>Example:</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>#include</Text> <Text style={styles.codeString}>&lt;iostream&gt;</Text></Text>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>using namespace</Text> std;</Text>
                            <Text style={styles.codeLine}></Text>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>int</Text> <Text style={styles.codeFunction}>main</Text>() {'{'}</Text>
                            <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Hello World!"</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                            <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"I am learning C++."</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                            <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>return</Text> <Text style={styles.codeNumber}>0</Text>;</Text>
                            <Text style={styles.codeLine}>{'}'}</Text>
                        </View>
                    </View>

                    <View style={styles.explanationSection}>
                        <Text style={styles.sectionSubtitle}>Explanation:</Text>

                        <View style={styles.explanationItem}>
                            <Text style={styles.explanationCode}>cout</Text>
                            <Text style={styles.explanationArrow}>→</Text>
                            <Text style={styles.explanationText}>prints output on the screen</Text>
                        </View>

                        <View style={styles.explanationItem}>
                            <Text style={styles.explanationCode}>&lt;&lt;</Text>
                            <Text style={styles.explanationArrow}>→</Text>
                            <Text style={styles.explanationText}>sends data to the output</Text>
                        </View>

                        <View style={styles.explanationItem}>
                            <Text style={styles.explanationCode}>endl</Text>
                            <Text style={styles.explanationArrow}>→</Text>
                            <Text style={styles.explanationText}>moves to the next line</Text>
                        </View>
                    </View>
                </View>

                {/* Input Section */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>📥</Text>
                        <Text style={styles.cardTitle}>Input in C++</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        We use <Text style={styles.highlight}>cin</Text> (console input) to get values from the user.
                    </Text>

                    <View style={styles.exampleBox}>
                        <Text style={styles.exampleLabel}>Example:</Text>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>#include</Text> <Text style={styles.codeString}>&lt;iostream&gt;</Text></Text>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>using namespace</Text> std;</Text>
                            <Text style={styles.codeLine}></Text>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>int</Text> <Text style={styles.codeFunction}>main</Text>() {'{'}</Text>
                            <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>int</Text> age;</Text>
                            <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Enter your age: "</Text>;</Text>
                            <Text style={styles.codeLineIndent}>    cin <Text style={styles.codeOperator}>&gt;&gt;</Text> age;</Text>
                            <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Your age is "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> age <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                            <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>return</Text> <Text style={styles.codeNumber}>0</Text>;</Text>
                            <Text style={styles.codeLine}>{'}'}</Text>
                        </View>
                    </View>

                    <View style={styles.explanationSection}>
                        <Text style={styles.sectionSubtitle}>Explanation:</Text>

                        <View style={styles.explanationItem}>
                            <Text style={styles.explanationCode}>cin</Text>
                            <Text style={styles.explanationArrow}>→</Text>
                            <Text style={styles.explanationText}>reads input from the user</Text>
                        </View>

                        <View style={styles.explanationItem}>
                            <Text style={styles.explanationCode}>&gt;&gt;</Text>
                            <Text style={styles.explanationArrow}>→</Text>
                            <Text style={styles.explanationText}>stores the input in a variable</Text>
                        </View>
                    </View>
                </View>

                {/* Multiple Inputs */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardIcon}>🔢</Text>
                        <Text style={styles.cardTitle}>Multiple Inputs</Text>
                    </View>

                    <Text style={styles.paragraph}>
                        You can take <Text style={styles.bold}>more than one input</Text> in a single line:
                    </Text>

                    <View style={styles.exampleBox}>
                        <View style={styles.codeBlock}>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>#include</Text> <Text style={styles.codeString}>&lt;iostream&gt;</Text></Text>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>using namespace</Text> std;</Text>
                            <Text style={styles.codeLine}></Text>
                            <Text style={styles.codeLine}><Text style={styles.codeKeyword}>int</Text> <Text style={styles.codeFunction}>main</Text>() {'{'}</Text>
                            <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>int</Text> a, b;</Text>
                            <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Enter two numbers: "</Text>;</Text>
                            <Text style={styles.codeLineIndent}>    cin <Text style={styles.codeOperator}>&gt;&gt;</Text> a <Text style={styles.codeOperator}>&gt;&gt;</Text> b;</Text>
                            <Text style={styles.codeLineIndent}>    cout <Text style={styles.codeOperator}>&lt;&lt;</Text> <Text style={styles.codeString}>"Sum = "</Text> <Text style={styles.codeOperator}>&lt;&lt;</Text> a + b <Text style={styles.codeOperator}>&lt;&lt;</Text> endl;</Text>
                            <Text style={styles.codeLineIndent}>    <Text style={styles.codeKeyword}>return</Text> <Text style={styles.codeNumber}>0</Text>;</Text>
                            <Text style={styles.codeLine}>{'}'}</Text>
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
                            Always <Text style={styles.bold}>declare the variable type</Text> before using cin.
                        </Text>
                    </View>

                    <View style={styles.keyPoint}>
                        <Text style={styles.keyPointIcon}>▸</Text>
                        <Text style={styles.keyPointText}>
                            Use <Text style={styles.highlight}>cout</Text> to display results, messages, or calculations.
                        </Text>
                    </View>

                    <View style={styles.keyPoint}>
                        <Text style={styles.keyPointIcon}>▸</Text>
                        <Text style={styles.keyPointText}>
                            Input and output make your program <Text style={styles.bold}>interactive</Text>.
                        </Text>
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
                            <Text style={styles.questionText}>Write a program to take your name as input and print it on the screen.</Text>
                        </View>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q2</Text>
                            <Text style={styles.questionText}>Write a program to take two numbers as input and print their sum.</Text>
                        </View>
                    </View>

                    {/* Intermediate Level */}
                    <View style={styles.levelSection}>
                        <Text style={styles.levelBadge}>🟡 Intermediate</Text>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q3</Text>
                            <Text style={styles.questionText}>Write a program to take length and breadth of a rectangle and print its area.</Text>
                        </View>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q4</Text>
                            <Text style={styles.questionText}>Write a program to take three numbers and print the largest number.</Text>
                        </View>
                    </View>

                    {/* Advanced Level */}
                    <View style={styles.levelSection}>
                        <Text style={styles.levelBadge}>🔴 Advanced</Text>
                    </View>

                    <View style={styles.questionCard}>
                        <View style={styles.questionHeader}>
                            <Text style={styles.questionNumber}>Q5</Text>
                            <Text style={styles.questionText}>Write a program to take a student's name, age, and marks in three subjects, then calculate and display the total marks along with the student's name and age.</Text>
                        </View>
                    </View>

                    <View style={styles.practiceNote}>
                        <Text style={styles.practiceNoteText}>
                            💪 Practice these to master input and output operations!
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
    explanationSection: {
        marginTop: 16,
    },
    sectionSubtitle: {
        fontSize: width * 0.042,
        color: '#1E293B',
        fontWeight: '700',
        marginBottom: 12,
    },
    explanationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        borderLeftWidth: 3,
        borderLeftColor: '#6366F1',
    },
    explanationCode: {
        fontSize: width * 0.04,
        color: '#6366F1',
        fontWeight: '700',
        fontFamily: 'monospace',
        minWidth: 60,
    },
    explanationArrow: {
        fontSize: width * 0.04,
        color: '#94A3B8',
        marginHorizontal: 8,
    },
    explanationText: {
        flex: 1,
        fontSize: width * 0.038,
        color: '#475569',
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