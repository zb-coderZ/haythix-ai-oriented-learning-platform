import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function LoopingStatements() {
    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>🔁 Looping Statements in C++</Text>
                    <Text style={styles.subtitle}>
                        Repeat code efficiently with loops
                    </Text>
                </View>

                {/* What are Loops */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>💡</Text>
                        <Text style={styles.cardHeaderTitle}>What are Loops?</Text>
                    </View>
                    <Text style={styles.description}>
                        Loops are used to repeat a block of code multiple times without writing it again and again.
                        Think of it as automating repeated tasks.
                    </Text>
                </View>

                {/* 1. for Loop */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>1️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>for Loop</Text>
                    </View>
                    <Text style={styles.description}>
                        Used when you know how many times you want to repeat something.
                    </Text>

                    <Text style={styles.syntaxLabel}>The basic structure of a for loop looks like this:</Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>for</Text>
                            <Text style={styles.codeText}>(initialization; condition; increment/decrement) {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeComment}>    // code to repeat</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </Text>
                    </View>

                    <Text style={styles.description}>
                        Now let's understand each part step by step:
                    </Text>

                    {/* 1. Initialization */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>1. Initialization</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>This is where you start your loop.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>Usually, you create a counter variable here.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>It runs only once at the beginning of the loop.</Text>
                        </View>
                        <Text style={styles.partExample}>Example:</Text>
                        <View style={styles.inlineCodeBlock}>
                            <Text style={styles.inlineCode}>
                                <Text style={styles.codeKeyword}>int </Text>
                                <Text style={styles.codeText}>i = </Text>
                                <Text style={styles.codeNumber}>1</Text>
                                <Text style={styles.codeText}>;  </Text>
                                <Text style={styles.codeComment}>// starting point</Text>
                            </Text>
                        </View>
                    </View>

                    {/* 2. Condition */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>2. Condition</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>This tells the loop how long to run.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>The loop keeps repeating as long as this condition is true.</Text>
                        </View>
                        <Text style={styles.partExample}>Example:</Text>
                        <View style={styles.inlineCodeBlock}>
                            <Text style={styles.inlineCode}>
                                <Text style={styles.codeText}>i </Text>
                                <Text style={styles.codeOperator}>&lt;= </Text>
                                <Text style={styles.codeNumber}>5</Text>
                                <Text style={styles.codeText}>  </Text>
                                <Text style={styles.codeComment}>// loop will run while i is less than or equal to 5</Text>
                            </Text>
                        </View>
                    </View>

                    {/* 3. Increment/Decrement */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>3. Increment / Decrement</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>This changes the counter variable each time the loop runs.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>
                                <Text style={styles.codeText}>i++</Text> → increases by 1
                            </Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>
                                <Text style={styles.codeText}>i--</Text> → decreases by 1
                            </Text>
                        </View>
                        <Text style={styles.partExample}>Example:</Text>
                        <View style={styles.inlineCodeBlock}>
                            <Text style={styles.inlineCode}>
                                <Text style={styles.codeText}>i</Text>
                                <Text style={styles.codeOperator}>++</Text>
                                <Text style={styles.codeText}>  </Text>
                                <Text style={styles.codeComment}>// increase i by 1 after each iteration</Text>
                            </Text>
                        </View>
                    </View>

                    {/* 4. Loop Body */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>4. Loop Body</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>The code inside {'{ }'} is called the loop body.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>This code executes repeatedly as long as the condition is true.</Text>
                        </View>
                        <Text style={styles.partExample}>Example:</Text>
                        <View style={styles.inlineCodeBlock}>
                            <Text style={styles.inlineCode}>
                                <Text style={styles.codeText}>cout </Text>
                                <Text style={styles.codeOperator}>&lt;&lt; </Text>
                                <Text style={styles.codeText}>i </Text>
                                <Text style={styles.codeOperator}>&lt;&lt; </Text>
                                <Text style={styles.codeText}>endl;  </Text>
                                <Text style={styles.codeComment}>// prints the current value of i</Text>
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.exampleLabel}>Full Example</Text>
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
                            <Text style={styles.codeKeyword}>for</Text>
                            <Text style={styles.codeText}>(</Text>
                            <Text style={styles.codeKeyword}>int </Text>
                            <Text style={styles.codeText}>i = </Text>
                            <Text style={styles.codeNumber}>1</Text>
                            <Text style={styles.codeText}>; i </Text>
                            <Text style={styles.codeOperator}>&lt;= </Text>
                            <Text style={styles.codeNumber}>5</Text>
                            <Text style={styles.codeText}>; i</Text>
                            <Text style={styles.codeOperator}>++</Text>
                            <Text style={styles.codeText}>) {'{'}</Text>
                            <Text style={styles.codeComment}>   // initialization; condition; increment</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Number: "</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>i </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                            <Text style={styles.codeComment}>   // loop body</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'}</Text>
                        </Text>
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

                    <Text style={styles.outputLabel}>Output:</Text>
                    <View style={styles.outputBox}>
                        <Text style={styles.outputText}>Number: 1</Text>
                        <Text style={styles.outputText}>Number: 2</Text>
                        <Text style={styles.outputText}>Number: 3</Text>
                        <Text style={styles.outputText}>Number: 4</Text>
                        <Text style={styles.outputText}>Number: 5</Text>
                    </View>
                </View>

                {/* 2. while Loop */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>2️⃣</Text>
                        <Text style={styles.cardHeaderTitle}>while Loop</Text>
                    </View>
                    <Text style={styles.description}>
                        The while loop repeats a block of code as long as a condition is true.
                    </Text>

                    <Text style={styles.syntaxLabel}>Syntax:</Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>while</Text>
                            <Text style={styles.codeText}>(condition) {'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeComment}>    // code to repeat</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>{'}'}</Text>
                        </Text>
                    </View>

                    <Text style={styles.description}>
                        <Text style={styles.bold}>Step by Step</Text>
                    </Text>

                    {/* Condition */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>Condition:</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>The loop first checks the condition.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>If it is true, the loop runs.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>If it is false, the loop does not run at all.</Text>
                        </View>
                    </View>

                    {/* Loop Body */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>Loop Body:</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>The code inside {'{ }'} executes repeatedly while the condition is true.</Text>
                        </View>
                    </View>

                    {/* Counter / Update */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>Counter / Update:</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>You must update a variable inside the loop to eventually make the condition false, otherwise the loop runs forever (infinite loop).</Text>
                        </View>
                    </View>

                    <Text style={styles.exampleLabel}>Example:</Text>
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
                            <Text style={styles.codeText}>i = </Text>
                            <Text style={styles.codeNumber}>1</Text>
                            <Text style={styles.codeText}>;</Text>
                            <Text style={styles.codeComment}>          // initialization</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>while</Text>
                            <Text style={styles.codeText}>(i </Text>
                            <Text style={styles.codeOperator}>&lt;= </Text>
                            <Text style={styles.codeNumber}>5</Text>
                            <Text style={styles.codeText}>) {'{'}</Text>
                            <Text style={styles.codeComment}>     // condition</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Number: "</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>i </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                            <Text style={styles.codeComment}>  // loop body</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        i</Text>
                            <Text style={styles.codeOperator}>++</Text>
                            <Text style={styles.codeText}>;</Text>
                            <Text style={styles.codeComment}>            // increment</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'}</Text>
                        </Text>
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

                    <Text style={styles.outputLabel}>Output:</Text>
                    <View style={styles.outputBox}>
                        <Text style={styles.outputText}>Number: 1</Text>
                        <Text style={styles.outputText}>Number: 2</Text>
                        <Text style={styles.outputText}>Number: 3</Text>
                        <Text style={styles.outputText}>Number: 4</Text>
                        <Text style={styles.outputText}>Number: 5</Text>
                    </View>

                    <View style={styles.rememberBox}>
                        <Text style={styles.rememberTitle}>Easy Way to Remember while Loop</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}><Text style={styles.bold}>Check first, then run.</Text></Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>If condition is false initially → loop doesn't run.</Text>
                        </View>
                    </View>
                </View>

                {/* 3. do-while Loop */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⭐</Text>
                        <Text style={styles.cardHeaderTitle}>do-while Loop</Text>
                    </View>
                    <Text style={styles.description}>
                        The do-while loop is similar to while, but it runs the code at least once before checking the condition.
                    </Text>

                    <Text style={styles.syntaxLabel}>Syntax:</Text>
                    <View style={styles.codeBlock}>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeKeyword}>do </Text>
                            <Text style={styles.codeText}>{'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeComment}>    // code to repeat</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>{'}'} </Text>
                            <Text style={styles.codeKeyword}>while</Text>
                            <Text style={styles.codeText}>(condition);</Text>
                        </Text>
                    </View>

                    <Text style={styles.description}>
                        <Text style={styles.bold}>Step by Step</Text>
                    </Text>

                    {/* Loop Body */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>Loop Body:</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>The code inside {'{ }'} runs first, without checking the condition.</Text>
                        </View>
                    </View>

                    {/* Condition Check */}
                    <View style={styles.partCard}>
                        <Text style={styles.partTitle}>Condition Check:</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>After running, the loop checks the condition.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>If true, it repeats.</Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>•</Text>
                            <Text style={styles.bulletText}>If false, it stops.</Text>
                        </View>
                    </View>

                    <Text style={styles.exampleLabel}>Example:</Text>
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
                            <Text style={styles.codeText}>i = </Text>
                            <Text style={styles.codeNumber}>1</Text>
                            <Text style={styles.codeText}>;</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    </Text>
                            <Text style={styles.codeKeyword}>do </Text>
                            <Text style={styles.codeText}>{'{'}</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        cout </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeString}>"Number: "</Text>
                            <Text style={styles.codeText}> </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>i </Text>
                            <Text style={styles.codeOperator}>&lt;&lt; </Text>
                            <Text style={styles.codeText}>endl;</Text>
                            <Text style={styles.codeComment}>  // loop body runs first</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>        i</Text>
                            <Text style={styles.codeOperator}>++</Text>
                            <Text style={styles.codeText}>;</Text>
                            <Text style={styles.codeComment}>                              // increment</Text>
                        </Text>
                        <Text style={styles.codeLine}>
                            <Text style={styles.codeText}>    {'}'} </Text>
                            <Text style={styles.codeKeyword}>while</Text>
                            <Text style={styles.codeText}>(i </Text>
                            <Text style={styles.codeOperator}>&lt;= </Text>
                            <Text style={styles.codeNumber}>5</Text>
                            <Text style={styles.codeText}>);</Text>
                            <Text style={styles.codeComment}>                       // condition checked after</Text>
                        </Text>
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

                    <Text style={styles.outputLabel}>Output:</Text>
                    <View style={styles.outputBox}>
                        <Text style={styles.outputText}>Number: 1</Text>
                        <Text style={styles.outputText}>Number: 2</Text>
                        <Text style={styles.outputText}>Number: 3</Text>
                        <Text style={styles.outputText}>Number: 4</Text>
                        <Text style={styles.outputText}>Number: 5</Text>
                    </View>

                    <View style={styles.rememberBox}>
                        <Text style={styles.rememberTitle}>Easy Way to Remember do-while</Text>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}><Text style={styles.bold}>Run first, check later.</Text></Text>
                        </View>
                        <View style={styles.bulletPoint}>
                            <Text style={styles.bullet}>✓</Text>
                            <Text style={styles.bulletText}>Always runs at least once, even if the condition is false initially.</Text>
                        </View>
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
                            Use <Text style={styles.bold}>for</Text> when you know the number of repetitions.
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>
                            Use <Text style={styles.bold}>while</Text> when the number of repetitions is unknown.
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>
                            Use <Text style={styles.bold}>do-while</Text> to execute at least once, then check the condition.
                        </Text>
                    </View>
                    <View style={styles.bulletPoint}>
                        <Text style={styles.bullet}>✓</Text>
                        <Text style={styles.bulletText}>
                            Loops help avoid repeating code and make programs efficient.
                        </Text>
                    </View>
                </View>

                {/* Practice Questions */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardHeaderIcon}>⭐</Text>
                        <Text style={styles.cardHeaderTitle}>Practice Questions: Looping Statements</Text>
                    </View>

                    {/* Basic */}
                    <Text style={styles.sectionTitle}>🟢 Basic</Text>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q1.</Text>
                        <Text style={styles.questionText}>
                            Write a program to print numbers from 1 to 10 using a for loop.
                        </Text>
                    </View>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q2.</Text>
                        <Text style={styles.questionText}>
                            Write a program to print "Hello World" 5 times using a while loop.
                        </Text>
                    </View>

                    {/* Intermediate */}
                    <Text style={styles.sectionTitle}>🟡 Intermediate</Text>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q3.</Text>
                        <Text style={styles.questionText}>
                            WAP that finds & display sum of following series:
                            1/2 + 2/3 + 3/4 + 4/5 +……………….+ 49/50                         </Text>
                    </View>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q4.</Text>
                        <Text style={styles.questionText}>
                            WAP that takes value of a year 1900 & 2000. Print all the leap years from 1900 to the year
                            entered by user.
                        </Text>
                    </View>

                    {/* Advanced */}
                    <Text style={styles.sectionTitle}>🔴 Advanced</Text>

                    <View style={styles.questionCard}>
                        <Text style={styles.questionNumber}>Q5.</Text>
                        <Text style={styles.questionText}>
                            WAP that takes 2 numbers as range and then find and display all the palindrome numbers
                            b/w the range.
                            e.g. If user enters 50 and 1000 then program should display all the palindromes b/w
                            range.                         </Text>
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
    syntaxLabel: {
        fontSize: width * 0.04,
        fontWeight: 'bold',
        color: '#6366F1',
        marginTop: height * 0.01,
        marginBottom: height * 0.008,
    },
    exampleLabel: {
        fontSize: width * 0.04,
        fontWeight: 'bold',
        color: '#6366F1',
        marginTop: height * 0.015,
        marginBottom: height * 0.008,
    },
    outputLabel: {
        fontSize: width * 0.04,
        fontWeight: 'bold',
        color: '#10B981',
        marginTop: height * 0.015,
        marginBottom: height * 0.008,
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
        marginTop: height * 0.005,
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
    codeComment: {
        color: '#94A3B8',
        fontStyle: 'italic',
    },
    outputBox: {
        backgroundColor: '#F0FDF4',
        padding: width * 0.04,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
    },
    outputText: {
        fontSize: width * 0.036,
        color: '#065F46',
        fontFamily: 'monospace',
        lineHeight: width * 0.05,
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
    questionText: {
        fontSize: width * 0.038,
        color: '#4B5563',
        lineHeight: width * 0.052,
    },
    partCard: {
        backgroundColor: '#F9FAFB',
        padding: width * 0.035,
        borderRadius: 12,
        marginBottom: height * 0.015,
        borderLeftWidth: 3,
        borderLeftColor: '#6366F1',
    },
    partTitle: {
        fontSize: width * 0.042,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: height * 0.012,
    },
    partExample: {
        fontSize: width * 0.036,
        fontWeight: '600',
        color: '#6366F1',
        marginTop: height * 0.01,
        marginBottom: height * 0.008,
    },
    inlineCodeBlock: {
        backgroundColor: '#1E293B',
        padding: width * 0.03,
        borderRadius: 8,
    },
    inlineCode: {
        fontSize: width * 0.032,
        fontFamily: 'monospace',
        lineHeight: width * 0.048,
    },
    rememberBox: {
        backgroundColor: '#EEF2FF',
        padding: width * 0.04,
        borderRadius: 12,
        marginTop: height * 0.015,
        borderLeftWidth: 4,
        borderLeftColor: '#6366F1',
    },
    rememberTitle: {
        fontSize: width * 0.04,
        fontWeight: 'bold',
        color: '#4338CA',
        marginBottom: height * 0.012,
    },
});
