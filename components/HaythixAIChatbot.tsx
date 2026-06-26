import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Dimensions,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface Message {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: Date;
}

interface HaythixAIChatbotProps {
    visible: boolean;
    onClose: () => void;
    topic?: string;
}

const topicConfigs: Record<string, {
    welcome: string;
    suggestions: string[];
    systemPrompt: string;
}> = {
    'C++': {
        welcome: "Hi! I'm your C++ Learning Assistant. I'll help you master C++ from basics to advanced concepts. Ask me anything!",
        suggestions: [
            "What are pointers?",
            "Explain classes and objects",
            "How do arrays work?",
            "What is inheritance?"
        ],
        systemPrompt: "You are a C++ programming expert helping students learn. Provide clear, concise explanations with code examples."
    },
    'Python': {
        welcome: "Hello! I'm your Python learning assistant. Ask me anything about Python!",
        suggestions: [
            "Explain list comprehensions",
            "What are decorators?",
            "Difference between list and tuple",
            "How to handle exceptions?"
        ],
        systemPrompt: "You are a Python programming expert helping students learn."
    },
    'JavaScript': {
        welcome: "Hello! I'm your JavaScript learning assistant. Ask me anything!",
        suggestions: [
            "Explain closures",
            "What is async/await?",
            "Difference between var, let, and const",
            "How does 'this' work?"
        ],
        systemPrompt: "You are a JavaScript programming expert helping students learn."
    }
};

export default function HaythixAIChatbot({ visible, onClose, topic = 'C++' }: HaythixAIChatbotProps) {
    const config = topicConfigs[topic] || topicConfigs['C++'];

    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: config.welcome,
            isUser: false,
            timestamp: new Date(),
        },
    ]);
    const [inputText, setInputText] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const AI_CONFIG = {
        provider: 'gemini' as 'openai' | 'gemini' | 'deepseek',
        openaiKey: 'YOUR_OPENAI_API_KEY',
        // For production, use environment variable. Fallback to hardcoded for development.
        geminiKey: process.env.GEMINI_API_KEY || 'AIzaSyAR5dL50LLWz4CiCZL7e5V3uQq7-gJhZDM',
        deepseekKey: 'YOUR_DEEPSEEK_API_KEY',
    };

    const handleSend = async (text?: string) => {
        const messageText = text || inputText;
        if (messageText.trim()) {
            const userMessage: Message = {
                id: Date.now().toString(),
                text: messageText,
                isUser: true,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, userMessage]);
            setInputText('');
            setShowSuggestions(false);
            setIsLoading(true);

            await generateAIResponse(messageText, topic);
        }
    };

    const generateAIResponse = async (userQuery: string, currentTopic: string) => {
        const query = userQuery.toLowerCase();
        let responseText = getHardcodedResponse(query, currentTopic);

        // If no hardcoded response found, use AI API
        if (responseText === null) {
            try {
                console.log('Calling Gemini API for:', userQuery);
                responseText = await getAIApiResponse(userQuery, currentTopic);
                console.log('Gemini API Response received');
            } catch (error: any) {
                console.error('API Error:', error);
                responseText = `I encountered an error connecting to the AI service.\n\nError: ${error.message || 'Unknown error'}\n\nPlease check:\n• Your API key is correct\n• You have internet connection\n• The API service is available\n\nMeanwhile, try asking about specific C++ topics like:\n• pointers\n• classes\n• arrays\n• inheritance`;
            }
        }

        const aiResponse: Message = {
            id: (Date.now() + 1).toString(),
            text: responseText,
            isUser: false,
            timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiResponse]);
        setIsLoading(false);
    };

    const getHardcodedResponse = (query: string, currentTopic: string): string | null => {
        // About Creator/Developer
        if (query.includes('creator') || query.includes('developer') || query.includes('made you') ||
            query.includes('built you') || query.includes('who created') || query.includes('your owner') ||
            query.includes('who made') || query.includes('your maker') || query.includes('developed you')) {
            return `👨‍💻 About My Creator:\n\nI was created by Zohaib Zulfiqar, a passionate software developer and educator.\n\n🎓 About Zohaib:\n• Frontend developer\n• Educational technology enthusiast\n• Creator of Haythix learning platform\n• Dedicated to making programming education accessible\n\n💡 Vision:\nZohaib created Haythix to help students master Data Structures & Algorithms through interactive learning and AI-powered assistance.\n\n🚀 Mission:\nMaking quality programming education available to everyone, with personalized AI tutoring and comprehensive curriculum.\n\nThis chatbot is part of the Haythix ecosystem, designed to provide instant, accurate answers to your programming questions!\n\n"Education is the key to unlock potential" - Zohaib Zulfiqar`;
        }

        if (currentTopic === 'C++') {
            // Introduction & Basics
            if (query.includes('introduction') || query.includes('what is c++') || query.includes('history')) {
                return `📚 C++ Introduction:\n\nC++ is a powerful, high-performance programming language created by Bjarne Stroustrup in 1979.\n\nKey Features:\n✓ Object-oriented\n✓ Fast and efficient\n✓ Low-level memory control\n✓ Rich standard library\n\nWhere it's used:\n• Game engines (Unreal Engine)\n• Operating systems (Windows, Linux)\n• Embedded systems\n• High-performance applications\n• Banking systems\n\nC++ = C with Classes + Modern features!`;
            }

            // Syntax & Structure
            if (query.includes('syntax') || query.includes('structure') || query.includes('basic program')) {
                return `🔤 C++ Program Structure:\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!";\n    return 0;\n}\n\nKey Components:\n• #include - Preprocessor directive\n• using namespace - Avoid std:: prefix\n• main() - Entry point\n• {} - Code block\n• ; - Statement terminator\n• return 0 - Success status`;
            }

            // Variables & Data Types
            if (query.includes('variable') || query.includes('data type') || query.includes('datatype')) {
                return `📦 C++ Data Types:\n\nBasic Types:\n• int (4 bytes) - whole numbers\n• float (4 bytes) - decimals\n• double (8 bytes) - large decimals\n• char (1 byte) - single character\n• bool (1 byte) - true/false\n• string - text\n\nExample:\nint age = 25;\nfloat price = 99.99;\nchar grade = 'A';\nbool passed = true;\nstring name = "Ahmed";\n\nRules:\n✓ Declare before use\n✓ Case-sensitive\n✓ Cannot start with number`;
            }

            // Input & Output
            if (query.includes('input') || query.includes('output') || query.includes('cin') || query.includes('cout')) {
                return `⌨️ C++ Input/Output:\n\nOutput (cout):\ncout << "Hello";\ncout << "Value: " << x;\ncout << x << " " << y << endl;\n\nInput (cin):\nint age;\ncin >> age;\n\nMultiple inputs:\nint a, b;\ncin >> a >> b;\n\nString input:\nstring name;\ngetline(cin, name);  // With spaces\n\nTips:\n• endl or \\n for new line\n• Chain << for multiple outputs\n• cin stops at whitespace`;
            }

            // Operators
            if (query.includes('operator')) {
                return `🔧 C++ Operators:\n\nArithmetic:\n+ (add), - (subtract), * (multiply)\n/ (divide), % (modulo)\n\nComparison:\n== (equal), != (not equal)\n> (greater), < (less)\n>= , <=\n\nLogical:\n&& (AND), || (OR), ! (NOT)\n\nAssignment:\n= , += , -= , *= , /=\nx += 5;  // x = x + 5\n\nIncrement/Decrement:\n++ (add 1), -- (subtract 1)\ncount++;  // Post-increment\n++count;  // Pre-increment`;
            }

            // Control Flow
            if (query.includes('if') || query.includes('else') || query.includes('switch') || query.includes('conditional')) {
                return `🔀 C++ Control Flow:\n\nIf-Else:\nif (score >= 90) {\n    cout << "A Grade";\n} else if (score >= 80) {\n    cout << "B Grade";\n} else {\n    cout << "Keep trying!";\n}\n\nSwitch:\nswitch(day) {\n    case 1:\n        cout << "Monday";\n        break;\n    case 2:\n        cout << "Tuesday";\n        break;\n    default:\n        cout << "Other";\n}\n\nTernary:\nstring result = (age >= 18) ? "Adult" : "Minor";`;
            }

            // Loops
            if (query.includes('loop') || query.includes('for') || query.includes('while')) {
                return `🔁 C++ Loops:\n\nFor Loop:\nfor (int i = 0; i < 5; i++) {\n    cout << i << " ";\n}\n// Output: 0 1 2 3 4\n\nWhile Loop:\nint i = 0;\nwhile (i < 5) {\n    cout << i++;\n}\n\nDo-While:\ndo {\n    cout << "Runs once minimum";\n} while (condition);\n\nLoop Control:\nbreak;     // Exit loop\ncontinue;  // Skip iteration\n\nNested Loop:\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        cout << i << j;\n    }\n}`;
            }

            // Functions
            if (query.includes('function') || query.includes('method')) {
                return `⚡ C++ Functions:\n\nDefine:\nint add(int a, int b) {\n    return a + b;\n}\n\nCall:\nint result = add(5, 3);\n\nVoid function:\nvoid greet() {\n    cout << "Hello!";\n}\n\nFunction with default:\nvoid print(string msg = "Hi") {\n    cout << msg;\n}\n\nBenefits:\n✓ Reusability\n✓ Organization\n✓ Easier debugging\n✓ Modularity\n\nPass by value (default):\nvoid change(int x) {\n    x = 10;  // Won't affect original\n}`;
            }

            // Arrays
            if (query.includes('array')) {
                return `📊 C++ Arrays:\n\nDeclaration:\nint numbers[5];\nint scores[3] = {90, 85, 95};\nstring names[4] = {"Ali", "Sara"};\n\nAccess:\nscores[0] = 100;  // First element\ncout << scores[2];  // Third element\n\nLoop through:\nfor (int i = 0; i < 5; i++) {\n    cout << numbers[i];\n}\n\nMulti-dimensional:\nint matrix[3][3] = {\n    {1, 2, 3},\n    {4, 5, 6},\n    {7, 8, 9}\n};\n\nRemember:\n• 0-indexed (start at 0)\n• Fixed size\n• Same data type\n• No bounds checking`;
            }

            // Strings
            if (query.includes('string')) {
                return `📝 C++ Strings:\n\nDeclaration:\nstring name = "Haythix";\nstring text = "Hello " + name;\n\nUseful Functions:\nname.length()        // Get length\nname[0]             // Access char\nname.substr(0, 3)   // Substring\nname.find("x")      // Find position\nname.empty()        // Check empty\nname.append(" AI") // Add text\nname.compare(str2)  // Compare\n\nInput with spaces:\nstring fullName;\ngetline(cin, fullName);\n\nConversion:\nint num = stoi("123");  // String to int\nstring str = to_string(123);  // Int to string\n\nAdvantage: Easier than char arrays!`;
            }

            // Pointers
            if (query.includes('pointer')) {
                return `👉 C++ Pointers:\n\nBasic concept:\nint value = 10;\nint* ptr = &value;  // & = address of\n\nAccess value:\ncout << *ptr;  // * = value at\n// Output: 10\n\nThink:\n📦 value = box with 10\n📍 ptr = location of box\n\nPointer operations:\nptr++;     // Move to next address\n*ptr = 20; // Change value\n\nNull pointer:\nint* ptr = nullptr;  // Safe empty\n\nDynamic memory:\nint* p = new int(5);\ndelete p;  // Must free!\n\nWhy use:\n✓ Dynamic allocation\n✓ Efficient large data\n✓ Build data structures\n✓ Function references`;
            }

            // Classes & OOP
            if (query.includes('class') || query.includes('object') || query.includes('oop')) {
                return `🏗️ C++ Classes & Objects:\n\nClass (Blueprint):\nclass Student {\npublic:\n    string name;\n    int age;\n    \n    void study() {\n        cout << name << " studying";\n    }\n};\n\nObject (Instance):\nStudent s1;\ns1.name = "Ali";\ns1.age = 20;\ns1.study();\n\nConstructor:\nclass Student {\npublic:\n    Student(string n) {\n        name = n;\n    }\n};\n\nOOP Concepts:\n✓ Encapsulation (hide data)\n✓ Inheritance (reuse code)\n✓ Polymorphism (many forms)\n✓ Abstraction (hide complexity)\n\nAccess:\npublic - accessible anywhere\nprivate - class only\nprotected - class + children`;
            }

            // Inheritance
            if (query.includes('inherit')) {
                return `👨‍👦 C++ Inheritance:\n\nBase Class:\nclass Animal {\npublic:\n    void eat() {\n        cout << "Eating";\n    }\n};\n\nDerived Class:\nclass Dog : public Animal {\npublic:\n    void bark() {\n        cout << "Woof!";\n    }\n};\n\nUsage:\nDog myDog;\nmyDog.eat();   // From Animal\nmyDog.bark();  // From Dog\n\nTypes:\n• Single - one parent\n• Multiple - many parents\n• Multilevel - chain\n• Hierarchical - many children\n• Hybrid - combination\n\nAccess modes:\npublic: public stays public\nprotected: public becomes protected\nprivate: all become private`;
            }

            // Polymorphism
            if (query.includes('polymorphism') || query.includes('virtual') || query.includes('override')) {
                return `🎭 C++ Polymorphism:\n\nVirtual Functions:\nclass Shape {\npublic:\n    virtual void draw() {\n        cout << "Drawing shape";\n    }\n};\n\nclass Circle : public Shape {\npublic:\n    void draw() override {\n        cout << "Drawing circle";\n    }\n};\n\nRuntime polymorphism:\nShape* s = new Circle();\ns->draw();  // Calls Circle's draw\n\nPure Virtual (Abstract):\nclass Shape {\npublic:\n    virtual void draw() = 0;\n};\n\nTypes:\n• Compile-time (overloading)\n• Runtime (virtual functions)\n\nBenefit: Flexible, extensible code`;
            }

            // References
            if (query.includes('reference') || query.includes('pass by reference')) {
                return `🔗 C++ References:\n\nReference = Alias:\nint x = 10;\nint& ref = x;\nref = 20;\ncout << x;  // 20\n\nPass by reference:\nvoid increment(int& x) {\n    x++;  // Modifies original\n}\n\nint num = 5;\nincrement(num);\ncout << num;  // 6\n\nReference vs Pointer:\n\nReference:\n✓ Cleaner syntax\n✓ Must be initialized\n✓ Cannot be null\n✓ Cannot change target\n\nPointer:\n✓ More flexible\n✓ Can be null\n✓ Can change target\n✓ Needs * and &\n\nUse reference for:\n• Function parameters\n• Avoiding copies\n• Cleaner code`;
            }

            // Memory Management
            if (query.includes('memory') || query.includes('heap') || query.includes('stack') || query.includes('new') || query.includes('delete')) {
                return `💾 C++ Memory Management:\n\nStack (Automatic):\nint x = 10;\n// Fast, limited, auto-cleanup\n\nHeap (Dynamic):\nint* ptr = new int(10);\ndelete ptr;  // MUST free!\n\nArray on heap:\nint* arr = new int[5];\ndelete[] arr;  // Use delete[]\n\nStack vs Heap:\n\nStack:\n✓ Fast access\n✓ Auto cleanup\n✓ Limited size\n✓ LIFO order\n\nHeap:\n✓ Flexible size\n✓ Manual cleanup\n✓ Slower access\n✓ Fragmentation risk\n\n⚠️ Memory Leak:\nint* p = new int(5);\n// Forgot delete p;\n\nRule: Every new needs delete!`;
            }

            // Structures
            if (query.includes('struct')) {
                return `📋 C++ Structures:\n\nDefine:\nstruct Student {\n    string name;\n    int rollNo;\n    float marks;\n};\n\nUse:\nStudent s1;\ns1.name = "Ahmed";\ns1.rollNo = 101;\ns1.marks = 95.5;\n\nWith constructor:\nstruct Point {\n    int x, y;\n    Point(int a, int b) {\n        x = a;\n        y = b;\n    }\n};\n\nStruct vs Class:\n• Struct: public by default\n• Class: private by default\n• Otherwise identical!\n\nUse struct for:\n✓ Simple data grouping\n✓ No complex logic\n✓ Public data\n\nArray of structs:\nStudent students[100];`;
            }

            // File Handling
            if (query.includes('file')) {
                return `📁 C++ File Handling:\n\nWrite to file:\n#include <fstream>\n\nofstream file("data.txt");\nfile << "Hello File!";\nfile << age << endl;\nfile.close();\n\nRead from file:\nifstream file("data.txt");\nstring line;\nwhile (getline(file, line)) {\n    cout << line;\n}\nfile.close();\n\nCheck if open:\nif (file.is_open()) {\n    // File operations\n}\n\nFile Modes:\nios::in   - Read\nios::out  - Write\nios::app  - Append\nios::binary - Binary mode\n\nBinary file:\nofstream file("data.bin", ios::binary);\n\n⚠️ Always close files!`;
            }

            // Exception Handling
            if (query.includes('exception') || query.includes('try') || query.includes('catch') || query.includes('error handling')) {
                return `⚠️ C++ Exception Handling:\n\nBasic try-catch:\ntry {\n    int age = -5;\n    if (age < 0)\n        throw "Invalid age!";\n} catch (const char* msg) {\n    cout << "Error: " << msg;\n}\n\nMultiple catches:\ntry {\n    // risky code\n} catch (int e) {\n    cout << "Int error";\n} catch (double e) {\n    cout << "Double error";\n} catch (...) {\n    cout << "Unknown error";\n}\n\nStandard exceptions:\n#include <stdexcept>\n\nthrow runtime_error("Error!");\nthrow invalid_argument("Bad arg!");\nthrow out_of_range("Index!");\n\nRe-throwing:\ncatch (exception& e) {\n    cout << e.what();\n    throw;  // Re-throw\n}\n\nBenefit: Graceful error handling`;
            }

            // Templates
            if (query.includes('template')) {
                return `🎯 C++ Templates:\n\nFunction template:\ntemplate <typename T>\nT maximum(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nUsage:\ncout << maximum(5, 10);        // int\ncout << maximum(5.5, 2.3);     // double\ncout << maximum('a', 'z');     // char\n\nClass template:\ntemplate <class T>\nclass Box {\n    T value;\npublic:\n    Box(T v) : value(v) {}\n    T getValue() { return value; }\n};\n\nUsage:\nBox<int> intBox(10);\nBox<string> strBox("Hi");\n\nMultiple parameters:\ntemplate <class T, class U>\npair<T, U> makePair(T a, U b) {\n    return {a, b};\n}\n\nBenefit: Generic, reusable code!`;
            }

            // STL
            if (query.includes('stl') || query.includes('vector') || query.includes('map')) {
                return `📚 C++ STL (Standard Template Library):\n\nVector (Dynamic Array):\n#include <vector>\nvector<int> v = {1, 2, 3};\nv.push_back(4);  // Add\nv.pop_back();    // Remove last\nv[0] = 10;       // Access\nv.size();        // Size\n\nMap (Key-Value):\n#include <map>\nmap<string, int> ages;\nages["Ali"] = 20;\nages["Sara"] = 19;\n\nSet (Unique elements):\n#include <set>\nset<int> s = {1, 2, 3};\ns.insert(4);\n\nQueue:\n#include <queue>\nqueue<int> q;\nq.push(1);\nq.pop();\n\nStack:\n#include <stack>\nstack<int> st;\nst.push(1);\nst.pop();\n\nAlgorithms:\n#include <algorithm>\nsort(v.begin(), v.end());\nreverse(v.begin(), v.end());`;
            }

            // Type Casting
            if (query.includes('typecast') || query.includes('type cast') || query.includes('casting') || query.includes('type conversion')) {
                return `🔄 C++ Type Casting:\n\n1. Implicit Casting (Automatic):\nint x = 10;\ndouble y = x;  // int → double\ncout << y;  // 10.0\n\n2. Explicit Casting (Manual):\n\nC-Style Cast:\ndouble pi = 3.14;\nint num = (int)pi;  // 3\n\nC++ Style Casts:\n\na) static_cast (compile-time):\ndouble d = 3.14;\nint i = static_cast<int>(d);  // 3\n\nb) dynamic_cast (runtime, for inheritance):\nBase* b = new Derived();\nDerived* d = dynamic_cast<Derived*>(b);\n\nc) const_cast (remove const):\nconst int x = 10;\nint* p = const_cast<int*>(&x);\n\nd) reinterpret_cast (low-level):\nint* p = new int(65);\nchar* c = reinterpret_cast<char*>(p);\n\nBest Practice:\n✓ Use C++ style casts\n✓ Prefer static_cast for basic types\n✓ Avoid C-style casts\n✓ Be careful with data loss\n\nExample - Data Loss:\ndouble price = 99.99;\nint rounded = (int)price;  // 99 (lost .99)`;
            }
        }

        // Python Topics
        if (currentTopic === 'Python') {
            if (query.includes('what is python') || query.includes('introduction') || query.includes('about python')) {
                return `🐍 Python Introduction:\n\nPython is a high-level, interpreted programming language created by Guido van Rossum in 1991.\n\nKey Features:\n✓ Easy to learn and read\n✓ Interpreted (no compilation)\n✓ Dynamic typing\n✓ Rich standard library\n✓ Cross-platform\n\nWhere it's used:\n• Web development (Django, Flask)\n• Data Science & AI\n• Machine Learning\n• Automation & Scripting\n• Desktop applications\n\nPhilosophy: "Simple is better than complex"\n\nFirst Program:\nprint("Hello, World!")`;
            }

            if (query.includes('variable') || query.includes('data type')) {
                return `📦 Python Data Types:\n\nBasic Types:\nint - Integers: x = 10\nfloat - Decimals: y = 3.14\nstr - Strings: name = "Ali"\nbool - Boolean: is_valid = True\nlist - Lists: nums = [1, 2, 3]\ntuple - Tuples: point = (10, 20)\ndict - Dictionaries: data = {"age": 25}\nset - Sets: unique = {1, 2, 3}\n\nDynamic Typing:\nx = 10      # int\nx = "hello" # now string\n\nType Checking:\ntype(x)     # Check type\nisinstance(x, int)  # True/False`;
            }

            if (query.includes('list') && !query.includes('comprehension')) {
                return `📋 Python Lists:\n\nCreation:\nnums = [1, 2, 3, 4, 5]\nmixed = [1, "text", 3.14, True]\n\nAccess:\nnums[0]      # First: 1\nnums[-1]     # Last: 5\nnums[1:3]    # Slice: [2, 3]\n\nModify:\nnums.append(6)    # Add to end\nnums.insert(0, 0) # Add at index\nnums.remove(3)    # Remove value\nnums.pop()        # Remove last\n\nOperations:\nlen(nums)    # Length\nmax(nums)    # Maximum\nsum(nums)    # Sum\nnums.sort()  # Sort in place`;
            }

            if (query.includes('dictionary') || query.includes('dict')) {
                return `📚 Python Dictionaries:\n\nCreation:\nstudent = {\n    "name": "Ali",\n    "age": 20,\n    "grade": "A"\n}\n\nAccess:\nstudent["name"]        # "Ali"\nstudent.get("age")     # 20\n\nModify:\nstudent["age"] = 21    # Update\nstudent["city"] = "NY" # Add\ndel student["grade"]   # Delete\n\nMethods:\nstudent.keys()         # All keys\nstudent.values()       # All values\nstudent.items()        # Key-value pairs\n\nLoop:\nfor key, val in student.items():\n    print(f"{key}: {val}")`;
            }

            if (query.includes('function') || query.includes('def')) {
                return `⚡ Python Functions:\n\nBasic:\ndef greet(name):\n    return f"Hello {name}!"\n\nresult = greet("Ali")\n\nDefault parameters:\ndef power(x, n=2):\n    return x ** n\n\npower(5)      # 25\npower(5, 3)   # 125\n\nMultiple returns:\ndef stats(nums):\n    return min(nums), max(nums)\n\nmin_val, max_val = stats([1,2,3])\n\nLambda (anonymous):\nsquare = lambda x: x ** 2\nsquare(5)  # 25`;
            }

            if (query.includes('class') || query.includes('oop')) {
                return `🏗️ Python Classes:\n\nBasic Class:\nclass Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    def study(self):\n        print(f"{self.name} is studying")\n\nUsage:\ns1 = Student("Ali", 20)\ns1.study()\n\nInheritance:\nclass Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(self, name, grade):\n        super().__init__(name)\n        self.grade = grade`;
            }

            if (query.includes('loop') || query.includes('for') || query.includes('while')) {
                return `🔁 Python Loops:\n\nFor Loop:\nfor i in range(5):\n    print(i)  # 0 to 4\n\nfor item in [1, 2, 3]:\n    print(item)\n\nfor i, val in enumerate(list):\n    print(f"{i}: {val}")\n\nWhile Loop:\ni = 0\nwhile i < 5:\n    print(i)\n    i += 1\n\nLoop Control:\nbreak     # Exit loop\ncontinue  # Skip iteration\n\nList Comprehension:\nsquares = [x**2 for x in range(5)]\n# [0, 1, 4, 9, 16]`;
            }
        }

        // JavaScript Topics
        if (currentTopic === 'JavaScript') {
            if (query.includes('what is javascript') || query.includes('introduction')) {
                return `⚡ JavaScript Introduction:\n\nJavaScript is a versatile programming language created by Brendan Eich in 1995.\n\nKey Features:\n✓ Runs in browsers\n✓ Dynamic and flexible\n✓ Event-driven\n✓ Asynchronous support\n✓ Full-stack (Node.js)\n\nWhere it's used:\n• Web development (frontend)\n• Server-side (Node.js)\n• Mobile apps (React Native)\n• Desktop apps (Electron)\n• Game development\n\nFirst Program:\nconsole.log("Hello, World!");`;
            }

            if (query.includes('variable') || query.includes('let') || query.includes('const') || query.includes('var')) {
                return `📦 JavaScript Variables:\n\nlet - Block-scoped, reassignable:\nlet age = 25;\nage = 26;  // OK\n\nconst - Block-scoped, constant:\nconst name = "Ali";\nname = "Sara";  // Error!\n\nvar - Function-scoped (old style):\nvar x = 10;\n// Avoid using var\n\nData Types:\nlet num = 42;           // Number\nlet text = "Hello";     // String\nlet flag = true;        // Boolean\nlet items = [1, 2, 3];  // Array\nlet obj = {key: "val"}; // Object\nlet nothing = null;     // Null\nlet notDefined;         // Undefined\n\nBest Practice: Use const by default, let when reassignment needed`;
            }

            if (query.includes('function') || query.includes('arrow')) {
                return `⚡ JavaScript Functions:\n\nFunction Declaration:\nfunction greet(name) {\n    return \`Hello \${name}!\`;\n}\n\nFunction Expression:\nconst greet = function(name) {\n    return \`Hello \${name}!\`;\n};\n\nArrow Function:\nconst greet = (name) => {\n    return \`Hello \${name}!\`;\n};\n\nShort Arrow:\nconst square = x => x * x;\nconst add = (a, b) => a + b;\n\nCallback:\nsetTimeout(() => {\n    console.log("Done!");\n}, 1000);`;
            }

            if (query.includes('array')) {
                return `📋 JavaScript Arrays:\n\nCreation:\nconst nums = [1, 2, 3, 4, 5];\nconst mixed = [1, "text", true];\n\nAccess:\nnums[0]      // First: 1\nnums.at(-1)  // Last: 5\n\nMethods:\nnums.push(6)       // Add to end\nnums.pop()         // Remove last\nnums.shift()       // Remove first\nnums.unshift(0)    // Add to start\n\nIteration:\nnums.forEach(n => console.log(n));\n\nTransform:\nconst doubled = nums.map(n => n * 2);\nconst evens = nums.filter(n => n % 2 === 0);\nconst sum = nums.reduce((a, b) => a + b, 0);`;
            }

            if (query.includes('object')) {
                return `🏗️ JavaScript Objects:\n\nCreation:\nconst person = {\n    name: "Ali",\n    age: 20,\n    greet() {\n        console.log(\`Hi, I'm \${this.name}\`);\n    }\n};\n\nAccess:\nperson.name        // Dot notation\nperson["age"]      // Bracket notation\n\nModify:\nperson.age = 21;           // Update\nperson.city = "NYC";       // Add\ndelete person.age;         // Remove\n\nDestructuring:\nconst {name, age} = person;\n\nSpread:\nconst copy = {...person};\nconst merged = {...obj1, ...obj2};`;
            }
        }

        // If no match found, return null to trigger AI API
        return null;
    };

    const getAIApiResponse = async (userQuery: string, currentTopic: string): Promise<string> => {
        const systemPrompt = `You are Haythix AI, a friendly ${currentTopic} programming tutor. Explain concepts clearly with code examples. Keep responses under 400 words.`;

        try {
            if (AI_CONFIG.provider === 'gemini') {
                return await callGeminiAPI(userQuery, systemPrompt, currentTopic);
            } else if (AI_CONFIG.provider === 'openai') {
                return await callOpenAIAPI(userQuery, systemPrompt, currentTopic);
            } else if (AI_CONFIG.provider === 'deepseek') {
                return await callDeepSeekAPI(userQuery, systemPrompt, currentTopic);
            }
        } catch (error) {
            console.error('AI API Error:', error);
            throw error;
        }

        return `Couldn't connect to AI service. Please check your API configuration.`;
    };

    const callGeminiAPI = async (query: string, systemPrompt: string, topic: string): Promise<string> => {
        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${AI_CONFIG.geminiKey}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: `${systemPrompt}\n\nUser Question about ${topic}: ${query}\n\nProvide a clear, helpful answer with code examples if relevant:`
                            }]
                        }],
                        generationConfig: {
                            temperature: 0.7,
                            maxOutputTokens: 2048,
                        }
                    })
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                console.error('Gemini API Error Details:', errorData);
                throw new Error(`Gemini API Error: ${response.status} - ${JSON.stringify(errorData)}`);
            }

            const data = await response.json();
            console.log('Gemini API Full Response:', JSON.stringify(data, null, 2));

            if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                const responseText = data.candidates[0].content.parts[0].text;
                console.log('Extracted Response Text:', responseText);
                return responseText;
            }

            // Check if content was blocked
            if (data.candidates && data.candidates[0]?.finishReason === 'SAFETY') {
                return 'Content was blocked by safety filters. Please rephrase your question.';
            }

            console.error('Unexpected API response structure:', data);
            throw new Error(`Invalid response format from Gemini API: ${JSON.stringify(data)}`);
        } catch (error) {
            console.error('Gemini API Call Failed:', error);
            throw error;
        }
    };

    const callOpenAIAPI = async (query: string, systemPrompt: string, topic: string): Promise<string> => {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${AI_CONFIG.openaiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: `Question about ${topic}: ${query}` }
                ],
                temperature: 0.7,
                max_tokens: 500
            })
        });

        if (!response.ok) {
            throw new Error(`OpenAI API Error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0]?.message?.content || 'No response received.';
    };

    const callDeepSeekAPI = async (query: string, systemPrompt: string, topic: string): Promise<string> => {
        const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${AI_CONFIG.deepseekKey}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: `Question about ${topic}: ${query}` }
                ],
                temperature: 0.7,
                max_tokens: 500
            })
        });

        if (!response.ok) {
            throw new Error(`DeepSeek API Error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0]?.message?.content || 'No response received.';
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={false}
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <LinearGradient
                    colors={['#6366F1', '#4F46E5', '#4338CA']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.header}
                >
                    <View style={styles.headerContent}>
                        <View style={styles.headerLeft}>
                            <View style={styles.aiAvatarHeader}>
                                <LinearGradient
                                    colors={['#FFFFFF', '#E0E7FF']}
                                    style={styles.aiAvatarGradient}
                                >
                                    <Text style={styles.aiAvatarEmoji}>🎓</Text>
                                </LinearGradient>
                            </View>
                            <View>
                                <Text style={styles.headerTitle}>Haythix AI</Text>
                                <Text style={styles.headerSubtitle}>{topic} Assistant</Text>
                            </View>
                        </View>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>
                </LinearGradient>

                <ScrollView
                    style={styles.messagesContainer}
                    contentContainerStyle={styles.messagesContent}
                >
                    {messages.map((message) => (
                        <View
                            key={message.id}
                            style={[
                                styles.messageBubble,
                                message.isUser ? styles.userBubble : styles.aiBubble,
                            ]}
                        >
                            {!message.isUser && (
                                <View style={styles.aiAvatar}>
                                    <Text style={styles.aiAvatarText}>🎓</Text>
                                </View>
                            )}
                            <View style={[
                                styles.messageContent,
                                message.isUser && styles.userMessageContent
                            ]}>
                                <Text style={[
                                    styles.messageText,
                                    message.isUser && styles.userMessageText
                                ]}>
                                    {message.text}
                                </Text>
                                <Text style={[
                                    styles.timestamp,
                                    message.isUser && styles.userTimestamp
                                ]}>
                                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </Text>
                            </View>
                        </View>
                    ))}

                    {isLoading && (
                        <View style={styles.loadingContainer}>
                            <LinearGradient
                                colors={['#6366F1', '#4F46E5']}
                                style={styles.loadingBubble}
                            >
                                <Text style={styles.loadingText}>🎓</Text>
                                <View style={styles.loadingDots}>
                                    <Text style={styles.loadingDot}>●</Text>
                                    <Text style={styles.loadingDot}>●</Text>
                                    <Text style={styles.loadingDot}>●</Text>
                                </View>
                            </LinearGradient>
                        </View>
                    )}

                    {showSuggestions && (
                        <View style={styles.suggestionsContainer}>
                            <Text style={styles.suggestionsTitle}>Try asking:</Text>
                            {config.suggestions.map((suggestion, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.suggestionChip}
                                    onPress={() => handleSend(suggestion)}
                                >
                                    <Text style={styles.suggestionText}>{suggestion}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </ScrollView>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={inputText}
                        onChangeText={setInputText}
                        placeholder="Ask me anything..."
                        placeholderTextColor="#999"
                        multiline
                        maxLength={500}
                    />
                    <TouchableOpacity onPress={() => handleSend()} style={styles.sendButton}>
                        <LinearGradient
                            colors={['#6366F1', '#4F46E5']}
                            style={styles.sendButtonGradient}
                        >
                            <Text style={styles.sendButtonText}>➤</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0F4FF',
    },
    header: {
        paddingTop: Platform.OS === 'ios' ? 50 : 40,
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    aiAvatarHeader: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        overflow: 'hidden',
    },
    aiAvatarGradient: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    aiAvatarEmoji: {
        fontSize: 24,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#E0E7FF',
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeButtonText: {
        fontSize: 20,
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    messagesContainer: {
        flex: 1,
    },
    messagesContent: {
        padding: 15,
    },
    messageBubble: {
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    userBubble: {
        flexDirection: 'row-reverse',
    },
    aiBubble: {
        justifyContent: 'flex-start',
    },
    aiAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#6366F1',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    aiAvatarText: {
        fontSize: 16,
    },
    messageContent: {
        maxWidth: width * 0.75,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    userMessageContent: {
        backgroundColor: '#6366F1',
    },
    messageText: {
        fontSize: 15,
        lineHeight: 21,
        color: '#1F2937',
    },
    userMessageText: {
        color: '#FFFFFF',
    },
    timestamp: {
        fontSize: 11,
        color: '#9CA3AF',
        marginTop: 4,
    },
    userTimestamp: {
        color: '#E0E7FF',
    },
    loadingContainer: {
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    loadingBubble: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 16,
        gap: 8,
    },
    loadingText: {
        fontSize: 16,
    },
    loadingDots: {
        flexDirection: 'row',
        gap: 4,
    },
    loadingDot: {
        fontSize: 8,
        color: '#FFFFFF',
        opacity: 0.7,
    },
    suggestionsContainer: {
        marginTop: 10,
    },
    suggestionsTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6366F1',
        marginBottom: 10,
    },
    suggestionChip: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E0E7FF',
    },
    suggestionText: {
        fontSize: 14,
        color: '#6366F1',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        alignItems: 'flex-end',
        gap: 10,
    },
    input: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 15,
        maxHeight: 100,
        color: '#1F2937',
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        overflow: 'hidden',
    },
    sendButtonGradient: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendButtonText: {
        fontSize: 20,
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
});
