import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function ConditionalStatements() {
    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>🔀 Conditional Statements in C++</Text>
                    <Text style={styles.subtitle}>
                        Make decisions in your programs based on conditions
                    </Text>
                </View>

                {/* What are Conditional Statements */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are Conditional Statements?</Text>
                    </View>
                    <Text style={styles.description}>
                        Conditional statements let a program make decisions based on certain conditions.
                        Think of it like asking a question:
                    </Text>
                    <View style={styles.questionBox}>
                        <Text style={styles.questionText}>
                            "If this happens, do this. Otherwise, do something else."
                        </Text>
                    </View>
                    <Text style={styles.description}>
                        In C++, the most common conditional statements are:
                    </Text>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>if</Text> Statement</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>if-else</Text> Statement</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>if-else if-else</Text> Statement</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}><Text style={styles.bold}>switch</Text> Statement</Text>
                    </View>
                </View>

                {/* 1. if Statement */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>1️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>if Statement</Text>
                    </View>
                    <Text style={styles.description}>
                        Executes a block of code only if a condition is true.
                    </Text>

                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>#include </Text>
                            <Text style={styles.codeString}>&lt;iostream&gt;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>using namespace </Text>
                            <Text style={styles.codeText}>std;</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeFunction}>main</Text>
                            <Text style={styles.codeText}>() {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeText}>age;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Enter your age: "</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    cin </Text>
                            <Text style={styles.codeOperator}>&gt;&gt; </Text>
                            <Text style={styles.codeText}>age;</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>if </Text>
                            <Text style={styles.codeText}>(age </Text>
                            <Text style={styles.codeOperator}>&gt;= </Text>
                            <Text style={styles.codeNumber}>18</Text>
                            <Text style={styles.codeText}>) {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"You are an adult."</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'}</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>return </Text>
                            <Text style={styles.codeNumber}>0</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </Text>
                    </View>
                </View>

                {/* 2. if-else Statement */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>2️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>if-else Statement</Text>
                    </View>
                    <Text style={styles.description}>
                        Executes one block if the condition is true, another block if it is false.
                    </Text>

                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>#include </Text>
                            <Text style={styles.codeString}>&lt;iostream&gt;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>using namespace </Text>
                            <Text style={styles.codeText}>std;</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeFunction}>main</Text>
                            <Text style={styles.codeText}>() {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeText}>number;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Enter a number: "</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    cin </Text>
                            <Text style={styles.codeOperator}>&gt;&gt; </Text>
                            <Text style={styles.codeText}>number;</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>if </Text>
                            <Text style={styles.codeText}>(number </Text>
                            <Text style={styles.codeOperator}>% </Text>
                            <Text style={styles.codeNumber}>2 </Text>
                            <Text style={styles.codeOperator}>== </Text>
                            <Text style={styles.codeNumber}>0</Text>
                            <Text style={styles.codeText}>) {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"The number is even."</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'} </Text>
                            <Text style={styles.codeKeyword}>else </Text>
                            <Text style={styles.codeText}>{'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"The number is odd."</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'}</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>return </Text>
                            <Text style={styles.codeNumber}>0</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </Text>
                    </View>
                </View>

                {/* 3. if-else if-else Statement */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>3️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>if-else if-else Statement</Text>
                    </View>
                    <Text style={styles.description}>
                        Used when there are multiple conditions to check.
                    </Text>

                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>#include </Text>
                            <Text style={styles.codeString}>&lt;iostream&gt;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>using namespace </Text>
                            <Text style={styles.codeText}>std;</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeFunction}>main</Text>
                            <Text style={styles.codeText}>() {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeText}>marks;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Enter your marks: "</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    cin </Text>
                            <Text style={styles.codeOperator}>&gt;&gt; </Text>
                            <Text style={styles.codeText}>marks;</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>if </Text>
                            <Text style={styles.codeText}>(marks </Text>
                            <Text style={styles.codeOperator}>&gt;= </Text>
                            <Text style={styles.codeNumber}>90</Text>
                            <Text style={styles.codeText}>) {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Grade: A"</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'} </Text>
                            <Text style={styles.codeKeyword}>else if </Text>
                            <Text style={styles.codeText}>(marks </Text>
                            <Text style={styles.codeOperator}>&gt;= </Text>
                            <Text style={styles.codeNumber}>75</Text>
                            <Text style={styles.codeText}>) {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Grade: B"</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'} </Text>
                            <Text style={styles.codeKeyword}>else if </Text>
                            <Text style={styles.codeText}>(marks </Text>
                            <Text style={styles.codeOperator}>&gt;= </Text>
                            <Text style={styles.codeNumber}>50</Text>
                            <Text style={styles.codeText}>) {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Grade: C"</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'} </Text>
                            <Text style={styles.codeKeyword}>else </Text>
                            <Text style={styles.codeText}>{'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Grade: F"</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'}</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>return </Text>
                            <Text style={styles.codeNumber}>0</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </Text>
                    </View>
                </View>

                {/* 4. switch Statement */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>4️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>switch Statement</Text>
                    </View>
                    <Text style={styles.description}>
                        Used when you have multiple fixed values to compare a variable against.
                    </Text>

                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>#include </Text>
                            <Text style={styles.codeString}>&lt;iostream&gt;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>using namespace </Text>
                            <Text style={styles.codeText}>std;</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeFunction}>main</Text>
                            <Text style={styles.codeText}>() {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeText}>day;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Enter a number (1-7): "</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    cin </Text>
                            <Text style={styles.codeOperator}>&gt;&gt; </Text>
                            <Text style={styles.codeText}>day;</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>switch</Text>
                            <Text style={styles.codeText}>(day) {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        </Text>
                            <Text style={styles.codeKeyword}>case </Text>
                            <Text style={styles.codeNumber}>1</Text>
                            <Text style={styles.codeText}>: cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Monday"</Text>
                            <Text style={styles.codeText}>; </Text>
                            <Text style={styles.codeKeyword}>break</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        </Text>
                            <Text style={styles.codeKeyword}>case </Text>
                            <Text style={styles.codeNumber}>2</Text>
                            <Text style={styles.codeText}>: cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Tuesday"</Text>
                            <Text style={styles.codeText}>; </Text>
                            <Text style={styles.codeKeyword}>break</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        </Text>
                            <Text style={styles.codeKeyword}>case </Text>
                            <Text style={styles.codeNumber}>3</Text>
                            <Text style={styles.codeText}>: cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Wednesday"</Text>
                            <Text style={styles.codeText}>; </Text>
                            <Text style={styles.codeKeyword}>break</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        </Text>
                            <Text style={styles.codeKeyword}>case </Text>
                            <Text style={styles.codeNumber}>4</Text>
                            <Text style={styles.codeText}>: cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Thursday"</Text>
                            <Text style={styles.codeText}>; </Text>
                            <Text style={styles.codeKeyword}>break</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        </Text>
                            <Text style={styles.codeKeyword}>case </Text>
                            <Text style={styles.codeNumber}>5</Text>
                            <Text style={styles.codeText}>: cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Friday"</Text>
                            <Text style={styles.codeText}>; </Text>
                            <Text style={styles.codeKeyword}>break</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        </Text>
                            <Text style={styles.codeKeyword}>case </Text>
                            <Text style={styles.codeNumber}>6</Text>
                            <Text style={styles.codeText}>: cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Saturday"</Text>
                            <Text style={styles.codeText}>; </Text>
                            <Text style={styles.codeKeyword}>break</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        </Text>
                            <Text style={styles.codeKeyword}>case </Text>
                            <Text style={styles.codeNumber}>7</Text>
                            <Text style={styles.codeText}>: cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Sunday"</Text>
                            <Text style={styles.codeText}>; </Text>
                            <Text style={styles.codeKeyword}>break</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        </Text>
                            <Text style={styles.codeKeyword}>default</Text>
                            <Text style={styles.codeText}>: cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Invalid day"</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'}</Text>
                        </Text>
                        <Text style={styles.codeLine}></Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>return </Text>
                            <Text style={styles.codeNumber}>0</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </Text>
                    </View>
                </View>

                {/* Key Points */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>🔑</Text>
                        <Text style={styles.cardHeaderTitle}>Key Points</Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>
                            Conditional statements control the flow of your program.
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>
                            Use <Text style={styles.bold}>if</Text> for simple decisions.
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>
                            Use <Text style={styles.bold}>if-else if-else</Text> for multiple choices.
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>
                            Use <Text style={styles.bold}>switch</Text> when checking a variable against multiple fixed values.
                        </Text>
                    </View>
                </View>

                {/* Practice Questions */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⭐</Text>
                        <Text style={styles.cardHeaderTitle}>Practice Questions: Conditional Statements</Text>
                    </View>

                    {/* Basic */}
                    <Text style={styles.sectionTitle}>🟢 Basic</Text>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q1.</Text>
                        <Text style={styles.questionText}>
                            Write a program to check if a number is positive or negative.
                        </Text>
                    </View>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q2.</Text>
                        <Text style={styles.questionText}>
                            Write a program to check if a number is even or odd.
                        </Text>
                    </View>

                    {/* Intermediate */}
                    <Text style={styles.sectionTitle}>🟡 Intermediate</Text>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q3.</Text>
                        <Text style={styles.questionText}>
                            Write a program to take a student's marks and print the grade:
                        </Text>
                        <Text style={styles.questionSubText}>
                            90+ → A, 75-89 → B, 50-74 → C, below 50 → F
                        </Text>
                    </View>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q4.</Text>
                        <Text style={styles.questionText}>
                            Write a program to check if a person is eligible to vote (age ≥ 18).
                        </Text>
                    </View>

                    {/* Advanced */}
                    <Text style={styles.sectionTitle}>🔴 Advanced</Text>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q5.</Text>
                        <Text style={styles.questionText}>
                            Write a program to take a month number (1–12) and print the season:
                        </Text>
                        <Text style={styles.questionSubText}>
                            Dec, Jan, Feb → Winter
                        </Text>
                        <Text style={styles.questionSubText}>
                            Mar, Apr, May → Spring
                        </Text>
                        <Text style={styles.questionSubText}>
                            Jun, Jul, Aug → Summer
                        </Text>
                        <Text style={styles.questionSubText}>
                            Sep, Oct, Nov → Autumn
                        </Text>
                    </View>
                </View>

                {/* Bottom Spacing */}
                <View style={{ height: 40 }} />

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4FF',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: width * 0.04,
    },
    header: {
        marginBottom: height * 0.03,
        alignItems: 'center',
    },
    mainTitle: {
        fontSize: width * 0.065,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: height * 0.01,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: width * 0.038,
        color: '#6B7280',
        textAlign: 'center',
        paddingHorizontal: width * 0.05,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: width * 0.045,
        marginBottom: height * 0.02,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: height * 0.015,
    },
    cardHeaderIcon: {
        fontSize: width * 0.06,
        marginRight: width * 0.025,
    },
    cardHeaderTitle: {
        fontSize: width * 0.048,
        fontWeight: 'bold',
        color: '#1F2937',
        flex: 1,
    },
    description: {
        fontSize: width * 0.038,
        color: '#4B5563',
        lineHeight: width * 0.055,
        marginBottom: height * 0.015,
    },
    questionBox: {
        backgroundColor: '#EEF2FF',
        padding: width * 0.04,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1',
        marginBottom: height * 0.015,
    },
    questionText: {
        fontSize: width * 0.04,
        color: '#4338CA',
        fontStyle: 'italic',
        fontWeight: '500',
    },
    bulletPoint: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: height * 0.012,
    },
    bullet: {
        fontSize: width * 0.04,
        marginRight: width * 0.02,
        color: '#6366F1',
    },
    bulletText: {
        fontSize: width * 0.038,
        color: '#4B5563',
        flex: 1,
        lineHeight: width * 0.052,
    },
    bold: {
        fontWeight: 'bold',
        color: '#1F2937',
    },
    codeBlock: {
        backgroundColor: '#1E293B',
        padding: width * 0.04,
        borderRadius: 12,
        marginTop: height * 0.01,
    },
    codeLine: {
        fontSize: width * 0.032,
        lineHeight: width * 0.048,
        fontFamily: 'monospace',
    },
    codeKeyword: {
        color: '#C084FC',
        fontWeight: 'bold',
    },
    codeFunction: {
        color: '#60A5FA',
    },
    codeString: {
        color: '#34D399',
    },
    codeNumber: {
        color: '#FBBF24',
    },
    codeOperator: {
        color: '#F472B6',
    },
    codeText: {
        color: '#E5E7EB',
    },
    sectionTitle: {
        fontSize: width * 0.042,
        fontWeight: 'bold',
        color: '#1F2937',
        marginTop: height * 0.015,
        marginBottom: height * 0.012,
    },
    questionCard: {
        backgroundColor: '#F9FAFB',
        padding: width * 0.035,
        borderRadius: 12,
        marginBottom: height * 0.012,
        borderLeftWidth: 3,
        borderLeftColor: '#6366F1',
    },
    questionNumber: {
        fontSize: width * 0.04,
        fontWeight: 'bold',
        color: '#6366F1',
        marginBottom: height * 0.008,
    },
    questionSubText: {
        fontSize: width * 0.034,
        color: '#6B7280',
        marginLeft: width * 0.04,
        lineHeight: width * 0.048,
    },
});
