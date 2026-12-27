// QUIZVERSE - START BUTTON

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function() {
    document.getElementById("explore").scrollIntoView({
        behavior: "smooth"
    });
});


// TOPIC QUIZ BUTTON

const topicBtn = document.getElementById("topicBtn");
const topicSection = document.getElementById("topicSection");

topicBtn.addEventListener("click", function() {
    topicSection.style.display = "block";

    topicSection.scrollIntoView({
        behavior: "smooth"
    });
});


// BUTTONS

const generateBtn = document.getElementById("generateBtn");
const nextBtn = document.getElementById("nextBtn");


// QUESTION BANK

const questionBank = [
    {
        topic: "python",
        difficulty: "easy",
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "def", "fun", "define"],
        answer: "def"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "/*", "$"],
        answer: "#"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which data type stores True or False?",
        options: ["int", "str", "bool", "float"],
        answer: "bool"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which function displays output in Python?",
        options: ["show()", "display()", "print()", "output()"],
        answer: "print()"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which extension is used for Python files?",
        options: [".java", ".py", ".html", ".css"],
        answer: ".py"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which operator is used for exponentiation in Python?",
        options: ["^", "**", "//", "%%"],
        answer: "**"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which keyword is used for a loop in Python?",
        options: ["repeat", "for", "loop", "iterate"],
        answer: "for"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which function returns the length of a list?",
        options: ["size()", "count()", "len()", "length()"],
        answer: "len()"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which brackets are used to create a list?",
        options: ["{}", "()", "[]", "<>"],
        answer: "[]"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which keyword is used to make a decision?",
        options: ["if", "loop", "def", "import"],
        answer: "if"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which keyword is used to define a function in Python?",
        options: ["func", "def", "function", "define"],
        answer: "def"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "What is the output of len('Hello')?",
        options: ["4", "5", "6", "Error"],
        answer: "5"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which symbol is used for comments in Python?",
        options: ["//", "#", "/*", "--"],
        answer: "#"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which data type stores True or False?",
        options: ["int", "str", "bool", "float"],
        answer: "bool"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which function converts a value to an integer?",
        options: ["str()", "float()", "int()", "bool()"],
        answer: "int()"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which loop is commonly used to iterate over a sequence?",
        options: ["repeat", "for", "switch", "case"],
        answer: "for"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which operator is used for exponentiation?",
        options: ["^", "**", "//", "%%"],
        answer: "**"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which keyword is used to handle exceptions?",
        options: ["catch", "error", "try", "check"],
        answer: "try"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which method adds an item to the end of a list?",
        options: ["add()", "insert()", "append()", "extendOne()"],
        answer: "append()"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "What is the result of 10 // 3 in Python?",
        options: ["3", "3.33", "1", "4"],
        answer: "3"
    },    // ADDITIONAL PYTHON EASY QUESTIONS

    {
        topic: "python",
        difficulty: "easy",
        question: "Which data type is used to store text in Python?",
        options: ["int", "str", "bool", "list"],
        answer: "str"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which function gets input from the user?",
        options: ["read()", "input()", "get()", "scan()"],
        answer: "input()"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which operator is used for multiplication?",
        options: ["x", "*", "#", "&"],
        answer: "*"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "What is the value of 4 + 3 in Python?",
        options: ["43", "7", "1", "12"],
        answer: "7"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which keyword is used to start a class definition?",
        options: ["object", "class", "struct", "define"],
        answer: "class"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which brackets are used to create a tuple?",
        options: ["[]", "{}", "()", "<>"],
        answer: "()"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which value represents the absence of a value in Python?",
        options: ["null", "None", "void", "empty"],
        answer: "None"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which operator is used for division?",
        options: ["//", "/", "%", "**"],
        answer: "/"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which keyword is used to import a module?",
        options: ["include", "using", "import", "module"],
        answer: "import"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "What does the expression 8 == 8 return?",
        options: ["8", "False", "True", "None"],
        answer: "True"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which method converts text to uppercase?",
        options: ["upper()", "capital()", "uppercase()", "up()"],
        answer: "upper()"
    },
    {
        topic: "python",
        difficulty: "easy",
        question: "Which keyword stops a loop immediately?",
        options: ["stop", "exit", "break", "skip"],
        answer: "break"
    },

    // ADDITIONAL PYTHON MEDIUM QUESTIONS

    {
        topic: "python",
        difficulty: "medium",
        question: "What is the output of 7 % 3?",
        options: ["1", "2", "3", "2.33"],
        answer: "1"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which method removes and returns the last item of a list by default?",
        options: ["remove()", "delete()", "pop()", "clear()"],
        answer: "pop()"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "What is the result of bool(0)?",
        options: ["True", "False", "0", "None"],
        answer: "False"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which statement handles the alternative branch of an if statement?",
        options: ["otherwise", "else", "elifonly", "default"],
        answer: "else"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which built-in function returns the largest item in an iterable?",
        options: ["high()", "largest()", "max()", "top()"],
        answer: "max()"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "What does range(4) produce as its sequence of values?",
        options: ["1, 2, 3, 4", "0, 1, 2, 3", "0, 1, 2, 3, 4", "4 only"],
        answer: "0, 1, 2, 3"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which keyword skips to the next loop iteration?",
        options: ["break", "pass", "continue", "next"],
        answer: "continue"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which collection stores key-value pairs?",
        options: ["list", "tuple", "dictionary", "set"],
        answer: "dictionary"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "What is the result of 'Py' + 'thon'?",
        options: ["Py thon", "Python", "Error", "Py+thon"],
        answer: "Python"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which list method adds all items from another iterable?",
        options: ["append()", "extend()", "insert()", "join()"],
        answer: "extend()"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "What does the in operator check?",
        options: ["Identity", "Membership", "Assignment", "Division"],
        answer: "Membership"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which function returns the type of an object?",
        options: ["kind()", "type()", "classof()", "typeof()"],
        answer: "type()"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "What is the output of 3 * 'ha'?",
        options: ["ha3", "hahaha", "3ha", "Error"],
        answer: "hahaha"
    },
    {
        topic: "python",
        difficulty: "medium",
        question: "Which keyword creates an anonymous function?",
        options: ["def", "lambda", "anonymous", "func"],
        answer: "lambda"
    },

    // ADDITIONAL PYTHON HARD QUESTIONS

    {
        topic: "python",
        difficulty: "hard",
        question: "Which collection type is immutable?",
        options: ["list", "set", "dictionary", "tuple"],
        answer: "tuple"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "What does the // operator perform?",
        options: ["True division", "Floor division", "Exponentiation", "Modulo"],
        answer: "Floor division"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which method is called when an object is initialized?",
        options: ["__start__()", "__init__()", "__create__()", "__newclass__()"],
        answer: "__init__()"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which keyword is used to create a generator function?",
        options: ["return", "yield", "generate", "async"],
        answer: "yield"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "What is the result of len({1, 2, 2, 3})?",
        options: ["4", "3", "2", "Error"],
        answer: "3"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which block runs whether or not an exception occurs?",
        options: ["except", "else", "finally", "raise"],
        answer: "finally"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which built-in function combines corresponding items from iterables?",
        options: ["map()", "zip()", "filter()", "combine()"],
        answer: "zip()"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which syntax is used for a list comprehension?",
        options: ["{x for x in items}", "[x for x in items]", "(x: items)", "list(x in items)"],
        answer: "[x for x in items]"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "What does the is operator compare?",
        options: ["Values only", "Object identity", "String length", "Numeric order"],
        answer: "Object identity"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which module provides tools for working with dates and times?",
        options: ["math", "datetime", "random", "statistics"],
        answer: "datetime"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "What is the output of [1, 2, 3][::-1]?",
        options: ["[1, 2, 3]", "[3, 2, 1]", "[2, 1]", "Error"],
        answer: "[3, 2, 1]"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which keyword declares a variable as global inside a function?",
        options: ["public", "global", "nonlocal", "static"],
        answer: "global"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which built-in type stores unique elements?",
        options: ["list", "tuple", "set", "str"],
        answer: "set"
    },
    {
        topic: "python",
        difficulty: "hard",
        question: "Which decorator is commonly used to define a class method?",
        options: ["@staticmethod", "@classmethod", "@property", "@abstractmethod"],
        answer: "@classmethod"
    },    // C PROGRAMMING QUESTIONS

        // C PROGRAMMING - EASY (20 QUESTIONS)

    {
        topic: "c",
        difficulty: "easy",
        question: "Who developed the C programming language?",
        options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"],
        answer: "Dennis Ritchie"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which symbol ends a statement in C?",
        options: [".", ":", ";", ","],
        answer: ";"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which function is the entry point of a C program?",
        options: ["start()", "main()", "run()", "begin()"],
        answer: "main()"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which header file is used for printf()?",
        options: ["stdlib.h", "math.h", "stdio.h", "string.h"],
        answer: "stdio.h"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which format specifier is used for an integer?",
        options: ["%f", "%c", "%d", "%s"],
        answer: "%d"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which loop executes at least once?",
        options: ["for", "while", "do-while", "none"],
        answer: "do-while"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which keyword declares an integer variable?",
        options: ["float", "int", "char", "double"],
        answer: "int"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which data type stores a single character?",
        options: ["int", "float", "char", "double"],
        answer: "char"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which function displays output on the screen?",
        options: ["scanf()", "printf()", "gets()", "main()"],
        answer: "printf()"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which operator is used for addition?",
        options: ["-", "+", "*", "/"],
        answer: "+"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which keyword is used for decision making?",
        options: ["if", "loop", "repeat", "define"],
        answer: "if"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which of these is a valid C variable name?",
        options: ["2number", "my-number", "myNumber", "my number"],
        answer: "myNumber"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which operator is used for multiplication?",
        options: ["x", "*", "%", "#"],
        answer: "*"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which keyword is used to define a function's return type with no value?",
        options: ["null", "empty", "void", "none"],
        answer: "void"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which statement is used to exit a loop?",
        options: ["stop", "break", "skip", "end"],
        answer: "break"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which operator is used to compare two values for equality?",
        options: ["=", "==", "!=", "++"],
        answer: "=="
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "What is the first index of an array in C?",
        options: ["1", "0", "-1", "2"],
        answer: "0"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which keyword is used to declare a constant?",
        options: ["fixed", "const", "constant", "static"],
        answer: "const"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which format specifier is used for a character?",
        options: ["%d", "%f", "%c", "%s"],
        answer: "%c"
    },
    {
        topic: "c",
        difficulty: "easy",
        question: "Which operator increases a variable by one?",
        options: ["--", "++", "+=", "**"],
        answer: "++"
    },

    // C PROGRAMMING - MEDIUM (20 QUESTIONS)

    {
        topic: "c",
        difficulty: "medium",
        question: "Which function reads formatted input?",
        options: ["printf()", "scanf()", "puts()", "getchar()"],
        answer: "scanf()"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which operator gives the remainder?",
        options: ["/", "%", "*", "+"],
        answer: "%"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which keyword is used to declare a constant variable?",
        options: ["static", "const", "fixed", "constant"],
        answer: "const"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which keyword is used to define a structure?",
        options: ["class", "struct", "record", "union"],
        answer: "struct"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which operator is used to access a structure member through a structure variable?",
        options: ["->", ".", "::", "&"],
        answer: "."
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which function finds the length of a string?",
        options: ["strcopy()", "strlen()", "strcmp()", "strcat()"],
        answer: "strlen()"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which header file contains string handling functions?",
        options: ["stdio.h", "stdlib.h", "string.h", "math.h"],
        answer: "string.h"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "What does the address-of operator (&) return?",
        options: ["A variable's value", "A variable's address", "A variable's size", "A variable's type"],
        answer: "A variable's address"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which function is used to allocate memory dynamically?",
        options: ["printf()", "malloc()", "strlen()", "scanf()"],
        answer: "malloc()"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which function releases dynamically allocated memory?",
        options: ["delete()", "remove()", "free()", "clear()"],
        answer: "free()"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which keyword makes a variable retain its value between function calls?",
        options: ["auto", "static", "extern", "register"],
        answer: "static"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "What does NULL commonly represent when used as a pointer value?",
        options: ["An invalid integer", "A null pointer", "A character", "A function"],
        answer: "A null pointer"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which function compares two strings?",
        options: ["strcpy()", "strcat()", "strcmp()", "strlen()"],
        answer: "strcmp()"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which loop is commonly used when the number of iterations is known?",
        options: ["for", "switch", "if", "goto"],
        answer: "for"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which preprocessor directive includes a header file?",
        options: ["#define", "#include", "#ifdef", "#endif"],
        answer: "#include"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "What is recursion in C?",
        options: ["A loop inside a loop", "A function calling itself", "A variable declaration", "A header file"],
        answer: "A function calling itself"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which operator accesses the value stored at a pointer address?",
        options: ["&", "*", "%", "!"],
        answer: "*"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which function opens a file in C?",
        options: ["open()", "fopen()", "file()", "read()"],
        answer: "fopen()"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "Which function closes an opened file?",
        options: ["fclose()", "closefile()", "end()", "fend()"],
        answer: "fclose()"
    },
    {
        topic: "c",
        difficulty: "medium",
        question: "What does the sizeof operator return?",
        options: ["Number of variables", "Size in bytes", "Memory address", "Number of functions"],
        answer: "Size in bytes"
    },

    // C PROGRAMMING - HARD (20 QUESTIONS)

    {
        topic: "c",
        difficulty: "hard",
        question: "What is a dangling pointer?",
        options: ["A pointer to a valid variable", "A pointer referring to an object whose lifetime has ended", "A pointer to an array", "A null pointer"],
        answer: "A pointer referring to an object whose lifetime has ended"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What is the purpose of a function pointer?",
        options: ["Store a function's address", "Store an integer", "Allocate an array", "Close a file"],
        answer: "Store a function's address"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "Which function allocates memory and initializes it to zero?",
        options: ["malloc()", "calloc()", "realloc()", "free()"],
        answer: "calloc()"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "Which function can resize a previously allocated memory block?",
        options: ["malloc()", "calloc()", "realloc()", "fopen()"],
        answer: "realloc()"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What is the main purpose of the volatile keyword?",
        options: ["Make a variable constant", "Indicate that a value may change unexpectedly", "Allocate memory", "Create a function"],
        answer: "Indicate that a value may change unexpectedly"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What does the extern keyword generally declare?",
        options: ["A local constant", "An object or function defined elsewhere", "A loop", "A structure"],
        answer: "An object or function defined elsewhere"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What is a memory leak?",
        options: ["Reading a file", "Allocated memory that is no longer accessible and has not been freed", "Declaring a pointer", "Using a loop"],
        answer: "Allocated memory that is no longer accessible and has not been freed"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "Which storage class gives a file-scope variable internal linkage?",
        options: ["auto", "register", "static", "extern"],
        answer: "static"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What is the result of using an uninitialized automatic local variable?",
        options: ["Always zero", "Always one", "Undefined behavior if its indeterminate value is used", "Always NULL"],
        answer: "Undefined behavior if its indeterminate value is used"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "Which operator is used to access a structure member through a pointer?",
        options: [".", "->", "::", "&"],
        answer: "->"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What is the purpose of a union in C?",
        options: ["Store multiple values in separate memory locations", "Allow different members to share the same memory", "Create loops", "Define functions"],
        answer: "Allow different members to share the same memory"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What does the #define directive do?",
        options: ["Declares a function", "Defines a macro", "Opens a file", "Allocates memory"],
        answer: "Defines a macro"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What is the purpose of a header guard?",
        options: ["Prevent repeated inclusion of a header", "Speed up loops", "Allocate memory", "Close a program"],
        answer: "Prevent repeated inclusion of a header"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "Which function converts a string to a long integer?",
        options: ["atoi()", "atof()", "strtol()", "strlen()"],
        answer: "strtol()"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What does the restrict keyword indicate?",
        options: ["A pointer is constant", "A pointer is intended to be the only means of accessing an object during its relevant scope", "A variable is global", "A function is recursive"],
        answer: "A pointer is intended to be the only means of accessing an object during its relevant scope"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What is an enumeration declared with?",
        options: ["struct", "union", "enum", "typedef"],
        answer: "enum"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What does the continue statement do inside a loop?",
        options: ["Ends the program", "Skips to the next loop iteration", "Exits the function", "Restarts the computer"],
        answer: "Skips to the next loop iteration"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What is the purpose of the typedef keyword?",
        options: ["Create a type alias", "Allocate memory", "Declare a loop", "Compare strings"],
        answer: "Create a type alias"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "What does the EOF macro represent?",
        options: ["End of file or an input failure indicator", "Beginning of file", "An empty string", "A null pointer"],
        answer: "End of file or an input failure indicator"
    },
    {
        topic: "c",
        difficulty: "hard",
        question: "Which standard C function can set a file position indicator to a specified offset?",
        options: ["printf()", "fseek()", "strlen()", "malloc()"],
        answer: "fseek()"
    },
    // C++ PROGRAMMING QUESTIONS

        // C++ PROGRAMMING - EASY (20 QUESTIONS)

    {
        topic: "c++",
        difficulty: "easy",
        question: "Who developed C++?",
        options: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Guido van Rossum"],
        answer: "Bjarne Stroustrup"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which symbol is used for single-line comments in C++?",
        options: ["#", "//", "/*", "<!--"],
        answer: "//"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which keyword is used to create a class?",
        options: ["struct", "object", "class", "define"],
        answer: "class"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which operator is used for output in C++?",
        options: ["<<", ">>", "->", "::"],
        answer: "<<"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which header is commonly used for cout?",
        options: ["<stdio.h>", "<iostream>", "<string.h>", "<math.h>"],
        answer: "<iostream>"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which keyword is used to declare an integer?",
        options: ["int", "integer", "number", "var"],
        answer: "int"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which object is commonly used to display output?",
        options: ["cin", "cout", "cerrin", "print"],
        answer: "cout"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which object is commonly used to take input?",
        options: ["cout", "cin", "print", "input"],
        answer: "cin"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which operator is used for input with cin?",
        options: ["<<", ">>", "==", "!="],
        answer: ">>"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which keyword represents a value that cannot be changed?",
        options: ["static", "const", "fixed", "final"],
        answer: "const"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which data type stores a single character?",
        options: ["int", "char", "float", "bool"],
        answer: "char"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which data type stores true or false?",
        options: ["int", "bool", "char", "double"],
        answer: "bool"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which keyword is used for decision making?",
        options: ["if", "loop", "repeat", "define"],
        answer: "if"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which loop executes at least once?",
        options: ["for", "while", "do-while", "foreach"],
        answer: "do-while"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which operator is used for addition?",
        options: ["-", "+", "*", "/"],
        answer: "+"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which keyword is used to return a value from a function?",
        options: ["break", "return", "continue", "exit"],
        answer: "return"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which keyword is used to create an object of a class?",
        options: ["object", "class", "No special keyword is required", "newclass"],
        answer: "No special keyword is required"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which operator checks whether two values are equal?",
        options: ["=", "==", "!=", ">"],
        answer: "=="
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which keyword is used to exit a loop?",
        options: ["stop", "break", "skip", "end"],
        answer: "break"
    },
    {
        topic: "c++",
        difficulty: "easy",
        question: "Which namespace is commonly used for cout and cin?",
        options: ["std", "main", "system", "global"],
        answer: "std"
    },

    // C++ PROGRAMMING - MEDIUM (20 QUESTIONS)

    {
        topic: "c++",
        difficulty: "medium",
        question: "Which keyword creates an object dynamically?",
        options: ["create", "malloc", "new", "object"],
        answer: "new"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which concept allows the same function name with different parameters?",
        options: ["Inheritance", "Overloading", "Encapsulation", "Abstraction"],
        answer: "Overloading"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which access specifier allows access from anywhere?",
        options: ["private", "protected", "public", "hidden"],
        answer: "public"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which keyword is used to define a derived class?",
        options: ["extends", "inherits", "class with a base-class list", "implements"],
        answer: "class with a base-class list"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "What is a constructor?",
        options: ["A function that destroys an object", "A special member function used to initialize objects", "A loop", "A header file"],
        answer: "A special member function used to initialize objects"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which function is called when an object is destroyed?",
        options: ["Constructor", "Destructor", "Main", "Friend"],
        answer: "Destructor"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which keyword declares a virtual function?",
        options: ["static", "virtual", "friend", "inline"],
        answer: "virtual"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "What is encapsulation?",
        options: ["Combining data and methods in a class", "Repeating code", "Creating loops", "Deleting objects"],
        answer: "Combining data and methods in a class"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which keyword is used to define a constant member function?",
        options: ["fixed", "const", "static", "final"],
        answer: "const"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which operator accesses a member through an object pointer?",
        options: [".", "->", "::", "&"],
        answer: "->"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which feature allows a class to inherit from another class?",
        options: ["Polymorphism", "Inheritance", "Encapsulation", "Compilation"],
        answer: "Inheritance"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which keyword is used to define a friend function?",
        options: ["friend", "virtual", "public", "this"],
        answer: "friend"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "What does the this pointer refer to?",
        options: ["The base class", "The current object", "The main function", "A global variable"],
        answer: "The current object"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which STL container stores elements in a dynamic array?",
        options: ["list", "vector", "map", "set"],
        answer: "vector"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which header provides the std::string class?",
        options: ["<iostream>", "<string>", "<vector>", "<cmath>"],
        answer: "<string>"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which keyword is used to handle exceptions?",
        options: ["try", "check", "error", "catchonly"],
        answer: "try"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which block handles an exception?",
        options: ["try", "catch", "throw", "finally"],
        answer: "catch"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which operator is used to access a class member through the scope resolution operator?",
        options: [".", "->", "::", "&&"],
        answer: "::"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "What is function overriding?",
        options: ["Defining a derived-class function with the same virtual function signature as a base-class function", "Changing a variable", "Creating a loop", "Deleting a class"],
        answer: "Defining a derived-class function with the same virtual function signature as a base-class function"
    },
    {
        topic: "c++",
        difficulty: "medium",
        question: "Which keyword is used to prevent a class from being inherited?",
        options: ["static", "final", "const", "private"],
        answer: "final"
    },

    // C++ PROGRAMMING - HARD (20 QUESTIONS)

    {
        topic: "c++",
        difficulty: "hard",
        question: "Which symbol is used to inherit a class in C++?",
        options: ["extends", "inherits", ":", "implements"],
        answer: ":"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is a pure virtual function?",
        options: ["A function with no body in every case", "A virtual function declared with = 0", "A static function", "A constructor"],
        answer: "A virtual function declared with = 0"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "Which feature supports runtime polymorphism in C++?",
        options: ["Function overloading", "Virtual functions", "Macros", "Namespaces"],
        answer: "Virtual functions"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is an abstract class?",
        options: ["A class with at least one pure virtual function", "A class with no variables", "A class with only static members", "A class that cannot have methods"],
        answer: "A class with at least one pure virtual function"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "Which smart pointer provides exclusive ownership?",
        options: ["shared_ptr", "weak_ptr", "unique_ptr", "auto_ptr"],
        answer: "unique_ptr"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "Which smart pointer allows shared ownership?",
        options: ["unique_ptr", "shared_ptr", "weak_ptr", "raw_ptr"],
        answer: "shared_ptr"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is the purpose of a virtual destructor?",
        options: ["Prevent object creation", "Ensure proper derived-object destruction through a base pointer", "Make a class static", "Overload a constructor"],
        answer: "Ensure proper derived-object destruction through a base pointer"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is a template in C++?",
        options: ["A way to write generic code", "A file extension", "A type of loop", "A memory address"],
        answer: "A way to write generic code"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "Which keyword is used to declare a template parameter?",
        options: ["generic", "typename", "templateclass", "type"],
        answer: "typename"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is the purpose of the noexcept specifier?",
        options: ["Indicate that a function is not expected to throw exceptions", "Make a function virtual", "Prevent inheritance", "Allocate memory"],
        answer: "Indicate that a function is not expected to throw exceptions"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "Which cast is designed for checked downcasting in a polymorphic class hierarchy?",
        options: ["static_cast", "dynamic_cast", "const_cast", "reinterpret_cast"],
        answer: "dynamic_cast"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What does the const_cast operator do?",
        options: ["Changes an object's type", "Adds or removes const or volatile qualification", "Performs dynamic type checking", "Allocates memory"],
        answer: "Adds or removes const or volatile qualification"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is RAII in C++?",
        options: ["Resource management tied to object lifetime", "A type of inheritance", "A sorting algorithm", "A preprocessor directive"],
        answer: "Resource management tied to object lifetime"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "Which container stores key-value pairs with unique sorted keys?",
        options: ["vector", "stack", "map", "queue"],
        answer: "map"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is the purpose of std::move?",
        options: ["Copy an object", "Enable move semantics by converting to an rvalue reference", "Delete an object", "Sort a container"],
        answer: "Enable move semantics by converting to an rvalue reference"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is a lambda expression?",
        options: ["An unnamed function object", "A class constructor", "A namespace", "A pointer type"],
        answer: "An unnamed function object"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "Which keyword is used to declare a member shared by all objects of a class?",
        options: ["const", "static", "virtual", "mutable"],
        answer: "static"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What is multiple inheritance?",
        options: ["One class inheriting from multiple base classes", "One object having multiple names", "A function with many parameters", "A loop inside another loop"],
        answer: "One class inheriting from multiple base classes"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "What does the override specifier indicate?",
        options: ["A function is a constructor", "A virtual function overrides a base-class function", "A variable is constant", "A class is abstract"],
        answer: "A virtual function overrides a base-class function"
    },
    {
        topic: "c++",
        difficulty: "hard",
        question: "Which C++ feature allows a class to control copying of its objects?",
        options: ["Copy constructor and copy assignment operator", "Namespace", "Loop", "Header guard"],
        answer: "Copy constructor and copy assignment operator"
    },
    // JAVA PROGRAMMING QUESTIONS

        // JAVA PROGRAMMING - EASY (20 QUESTIONS)

    {
        topic: "java",
        difficulty: "easy",
        question: "Who developed Java?",
        options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"],
        answer: "James Gosling"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which keyword is used to create a class in Java?",
        options: ["class", "define", "struct", "object"],
        answer: "class"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which method is the entry point of a Java program?",
        options: ["start()", "run()", "main()", "execute()"],
        answer: "main()"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which keyword is used to inherit a class in Java?",
        options: ["implements", "extends", "inherits", "super"],
        answer: "extends"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which data type stores whole numbers?",
        options: ["float", "String", "int", "boolean"],
        answer: "int"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which symbol ends a Java statement?",
        options: [".", ":", ";", ","],
        answer: ";"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which keyword creates an object?",
        options: ["new", "create", "object", "class"],
        answer: "new"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which data type stores true or false?",
        options: ["int", "boolean", "char", "double"],
        answer: "boolean"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which operator is used for addition?",
        options: ["-", "+", "*", "/"],
        answer: "+"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which keyword is used for decision making?",
        options: ["if", "loop", "repeat", "define"],
        answer: "if"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which keyword is used to define a method that returns no value?",
        options: ["null", "empty", "void", "none"],
        answer: "void"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which data type stores a single character?",
        options: ["String", "char", "int", "boolean"],
        answer: "char"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which symbol is used for single-line comments?",
        options: ["#", "//", "<!--", "**"],
        answer: "//"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which keyword is used to exit a loop?",
        options: ["stop", "break", "skip", "exitloop"],
        answer: "break"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which operator checks equality between primitive values?",
        options: ["=", "==", "!=", "++"],
        answer: "=="
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which class is the superclass of all Java classes?",
        options: ["String", "Object", "System", "Main"],
        answer: "Object"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which keyword refers to the current object?",
        options: ["super", "this", "self", "current"],
        answer: "this"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which method is commonly used to display text?",
        options: ["System.out.println()", "System.input()", "print.in()", "display()"],
        answer: "System.out.println()"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which data type stores decimal numbers with double precision?",
        options: ["int", "char", "double", "boolean"],
        answer: "double"
    },
    {
        topic: "java",
        difficulty: "easy",
        question: "Which keyword is used to declare a package?",
        options: ["import", "package", "class", "namespace"],
        answer: "package"
    },

    // JAVA PROGRAMMING - MEDIUM (20 QUESTIONS)

    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to define a constant variable?",
        options: ["static", "final", "const", "fixed"],
        answer: "final"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which package contains the Scanner class?",
        options: ["java.io", "java.util", "java.lang", "java.net"],
        answer: "java.util"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to handle exceptions?",
        options: ["catch", "error", "handle", "exception"],
        answer: "catch"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which method converts a string to an integer?",
        options: ["Integer.parseInt()", "String.toInt()", "int.convert()", "parse.String()"],
        answer: "Integer.parseInt()"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword prevents a class from being inherited?",
        options: ["static", "private", "final", "const"],
        answer: "final"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which operator checks equality between primitive values?",
        options: ["=", "==", "!=", "equals"],
        answer: "=="
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to implement an interface?",
        options: ["extends", "implements", "inherits", "interface"],
        answer: "implements"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which collection stores elements in a resizable array?",
        options: ["HashSet", "ArrayList", "TreeMap", "HashMap"],
        answer: "ArrayList"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which method returns the length of a String?",
        options: ["size()", "length()", "count()", "getSize()"],
        answer: "length()"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to call a superclass constructor?",
        options: ["this", "super", "parent", "base"],
        answer: "super"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which access modifier allows access within the same package when no modifier is specified?",
        options: ["public", "private", "protected", "default"],
        answer: "default"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to create a subclass?",
        options: ["implements", "extends", "inherits", "super"],
        answer: "extends"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which interface is commonly used to define a task that returns no result?",
        options: ["Runnable", "Comparable", "Serializable", "Cloneable"],
        answer: "Runnable"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which method compares the contents of two strings?",
        options: ["==", "equals()", "compare()", "same()"],
        answer: "equals()"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to create a new thread by extending a class?",
        options: ["thread", "extends", "implements", "start"],
        answer: "extends"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which block is used to handle an exception?",
        options: ["try", "catch", "finally", "throw"],
        answer: "catch"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to explicitly throw an exception?",
        options: ["throws", "throw", "catch", "try"],
        answer: "throw"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to declare a class-level member?",
        options: ["static", "final", "void", "this"],
        answer: "static"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which collection stores key-value pairs?",
        options: ["ArrayList", "HashMap", "HashSet", "LinkedList"],
        answer: "HashMap"
    },
    {
        topic: "java",
        difficulty: "medium",
        question: "Which keyword is used to define an interface?",
        options: ["class", "interface", "implements", "abstract"],
        answer: "interface"
    },

    // JAVA PROGRAMMING - HARD (20 QUESTIONS)

    {
        topic: "java",
        difficulty: "hard",
        question: "Which loop is guaranteed to execute at least once?",
        options: ["for", "while", "do-while", "foreach"],
        answer: "do-while"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which access modifier allows access from anywhere?",
        options: ["private", "protected", "public", "default"],
        answer: "public"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which collection does not allow duplicate elements?",
        options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
        answer: "HashSet"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which block is commonly used to execute cleanup code after try-catch?",
        options: ["throw", "finally", "final", "throws"],
        answer: "finally"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "What is the purpose of the synchronized keyword?",
        options: ["Enable controlled thread access to a critical section", "Create a class", "Declare a constant", "Import a package"],
        answer: "Enable controlled thread access to a critical section"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which keyword indicates that a variable's value should not be cached in a way that hides updates between threads?",
        options: ["static", "final", "volatile", "transient"],
        answer: "volatile"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which collection maintains keys in sorted order?",
        options: ["HashMap", "TreeMap", "ArrayList", "HashSet"],
        answer: "TreeMap"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which interface is used to define natural ordering of objects?",
        options: ["Comparator", "Comparable", "Runnable", "Iterable"],
        answer: "Comparable"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which method is called when a thread begins execution?",
        options: ["run()", "start()", "execute()", "init()"],
        answer: "start()"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which keyword prevents a method from being overridden?",
        options: ["static", "final", "abstract", "native"],
        answer: "final"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "What is method overloading?",
        options: ["Same method name with different parameter lists", "Same method in different packages only", "Changing a variable value", "Creating multiple classes"],
        answer: "Same method name with different parameter lists"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "What is method overriding?",
        options: ["A subclass providing its own implementation of an inherited method", "Defining two methods with different parameters", "Creating a constructor", "Declaring a variable"],
        answer: "A subclass providing its own implementation of an inherited method"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which class is the root of Java's exception hierarchy?",
        options: ["Exception", "Throwable", "RuntimeException", "Error"],
        answer: "Throwable"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which exception is checked at compile time?",
        options: ["NullPointerException", "ArithmeticException", "IOException", "ArrayIndexOutOfBoundsException"],
        answer: "IOException"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "What is garbage collection in Java?",
        options: ["Automatic reclamation of memory used by unreachable objects", "Manual deletion of source files", "Sorting objects", "Compiling classes"],
        answer: "Automatic reclamation of memory used by unreachable objects"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which keyword is used to declare a generic type parameter?",
        options: ["generic", "class", "extends", "There is no special keyword; type parameters are declared in angle brackets"],
        answer: "There is no special keyword; type parameters are declared in angle brackets"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which feature allows a method to be defined without an implementation in an abstract class?",
        options: ["static method", "abstract method", "final method", "private method"],
        answer: "abstract method"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which Java keyword is used to declare a method that belongs to the class rather than an instance?",
        options: ["this", "static", "super", "final"],
        answer: "static"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "What does the transient keyword indicate?",
        options: ["A field should be excluded from default serialization", "A variable is constant", "A method is synchronized", "A class is abstract"],
        answer: "A field should be excluded from default serialization"
    },
    {
        topic: "java",
        difficulty: "hard",
        question: "Which functional interface represents a function that accepts one argument and produces a result?",
        options: ["Predicate", "Consumer", "Function", "Supplier"],
        answer: "Function"
    },
    //DATA STRUCTURES QUESTIONS
        //DATA STRUCTURES - EASY (20 QUESTIONS)
    {
        topic: "data structures",
        difficulty: "easy",
        question: "What is a data structure?",
        options: ["A way to organize and store data", "A programming language", "An operating system", "A computer network"],
        answer: "A way to organize and store data"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which data structure follows the LIFO principle?",
        options: ["Queue", "Stack", "Array", "Linked List"],
        answer: "Stack"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which data structure follows the FIFO principle?",
        options: ["Stack", "Tree", "Queue", "Graph"],
        answer: "Queue"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which data structure stores elements in contiguous memory locations?",
        options: ["Linked List", "Array", "Tree", "Graph"],
        answer: "Array"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "What is the index of the first element in a typical C array?",
        options: ["1", "-1", "0", "2"],
        answer: "0"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which operation adds an element to a stack?",
        options: ["Pop", "Push", "Delete", "Search"],
        answer: "Push"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which operation removes the top element from a stack?",
        options: ["Push", "Insert", "Pop", "Peek"],
        answer: "Pop"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which operation inserts an element into a queue?",
        options: ["Dequeue", "Enqueue", "Pop", "Peek"],
        answer: "Enqueue"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which data structure consists of nodes connected by links?",
        options: ["Array", "Linked List", "Stack", "Matrix"],
        answer: "Linked List"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "What is a node in a linked list?",
        options: ["A memory address only", "A data element with a link", "A sorting method", "An array index"],
        answer: "A data element with a link"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which data structure is commonly used for recursion?",
        options: ["Queue", "Stack", "Graph", "Array"],
        answer: "Stack"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "What does the front of a queue represent?",
        options: ["The first element to be removed", "The last inserted element", "The middle element", "An empty position"],
        answer: "The first element to be removed"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which data structure represents hierarchical relationships?",
        options: ["Array", "Queue", "Tree", "Stack"],
        answer: "Tree"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "What is the top element of a stack?",
        options: ["The first inserted element", "The most recently inserted element", "The smallest element", "The middle element"],
        answer: "The most recently inserted element"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which data structure can represent a collection of connected vertices?",
        options: ["Graph", "Stack", "Array", "Queue"],
        answer: "Graph"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "What is the size of an array?",
        options: ["Number of elements it can contain", "Number of functions", "Number of files", "Number of loops"],
        answer: "Number of elements it can contain"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which structure has elements arranged in a sequence?",
        options: ["Linear data structure", "Non-linear data structure", "Tree only", "Graph only"],
        answer: "Linear data structure"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which of these is a non-linear data structure?",
        options: ["Array", "Stack", "Queue", "Tree"],
        answer: "Tree"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "What does searching mean in a data structure?",
        options: ["Finding a required element", "Deleting every element", "Sorting files", "Creating a loop"],
        answer: "Finding a required element"
    },
    {
        topic: "data structures",
        difficulty: "easy",
        question: "Which data structure is suitable for implementing a simple undo operation?",
        options: ["Stack", "Graph", "Tree", "Array only"],
        answer: "Stack"
    },
        //DATA SATRUCTURES - MEDIUM (20 QUESTIONS)
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What is the time complexity of accessing an array element by index?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: "O(1)"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What is the time complexity of linear search in the worst case?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n)"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What is the time complexity of binary search on a sorted array?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        answer: "O(log n)"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which condition is required for binary search?",
        options: ["Array must be sorted", "Array must contain duplicates", "Array must be empty", "Array must have even length"],
        answer: "Array must be sorted"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What is the worst-case time complexity of inserting at the beginning of an array?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n)"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which pointer in a singly linked list points to the next node?",
        options: ["Previous", "Next", "Root", "Top"],
        answer: "Next"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What does the last node of a singly linked list usually point to?",
        options: ["First node", "NULL", "Previous node", "Root"],
        answer: "NULL"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which traversal visits the root before its subtrees?",
        options: ["Inorder", "Postorder", "Preorder", "Level order"],
        answer: "Preorder"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "In a binary tree, what is the maximum number of children a node can have?",
        options: ["1", "2", "3", "4"],
        answer: "2"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which data structure is commonly used in breadth-first search?",
        options: ["Stack", "Queue", "Heap", "Array only"],
        answer: "Queue"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which data structure is commonly used in depth-first search?",
        options: ["Queue", "Stack", "Hash Table", "Priority Queue"],
        answer: "Stack"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What is a collision in hashing?",
        options: ["Two keys produce the same hash index", "A key is deleted", "A table becomes empty", "A key is sorted"],
        answer: "Two keys produce the same hash index"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which technique handles hash collisions by storing multiple elements in a bucket?",
        options: ["Binary search", "Chaining", "Selection sort", "Tree traversal"],
        answer: "Chaining"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What is the average-case search time in a well-designed hash table?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: "O(1)"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which sorting algorithm repeatedly selects the smallest remaining element?",
        options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Quick Sort"],
        answer: "Selection Sort"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What is the average time complexity of quicksort?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        answer: "O(n log n)"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which data structure is used to implement a priority queue efficiently?",
        options: ["Heap", "Stack", "Simple Linked List only", "Array index"],
        answer: "Heap"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "In a max heap, where is the largest element stored?",
        options: ["At the root", "At the last leaf", "At the leftmost leaf", "At the rightmost leaf"],
        answer: "At the root"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "What is the height of a tree measured by?",
        options: ["Number of edges on the longest root-to-leaf path", "Number of arrays", "Number of queues", "Number of sibling nodes"],
        answer: "Number of edges on the longest root-to-leaf path"
    },
    {
        topic: "data structures",
        difficulty: "medium",
        question: "Which traversal of a binary search tree produces values in sorted order?",
        options: ["Preorder", "Postorder", "Inorder", "Level order"],
        answer: "Inorder"
    },
        //DATA STRUCTURES - HARD (20 QUESTIONS)
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the worst-case time complexity of searching in an unbalanced binary search tree?",
        options: ["O(1)", "O(log n)", "O(n)", "O(log log n)"],
        answer: "O(n)"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the balance factor of an AVL tree node?",
        options: ["Height of left subtree minus height of right subtree", "Number of children", "Total number of nodes", "Depth multiplied by height"],
        answer: "Height of left subtree minus height of right subtree"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which balance factors are allowed for nodes in an AVL tree?",
        options: ["-2, 0, 2", "-1, 0, 1", "0, 1, 2", "-3, 0, 3"],
        answer: "-1, 0, 1"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which rotation fixes an AVL tree's left-left imbalance?",
        options: ["Left rotation", "Right rotation", "Left-right rotation", "Right-left rotation"],
        answer: "Right rotation"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the worst-case search complexity in an AVL tree?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
        answer: "O(log n)"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which property defines a min heap?",
        options: ["Every parent is greater than its children", "Every parent is smaller than or equal to its children", "All leaves are sorted", "The root is always the largest"],
        answer: "Every parent is smaller than or equal to its children"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the time complexity of building a binary heap from an array using bottom-up heap construction?",
        options: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"],
        answer: "O(n)"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the worst-case time complexity of merge sort?",
        options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
        answer: "O(n log n)"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which sorting algorithm is stable in its standard implementation?",
        options: ["Heap Sort", "Merge Sort", "Selection Sort", "Quick Sort"],
        answer: "Merge Sort"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the worst-case time complexity of quicksort?",
        options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
        answer: "O(n²)"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which algorithm finds shortest paths from a single source in a graph with non-negative edge weights?",
        options: ["Prim's Algorithm", "Dijkstra's Algorithm", "Kruskal's Algorithm", "DFS"],
        answer: "Dijkstra's Algorithm"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which algorithm is commonly used to find a minimum spanning tree?",
        options: ["Binary Search", "Kruskal's Algorithm", "Floyd-Warshall Algorithm", "KMP Algorithm"],
        answer: "Kruskal's Algorithm"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the purpose of a disjoint-set data structure?",
        options: ["Manage collections of non-overlapping sets", "Sort arrays", "Store strings only", "Perform binary search"],
        answer: "Manage collections of non-overlapping sets"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which operation combines two disjoint sets?",
        options: ["Find", "Union", "Push", "Pop"],
        answer: "Union"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What does a trie primarily store?",
        options: ["Numerical matrices", "Strings and prefixes", "Graph weights only", "Sorted integers only"],
        answer: "Strings and prefixes"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the main advantage of a B-tree?",
        options: ["It is designed for efficient storage and access on external memory", "It only stores two nodes", "It cannot be balanced", "It replaces every graph"],
        answer: "It is designed for efficient storage and access on external memory"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which data structure supports efficient range queries using aggregated information?",
        options: ["Segment Tree", "Stack", "Simple Queue", "Circular Array"],
        answer: "Segment Tree"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the typical time complexity of a range query in a segment tree?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(log n)"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "Which graph representation is usually more space-efficient for sparse graphs?",
        options: ["Adjacency Matrix", "Adjacency List", "Full Matrix", "Two-dimensional array only"],
        answer: "Adjacency List"
    },
    {
        topic: "data structures",
        difficulty: "hard",
        question: "What is the time complexity of Floyd-Warshall's all-pairs shortest path algorithm?",
        options: ["O(V)", "O(V + E)", "O(V³)", "O(E log V)"],
        answer: "O(V³)"
    },
    //COMPUTER NETWORKS QUESTIONS
        //COMPUTER NETWORKS - EASY (20 QUESTIONS)
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "What is a computer network?",
        options: ["A group of connected computers", "A programming language", "An operating system", "A database"],
        answer: "A group of connected computers"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "What does LAN stand for?",
        options: ["Large Area Network", "Local Area Network", "Long Access Network", "Linked Area Node"],
        answer: "Local Area Network"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "What does WAN stand for?",
        options: ["Wide Area Network", "Wireless Access Node", "Web Area Network", "World Access Network"],
        answer: "Wide Area Network"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which device connects different networks?",
        options: ["Keyboard", "Router", "Monitor", "Printer"],
        answer: "Router"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "What does IP stand for?",
        options: ["Internet Protocol", "Internal Program", "Information Process", "Internet Provider"],
        answer: "Internet Protocol"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which protocol is used to access web pages?",
        options: ["FTP", "HTTP", "SMTP", "SSH"],
        answer: "HTTP"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "What does URL stand for?",
        options: ["Uniform Resource Locator", "Universal Router Link", "Unified Resource Line", "User Reference Location"],
        answer: "Uniform Resource Locator"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which device is commonly used to connect devices in a LAN?",
        options: ["Switch", "Scanner", "Projector", "Speaker"],
        answer: "Switch"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which protocol is commonly used to send emails?",
        options: ["HTTP", "SMTP", "FTP", "DNS"],
        answer: "SMTP"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "What is the full form of DNS?",
        options: ["Domain Name System", "Data Network Service", "Digital Name Server", "Domain Node Software"],
        answer: "Domain Name System"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which network covers a small geographical area such as an office?",
        options: ["WAN", "MAN", "LAN", "GAN"],
        answer: "LAN"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which protocol is used to transfer files over a network?",
        options: ["FTP", "SMTP", "DNS", "DHCP"],
        answer: "FTP"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "What is the full form of Wi-Fi?",
        options: ["Wireless Fidelity", "Wide File", "Wireless Finder", "Wired Function"],
        answer: "Wireless Fidelity"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which device converts digital signals for transmission over certain communication lines?",
        options: ["Modem", "Switch", "Hub", "Repeater"],
        answer: "Modem"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "How many layers are there in the OSI model?",
        options: ["4", "5", "7", "8"],
        answer: "7"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which layer of the OSI model is responsible for routing?",
        options: ["Physical", "Network", "Session", "Presentation"],
        answer: "Network"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "What is an IP address used for?",
        options: ["Identifying a device on a network", "Storing files", "Running programs", "Printing documents"],
        answer: "Identifying a device on a network"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which protocol automatically assigns IP addresses to devices?",
        options: ["DNS", "DHCP", "FTP", "SMTP"],
        answer: "DHCP"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which topology connects all devices to a central device?",
        options: ["Bus", "Ring", "Star", "Mesh"],
        answer: "Star"
    },
    {
        topic: "computer networks",
        difficulty: "easy",
        question: "Which protocol is used to securely browse websites?",
        options: ["HTTP", "HTTPS", "FTP", "Telnet"],
        answer: "HTTPS"
    },
        //COMPUTER NETWORKS - MEDIUM (20 QUESTIONS)
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which layer of the OSI model is responsible for end-to-end delivery?",
        options: ["Network", "Transport", "Session", "Physical"],
        answer: "Transport"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which transport protocol provides reliable data delivery?",
        options: ["UDP", "IP", "TCP", "ARP"],
        answer: "TCP"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which transport protocol is connectionless?",
        options: ["TCP", "UDP", "HTTP", "FTP"],
        answer: "UDP"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "What is the default port number of HTTP?",
        options: ["21", "25", "80", "443"],
        answer: "80"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "What is the default port number of HTTPS?",
        options: ["80", "110", "443", "25"],
        answer: "443"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which protocol translates domain names into IP addresses?",
        options: ["DHCP", "DNS", "FTP", "SMTP"],
        answer: "DNS"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which layer of the OSI model handles logical addressing?",
        options: ["Data Link", "Network", "Physical", "Application"],
        answer: "Network"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "What is the main function of ARP in IPv4 networks?",
        options: ["Find a MAC address from an IP address", "Assign domain names", "Encrypt data", "Transfer emails"],
        answer: "Find a MAC address from an IP address"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which protocol is used to send error and diagnostic messages in IP networks?",
        options: ["ICMP", "SMTP", "FTP", "POP3"],
        answer: "ICMP"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "How many bits are present in an IPv4 address?",
        options: ["16", "32", "64", "128"],
        answer: "32"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "How many bits are present in an IPv6 address?",
        options: ["32", "64", "96", "128"],
        answer: "128"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which topology provides multiple paths between devices?",
        options: ["Bus", "Ring", "Mesh", "Star"],
        answer: "Mesh"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which device operates mainly at the Data Link layer?",
        options: ["Switch", "Router", "Repeater", "Modem"],
        answer: "Switch"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which device operates mainly at the Network layer?",
        options: ["Hub", "Router", "Repeater", "Bridge"],
        answer: "Router"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "What is the purpose of subnetting?",
        options: ["Divide a network into smaller networks", "Increase monitor resolution", "Compress files", "Create email accounts"],
        answer: "Divide a network into smaller networks"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which protocol is commonly used to retrieve emails from a mail server?",
        options: ["SMTP", "POP3", "HTTP", "ARP"],
        answer: "POP3"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which OSI layer is responsible for encryption and data translation?",
        options: ["Physical", "Transport", "Presentation", "Network"],
        answer: "Presentation"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "What is the main purpose of a firewall?",
        options: ["Filter network traffic according to security rules", "Increase CPU speed", "Store network files", "Assign MAC addresses"],
        answer: "Filter network traffic according to security rules"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "Which protocol is used for secure remote login?",
        options: ["Telnet", "SSH", "FTP", "HTTP"],
        answer: "SSH"
    },
    {
        topic: "computer networks",
        difficulty: "medium",
        question: "What does bandwidth represent in networking?",
        options: ["Maximum data transfer capacity", "Physical cable length", "Number of computers", "IP address size"],
        answer: "Maximum data transfer capacity"
    },
        //COMPUTER NETWORKS - HARD (20 QUESTIONS)
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which TCP mechanism controls the rate of data transmission based on receiver capacity?",
        options: ["Flow control", "Routing", "Fragmentation", "Encapsulation"],
        answer: "Flow control"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which TCP mechanism helps prevent network congestion?",
        options: ["Congestion control", "DNS resolution", "Address translation", "Packet switching"],
        answer: "Congestion control"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which algorithm is commonly used by OSPF to calculate shortest paths?",
        options: ["Bellman-Ford", "Dijkstra's algorithm", "Kruskal's algorithm", "Prim's algorithm"],
        answer: "Dijkstra's algorithm"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which routing protocol uses path-vector routing?",
        options: ["RIP", "OSPF", "BGP", "EIGRP"],
        answer: "BGP"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "What is the main purpose of NAT?",
        options: ["Translate private and public IP addresses", "Encrypt email messages", "Resolve domain names", "Detect transmission errors"],
        answer: "Translate private and public IP addresses"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which protocol provides reliable, connection-oriented communication?",
        options: ["UDP", "TCP", "ICMP", "ARP"],
        answer: "TCP"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "What is the purpose of the TCP three-way handshake?",
        options: ["Establish a TCP connection", "Close a connection", "Assign an IP address", "Resolve a domain name"],
        answer: "Establish a TCP connection"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which TCP flag is commonly used to initiate a connection?",
        options: ["FIN", "ACK", "SYN", "RST"],
        answer: "SYN"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which protocol maps an IPv4 address to a MAC address on a local network?",
        options: ["DNS", "ARP", "DHCP", "ICMP"],
        answer: "ARP"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "What is the purpose of a subnet mask?",
        options: ["Identify network and host portions of an IP address", "Encrypt network packets", "Find a website's domain", "Control application permissions"],
        answer: "Identify network and host portions of an IP address"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which IPv4 address range is reserved for loopback testing?",
        options: ["10.0.0.0/8", "127.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"],
        answer: "127.0.0.0/8"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which IPv6 address type is used to communicate with the nearest member of a group?",
        options: ["Unicast", "Broadcast", "Anycast", "Multicast"],
        answer: "Anycast"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which technique allows multiple applications to share a communication channel?",
        options: ["Multiplexing", "Fragmentation", "Routing", "Encoding"],
        answer: "Multiplexing"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which multiplexing technique divides a channel into different frequency bands?",
        options: ["TDM", "FDM", "WDM", "CDM"],
        answer: "FDM"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which protocol is commonly used to synchronize clocks across network devices?",
        options: ["NTP", "FTP", "SMTP", "SNMP"],
        answer: "NTP"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which protocol is used for network monitoring and management?",
        options: ["SNMP", "HTTP", "POP3", "ARP"],
        answer: "SNMP"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "What is the main purpose of MPLS?",
        options: ["Forward packets using labels", "Assign domain names", "Encrypt files", "Transfer email attachments"],
        answer: "Forward packets using labels"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which layer of the TCP/IP model corresponds most closely to the OSI Network layer?",
        options: ["Application", "Transport", "Internet", "Network Access"],
        answer: "Internet"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "Which algorithm is associated with distance-vector routing?",
        options: ["Dijkstra's algorithm", "Bellman-Ford algorithm", "Prim's algorithm", "Binary search"],
        answer: "Bellman-Ford algorithm"
    },
    {
        topic: "computer networks",
        difficulty: "hard",
        question: "What does MTU represent in networking?",
        options: ["Maximum Transmission Unit", "Minimum Transfer Utility", "Maximum Transport Usage", "Media Transmission User"],
        answer: "Maximum Transmission Unit"
    },
    //OPERATING SYSTEMS QUESTIONS
        //OPERATING SYSTEMS - EASY (20 QUESTIONS)
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is an operating system?",
        options: ["System software that manages computer resources", "A programming language", "A web browser", "A database"],
        answer: "System software that manages computer resources"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "Which of these is an operating system?",
        options: ["Microsoft Word", "Linux", "Google Chrome", "MySQL"],
        answer: "Linux"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is the main function of an operating system?",
        options: ["Manage hardware and software resources", "Create websites", "Design images", "Write documents"],
        answer: "Manage hardware and software resources"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is a process?",
        options: ["A program in execution", "A storage device", "A programming language", "A computer network"],
        answer: "A program in execution"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is a thread?",
        options: ["A lightweight unit of execution", "A file system", "A hardware device", "A type of memory"],
        answer: "A lightweight unit of execution"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "Which part of an operating system interacts directly with hardware?",
        options: ["Browser", "Kernel", "Text editor", "Compiler"],
        answer: "Kernel"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What does CPU stand for?",
        options: ["Central Processing Unit", "Computer Processing Utility", "Central Program User", "Control Processing Unit"],
        answer: "Central Processing Unit"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "Which memory is temporary and loses its contents when power is turned off?",
        options: ["ROM", "RAM", "Hard Disk", "SSD"],
        answer: "RAM"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is multitasking?",
        options: ["Running multiple tasks seemingly at the same time", "Deleting multiple files", "Using multiple keyboards", "Installing multiple operating systems"],
        answer: "Running multiple tasks seemingly at the same time"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "Which of these is an example of a mobile operating system?",
        options: ["Android", "MySQL", "Python", "HTML"],
        answer: "Android"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is booting?",
        options: ["Starting a computer and loading its operating system", "Deleting files", "Formatting a document", "Connecting to a website"],
        answer: "Starting a computer and loading its operating system"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "Which operating system is open source?",
        options: ["Linux", "Microsoft Word", "Adobe Photoshop", "PowerPoint"],
        answer: "Linux"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is a file system used for?",
        options: ["Organizing and managing files", "Increasing screen brightness", "Processing graphics", "Connecting printers"],
        answer: "Organizing and managing files"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "Which component manages the allocation of CPU time to processes?",
        options: ["CPU Scheduler", "File Manager", "Text Editor", "Device Screen"],
        answer: "CPU Scheduler"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is virtual memory?",
        options: ["A memory management technique that uses secondary storage", "A physical keyboard", "A type of processor", "A network cable"],
        answer: "A memory management technique that uses secondary storage"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "Which of these is an input/output device?",
        options: ["Keyboard", "CPU register", "Cache memory", "Program counter"],
        answer: "Keyboard"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is a device driver?",
        options: ["Software that allows the OS to communicate with hardware", "A type of processor", "A programming language", "A file extension"],
        answer: "Software that allows the OS to communicate with hardware"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What is the purpose of a command-line interface?",
        options: ["Interact with a computer using text commands", "Display only images", "Play audio files", "Connect hardware physically"],
        answer: "Interact with a computer using text commands"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "Which scheduling algorithm executes processes in arrival order?",
        options: ["Round Robin", "FCFS", "Shortest Job First", "Priority Scheduling"],
        answer: "FCFS"
    },
    {
        topic: "operating systems",
        difficulty: "easy",
        question: "What does GUI stand for?",
        options: ["Graphical User Interface", "General Utility Input", "Global User Internet", "Graphical Unit Integration"],
        answer: "Graphical User Interface"
    },
        //OPERATING SYSTEMS - MEDIUM (20 QUESTIONS)
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which scheduling algorithm assigns each process a fixed time quantum?",
        options: ["FCFS", "Round Robin", "SJF", "Priority Scheduling"],
        answer: "Round Robin"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is the main purpose of CPU scheduling?",
        options: ["Select a process for CPU execution", "Increase disk capacity", "Create user accounts", "Manage network cables"],
        answer: "Select a process for CPU execution"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which scheduling algorithm may cause starvation of long processes?",
        options: ["FCFS", "Round Robin", "Shortest Job First", "FIFO"],
        answer: "Shortest Job First"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is a context switch?",
        options: ["Switching the CPU from one process or thread to another", "Changing a file name", "Restarting the computer", "Changing screen resolution"],
        answer: "Switching the CPU from one process or thread to another"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which of these is a necessary condition for deadlock?",
        options: ["Mutual exclusion", "Fast processing", "High memory capacity", "Multitasking"],
        answer: "Mutual exclusion"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is a semaphore?",
        options: ["A synchronization tool", "A file system", "A CPU register", "A disk partition"],
        answer: "A synchronization tool"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is a critical section?",
        options: ["Code that accesses shared resources", "A section of a hard disk", "A booting procedure", "A type of memory"],
        answer: "Code that accesses shared resources"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which memory allocation technique divides memory into fixed-size blocks?",
        options: ["Paging", "Segmentation", "Compaction", "Swapping"],
        answer: "Paging"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is a page fault?",
        options: ["A referenced page is not currently in main memory", "A CPU stops working", "A file is deleted", "A process finishes execution"],
        answer: "A referenced page is not currently in main memory"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which page replacement algorithm removes the page that has not been used for the longest time?",
        options: ["FIFO", "LRU", "Round Robin", "FCFS"],
        answer: "LRU"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is thrashing?",
        options: ["Excessive paging that reduces system performance", "Fast CPU execution", "A file compression method", "A disk formatting process"],
        answer: "Excessive paging that reduces system performance"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which technique allows processes to share data through a common memory region?",
        options: ["Shared Memory", "Spooling", "Paging", "Booting"],
        answer: "Shared Memory"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is fragmentation in memory management?",
        options: ["Wasted memory space due to allocation patterns", "Increasing CPU speed", "Encrypting memory", "Creating new processes"],
        answer: "Wasted memory space due to allocation patterns"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which system call creates a new process in Unix-like systems?",
        options: ["fork()", "printf()", "malloc()", "scanf()"],
        answer: "fork()"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is the role of the dispatcher?",
        options: ["Give CPU control to the selected process", "Manage files on disk", "Assign IP addresses", "Compile programs"],
        answer: "Give CPU control to the selected process"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which scheduling algorithm is non-preemptive in its basic form?",
        options: ["Round Robin", "Shortest Job First", "Preemptive Priority", "Shortest Remaining Time First"],
        answer: "Shortest Job First"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is an orphan process?",
        options: ["A process whose parent has terminated", "A process waiting for input", "A process that cannot access memory", "A process with no instructions"],
        answer: "A process whose parent has terminated"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is a zombie process in Unix-like systems?",
        options: ["A terminated process whose exit status has not yet been collected", "A process using all CPU resources", "A process waiting for a file", "A process without a parent"],
        answer: "A terminated process whose exit status has not yet been collected"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "Which disk scheduling algorithm services requests in the order they arrive?",
        options: ["SSTF", "SCAN", "FCFS", "C-SCAN"],
        answer: "FCFS"
    },
    {
        topic: "operating systems",
        difficulty: "medium",
        question: "What is the main purpose of spooling?",
        options: ["Queue jobs for a device such as a printer", "Increase RAM size", "Schedule CPU instructions", "Manage network addresses"],
        answer: "Queue jobs for a device such as a printer"
    },
        //OPERATING SYSTEMS - HARD (20 QUESTIONS)
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which deadlock avoidance algorithm uses resource allocation graphs or safe-state analysis?",
        options: ["Banker's Algorithm", "Round Robin", "FCFS", "LRU"],
        answer: "Banker's Algorithm"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What is a safe state in deadlock avoidance?",
        options: ["A state where a safe sequence of process execution exists", "A state where all processes are terminated", "A state where no resources are allocated", "A state where CPU usage is zero"],
        answer: "A state where a safe sequence of process execution exists"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which condition requires resources to be allocated exclusively to one process at a time?",
        options: ["Hold and wait", "Mutual exclusion", "Circular wait", "No preemption"],
        answer: "Mutual exclusion"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which technique can prevent circular wait in deadlock situations?",
        options: ["Impose a fixed ordering on resource acquisition", "Increase the time quantum", "Use FIFO scheduling", "Increase disk capacity"],
        answer: "Impose a fixed ordering on resource acquisition"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What is the purpose of a Translation Lookaside Buffer (TLB)?",
        options: ["Cache recent virtual-to-physical address translations", "Store files permanently", "Schedule processes", "Manage disk partitions"],
        answer: "Cache recent virtual-to-physical address translations"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which page replacement algorithm can exhibit Belady's anomaly?",
        options: ["LRU", "Optimal", "FIFO", "All stack algorithms"],
        answer: "FIFO"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which page replacement algorithm provides the theoretical minimum number of page faults?",
        options: ["FIFO", "LRU", "Optimal", "Second Chance"],
        answer: "Optimal"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What is the working set of a process?",
        options: ["The set of pages actively used during a recent time window", "All files stored on disk", "All processes in the ready queue", "The total number of CPU registers"],
        answer: "The set of pages actively used during a recent time window"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which synchronization problem involves readers and writers accessing shared data?",
        options: ["Producer-consumer problem", "Readers-writers problem", "Dining philosophers problem", "Sleeping barber problem"],
        answer: "Readers-writers problem"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What is priority inversion?",
        options: ["A high-priority task waits for a resource held by a lower-priority task", "A low-priority task always runs first", "All tasks have equal priority", "A process changes its name"],
        answer: "A high-priority task waits for a resource held by a lower-priority task"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which technique can help reduce priority inversion?",
        options: ["Priority inheritance", "FIFO paging", "Disk partitioning", "Memory compaction"],
        answer: "Priority inheritance"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What is the main purpose of copy-on-write?",
        options: ["Delay copying memory pages until modification is needed", "Copy every page immediately", "Delete unused files", "Increase CPU clock speed"],
        answer: "Delay copying memory pages until modification is needed"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which mechanism allows a process to access a file through a virtual memory address range?",
        options: ["Memory-mapped files", "Round Robin", "Spooling", "Disk scheduling"],
        answer: "Memory-mapped files"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What is the main advantage of microkernel architecture?",
        options: ["A smaller kernel with many services running outside it", "All services run inside one large kernel", "It eliminates context switching", "It requires no memory management"],
        answer: "A smaller kernel with many services running outside it"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which data structure is commonly used to represent a wait-for graph?",
        options: ["Directed graph", "Stack only", "Circular array", "Hash table only"],
        answer: "Directed graph"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What does the inode store in a Unix-like file system?",
        options: ["File metadata and pointers to data blocks", "The file's complete name only", "CPU scheduling information", "Network routing information"],
        answer: "File metadata and pointers to data blocks"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which disk scheduling algorithm moves the disk head in one direction and then reverses direction?",
        options: ["SCAN", "FCFS", "SSTF", "FIFO"],
        answer: "SCAN"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What is the main purpose of memory protection?",
        options: ["Prevent processes from accessing unauthorized memory regions", "Increase hard disk speed", "Reduce file size", "Improve network bandwidth"],
        answer: "Prevent processes from accessing unauthorized memory regions"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "Which scheduling approach is commonly used in real-time systems to run the task with the nearest deadline?",
        options: ["Earliest Deadline First", "FCFS", "Round Robin", "FIFO paging"],
        answer: "Earliest Deadline First"
    },
    {
        topic: "operating systems",
        difficulty: "hard",
        question: "What is the main goal of the Completely Fair Scheduler (CFS) traditionally used in Linux?",
        options: ["Provide fair CPU time distribution among runnable tasks", "Always run the shortest process first", "Minimize disk head movement", "Replace virtual memory"],
        answer: "Provide fair CPU time distribution among runnable tasks"
    },
    //DATABASE MANAGEMENT SYSTEMS QUESTIONS
        //DATABASE MANAGEMENT SYSTEMS - EASY (20 QUESTIONS)
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What does DBMS stand for?",
        options: ["Database Management System", "Data Backup Management Software", "Digital Base Management System", "Database Monitoring Service"],
        answer: "Database Management System"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What is a database?",
        options: ["An organized collection of data", "A programming language", "An operating system", "A computer processor"],
        answer: "An organized collection of data"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which of these is a popular relational DBMS?",
        options: ["MySQL", "Python", "HTML", "Linux"],
        answer: "MySQL"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What does SQL stand for?",
        options: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Standard Queue Language"],
        answer: "Structured Query Language"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL command retrieves data from a table?",
        options: ["INSERT", "SELECT", "DELETE", "UPDATE"],
        answer: "SELECT"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL command adds new records to a table?",
        options: ["INSERT", "DROP", "SELECT", "ALTER"],
        answer: "INSERT"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL command modifies existing records?",
        options: ["CREATE", "UPDATE", "SELECT", "DROP"],
        answer: "UPDATE"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL command removes records from a table?",
        options: ["INSERT", "DELETE", "CREATE", "ALTER"],
        answer: "DELETE"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What is a table in a relational database?",
        options: ["A collection of rows and columns", "A programming function", "A network device", "A memory register"],
        answer: "A collection of rows and columns"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What is a row in a database table also called?",
        options: ["Attribute", "Record", "Field", "Schema"],
        answer: "Record"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What is a column in a database table also called?",
        options: ["Tuple", "Record", "Attribute", "Relation"],
        answer: "Attribute"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What is a primary key?",
        options: ["A field that uniquely identifies each record", "A field containing duplicate values", "A password for the database", "A table name"],
        answer: "A field that uniquely identifies each record"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Can a primary key contain NULL values?",
        options: ["Yes, always", "No", "Only in the first row", "Only in large tables"],
        answer: "No"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What is a foreign key?",
        options: ["A field that references a key in another or the same table", "A key used only for passwords", "A duplicate primary key", "A database backup"],
        answer: "A field that references a key in another or the same table"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL command creates a new table?",
        options: ["MAKE TABLE", "CREATE TABLE", "ADD TABLE", "NEW TABLE"],
        answer: "CREATE TABLE"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL command removes an entire table structure?",
        options: ["DELETE", "DROP", "UPDATE", "SELECT"],
        answer: "DROP"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL clause filters rows based on a condition?",
        options: ["ORDER BY", "WHERE", "GROUP BY", "JOIN"],
        answer: "WHERE"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL clause sorts query results?",
        options: ["WHERE", "ORDER BY", "HAVING", "INSERT"],
        answer: "ORDER BY"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "Which SQL function counts the number of rows?",
        options: ["SUM()", "AVG()", "COUNT()", "MAX()"],
        answer: "COUNT()"
    },
    {
        topic: "database management systems",
        difficulty: "easy",
        question: "What is the full form of RDBMS?",
        options: ["Relational Database Management System", "Remote Data Backup Management Software", "Rapid Database Monitoring System", "Relational Data Memory Service"],
        answer: "Relational Database Management System"
    },
        //DATABASE MANAGEMENT SYSTEMS - MEDIUM (20 QUESTIONS)
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "What is database normalization?",
        options: ["Reducing data redundancy", "Increasing duplicate data", "Deleting all records", "Creating backups"],
        answer: "Reducing data redundancy"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which normal form removes partial dependencies?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        answer: "2NF"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which SQL clause is used to group rows with the same values?",
        options: ["ORDER BY", "GROUP BY", "WHERE", "DISTINCT"],
        answer: "GROUP BY"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which clause filters grouped records?",
        options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
        answer: "HAVING"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "What does an INNER JOIN return?",
        options: ["All rows from the left table", "Matching rows from both tables", "All rows from both tables", "Only unmatched rows"],
        answer: "Matching rows from both tables"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which JOIN returns all rows from the left table and matching rows from the right table?",
        options: ["INNER JOIN", "RIGHT JOIN", "LEFT JOIN", "CROSS JOIN"],
        answer: "LEFT JOIN"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "What is a candidate key?",
        options: ["A key that uniquely identifies a row", "A key used only for sorting", "A duplicate column", "A key that allows NULL values only"],
        answer: "A key that uniquely identifies a row"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "What is a composite key?",
        options: ["A key made from multiple columns", "A key with duplicate values", "A key used for backup", "A key that contains only NULL values"],
        answer: "A key made from multiple columns"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which SQL command removes all rows while keeping the table structure?",
        options: ["DROP", "DELETE DATABASE", "TRUNCATE", "REMOVE"],
        answer: "TRUNCATE"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which SQL command is used to modify a table structure?",
        options: ["UPDATE", "ALTER", "SELECT", "INSERT"],
        answer: "ALTER"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "What does ACID stand for in database transactions?",
        options: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Control, Integrity, Data", "Access, Consistency, Indexing, Durability", "Atomicity, Control, Isolation, Database"],
        answer: "Atomicity, Consistency, Isolation, Durability"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which ACID property ensures that a transaction happens completely or not at all?",
        options: ["Consistency", "Isolation", "Atomicity", "Durability"],
        answer: "Atomicity"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which command permanently saves a transaction?",
        options: ["ROLLBACK", "COMMIT", "SAVEPOINT", "DELETE"],
        answer: "COMMIT"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which command cancels uncommitted transaction changes?",
        options: ["COMMIT", "ROLLBACK", "GRANT", "ALTER"],
        answer: "ROLLBACK"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "What is an index used for in a database?",
        options: ["To speed up data retrieval", "To delete duplicate tables", "To encrypt every row", "To remove primary keys"],
        answer: "To speed up data retrieval"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which SQL function returns the average of a numeric column?",
        options: ["SUM()", "COUNT()", "AVG()", "MAX()"],
        answer: "AVG()"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "What is a view in a database?",
        options: ["A virtual table based on a query", "A physical backup device", "A database password", "A type of transaction"],
        answer: "A virtual table based on a query"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which constraint prevents NULL values in a column?",
        options: ["UNIQUE", "NOT NULL", "DEFAULT", "CHECK"],
        answer: "NOT NULL"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "What is a subquery?",
        options: ["A query inside another query", "A query without SELECT", "A database backup", "A table without columns"],
        answer: "A query inside another query"
    },
    {
        topic: "database management systems",
        difficulty: "medium",
        question: "Which SQL operator checks whether a value matches any value in a list?",
        options: ["BETWEEN", "LIKE", "IN", "IS NULL"],
        answer: "IN"
    },
        //DATABASE MANAGEMENT SYSTEMS - HARAD (20 QUESTIONS)
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "Which normal form eliminates transitive dependencies?",
        options: ["1NF", "2NF", "3NF", "4NF"],
        answer: "3NF"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is the main condition for a relation to be in BCNF?",
        options: ["Every determinant must be a candidate key", "Every column must be numeric", "There must be no foreign keys", "Every table must have two primary keys"],
        answer: "Every determinant must be a candidate key"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is a functional dependency?",
        options: ["A relationship where one attribute determines another", "A relationship between two databases only", "A method of sorting records", "A type of database backup"],
        answer: "A relationship where one attribute determines another"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What does a lossless decomposition guarantee?",
        options: ["The original relation can be reconstructed without spurious tuples", "All attributes are removed", "Every table has identical rows", "All dependencies are deleted"],
        answer: "The original relation can be reconstructed without spurious tuples"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "Which property of a schedule ensures that conflicting operations preserve the order of a serial schedule?",
        options: ["Recoverability", "Conflict serializability", "Atomicity", "Normalization"],
        answer: "Conflict serializability"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "In a precedence graph, what does a cycle indicate?",
        options: ["The schedule is conflict-serializable", "The schedule is not conflict-serializable", "The database has no transactions", "All transactions are committed"],
        answer: "The schedule is not conflict-serializable"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "Which concurrency-control protocol uses locks to manage access to data?",
        options: ["Two-phase locking", "Binary search", "Hash indexing", "Normalization"],
        answer: "Two-phase locking"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is the purpose of strict two-phase locking?",
        options: ["To hold exclusive locks until commit or rollback", "To remove all shared locks before a transaction starts", "To allow unlimited conflicting writes", "To disable transaction recovery"],
        answer: "To hold exclusive locks until commit or rollback"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is a deadlock in a database system?",
        options: ["Transactions waiting indefinitely for each other's resources", "A query returning no rows", "A database running out of tables", "A transaction finishing successfully"],
        answer: "Transactions waiting indefinitely for each other's resources"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "Which technique helps detect deadlocks?",
        options: ["Wait-for graph", "B-tree traversal", "Table normalization", "Full table scan"],
        answer: "Wait-for graph"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is the purpose of a database checkpoint?",
        options: ["To reduce recovery time", "To delete transaction logs", "To remove indexes", "To prevent all concurrent transactions"],
        answer: "To reduce recovery time"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "Which recovery technique uses log records to restore database consistency?",
        options: ["Write-ahead logging", "Linear hashing", "Normalization", "Clustering"],
        answer: "Write-ahead logging"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What does a clustered index determine?",
        options: ["The physical order of rows in a table", "The number of databases", "The password format", "The order of SQL statements"],
        answer: "The physical order of rows in a table"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "Which data structure is commonly used for database indexing?",
        options: ["B+ tree", "Stack", "Queue", "Linked list only"],
        answer: "B+ tree"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is a correlated subquery?",
        options: ["A subquery that references columns from the outer query", "A subquery that runs without a parent query", "A query that always returns one row", "A query that creates an index"],
        answer: "A subquery that references columns from the outer query"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "Which SQL set operator combines results and removes duplicate rows?",
        options: ["UNION", "UNION ALL", "JOIN", "CROSS JOIN"],
        answer: "UNION"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is the purpose of a materialized view?",
        options: ["To store the result of a query physically", "To delete the source table", "To prevent SQL queries", "To store only database passwords"],
        answer: "To store the result of a query physically"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is referential integrity?",
        options: ["Ensuring foreign-key values refer to valid referenced rows", "Ensuring every column is unique", "Ensuring all tables have equal rows", "Ensuring every query uses an index"],
        answer: "Ensuring foreign-key values refer to valid referenced rows"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "What is a phantom read?",
        options: ["A repeated query returns a different set of rows due to another transaction", "A query returns the same result every time", "A table is permanently deleted", "A transaction cannot access an index"],
        answer: "A repeated query returns a different set of rows due to another transaction"
    },
    {
        topic: "database management systems",
        difficulty: "hard",
        question: "Which isolation level prevents dirty reads but may still allow non-repeatable reads and phantom reads?",
        options: ["Read Uncommitted", "Read Committed", "Repeatable Read", "Serializable"],
        answer: "Read Committed"
    },
    //ARTIFICIAL INTELLIGENCE QUESTIONS
        //ARTIFICIAL INTELLIGENCE - EASY (20 QUESTIONS)
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What does AI stand for?",
        options: ["Automated Internet", "Artificial Intelligence", "Advanced Information", "Applied Interface"],
        answer: "Artificial Intelligence"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What is the main goal of Artificial Intelligence?",
        options: ["To make computers intelligent", "To increase screen size", "To create websites only", "To replace databases"],
        answer: "To make computers intelligent"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which of the following is an example of AI?",
        options: ["Smart voice assistant", "Basic calculator", "Electric switch", "Plain notebook"],
        answer: "Smart voice assistant"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which of these is a popular AI voice assistant?",
        options: ["Siri", "Notepad", "Paint", "Calculator"],
        answer: "Siri"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What is Machine Learning?",
        options: ["A subset of AI that learns from data", "A computer hardware part", "A programming language", "A type of monitor"],
        answer: "A subset of AI that learns from data"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which field focuses on enabling computers to understand human language?",
        options: ["NLP", "Networking", "Database Design", "Computer Graphics"],
        answer: "NLP"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What does NLP stand for?",
        options: ["Natural Language Processing", "Network Learning Program", "New Logic Processing", "Natural Learning Protocol"],
        answer: "Natural Language Processing"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which AI application recognizes objects in images?",
        options: ["Computer Vision", "Word Processing", "File Compression", "Data Entry"],
        answer: "Computer Vision"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which of these is commonly used to train an AI model?",
        options: ["Data", "Keyboard lights", "Monitor size", "Printer ink"],
        answer: "Data"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What is an AI chatbot designed to do?",
        options: ["Communicate with users", "Repair computer hardware", "Print documents only", "Increase internet speed"],
        answer: "Communicate with users"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which learning method uses labelled training examples?",
        options: ["Supervised Learning", "Unsupervised Learning", "Random Search", "Manual Sorting"],
        answer: "Supervised Learning"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which learning method finds patterns in unlabelled data?",
        options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Manual Learning"],
        answer: "Unsupervised Learning"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What is a robot?",
        options: ["A programmable machine", "A database table", "A programming operator", "A network protocol"],
        answer: "A programmable machine"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which of these is an AI-powered recommendation example?",
        options: ["Suggesting movies based on viewing history", "Turning on a light switch", "Opening a text file", "Formatting a USB drive"],
        answer: "Suggesting movies based on viewing history"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What is the full form of ML?",
        options: ["Machine Learning", "Modern Logic", "Multiple Languages", "Memory Location"],
        answer: "Machine Learning"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which technology helps computers convert speech into text?",
        options: ["Speech Recognition", "Image Compression", "Data Encryption", "Disk Formatting"],
        answer: "Speech Recognition"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What is an algorithm?",
        options: ["A step-by-step procedure to solve a problem", "A computer screen", "A storage device", "A type of cable"],
        answer: "A step-by-step procedure to solve a problem"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which of the following is a common use of AI in healthcare?",
        options: ["Assisting medical image analysis", "Manufacturing keyboards", "Increasing screen brightness", "Charging mobile phones"],
        answer: "Assisting medical image analysis"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "What is a dataset?",
        options: ["A collection of data", "A computer processor", "A network cable", "A programming symbol"],
        answer: "A collection of data"
    },
    {
        topic: "artificial intelligence",
        difficulty: "easy",
        question: "Which branch of AI uses rewards and penalties to learn?",
        options: ["Reinforcement Learning", "Supervised Learning", "Unsupervised Learning", "Database Learning"],
        answer: "Reinforcement Learning"
    },
        //ARTIFICIAL INTELLIGENCE - MEDIUM (20 QUESTIONS)
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Which search algorithm uses a heuristic to estimate the cost to the goal?",
        options: ["A* Search", "Breadth-First Search", "Depth-First Search", "Linear Search"],
        answer: "A* Search"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is a heuristic function in AI?",
        options: ["An estimate of the cost to reach a goal", "A method of storing files", "A database constraint", "A programming language"],
        answer: "An estimate of the cost to reach a goal"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Which search algorithm explores nodes level by level?",
        options: ["Depth-First Search", "Breadth-First Search", "Hill Climbing", "A* Search"],
        answer: "Breadth-First Search"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Which search algorithm uses a stack or recursion naturally?",
        options: ["Breadth-First Search", "Depth-First Search", "Uniform Cost Search", "Best-First Search"],
        answer: "Depth-First Search"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is the purpose of a knowledge base in an expert system?",
        options: ["To store facts and rules", "To display graphics", "To manage computer memory", "To connect network devices"],
        answer: "To store facts and rules"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Which component applies rules to known facts in an expert system?",
        options: ["Inference Engine", "Compiler", "Database Index", "Operating System"],
        answer: "Inference Engine"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is overfitting in machine learning?",
        options: ["A model learns training data too closely and performs poorly on new data", "A model cannot learn training data", "A dataset contains no features", "A model always gives random results"],
        answer: "A model learns training data too closely and performs poorly on new data"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is underfitting?",
        options: ["A model is too simple to capture important patterns", "A model memorizes training examples", "A model has too many training records", "A model perfectly predicts every result"],
        answer: "A model is too simple to capture important patterns"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Why is a dataset divided into training and testing sets?",
        options: ["To evaluate performance on unseen data", "To increase file size", "To remove all features", "To avoid using algorithms"],
        answer: "To evaluate performance on unseen data"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Which metric measures the proportion of correct predictions?",
        options: ["Accuracy", "Recall", "Latency", "Entropy"],
        answer: "Accuracy"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What does precision measure in classification?",
        options: ["The proportion of predicted positives that are actually positive", "The proportion of all actual positives detected", "The total number of training examples", "The time required to train a model"],
        answer: "The proportion of predicted positives that are actually positive"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What does recall measure?",
        options: ["The proportion of actual positives correctly identified", "The proportion of predicted positives that are correct", "The number of model parameters", "The size of a dataset"],
        answer: "The proportion of actual positives correctly identified"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Which algorithm is commonly used for classification and regression?",
        options: ["Decision Tree", "Bubble Sort", "Binary Search", "Dijkstra's Algorithm"],
        answer: "Decision Tree"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is the main purpose of clustering?",
        options: ["Grouping similar data points", "Predicting only continuous values", "Sorting files alphabetically", "Encrypting datasets"],
        answer: "Grouping similar data points"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Which algorithm is commonly used for clustering?",
        options: ["K-Means", "Linear Regression", "Naive Bayes", "Decision Tree"],
        answer: "K-Means"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is an artificial neural network inspired by?",
        options: ["The structure of the human brain", "Computer networks only", "Database tables", "Sorting algorithms"],
        answer: "The structure of the human brain"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is the role of an activation function in a neural network?",
        options: ["To introduce non-linearity", "To store training data", "To remove all network layers", "To sort input values"],
        answer: "To introduce non-linearity"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "Which learning approach improves an agent through rewards and penalties?",
        options: ["Reinforcement Learning", "Supervised Learning", "Unsupervised Learning", "Transfer Learning"],
        answer: "Reinforcement Learning"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is tokenization in Natural Language Processing?",
        options: ["Breaking text into smaller units", "Translating code into machine language", "Encrypting a document", "Removing a database table"],
        answer: "Breaking text into smaller units"
    },
    {
        topic: "artificial intelligence",
        difficulty: "medium",
        question: "What is the purpose of dimensionality reduction?",
        options: ["Reducing the number of features while preserving useful information", "Increasing duplicate records", "Adding more labels to every row", "Converting text into images"],
        answer: "Reducing the number of features while preserving useful information"
    },
        //ARTIFICIAL INTELLIGENCE - HARD (20 QUESTIONS)
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "Which algorithm combines actual path cost and estimated remaining cost?",
        options: ["A* Search", "Depth-First Search", "Breadth-First Search", "Hill Climbing"],
        answer: "A* Search"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What condition makes an admissible heuristic useful in A* search?",
        options: ["It never overestimates the true minimum remaining cost", "It always returns the maximum possible cost", "It ignores the goal state", "It must be negative"],
        answer: "It never overestimates the true minimum remaining cost"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is the minimax algorithm primarily used for?",
        options: ["Decision-making in adversarial games", "Clustering datasets", "Image compression", "Database indexing"],
        answer: "Decision-making in adversarial games"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is alpha-beta pruning used for?",
        options: ["Reducing the number of nodes evaluated in minimax search", "Increasing the number of game states", "Training neural networks", "Sorting game scores"],
        answer: "Reducing the number of nodes evaluated in minimax search"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "Which logic is designed to represent degrees of truth between 0 and 1?",
        options: ["Fuzzy Logic", "Boolean Logic", "Propositional Logic only", "Binary Search"],
        answer: "Fuzzy Logic"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is the Markov property?",
        options: ["The future depends on the current state, not the full past history", "The future depends only on the first state", "Every state has an identical reward", "All actions have equal probability"],
        answer: "The future depends on the current state, not the full past history"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What does a Markov Decision Process (MDP) model?",
        options: ["Sequential decision-making under uncertainty", "Only image classification", "Database normalization", "Computer memory allocation"],
        answer: "Sequential decision-making under uncertainty"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is the Bellman equation used for in reinforcement learning?",
        options: ["Expressing a value function recursively", "Tokenizing text", "Reducing image resolution", "Sorting training records"],
        answer: "Expressing a value function recursively"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is Q-learning?",
        options: ["A model-free reinforcement learning algorithm", "A supervised image compression method", "A database query language", "A search-tree balancing algorithm"],
        answer: "A model-free reinforcement learning algorithm"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What does the exploration-exploitation trade-off describe?",
        options: ["Choosing between trying new actions and using known rewarding actions", "Choosing between two database tables", "Balancing CPU and RAM", "Selecting image formats"],
        answer: "Choosing between trying new actions and using known rewarding actions"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "Which optimization algorithm updates model parameters using gradients calculated from a batch of training examples?",
        options: ["Gradient Descent", "Breadth-First Search", "K-Means", "Minimax"],
        answer: "Gradient Descent"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is backpropagation used for in neural networks?",
        options: ["Computing gradients of the loss with respect to network parameters", "Grouping data into clusters", "Searching a game tree", "Removing input features"],
        answer: "Computing gradients of the loss with respect to network parameters"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is the vanishing gradient problem?",
        options: ["Gradients become extremely small in earlier layers", "Gradients become infinite in every layer", "Training data disappears", "The output layer is removed"],
        answer: "Gradients become extremely small in earlier layers"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "Which technique randomly disables some neurons during training to reduce overfitting?",
        options: ["Dropout", "Pooling", "Tokenization", "Normalization of databases"],
        answer: "Dropout"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "Which neural network architecture is especially suited to processing grid-like image data?",
        options: ["Convolutional Neural Network", "Recurrent Neural Network", "Decision Tree", "Naive Bayes"],
        answer: "Convolutional Neural Network"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "Which architecture is commonly used for sequential data such as text and time series?",
        options: ["Recurrent Neural Network", "Convolutional Neural Network only", "K-Means", "Linear Regression"],
        answer: "Recurrent Neural Network"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is the key mechanism used by Transformers to relate different tokens in a sequence?",
        options: ["Self-Attention", "Binary Search", "Depth-First Search", "Decision Pruning"],
        answer: "Self-Attention"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is transfer learning?",
        options: ["Reusing knowledge from a model trained on another task", "Training without any data", "Deleting learned model parameters", "Converting a neural network into a database"],
        answer: "Reusing knowledge from a model trained on another task"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What does the F1-score represent?",
        options: ["The harmonic mean of precision and recall", "The arithmetic mean of accuracy and loss", "The total number of false positives", "The number of training epochs"],
        answer: "The harmonic mean of precision and recall"
    },
    {
        topic: "artificial intelligence",
        difficulty: "hard",
        question: "What is a ROC curve used to evaluate?",
        options: ["Classification performance across different thresholds", "The speed of database queries", "The memory usage of a computer", "The number of layers in a neural network"],
        answer: "Classification performance across different thresholds"
    },
    //MACHINE LEARNING QUESTIONS
        //MACHINE LEARNING - EASY (20 QUESTIONS)
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What does ML stand for?",
        options: ["Machine Learning", "Modern Language", "Memory Logic", "Multiple Learning"],
        answer: "Machine Learning"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Machine Learning is a subset of which field?",
        options: ["Artificial Intelligence", "Database Management", "Computer Networks", "Operating Systems"],
        answer: "Artificial Intelligence"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What enables a machine learning model to learn?",
        options: ["Data", "Monitor", "Keyboard", "Printer"],
        answer: "Data"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which learning method uses labelled data?",
        options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Random Learning"],
        answer: "Supervised Learning"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which learning method uses unlabelled data?",
        options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Deep Learning"],
        answer: "Unsupervised Learning"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which learning method uses rewards and penalties?",
        options: ["Reinforcement Learning", "Supervised Learning", "Unsupervised Learning", "Transfer Learning"],
        answer: "Reinforcement Learning"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What is a dataset?",
        options: ["A collection of data", "A programming language", "A hardware device", "A network cable"],
        answer: "A collection of data"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What is a feature in machine learning?",
        options: ["An input variable used by a model", "The final prediction only", "A computer screen", "A database password"],
        answer: "An input variable used by a model"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What is a label in supervised learning?",
        options: ["The target value to predict", "The computer name", "The model's memory", "The dataset filename"],
        answer: "The target value to predict"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which task predicts a category such as spam or not spam?",
        options: ["Classification", "Regression", "Clustering", "Sorting"],
        answer: "Classification"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which task predicts a continuous numerical value?",
        options: ["Classification", "Regression", "Clustering", "Tokenization"],
        answer: "Regression"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which algorithm is commonly used for classification?",
        options: ["Decision Tree", "Bubble Sort", "Binary Search", "Merge Sort"],
        answer: "Decision Tree"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which algorithm is commonly used for clustering?",
        options: ["K-Means", "Linear Regression", "Naive Bayes", "Logistic Regression"],
        answer: "K-Means"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What is model training?",
        options: ["Learning patterns from data", "Deleting a dataset", "Installing an operating system", "Creating a keyboard"],
        answer: "Learning patterns from data"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Why is a test dataset used?",
        options: ["To evaluate a trained model", "To increase screen resolution", "To store passwords", "To replace the training algorithm"],
        answer: "To evaluate a trained model"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What does accuracy measure?",
        options: ["The proportion of correct predictions", "The size of the dataset", "The training time only", "The number of features"],
        answer: "The proportion of correct predictions"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What is overfitting?",
        options: ["A model learns training data too closely", "A model has no training data", "A model always predicts randomly", "A dataset has no labels"],
        answer: "A model learns training data too closely"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "What is underfitting?",
        options: ["A model is too simple to learn important patterns", "A model memorizes every training example", "A model has too many features", "A model always gets perfect accuracy"],
        answer: "A model is too simple to learn important patterns"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which programming language is widely used in machine learning?",
        options: ["Python", "HTML", "CSS", "XML"],
        answer: "Python"
    },
    {
        topic: "machine learning",
        difficulty: "easy",
        question: "Which Python library is commonly used for machine learning?",
        options: ["Scikit-learn", "Flask only", "BeautifulSoup", "Tkinter"],
        answer: "Scikit-learn"
    },   
        //MACHINE LEARNING - MEDIUM (20 QUESTIONS)
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which algorithm is used for predicting continuous numerical values?",
        options: ["Linear Regression", "K-Means", "Naive Bayes", "Decision Tree Classifier"],
        answer: "Linear Regression"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which algorithm is based on Bayes' theorem?",
        options: ["Naive Bayes", "K-Means", "Linear Regression", "Random Forest"],
        answer: "Naive Bayes"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What does K in K-Nearest Neighbors represent?",
        options: ["Number of nearest neighbors", "Number of datasets", "Number of features only", "Number of output classes"],
        answer: "Number of nearest neighbors"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which algorithm combines multiple decision trees?",
        options: ["Random Forest", "Linear Regression", "K-Means", "Naive Bayes"],
        answer: "Random Forest"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is cross-validation used for?",
        options: ["Evaluating model performance across different data splits", "Increasing the number of features", "Deleting missing values only", "Converting labels into images"],
        answer: "Evaluating model performance across different data splits"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is the purpose of feature scaling?",
        options: ["Bringing features to comparable scales", "Removing all target labels", "Increasing dataset duplicates", "Changing classification into regression"],
        answer: "Bringing features to comparable scales"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which technique scales values to a fixed range, commonly 0 to 1?",
        options: ["Min-Max Scaling", "One-Hot Encoding", "Bagging", "Pruning"],
        answer: "Min-Max Scaling"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is standardization?",
        options: ["Transforming data to have mean 0 and standard deviation 1", "Converting every value to a category", "Removing all rows", "Sorting data alphabetically"],
        answer: "Transforming data to have mean 0 and standard deviation 1"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is a confusion matrix used for?",
        options: ["Evaluating classification predictions", "Storing images", "Scaling numerical features", "Grouping unlabeled data"],
        answer: "Evaluating classification predictions"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which metric is the harmonic mean of precision and recall?",
        options: ["F1-score", "Accuracy", "Mean Squared Error", "R-squared"],
        answer: "F1-score"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What does Mean Squared Error measure?",
        options: ["Average squared prediction errors", "Number of correct classes", "Number of input features", "Training dataset size"],
        answer: "Average squared prediction errors"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which technique converts categorical values into binary indicator columns?",
        options: ["One-Hot Encoding", "Standardization", "Gradient Descent", "Cross-Validation"],
        answer: "One-Hot Encoding"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is regularization used for?",
        options: ["Reducing overfitting by penalizing model complexity", "Increasing duplicate records", "Removing the target variable", "Increasing model complexity without limits"],
        answer: "Reducing overfitting by penalizing model complexity"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which regularization method uses the absolute values of coefficients?",
        options: ["L1 Regularization", "L2 Regularization", "Dropout", "Batch Normalization"],
        answer: "L1 Regularization"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which regularization method uses squared coefficient values?",
        options: ["L1 Regularization", "L2 Regularization", "One-Hot Encoding", "K-Fold Validation"],
        answer: "L2 Regularization"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is the purpose of a learning rate in gradient descent?",
        options: ["Controls the size of parameter updates", "Controls the number of dataset columns", "Determines the number of output classes", "Measures model accuracy"],
        answer: "Controls the size of parameter updates"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is an epoch in machine learning?",
        options: ["One complete pass through the training dataset", "One prediction made by a model", "One feature in a dataset", "One class label"],
        answer: "One complete pass through the training dataset"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is batch gradient descent?",
        options: ["Computing each update using the entire training dataset", "Updating parameters using one example only", "Training without calculating gradients", "Grouping data into clusters"],
        answer: "Computing each update using the entire training dataset"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "Which algorithm separates classes using a decision boundary with maximum margin?",
        options: ["Support Vector Machine", "K-Means", "Linear Regression", "Apriori"],
        answer: "Support Vector Machine"
    },
    {
        topic: "machine learning",
        difficulty: "medium",
        question: "What is dimensionality reduction?",
        options: ["Reducing the number of input features", "Increasing the number of target classes", "Adding duplicate rows", "Increasing image resolution"],
        answer: "Reducing the number of input features"
    },
        //MACHINE LEARNING - HARD (20 QUESTIONS)
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is the main objective of Principal Component Analysis (PCA)?",
        options: ["Finding directions of maximum variance", "Increasing the number of features", "Removing all numerical values", "Classifying data using labels"],
        answer: "Finding directions of maximum variance"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "Which decomposition is commonly used to compute PCA?",
        options: ["Eigenvalue decomposition or SVD", "Binary tree decomposition", "Hash decomposition", "Lexical decomposition"],
        answer: "Eigenvalue decomposition or SVD"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What does the bias-variance trade-off describe?",
        options: ["Balancing underfitting and overfitting", "Balancing training and testing file sizes", "Balancing CPU and disk usage", "Balancing classification labels"],
        answer: "Balancing underfitting and overfitting"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is the purpose of an ensemble learning method?",
        options: ["Combining multiple models to improve predictions", "Using only one feature", "Removing the training dataset", "Replacing all algorithms with sorting"],
        answer: "Combining multiple models to improve predictions"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is bagging in ensemble learning?",
        options: ["Training models on bootstrap samples and combining their predictions", "Training models one after another to correct errors", "Removing all training samples", "Using only the largest feature"],
        answer: "Training models on bootstrap samples and combining their predictions"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "How does boosting generally train an ensemble?",
        options: ["Sequentially focusing later learners on earlier errors", "Training every learner on exactly the same fixed predictions", "Removing weak learners before training", "Combining only unlabeled datasets"],
        answer: "Sequentially focusing later learners on earlier errors"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is the main difference between Random Forest and Gradient Boosting?",
        options: ["Random Forest uses bagging, while Gradient Boosting builds learners sequentially", "Both always use a single decision tree", "Random Forest is unsupervised, while Gradient Boosting is not", "Gradient Boosting does not use training data"],
        answer: "Random Forest uses bagging, while Gradient Boosting builds learners sequentially"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is the purpose of the kernel trick in Support Vector Machines?",
        options: ["Enabling nonlinear decision boundaries through implicit feature mapping", "Reducing the number of training examples to zero", "Converting regression into clustering", "Removing the need for a decision boundary"],
        answer: "Enabling nonlinear decision boundaries through implicit feature mapping"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What does the regularization parameter C control in a Support Vector Machine?",
        options: ["The trade-off between margin size and classification errors", "The number of input features", "The number of classes only", "The learning rate of K-Means"],
        answer: "The trade-off between margin size and classification errors"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is the purpose of the EM algorithm?",
        options: ["Estimating parameters in models with latent variables", "Sorting numerical arrays", "Reducing image file sizes", "Finding shortest paths in graphs"],
        answer: "Estimating parameters in models with latent variables"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "Which algorithm is commonly used to estimate parameters in a Gaussian Mixture Model?",
        options: ["Expectation-Maximization", "Breadth-First Search", "Apriori", "Bubble Sort"],
        answer: "Expectation-Maximization"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is the purpose of the silhouette score in clustering?",
        options: ["Measuring how well samples fit their own clusters compared with other clusters", "Measuring classification accuracy", "Calculating the learning rate", "Counting model parameters"],
        answer: "Measuring how well samples fit their own clusters compared with other clusters"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is data leakage in machine learning?",
        options: ["Using information during training that would not legitimately be available at prediction time", "Losing a dataset because of a hardware failure", "Removing duplicate rows", "Reducing the number of features"],
        answer: "Using information during training that would not legitimately be available at prediction time"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "Why should preprocessing be fitted only on training data during evaluation?",
        options: ["To prevent information from the test set leaking into training", "To increase the number of test examples", "To remove all categorical features", "To guarantee 100 percent accuracy"],
        answer: "To prevent information from the test set leaking into training"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is early stopping used for during model training?",
        options: ["Stopping training when validation performance stops improving", "Stopping before loading any data", "Removing all model parameters", "Increasing the number of training epochs indefinitely"],
        answer: "Stopping training when validation performance stops improving"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What does the ROC curve plot?",
        options: ["True positive rate against false positive rate", "Precision against recall", "Training loss against dataset size", "Accuracy against number of features"],
        answer: "True positive rate against false positive rate"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What does AUC represent in binary classification?",
        options: ["Area under the ROC curve", "Average update count", "Accuracy under clustering", "Amount of unused data"],
        answer: "Area under the ROC curve"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is concept drift?",
        options: ["A change over time in the relationship between input data and target outcomes", "A model's file changing its name", "A fixed dataset gaining more columns", "A method for normalizing numerical features"],
        answer: "A change over time in the relationship between input data and target outcomes"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "What is an imbalanced classification dataset?",
        options: ["A dataset where classes have significantly different numbers of examples", "A dataset with equal examples in every class", "A dataset containing only numerical features", "A dataset without a target variable"],
        answer: "A dataset where classes have significantly different numbers of examples"
    },
    {
        topic: "machine learning",
        difficulty: "hard",
        question: "Which technique can help address class imbalance by increasing minority-class examples?",
        options: ["Oversampling", "Feature deletion", "Label removal", "Standardization"],
        answer: "Oversampling"
    },
    //WEB DEVELOPMENT QUESTIONS
        //WEB DEVELOPMENT - EASY (20 QUESTIONS)
    {
        topic: "web development",
        difficulty: "easy",
        question: "What does HTML stand for?",
        options: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "HomeText Markup Language"],
        answer: "HyperText Markup Language"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "What is the main purpose of HTML?",
        options: ["To structure web pages", "To style web pages", "To manage databases", "To create operating systems"],
        answer: "To structure web pages"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style System", "Creative Styling Software", "Coded Sheet Structure"],
        answer: "Cascading Style Sheets"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "What is CSS mainly used for?",
        options: ["Styling web pages", "Storing database records", "Managing servers", "Writing SQL queries"],
        answer: "Styling web pages"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which language adds interactivity to web pages?",
        options: ["JavaScript", "HTML", "CSS", "SQL"],
        answer: "JavaScript"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<a>", "<p>", "<h1>", "<img>"],
        answer: "<a>"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which HTML tag is used to display an image?",
        options: ["<image>", "<img>", "<picture-text>", "<src>"],
        answer: "<img>"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which HTML tag creates the largest heading by default?",
        options: ["<h6>", "<head>", "<h1>", "<heading>"],
        answer: "<h1>"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which HTML tag is used to create a paragraph?",
        options: ["<para>", "<p>", "<text>", "<h>"],
        answer: "<p>"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which CSS property changes the text color?",
        options: ["font-style", "background", "color", "text-size"],
        answer: "color"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which CSS property changes the background color?",
        options: ["color", "background-color", "font-color", "border-color"],
        answer: "background-color"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which symbol is used to select an element by ID in CSS?",
        options: [".", "#", "*", "&"],
        answer: "#"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which symbol is used to select a class in CSS?",
        options: ["#", ".", "@", "$"],
        answer: "."
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which HTML attribute specifies the destination of a hyperlink?",
        options: ["src", "href", "alt", "target"],
        answer: "href"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which HTML tag is used to create an unordered list?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        answer: "<ul>"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which HTML tag is used to create a table row?",
        options: ["<td>", "<th>", "<tr>", "<table-row>"],
        answer: "<tr>"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
        options: ["let", "const", "static", "define"],
        answer: "let"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "Which JavaScript method displays a message in the browser console?",
        options: ["alert()", "console.log()", "printPage()", "display()"],
        answer: "console.log()"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "What does URL stand for?",
        options: ["Uniform Resource Locator", "Universal Record Link", "User Reference Language", "Unified Routing List"],
        answer: "Uniform Resource Locator"
    },
    {
        topic: "web development",
        difficulty: "easy",
        question: "What is a web browser?",
        options: ["Software used to access websites", "A programming language", "A database server", "A computer processor"],
        answer: "Software used to access websites"
    },
        //WEB DEVELOPMENT - MEDIUM (20 QUESTIONS)
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which HTML element is used to embed JavaScript code?",
        options: ["<script>", "<style>", "<javascript>", "<code>"],
        answer: "<script>"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Output Method", "Digital Ordinance Model", "Document Oriented Module"],
        answer: "Document Object Model"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which JavaScript method selects an element using its ID?",
        options: ["getElementById()", "querySelectorAll()", "getElementsByClassName()", "createElement()"],
        answer: "getElementById()"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which CSS layout system is designed for arranging items in one dimension?",
        options: ["CSS Grid", "Flexbox", "Float", "Position"],
        answer: "Flexbox"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which CSS layout system is designed for two-dimensional rows and columns?",
        options: ["Flexbox", "CSS Grid", "Inline layout", "Float"],
        answer: "CSS Grid"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which CSS property controls the space outside an element's border?",
        options: ["padding", "margin", "border-spacing", "gap"],
        answer: "margin"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which CSS property controls the space between content and border?",
        options: ["margin", "padding", "outline", "gap"],
        answer: "padding"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "What is the purpose of a media query in CSS?",
        options: ["To apply styles based on device or viewport conditions", "To play audio files", "To connect to a database", "To execute JavaScript"],
        answer: "To apply styles based on device or viewport conditions"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which HTML attribute provides alternative text for an image?",
        options: ["title", "href", "alt", "src"],
        answer: "alt"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which HTML element is used to collect user input?",
        options: ["<form>", "<section>", "<article>", "<footer>"],
        answer: "<form>"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which JavaScript method converts a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        answer: "JSON.parse()"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which JavaScript method converts an object into a JSON string?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.object()", "JSON.encodeObject()"],
        answer: "JSON.stringify()"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "What is an event listener used for in JavaScript?",
        options: ["Responding to events such as clicks", "Styling HTML elements", "Creating database tables", "Loading CSS files"],
        answer: "Responding to events such as clicks"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which JavaScript keyword is used to declare a constant variable?",
        options: ["var", "let", "const", "static"],
        answer: "const"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "What does responsive web design mean?",
        options: ["A layout that adapts to different screen sizes", "A website that only works on desktops", "A website without CSS", "A page that automatically changes its language"],
        answer: "A layout that adapts to different screen sizes"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which HTTP method is commonly used to retrieve data from a server?",
        options: ["POST", "GET", "DELETE", "PATCH"],
        answer: "GET"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which HTTP status code indicates that a resource was successfully found and returned?",
        options: ["200", "404", "500", "301"],
        answer: "200"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "What is an API in web development?",
        options: ["An interface that allows software systems to communicate", "A CSS styling property", "A type of HTML heading", "A web browser"],
        answer: "An interface that allows software systems to communicate"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "What is localStorage used for in a browser?",
        options: ["Storing data in the browser across sessions", "Hosting a website on the internet", "Creating HTML elements automatically", "Sending emails"],
        answer: "Storing data in the browser across sessions"
    },
    {
        topic: "web development",
        difficulty: "medium",
        question: "Which HTML element provides semantic meaning for the main navigation links?",
        options: ["<nav>", "<span>", "<b>", "<br>"],
        answer: "<nav>"
    },
        //WEB DEVELOPMENT - HARD (20 QUESTIONS)
    {
        topic: "web development",
        difficulty: "hard",
        question: "What is event bubbling in JavaScript?",
        options: [
            "An event propagates from the target element to its ancestors",
            "An event propagates from parent to child only",
            "An event is automatically deleted",
            "An event runs repeatedly"
        ],
        answer: "An event propagates from the target element to its ancestors"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What is a JavaScript closure?",
        options: [
            "A function that remembers its outer scope variables",
            "A method that closes the browser",
            "A CSS property",
            "A type of HTML element"
        ],
        answer: "A function that remembers its outer scope variables"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which method is commonly used to handle a Promise's successful result?",
        options: [".catch()", ".then()", ".finally()", ".reject()"],
        answer: ".then()"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What does async/await help simplify in JavaScript?",
        options: [
            "Asynchronous code",
            "CSS styling",
            "HTML validation",
            "Image compression"
        ],
        answer: "Asynchronous code"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which JavaScript function is commonly used to make HTTP requests?",
        options: ["fetch()", "alert()", "prompt()", "parseInt()"],
        answer: "fetch()"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What does CORS stand for?",
        options: [
            "Cross-Origin Resource Sharing",
            "Central Object Rendering System",
            "Common Online Request Service",
            "Cross-Origin Response Security"
        ],
        answer: "Cross-Origin Resource Sharing"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which HTTP method is generally used to create a new resource?",
        options: ["GET", "POST", "DELETE", "HEAD"],
        answer: "POST"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which HTTP status code indicates that a resource was successfully created?",
        options: ["200", "201", "404", "500"],
        answer: "201"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What is the main purpose of REST APIs?",
        options: [
            "To enable communication between systems using standard web methods",
            "To style web pages",
            "To store CSS files",
            "To compile JavaScript"
        ],
        answer: "To enable communication between systems using standard web methods"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Where are session cookies generally stored?",
        options: [
            "In the browser",
            "Only in CSS files",
            "In the HTML document",
            "Inside JavaScript functions"
        ],
        answer: "In the browser"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What is the main purpose of a JWT?",
        options: [
            "To securely transmit claims between parties",
            "To create CSS animations",
            "To compress images",
            "To define HTML elements"
        ],
        answer: "To securely transmit claims between parties"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which practice helps prevent Cross-Site Scripting (XSS)?",
        options: [
            "Escaping untrusted output",
            "Disabling all CSS",
            "Using larger images",
            "Removing all HTML headings"
        ],
        answer: "Escaping untrusted output"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What is a common defense against Cross-Site Request Forgery (CSRF)?",
        options: [
            "Using CSRF tokens",
            "Using larger font sizes",
            "Removing JavaScript",
            "Changing image formats"
        ],
        answer: "Using CSRF tokens"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What is the main advantage of semantic HTML?",
        options: [
            "It gives content meaningful structure",
            "It automatically encrypts data",
            "It replaces JavaScript",
            "It increases image resolution"
        ],
        answer: "It gives content meaningful structure"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which CSS property controls the order of elements in a stacking context?",
        options: ["z-index", "display", "float", "opacity"],
        answer: "z-index"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What does box-sizing: border-box do?",
        options: [
            "Includes padding and border in the element's specified width and height",
            "Removes all borders",
            "Adds margin automatically",
            "Makes every element circular"
        ],
        answer: "Includes padding and border in the element's specified width and height"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which CSS selector generally has the highest specificity?",
        options: [
            "Element selector",
            "Class selector",
            "ID selector",
            "Universal selector"
        ],
        answer: "ID selector"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which statement about localStorage and sessionStorage is correct?",
        options: [
            "localStorage persists until cleared, while sessionStorage is tied to a page session",
            "Both are deleted after every JavaScript statement",
            "sessionStorage is shared across all browsers",
            "localStorage stores only images"
        ],
        answer: "localStorage persists until cleared, while sessionStorage is tied to a page session"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "Which keyword is used to export a value from a JavaScript module?",
        options: ["export", "import", "module", "include"],
        answer: "export"
    },
    {
        topic: "web development",
        difficulty: "hard",
        question: "What does HTTPS use to help secure communication?",
        options: [
            "TLS encryption",
            "CSS selectors",
            "HTML tables",
            "JavaScript comments"
        ],
        answer: "TLS encryption"
    },
    //DIGITAL ELECTRONICS QUESTIONS
        //DIGITAL ELECTRONICS - EASY (20 QUESTIONS)
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "What is the base of the binary number system?",
        options: ["2", "8", "10", "16"],
        answer: "2"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "How many bits are present in a nibble?",
        options: ["2", "4", "8", "16"],
        answer: "4"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which gate produces an output of 1 only when all inputs are 1?",
        options: ["OR", "AND", "NOT", "NOR"],
        answer: "AND"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which gate is also known as an inverter?",
        options: ["AND", "OR", "NOT", "XOR"],
        answer: "NOT"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "What is the output of an OR gate when both inputs are 0?",
        options: ["0", "1", "10", "Undefined"],
        answer: "0"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which number system uses digits from 0 to 9?",
        options: ["Binary", "Octal", "Decimal", "Hexadecimal"],
        answer: "Decimal"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "What is the binary equivalent of decimal 2?",
        options: ["01", "10", "11", "100"],
        answer: "10"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which gate gives the complement of an AND gate output?",
        options: ["NAND", "NOR", "XOR", "OR"],
        answer: "NAND"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "How many inputs does a basic NOT gate have?",
        options: ["One", "Two", "Three", "Four"],
        answer: "One"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "What is the full form of LED?",
        options: [
            "Light Emitting Diode",
            "Low Energy Device",
            "Light Electronic Display",
            "Linear Emitting Device"
        ],
        answer: "Light Emitting Diode"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which gate produces 1 when at least one input is 1?",
        options: ["AND", "OR", "NOT", "XNOR"],
        answer: "OR"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "What is the binary equivalent of decimal 5?",
        options: ["100", "101", "110", "111"],
        answer: "101"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which logic gate is called a universal gate?",
        options: ["AND", "OR", "NAND", "XOR"],
        answer: "NAND"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "How many bits are present in one byte?",
        options: ["4", "8", "16", "32"],
        answer: "8"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which circuit converts binary information into a decimal display code?",
        options: ["Encoder", "Decoder", "Counter", "Register"],
        answer: "Decoder"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "What is the output of a XOR gate when both inputs are equal?",
        options: ["0", "1", "10", "Undefined"],
        answer: "0"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which component stores one bit of digital information?",
        options: ["Resistor", "Flip-flop", "Diode", "Capacitor"],
        answer: "Flip-flop"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "What is the hexadecimal representation of decimal 10?",
        options: ["A", "B", "C", "F"],
        answer: "A"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "Which device converts an analog signal into digital form?",
        options: ["DAC", "ADC", "Counter", "Multiplexer"],
        answer: "ADC"
    },
    {
        topic: "digital electronics",
        difficulty: "easy",
        question: "What is the Boolean expression for a NOT operation on A?",
        options: ["A + 1", "A · 1", "A'", "A + A"],
        answer: "A'"
    },
        //DIGITAL ELECTRONICS - MEDIUM (20 QUESTIONS)
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "What is the decimal equivalent of binary 1101?",
        options: ["11", "12", "13", "14"],
        answer: "13"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "Which Boolean law states that A + 0 = A?",
        options: ["Identity law", "Complement law", "De Morgan's law", "Idempotent law"],
        answer: "Identity law"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "How many select lines are required for an 8-to-1 multiplexer?",
        options: ["2", "3", "4", "8"],
        answer: "3"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "How many outputs does a half adder have?",
        options: ["One", "Two", "Three", "Four"],
        answer: "Two"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "Which flip-flop is commonly used to store one bit of data?",
        options: ["SR", "D", "JK", "All of these"],
        answer: "All of these"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "What is the output of a NOR gate when both inputs are 0?",
        options: ["0", "1", "10", "Undefined"],
        answer: "1"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "What is the decimal equivalent of hexadecimal F?",
        options: ["12", "13", "14", "15"],
        answer: "15"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "Which circuit selects one of several input signals?",
        options: ["Decoder", "Multiplexer", "Demultiplexer", "Counter"],
        answer: "Multiplexer"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "What is the output of an XOR gate for inputs 0 and 1?",
        options: ["0", "1", "10", "Undefined"],
        answer: "1"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "Which flip-flop has a toggle condition when J and K are both 1?",
        options: ["D", "SR", "JK", "T only"],
        answer: "JK"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "What is the binary equivalent of decimal 12?",
        options: ["1010", "1011", "1100", "1110"],
        answer: "1100"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "How many inputs does a full adder have?",
        options: ["Two", "Three", "Four", "Five"],
        answer: "Three"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "Which circuit converts one input into one of several output lines?",
        options: ["Multiplexer", "Demultiplexer", "Adder", "Comparator"],
        answer: "Demultiplexer"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "What is the main purpose of a decoder?",
        options: [
            "To convert coded inputs into specific outputs",
            "To store binary data",
            "To add two binary numbers",
            "To generate clock pulses"
        ],
        answer: "To convert coded inputs into specific outputs"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "Which Boolean expression represents an AND operation?",
        options: ["A + B", "A · B", "A'", "A ⊕ B"],
        answer: "A · B"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "How many states can a 3-bit binary counter represent?",
        options: ["3", "6", "8", "16"],
        answer: "8"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "Which code represents decimal digits using four binary bits?",
        options: ["ASCII", "BCD", "Gray code", "Excess-3 only"],
        answer: "BCD"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "What is the main advantage of Gray code?",
        options: [
            "Only one bit changes between consecutive values",
            "It uses no binary digits",
            "It always uses fewer bits",
            "It performs addition automatically"
        ],
        answer: "Only one bit changes between consecutive values"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "Which circuit is used to compare two binary numbers?",
        options: ["Comparator", "Encoder", "Register", "Multiplexer"],
        answer: "Comparator"
    },
    {
        topic: "digital electronics",
        difficulty: "medium",
        question: "What is the complement of Boolean expression A + B?",
        options: ["A' + B'", "A' · B'", "A · B", "A + B'"],
        answer: "A' · B'"
    },
        //DIGITAL ELECTRONICS - HARD (20 QUESTIONS)
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which theorem states that (A · B)' = A' + B'?",
        options: ["De Morgan's first theorem", "De Morgan's second theorem", "Associative law", "Distributive law"],
        answer: "De Morgan's first theorem"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "What is the minimum number of flip-flops required for a MOD-10 counter?",
        options: ["2", "3", "4", "10"],
        answer: "4"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "How many cells are present in a 4-variable Karnaugh map?",
        options: ["4", "8", "16", "32"],
        answer: "16"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which flip-flop can be constructed from a JK flip-flop by connecting J and K together?",
        options: ["D flip-flop", "T flip-flop", "SR flip-flop", "Master-slave only"],
        answer: "T flip-flop"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "What is the maximum number of states in a 5-bit binary counter?",
        options: ["16", "25", "32", "64"],
        answer: "32"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which type of counter has all flip-flops triggered by the same clock?",
        options: ["Asynchronous counter", "Synchronous counter", "Ripple counter", "Ring counter"],
        answer: "Synchronous counter"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "What is the simplified form of A + A'B?",
        options: ["A", "B", "A + B", "AB"],
        answer: "A + B"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which flip-flop is commonly used in shift registers?",
        options: ["D flip-flop", "SR latch only", "JK latch only", "None of these"],
        answer: "D flip-flop"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "How many select lines are required for a 16-to-1 multiplexer?",
        options: ["2", "3", "4", "16"],
        answer: "4"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "What is the decimal value of binary 101101?",
        options: ["43", "44", "45", "46"],
        answer: "45"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which circuit adds three binary input bits?",
        options: ["Half adder", "Full adder", "Decoder", "Comparator"],
        answer: "Full adder"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "What is the main purpose of a race-around condition in a JK flip-flop?",
        options: [
            "Repeated output toggling when the clock pulse is too long",
            "Permanent storage of input data",
            "Conversion of analog signals",
            "Increasing the number of inputs"
        ],
        answer: "Repeated output toggling when the clock pulse is too long"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which technique is commonly used to eliminate race-around in a JK flip-flop?",
        options: ["Master-slave configuration", "Adding an OR gate", "Using a decoder", "Removing the clock"],
        answer: "Master-slave configuration"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "What is the 2's complement of 0101 in 4-bit representation?",
        options: ["1010", "1011", "1100", "1111"],
        answer: "1011"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which logic family generally offers very low static power consumption?",
        options: ["CMOS", "TTL", "RTL", "DTL"],
        answer: "CMOS"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "What is the purpose of a priority encoder?",
        options: [
            "To encode the highest-priority active input",
            "To add binary numbers",
            "To store multiple bits",
            "To generate clock signals"
        ],
        answer: "To encode the highest-priority active input"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which circuit converts a digital signal into an analog signal?",
        options: ["ADC", "DAC", "Encoder", "Counter"],
        answer: "DAC"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "What is the simplified expression of A · A'?",
        options: ["0", "1", "A", "A'"],
        answer: "0"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "How many flip-flops are needed to construct a 64-state binary counter?",
        options: ["4", "5", "6", "8"],
        answer: "6"
    },
    {
        topic: "digital electronics",
        difficulty: "hard",
        question: "Which hazard occurs when a circuit output briefly changes due to unequal propagation delays?",
        options: ["Static hazard", "Overflow", "Race condition only", "Aliasing"],
        answer: "Static hazard"
    },
    //ELECTRICAL MACHINES QUESTIONS
        //ELECTRICAL MACHINES - EASY (20 QUESTIONS)
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which machine converts electrical energy into mechanical energy?",
        options: ["Generator", "Motor", "Transformer", "Rectifier"],
        answer: "Motor"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which machine converts mechanical energy into electrical energy?",
        options: ["Motor", "Transformer", "Generator", "Inverter"],
        answer: "Generator"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which machine operates on the principle of electromagnetic induction?",
        options: ["Transformer", "Resistor", "Capacitor", "Fuse"],
        answer: "Transformer"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "What is the unit of electrical power?",
        options: ["Volt", "Ampere", "Watt", "Ohm"],
        answer: "Watt"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which part of a DC machine remains stationary?",
        options: ["Rotor", "Stator", "Armature", "Shaft"],
        answer: "Stator"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which part of an electrical machine rotates?",
        options: ["Stator", "Frame", "Rotor", "Yoke"],
        answer: "Rotor"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "What is the function of a transformer?",
        options: [
            "To change AC voltage levels",
            "To convert AC into DC",
            "To store electrical energy",
            "To measure temperature"
        ],
        answer: "To change AC voltage levels"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which type of current is required for a conventional transformer?",
        options: ["DC only", "AC", "Both AC and DC directly", "No current"],
        answer: "AC"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "What is the unit of magnetic flux?",
        options: ["Tesla", "Weber", "Henry", "Farad"],
        answer: "Weber"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which material is commonly used for transformer cores?",
        options: ["Wood", "Laminated silicon steel", "Plastic", "Copper"],
        answer: "Laminated silicon steel"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "What is the main purpose of a commutator in a DC machine?",
        options: [
            "To provide mechanical rectification",
            "To increase frequency",
            "To store charge",
            "To reduce resistance to zero"
        ],
        answer: "To provide mechanical rectification"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which winding is connected to the supply in a transformer?",
        options: ["Primary winding", "Secondary winding", "Both always", "Field winding"],
        answer: "Primary winding"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which winding delivers electrical power to the load in a transformer?",
        options: ["Primary winding", "Secondary winding", "Field winding", "Damper winding"],
        answer: "Secondary winding"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which motor is commonly used in ceiling fans?",
        options: ["Single-phase induction motor", "DC series motor", "Synchronous generator", "Universal generator"],
        answer: "Single-phase induction motor"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "What is the unit of frequency?",
        options: ["Watt", "Hertz", "Volt", "Ohm"],
        answer: "Hertz"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "What does AC stand for?",
        options: ["Alternating Current", "Automatic Circuit", "Applied Charge", "Active Conductor"],
        answer: "Alternating Current"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "What does DC stand for?",
        options: ["Direct Current", "Digital Circuit", "Double Conductor", "Dynamic Charge"],
        answer: "Direct Current"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which law explains electromagnetic induction?",
        options: ["Ohm's law", "Faraday's law", "Kirchhoff's law", "Coulomb's law"],
        answer: "Faraday's law"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "Which machine can operate as both a motor and a generator?",
        options: ["DC machine", "Fuse", "Resistor", "Capacitor"],
        answer: "DC machine"
    },
    {
        topic: "electrical machines",
        difficulty: "easy",
        question: "What is the main function of an electrical generator?",
        options: [
            "To produce electrical energy",
            "To consume electrical energy only",
            "To store mechanical energy",
            "To reduce frequency to zero"
        ],
        answer: "To produce electrical energy"
    },
    //ELECTRICAL MACHINES - MEDIUM (20 QUESTIONS)
        {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What is the synchronous speed of an AC machine?",
        options: ["120f/P", "60P/f", "120P/f", "f/P"],
        answer: "120f/P"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What is the unit of synchronous speed?",
        options: ["RPM", "Hertz", "Volt", "Ohm"],
        answer: "RPM"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which loss occurs due to resistance in machine windings?",
        options: ["Copper loss", "Iron loss", "Mechanical loss", "Stray loss"],
        answer: "Copper loss"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which two losses are commonly grouped as core losses in transformers?",
        options: [
            "Hysteresis and eddy current losses",
            "Copper and friction losses",
            "Windage and copper losses",
            "Friction and stray losses"
        ],
        answer: "Hysteresis and eddy current losses"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What is the main purpose of laminating a transformer core?",
        options: [
            "To reduce eddy current losses",
            "To increase copper losses",
            "To increase frequency",
            "To eliminate magnetic flux"
        ],
        answer: "To reduce eddy current losses"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What is the slip of an induction motor at synchronous speed?",
        options: ["0", "0.5", "1", "100"],
        answer: "0"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which type of DC motor has high starting torque?",
        options: ["DC series motor", "DC shunt motor", "Separately excited motor", "None"],
        answer: "DC series motor"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which component produces the magnetic field in a DC machine?",
        options: ["Field winding", "Commutator", "Brush", "Shaft"],
        answer: "Field winding"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What is the main function of brushes in a DC machine?",
        options: [
            "To provide electrical contact with the rotating commutator",
            "To cool the machine",
            "To increase shaft speed",
            "To support the stator"
        ],
        answer: "To provide electrical contact with the rotating commutator"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which transformer winding has more turns in a step-up transformer?",
        options: ["Primary", "Secondary", "Both equal", "Neither"],
        answer: "Secondary"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What is the power factor of an ideal purely resistive load?",
        options: ["0", "0.5", "1", "Leading"],
        answer: "1"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which test is commonly used to determine transformer core loss?",
        options: ["Open-circuit test", "Short-circuit test", "Load test only", "Polarity test"],
        answer: "Open-circuit test"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which test is commonly used to determine transformer equivalent series parameters?",
        options: ["Open-circuit test", "Short-circuit test", "Polarity test", "Insulation test"],
        answer: "Short-circuit test"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What is the rotor frequency of an induction motor at standstill?",
        options: ["Zero", "Equal to supply frequency", "Twice supply frequency", "Half supply frequency"],
        answer: "Equal to supply frequency"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which type of motor runs at constant synchronous speed under normal operation?",
        options: ["Synchronous motor", "Induction motor", "DC series motor", "Universal motor"],
        answer: "Synchronous motor"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What is the main purpose of a starter in a DC motor?",
        options: [
            "To limit high starting current",
            "To increase supply frequency",
            "To reverse magnetic flux continuously",
            "To measure output power"
        ],
        answer: "To limit high starting current"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which rule determines the direction of force on a current-carrying conductor in a magnetic field?",
        options: ["Fleming's left-hand rule", "Fleming's right-hand rule", "Ohm's law", "Lenz's law"],
        answer: "Fleming's left-hand rule"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which rule determines the direction of induced current in a generator?",
        options: ["Fleming's left-hand rule", "Fleming's right-hand rule", "Kirchhoff's law", "Coulomb's law"],
        answer: "Fleming's right-hand rule"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "What happens to transformer frequency when voltage is stepped up?",
        options: ["It increases", "It decreases", "It remains unchanged", "It becomes zero"],
        answer: "It remains unchanged"
    },
    {
        topic: "electrical machines",
        difficulty: "medium",
        question: "Which machine is commonly used for power generation in power stations?",
        options: ["Synchronous generator", "DC series motor", "Single-phase transformer", "Universal motor"],
        answer: "Synchronous generator"
    },
        //ELECTRICAL MACHINES - HARD (20 QUESTIONS)
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What is the synchronous speed of a 4-pole machine operating at 50 Hz?",
        options: ["750 RPM", "1000 RPM", "1500 RPM", "3000 RPM"],
        answer: "1500 RPM"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "An induction motor has a synchronous speed of 1500 RPM and rotor speed of 1440 RPM. What is its slip?",
        options: ["2%", "4%", "6%", "8%"],
        answer: "4%"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What is the condition for maximum efficiency of a transformer?",
        options: [
            "Copper loss equals iron loss",
            "Copper loss is zero",
            "Iron loss is zero",
            "Output power equals input power"
        ],
        answer: "Copper loss equals iron loss"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Which equation represents the EMF equation of a transformer?",
        options: ["E = 4.44 f N Φm", "E = IR", "E = mc²", "E = VIt"],
        answer: "E = 4.44 f N Φm"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What is the rotor frequency of an induction motor running at 4% slip with a 50 Hz supply?",
        options: ["1 Hz", "2 Hz", "4 Hz", "50 Hz"],
        answer: "2 Hz"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Why can a transformer not operate normally on a DC supply?",
        options: [
            "DC does not produce continuously changing magnetic flux",
            "DC has too high a frequency",
            "DC always has zero voltage",
            "DC cannot flow through copper"
        ],
        answer: "DC does not produce continuously changing magnetic flux"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Which condition is necessary for an induction motor to produce electromagnetic torque?",
        options: [
            "Relative motion between the rotating magnetic field and rotor",
            "Rotor speed must always equal synchronous speed",
            "Supply frequency must be zero",
            "Rotor resistance must be zero"
        ],
        answer: "Relative motion between the rotating magnetic field and rotor"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What is the approximate maximum efficiency condition for a DC machine?",
        options: [
            "Variable losses equal constant losses",
            "Copper loss is always zero",
            "Mechanical loss equals output power",
            "Iron loss is always zero"
        ],
        answer: "Variable losses equal constant losses"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Which method is commonly used to improve the starting torque of a slip-ring induction motor?",
        options: [
            "Adding external rotor resistance",
            "Removing the stator winding",
            "Reducing the number of poles to zero",
            "Disconnecting the rotor circuit"
        ],
        answer: "Adding external rotor resistance"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What is the power transferred across the air gap in an induction motor called?",
        options: ["Rotor input", "Stator copper loss", "Mechanical output", "Friction loss"],
        answer: "Rotor input"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "In an induction motor, what fraction of air-gap power is converted into mechanical power developed?",
        options: ["s", "1 - s", "1 + s", "1/s"],
        answer: "1 - s"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Which condition is required for parallel operation of single-phase transformers?",
        options: [
            "Same polarity and compatible voltage ratios",
            "Different frequencies",
            "Opposite phase sequences",
            "Zero winding resistance"
        ],
        answer: "Same polarity and compatible voltage ratios"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What is the main purpose of the compensating winding in a DC machine?",
        options: [
            "To counteract armature reaction under pole faces",
            "To increase bearing friction",
            "To reduce shaft diameter",
            "To change the supply frequency"
        ],
        answer: "To counteract armature reaction under pole faces"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Which phenomenon causes a DC motor to develop back EMF?",
        options: [
            "Rotation of armature conductors in a magnetic field",
            "Heating of the bearings",
            "Resistance of the frame",
            "Mechanical friction alone"
        ],
        answer: "Rotation of armature conductors in a magnetic field"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What happens to the speed of a DC shunt motor when its field flux decreases, assuming constant armature voltage?",
        options: [
            "Speed generally increases",
            "Speed becomes zero",
            "Speed always decreases",
            "Speed remains exactly unchanged"
        ],
        answer: "Speed generally increases"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Which parameter primarily determines the synchronous speed of an AC machine?",
        options: [
            "Supply frequency and number of poles",
            "Armature resistance only",
            "Rotor diameter only",
            "Bearing friction"
        ],
        answer: "Supply frequency and number of poles"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What is the main purpose of damper windings in a synchronous motor?",
        options: [
            "To help provide starting torque and damp oscillations",
            "To increase transformer voltage",
            "To eliminate the rotor",
            "To convert AC into DC"
        ],
        answer: "To help provide starting torque and damp oscillations"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Which test is commonly used to determine the efficiency of large DC machines without loading them fully?",
        options: ["Hopkinson's test", "Open-circuit transformer test", "Short-circuit transformer test", "Polarity test"],
        answer: "Hopkinson's test"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "What is the relation between line voltage and phase voltage in a balanced star-connected three-phase system?",
        options: ["VL = VP", "VL = √3 VP", "VL = VP/√3", "VL = 3VP"],
        answer: "VL = √3 VP"
    },
    {
        topic: "electrical machines",
        difficulty: "hard",
        question: "Which phenomenon is responsible for hysteresis loss in electrical machine cores?",
        options: [
            "Repeated reversal of magnetization",
            "Bearing friction",
            "Air resistance",
            "Current leakage through insulation"
        ],
        answer: "Repeated reversal of magnetization"
    },
    //ENGINEERING MATHEMATICS QUESTIONS
        //ENGINEERING MATHEMATICS - EASY (20 QUESTIONS)
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the derivative of x²?",
        options: ["x", "2x", "2", "x³"],
        answer: "2x"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the integral of 1 with respect to x?",
        options: ["0", "x", "x²", "1/x"],
        answer: "x"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of sin 90°?",
        options: ["0", "1", "-1", "1/2"],
        answer: "1"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of cos 0°?",
        options: ["0", "1", "-1", "1/2"],
        answer: "1"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of 5!?",
        options: ["20", "60", "100", "120"],
        answer: "120"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the determinant of a 2 × 2 identity matrix?",
        options: ["0", "1", "2", "4"],
        answer: "1"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the slope of a horizontal line?",
        options: ["0", "1", "Undefined", "Infinity"],
        answer: "0"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of log₁₀ 100?",
        options: ["1", "2", "10", "100"],
        answer: "2"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "14"],
        answer: "12"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the sum of the first five natural numbers?",
        options: ["10", "15", "20", "25"],
        answer: "15"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the derivative of a constant?",
        options: ["0", "1", "The constant itself", "Infinity"],
        answer: "0"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of tan 45°?",
        options: ["0", "1", "√3", "Undefined"],
        answer: "1"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of 2³?",
        options: ["4", "6", "8", "16"],
        answer: "8"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the formula for the area of a circle?",
        options: ["πr²", "2πr", "πd", "r²/2"],
        answer: "πr²"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of sin 0°?",
        options: ["0", "1", "-1", "1/2"],
        answer: "0"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "How many elements are present in a 3 × 3 matrix?",
        options: ["3", "6", "9", "12"],
        answer: "9"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of 10⁰?",
        options: ["0", "1", "10", "100"],
        answer: "1"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the integral of cos x with respect to x?",
        options: ["sin x + C", "-sin x + C", "cos x + C", "-cos x + C"],
        answer: "sin x + C"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the probability of getting a head when tossing a fair coin?",
        options: ["0", "1/4", "1/2", "1"],
        answer: "1/2"
    },
    {
        topic: "engineering mathematics",
        difficulty: "easy",
        question: "What is the value of the determinant of a matrix with two identical rows?",
        options: ["0", "1", "2", "Undefined"],
        answer: "0"
    },
        //ENGINEERING MATHEMATICS - MEDIUM (20 QUESTIONS)
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the derivative of sin x?",
        options: ["cos x", "-cos x", "sin x", "-sin x"],
        answer: "cos x"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the integral of x²?",
        options: ["x³/3 + C", "2x + C", "x²/2 + C", "3x² + C"],
        answer: "x³/3 + C"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the determinant of [[2, 3], [1, 4]]?",
        options: ["5", "8", "11", "14"],
        answer: "5"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the derivative of eˣ?",
        options: ["eˣ", "xeˣ", "1/eˣ", "0"],
        answer: "eˣ"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the value of sin²x + cos²x?",
        options: ["0", "1", "2", "tan x"],
        answer: "1"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the derivative of ln x?",
        options: ["x", "1/x", "ln x", "eˣ"],
        answer: "1/x"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the sum of the first n natural numbers?",
        options: ["n(n+1)/2", "n²", "n(n-1)/2", "2n"],
        answer: "n(n+1)/2"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the rank of a 3 × 3 identity matrix?",
        options: ["1", "2", "3", "0"],
        answer: "3"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the integral of 1/x?",
        options: ["x + C", "ln|x| + C", "1/x² + C", "eˣ + C"],
        answer: "ln|x| + C"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the derivative of cos x?",
        options: ["sin x", "-sin x", "cos x", "-cos x"],
        answer: "-sin x"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the value of tan 0°?",
        options: ["0", "1", "Undefined", "-1"],
        answer: "0"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the mean of 2, 4, 6, 8, and 10?",
        options: ["4", "5", "6", "8"],
        answer: "6"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the solution of the equation 2x + 6 = 14?",
        options: ["2", "3", "4", "5"],
        answer: "4"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the value of the determinant of a triangular matrix?",
        options: [
            "Sum of diagonal elements",
            "Product of diagonal elements",
            "Always zero",
            "Always one"
        ],
        answer: "Product of diagonal elements"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the derivative of x³?",
        options: ["x²", "2x", "3x²", "3x³"],
        answer: "3x²"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the value of ⁵C₂?",
        options: ["5", "10", "15", "20"],
        answer: "10"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "Which test is commonly used to determine convergence of a positive-term series?",
        options: ["Ratio test", "Pythagoras theorem", "Cramer's rule", "Bayes' theorem"],
        answer: "Ratio test"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the integral of sin x?",
        options: ["cos x + C", "-cos x + C", "sin x + C", "-sin x + C"],
        answer: "-cos x + C"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the probability of getting an even number on a fair six-sided die?",
        options: ["1/6", "1/3", "1/2", "2/3"],
        answer: "1/2"
    },
    {
        topic: "engineering mathematics",
        difficulty: "medium",
        question: "What is the inverse of a non-singular square matrix A?",
        options: [
            "A matrix A⁻¹ such that AA⁻¹ = I",
            "A matrix whose determinant is always zero",
            "The transpose of A only",
            "The negative of A"
        ],
        answer: "A matrix A⁻¹ such that AA⁻¹ = I"
    },
        //ENGINEERING MATHEMATICS - HARD (20 QUESTIONS)
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the second derivative of x⁴?",
        options: ["4x³", "12x²", "24x", "x²"],
        answer: "12x²"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the determinant of [[1, 2], [3, 4]]?",
        options: ["-2", "2", "10", "12"],
        answer: "-2"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the Laplace transform of 1?",
        options: ["1/s", "s", "1/s²", "s²"],
        answer: "1/s"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the Laplace transform of e^(at)?",
        options: ["1/(s-a)", "1/(s+a)", "s-a", "s+a"],
        answer: "1/(s-a)"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the value of the integral of eˣ from 0 to 1?",
        options: ["e", "e - 1", "e + 1", "1"],
        answer: "e - 1"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "Which condition must hold for a square matrix to be invertible?",
        options: [
            "Its determinant must be non-zero",
            "Its determinant must be zero",
            "All entries must be positive",
            "All diagonal entries must be zero"
        ],
        answer: "Its determinant must be non-zero"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What are the eigenvalues of a diagonal matrix?",
        options: [
            "Its diagonal entries",
            "Its row sums",
            "Its column sums",
            "Always zero"
        ],
        answer: "Its diagonal entries"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the characteristic equation of a square matrix A?",
        options: [
            "det(A - λI) = 0",
            "det(A + I) = 1",
            "A + λ = 0",
            "det(A) = λ"
        ],
        answer: "det(A - λI) = 0"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the value of the double integral of 1 over the unit square?",
        options: ["0", "1", "2", "4"],
        answer: "1"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "Which theorem relates a line integral around a simple closed curve to a double integral over its region?",
        options: [
            "Green's theorem",
            "Pythagoras theorem",
            "Rolle's theorem",
            "Bayes' theorem"
        ],
        answer: "Green's theorem"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the value of the gradient of a constant scalar field?",
        options: ["Zero vector", "Unit vector", "Infinite vector", "Constant non-zero vector"],
        answer: "Zero vector"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the divergence of the vector field F = xi + yj + zk?",
        options: ["1", "2", "3", "x + y + z"],
        answer: "3"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "Which method is commonly used to solve a system of linear equations numerically?",
        options: ["Gauss elimination", "Integration by parts", "Trapezoidal rule only", "Taylor expansion only"],
        answer: "Gauss elimination"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the order of convergence of the Newton-Raphson method near a simple root?",
        options: ["Linear", "Quadratic", "Cubic", "Zero"],
        answer: "Quadratic"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "Which numerical integration rule uses parabolic arcs to approximate a function?",
        options: ["Trapezoidal rule", "Simpson's 1/3 rule", "Euler's method", "Bisection method"],
        answer: "Simpson's 1/3 rule"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the general solution of the differential equation dy/dx = ky?",
        options: ["y = Ce^(kx)", "y = C + kx", "y = kx²", "y = C/x"],
        answer: "y = Ce^(kx)"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "Which distribution is commonly used to model the number of events occurring in a fixed interval?",
        options: ["Poisson distribution", "Uniform distribution", "Normal distribution only", "Binomial distribution only"],
        answer: "Poisson distribution"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the variance of a binomial distribution with parameters n and p?",
        options: ["np", "np(1-p)", "n/p", "p/n"],
        answer: "np(1-p)"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the sum of the eigenvalues of a square matrix?",
        options: [
            "Its trace",
            "Its determinant",
            "Its rank",
            "Its inverse"
        ],
        answer: "Its trace"
    },
    {
        topic: "engineering mathematics",
        difficulty: "hard",
        question: "What is the Fourier series primarily used to represent?",
        options: [
            "Periodic functions",
            "Only constant functions",
            "Only matrices",
            "Only polynomial equations"
        ],
        answer: "Periodic functions"
    },
    //ENGINEERING PHYSICS QUESTIONS
        //ENGINEERING PHYSICS - EASY (20 QUESTIONS)
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        answer: "Newton"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the SI unit of work?",
        options: ["Newton", "Joule", "Watt", "Ampere"],
        answer: "Joule"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which instrument is used to measure temperature?",
        options: ["Barometer", "Thermometer", "Ammeter", "Voltmeter"],
        answer: "Thermometer"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the approximate speed of light in vacuum?",
        options: ["3 × 10^6 m/s", "3 × 10^8 m/s", "3 × 10^5 m/s", "3 × 10^10 m/s"],
        answer: "3 × 10^8 m/s"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which physical quantity is measured in Hertz?",
        options: ["Wavelength", "Frequency", "Velocity", "Force"],
        answer: "Frequency"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the SI unit of electric current?",
        options: ["Volt", "Ohm", "Ampere", "Coulomb"],
        answer: "Ampere"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which law states that energy cannot be created or destroyed?",
        options: ["Newton's law", "Law of conservation of energy", "Ohm's law", "Hooke's law"],
        answer: "Law of conservation of energy"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the SI unit of power?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        answer: "Watt"
    }, 
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which lens is thicker at the centre than at the edges?",
        options: ["Concave lens", "Convex lens", "Plane glass", "Cylindrical mirror"],
        answer: "Convex lens"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the SI unit of pressure?",
        options: ["Pascal", "Joule", "Watt", "Newton"],
        answer: "Pascal"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which particle has a negative electric charge?",
        options: ["Proton", "Neutron", "Electron", "Photon"],
        answer: "Electron"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the approximate acceleration due to gravity on Earth?",
        options: ["4.9 m/s²", "9.8 m/s²", "15 m/s²", "20 m/s²"],
        answer: "9.8 m/s²"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which type of wave requires a medium to travel?",
        options: ["Electromagnetic wave", "Mechanical wave", "Light wave", "Radio wave"],
        answer: "Mechanical wave"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the SI unit of electric resistance?",
        options: ["Ohm", "Volt", "Ampere", "Farad"],
        answer: "Ohm"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which phenomenon causes a rainbow?",
        options: ["Reflection only", "Dispersion of light", "Diffusion", "Interference only"],
        answer: "Dispersion of light"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the SI unit of wavelength?",
        options: ["Second", "Metre", "Hertz", "Kilogram"],
        answer: "Metre"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which material is commonly used as a semiconductor?",
        options: ["Copper", "Silicon", "Wood", "Rubber"],
        answer: "Silicon"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which instrument measures electric current?",
        options: ["Voltmeter", "Ammeter", "Thermometer", "Barometer"],
        answer: "Ammeter"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "What is the SI unit of magnetic flux?",
        options: ["Tesla", "Weber", "Henry", "Gauss"],
        answer: "Weber"
    },
    {
        topic: "engineering physics",
        difficulty: "easy",
        question: "Which law relates voltage, current, and resistance?",
        options: ["Faraday's law", "Ohm's law", "Newton's law", "Snell's law"],
        answer: "Ohm's law"
    },
        //ENGINEERING PHYSICS - MEDIUM (20 QUESTIONS)
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "A body travels 100 metres in 20 seconds. What is its average speed?",
        options: ["2 m/s", "5 m/s", "10 m/s", "20 m/s"],
        answer: "5 m/s"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the dimensional formula of force?",
        options: ["MLT⁻¹", "MLT⁻²", "ML²T⁻²", "ML⁻¹T⁻²"],
        answer: "MLT⁻²"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "Which principle explains the working of a hydraulic lift?",
        options: ["Bernoulli's principle", "Pascal's law", "Archimedes' principle", "Hooke's law"],
        answer: "Pascal's law"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What happens to the resistance of a metallic conductor when its temperature increases?",
        options: ["It decreases", "It increases", "It becomes zero", "It remains constant"],
        answer: "It increases"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the SI unit of electric potential difference?",
        options: ["Ampere", "Ohm", "Volt", "Coulomb"],
        answer: "Volt"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "Which law describes electromagnetic induction?",
        options: ["Faraday's law", "Newton's law", "Ohm's law", "Coulomb's law"],
        answer: "Faraday's law"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the relationship between frequency and time period?",
        options: ["f = T", "f = 1/T", "f = T²", "f = 2T"],
        answer: "f = 1/T"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "Which phenomenon is responsible for the bending of light around obstacles?",
        options: ["Reflection", "Refraction", "Diffraction", "Polarization"],
        answer: "Diffraction"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the de Broglie wavelength of a particle related to?",
        options: ["Its momentum", "Its temperature", "Its charge only", "Its volume"],
        answer: "Its momentum"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "Which type of semiconductor is formed by adding a pentavalent impurity?",
        options: ["P-type", "N-type", "Intrinsic", "Insulating"],
        answer: "N-type"
    },  
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the energy of a photon given by?",
        options: ["E = mc²", "E = hf", "E = IR", "E = Fd"],
        answer: "E = hf"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "Which law states that the angle of incidence equals the angle of reflection?",
        options: ["Snell's law", "Law of reflection", "Faraday's law", "Gauss's law"],
        answer: "Law of reflection"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the SI unit of magnetic flux density?",
        options: ["Weber", "Tesla", "Henry", "Coulomb"],
        answer: "Tesla"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "In simple harmonic motion, acceleration is proportional to:",
        options: ["Displacement and opposite in direction", "Velocity only", "Time only", "Mass only"],
        answer: "Displacement and opposite in direction"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "Which phenomenon demonstrates the wave nature of light?",
        options: ["Photoelectric effect", "Interference", "Compton effect", "Pair production"],
        answer: "Interference"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the value of the refractive index of a vacuum?",
        options: ["0", "1", "1.5", "2"],
        answer: "1"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "Which quantity remains constant in an ideal isolated system during a collision?",
        options: ["Momentum", "Velocity of each object", "Kinetic energy in every collision", "Acceleration"],
        answer: "Momentum"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the SI unit of capacitance?",
        options: ["Henry", "Farad", "Tesla", "Weber"],
        answer: "Farad"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "Which phenomenon is used in optical fibres?",
        options: ["Total internal reflection", "Diffraction", "Dispersion only", "Scattering"],
        answer: "Total internal reflection"
    },
    {
        topic: "engineering physics",
        difficulty: "medium",
        question: "What is the dimensional formula of work?",
        options: ["MLT⁻²", "ML²T⁻²", "ML²T⁻¹", "M⁰L⁰T⁰"],
        answer: "ML²T⁻²"
    },
        //ENGINEERING PHYSICS - HARD (20 QUESTIONS)
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "According to Maxwell's equations, which law relates electric flux to enclosed charge?",
        options: ["Gauss's law for electricity", "Faraday's law", "Ampere's law", "Lenz's law"],
        answer: "Gauss's law for electricity"
    },
    {
        topic: "engineering physics",
        dificulty: "hard",
        question: "What is the SI unit of Planck's constant?",
        options: ["J/s", "J·s", "N/m", "C/s"],
        answer: "J·s"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "In the photoelectric effect, the maximum kinetic energy of emitted electrons depends on:",
        options: ["Intensity only", "Frequency of incident light", "Area of the metal", "Distance from the source"],
        answer: "Frequency of incident light"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "Which equation represents the time-independent Schrödinger equation?",
        options: ["Hψ = Eψ", "F = ma", "V = IR", "E = mc²"],
        answer: "Hψ = Eψ"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "What does the Heisenberg uncertainty principle describe?",
        options: ["Exact position and momentum together", "Limits on simultaneous precision of position and momentum", "Conservation of energy", "Wave speed in a medium"],
        answer: "Limits on simultaneous precision of position and momentum"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "Which condition produces constructive interference?",
        options: ["Path difference = (n + 1/2)λ", "Path difference = nλ", "Path difference = λ/4", "Path difference = 3λ/4"],
        answer: "Path difference = nλ"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "For a particle in a one-dimensional infinite potential well, energy levels are:",
        options: ["Continuous", "Quantized", "Always zero", "Independent of well width"],
        answer: "Quantized"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "What is the physical significance of the wave function ψ in quantum mechanics?",
        options: ["It directly gives velocity", "Its squared magnitude gives probability density", "It gives electric charge", "It represents temperature"],
        answer: "Its squared magnitude gives probability density"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "Which phenomenon explains the splitting of spectral lines in a magnetic field?",
        options: ["Stark effect", "Zeeman effect", "Compton effect", "Doppler effect"],
        answer: "Zeeman effect"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "What is the critical angle for a medium with refractive index n when light travels into air?",
        options: ["sin⁻¹(n)", "sin⁻¹(1/n)", "cos⁻¹(n)", "tan⁻¹(n)"],
        answer: "sin⁻¹(1/n)"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "Which theorem is used to relate the electric field to the charge distribution over a closed surface?",
        options: ["Stokes' theorem", "Gauss's divergence theorem", "Green's theorem", "Pythagoras' theorem"],
        answer: "Gauss's divergence theorem"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "What is the Hall coefficient used to determine?",
        options: ["Carrier type and concentration", "Only resistance", "Only temperature", "Optical wavelength"],
        answer: "Carrier type and concentration"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "In a superconductor below its critical temperature, electrical resistance is:",
        options: ["Infinite", "Zero", "Very high", "Unchanged from normal state"],
        answer: "Zero"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "Which law explains the induced current direction opposing the change that produces it?",
        options: ["Ohm's law", "Lenz's law", "Coulomb's law", "Snell's law"],
        answer: "Lenz's law"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "What is the relation between group velocity and angular frequency?",
        options: ["v_g = dω/dk", "v_g = ωk", "v_g = k/ω", "v_g = ω²/k"],
        answer: "v_g = dω/dk"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "Which model explains the formation of allowed and forbidden energy bands in solids?",
        options: ["Free electron gas only", "Nearly free electron model", "Classical pendulum model", "Ideal gas model"],
        answer: "Nearly free electron model"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "What is the SI unit of thermal conductivity?",
        options: ["W m⁻¹ K⁻¹", "J kg⁻¹", "W m⁻²", "N m⁻¹"],
        answer: "W m⁻¹ K⁻¹"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "Which process is responsible for spontaneous emission of radiation?",
        options: ["An excited atom transitions to a lower energy state", "An atom absorbs a photon", "An electron leaves a metal", "A nucleus splits"],
        answer: "An excited atom transitions to a lower energy state"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "What is the Bragg condition for X-ray diffraction?",
        options: ["nλ = 2d sinθ", "λ = d cosθ", "nλ = d tanθ", "2λ = nd sinθ"],
        answer: "nλ = 2d sinθ"
    },
    {
        topic: "engineering physics",
        difficulty: "hard",
        question: "Which quantity is conserved in a photon-particle interaction when considering an isolated system?",
        options: ["Energy and momentum", "Only temperature", "Only wavelength", "Only electric field"],
        answer: "Energy and momentum"
    },
    //THERMODYNAMICS QUESTIONS
        //THERMODYNAMICS - EASY (20 QUESTIONS)
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What is thermodynamics mainly concerned with?",
        options: ["Study of heat and energy", "Study of plants", "Study of sound", "Study of electricity only"],
        answer: "Study of heat and energy"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What is the SI unit of temperature?",
        options: ["Celsius", "Fahrenheit", "Kelvin", "Joule"],
        answer: "Kelvin"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "Which law of thermodynamics defines thermal equilibrium?",
        options: ["Zeroth law", "First law", "Second law", "Third law"],
        answer: "Zeroth law"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What is the SI unit of heat energy?",
        options: ["Watt", "Joule", "Kelvin", "Pascal"],
        answer: "Joule"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "Which device converts heat energy into mechanical work?",
        options: ["Electric motor", "Heat engine", "Transformer", "Generator"],
        answer: "Heat engine"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What is an isolated system?",
        options: ["Exchanges energy and matter", "Exchanges only matter", "Exchanges neither energy nor matter", "Exchanges only heat"],
        answer: "Exchanges neither energy nor matter"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "Which law states that energy can neither be created nor destroyed?",
        options: ["First law", "Second law", "Zeroth law", "Third law"],
        answer: "First law"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What is the normal boiling point of water at atmospheric pressure?",
        options: ["0°C", "50°C", "100°C", "150°C"],
        answer: "100°C"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What is the measure of disorder in a thermodynamic system?",
        options: ["Enthalpy", "Entropy", "Pressure", "Volume"],
        answer: "Entropy"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "Which process occurs at constant temperature?",
        options: ["Adiabatic", "Isobaric", "Isothermal", "Isochoric"],
        answer: "Isothermal"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "Which process occurs at constant pressure?",
        options: ["Isothermal", "Isobaric", "Isochoric", "Adiabatic"],
        answer: "Isobaric"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "Which process occurs at constant volume?",
        options: ["Isobaric", "Isothermal", "Isochoric", "Adiabatic"],
        answer: "Isochoric"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What is a thermodynamic system?",
        options: ["A specified quantity of matter or region selected for study", "Only a machine", "Only a gas", "A type of fuel"],
        answer: "A specified quantity of matter or region selected for study"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "Which of the following is an example of an open system?",
        options: ["Sealed bottle", "Thermos flask", "Steam turbine", "Closed pressure cooker"],
        answer: "Steam turbine"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What is the SI unit of pressure?",
        options: ["Newton", "Pascal", "Joule", "Watt"],
        answer: "Pascal"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "What does a refrigerator do?",
        options: ["Transfers heat from a colder region to a warmer region using work", "Creates cold from nothing", "Converts all heat into work", "Stops all heat transfer"],
        answer: "Transfers heat from a colder region to a warmer region using work"
    },
    {
        topic: "thermodynamics",
        difficulty: "easy",
        question: "Which property is independent of the mass of a system?",
        options: ["Volume", "Total energy", "Temperature", "Total mass"],
        answer: "Temperature"
    },
    {
    topic: "thermodynamics",
    difficulty: "easy",
    question: "What is the temperature of absolute zero on the Kelvin scale?",
    options: ["0 K", "100 K", "273 K", "373 K"],
    answer: "0 K"
    },
{
    topic: "thermodynamics",
    difficulty: "easy",
    question: "Which mode of heat transfer occurs through electromagnetic waves?",
    options: ["Conduction", "Convection", "Radiation", "Evaporation"],
    answer: "Radiation"
},
{
    topic: "thermodynamics",
    difficulty: "easy",
    question: "What is the SI unit of specific heat capacity?",
    options: ["J/kg·K", "W/m·K", "N/m²", "J/s"],
    answer: "J/kg·K"
},
        //THERMODYNAMICS - MEDIUM (20 QUESTIONS)
    {
    topic: "thermodynamics",
    difficulty: "medium",
    question: "For an ideal gas, which equation of state is correct?",
    options: ["PV = mRT", "P = mV", "PT = VR", "PV = RT²"],
    answer: "PV = mRT"
    },
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "What is the first law of thermodynamics for a closed system?",
    options: ["Q = ΔU + W", "Q = ΔU - W", "Q = PV", "Q = mc"],
    answer: "Q = ΔU + W"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "Which thermodynamic property is a measure of the total microscopic energy of a system?",
    options: ["Pressure", "Internal energy", "Volume", "Temperature"],
    answer: "Internal energy"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "In an adiabatic process, which quantity is zero?",
    options: ["Work", "Heat transfer", "Pressure", "Volume"],
    answer: "Heat transfer"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "For an ideal gas, internal energy depends primarily on:",
    options: ["Pressure only", "Volume only", "Temperature", "Container shape"],
    answer: "Temperature"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "What is the relation between specific heats of an ideal gas?",
    options: ["Cp - Cv = R", "Cp + Cv = R", "Cp/Cv = R", "Cp = Cv"],
    answer: "Cp - Cv = R"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "What is the efficiency of a heat engine?",
    options: ["Work output / Heat supplied", "Heat rejected / Work output", "Heat supplied / Work output", "Work input / Heat rejected"],
    answer: "Work output / Heat supplied"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "Which cycle is commonly used in petrol engines?",
    options: ["Diesel cycle", "Otto cycle", "Rankine cycle", "Brayton cycle"],
    answer: "Otto cycle"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "Which cycle is the ideal cycle for a steam power plant?",
    options: ["Otto cycle", "Diesel cycle", "Rankine cycle", "Carnot cycle"],
    answer: "Rankine cycle"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "What happens to the temperature of an ideal gas during a free expansion into a vacuum?",
    options: ["It always increases", "It always decreases", "It remains unchanged", "It becomes zero"],
    answer: "It remains unchanged"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "Which law states that heat cannot spontaneously flow from a colder body to a hotter body?",
    options: ["Zeroth law", "First law", "Second law", "Third law"],
    answer: "Second law"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "What is the coefficient of performance of a refrigerator?",
    options: ["Heat removed from cold space / Work input", "Work output / Heat supplied", "Heat rejected / Work input", "Work input / Heat removed"],
    answer: "Heat removed from cold space / Work input"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "For an ideal gas undergoing an isothermal process, the change in internal energy is:",
    options: ["Positive", "Negative", "Zero", "Infinite"],
    answer: "Zero"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "Which property is defined as internal energy plus pressure multiplied by volume?",
    options: ["Entropy", "Enthalpy", "Specific heat", "Work"],
    answer: "Enthalpy"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "What is the value of the adiabatic index γ?",
    options: ["Cp/Cv", "Cv/Cp", "Cp - Cv", "Cp + Cv"],
    answer: "Cp/Cv"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "Which heat transfer mode mainly occurs in liquids and gases due to bulk fluid motion?",
    options: ["Conduction", "Convection", "Radiation", "Reflection"],
    answer: "Convection"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "What is the main purpose of a condenser in a steam power plant?",
    options: ["Convert steam into water", "Increase fuel supply", "Compress air", "Generate electricity directly"],
    answer: "Convert steam into water"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "Which device increases the pressure of a gas?",
    options: ["Turbine", "Compressor", "Condenser", "Evaporator"],
    answer: "Compressor"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "For a reversible process, the total entropy change of the universe is:",
    options: ["Positive", "Negative", "Zero", "Infinite"],
    answer: "Zero"
},
{
    topic: "thermodynamics",
    difficulty: "medium",
    question: "Which process has no heat transfer and is reversible?",
    options: ["Isothermal", "Reversible adiabatic", "Isobaric", "Isochoric"],
    answer: "Reversible adiabatic"
},
        //THERMODYNAMICS - HARD (20 QUESTIONS)
    {
    topic: "thermodynamics",
    difficulty: "hard",
    question: "For a reversible adiabatic process of an ideal gas, which relation is correct?",
    options: ["PV^γ = constant", "PV = constant", "P/T = constant", "VT = constant"],
    answer: "PV^γ = constant"
    },
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "What is the maximum possible efficiency of a heat engine operating between temperatures TH and TL?",
    options: ["1 - TL/TH", "1 - TH/TL", "TL/TH", "TH/TL"],
    answer: "1 - TL/TH"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "For an ideal gas, the change in entropy during a reversible isothermal process is:",
    options: ["mR ln(V2/V1)", "mCv(T2-T1)", "Zero for every isothermal process", "mCp ln(P2/P1)"],
    answer: "mR ln(V2/V1)"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "Which statement represents the Clausius inequality for a cyclic process?",
    options: ["∮δQ/T ≤ 0", "∮δQ/T ≥ 1", "∮δQ/T = ∞", "∮δQ/T = 1"],
    answer: "∮δQ/T ≤ 0"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "For an ideal gas, the Joule-Thomson coefficient is:",
    options: ["Always positive", "Always negative", "Zero", "Infinite"],
    answer: "Zero"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "Which equation represents the Maxwell relation derived from the Helmholtz free energy?",
    options: ["(∂S/∂V)T = (∂P/∂T)V", "(∂S/∂P)T = (∂V/∂T)P", "(∂T/∂V)S = (∂P/∂S)V", "(∂P/∂V)T = (∂S/∂T)V"],
    answer: "(∂S/∂V)T = (∂P/∂T)V"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "What is the physical significance of Gibbs free energy?",
    options: ["Maximum useful non-expansion work at constant temperature and pressure", "Total kinetic energy", "Heat capacity at constant volume", "Total volume of a system"],
    answer: "Maximum useful non-expansion work at constant temperature and pressure"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "At the critical point of a pure substance, which two phases become indistinguishable?",
    options: ["Solid and liquid", "Liquid and vapour", "Solid and vapour", "Two solid phases"],
    answer: "Liquid and vapour"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "Which equation is used to calculate the entropy change of an ideal gas?",
    options: ["Δs = Cv ln(T2/T1) + R ln(V2/V1)", "Δs = Cp(T2-T1)", "Δs = R(T2-T1)", "Δs = P(V2-V1)"],
    answer: "Δs = Cv ln(T2/T1) + R ln(V2/V1)"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "What is the main assumption of the air-standard cycle analysis?",
    options: ["Air behaves as an ideal gas in a closed cycle", "Fuel burns inside the cylinder", "Combustion products are considered separately", "The working fluid changes continuously"],
    answer: "Air behaves as an ideal gas in a closed cycle"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "Which thermodynamic potential is minimized at equilibrium for constant temperature and pressure?",
    options: ["Internal energy", "Gibbs free energy", "Enthalpy", "Helmholtz free energy"],
    answer: "Gibbs free energy"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "For a reversible polytropic process, which equation describes the pressure-volume relationship?",
    options: ["PV^n = constant", "P/V^n = constant", "P + V = constant", "PT^n = constant"],
    answer: "PV^n = constant"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "What does the third law of thermodynamics state for a perfect crystal?",
    options: ["Entropy approaches zero at absolute zero", "Energy becomes infinite", "Pressure becomes zero at all temperatures", "Volume becomes infinite"],
    answer: "Entropy approaches zero at absolute zero"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "Which relation connects enthalpy, internal energy, pressure, and volume?",
    options: ["H = U + PV", "H = U - PV", "H = PV - U", "H = U/PV"],
    answer: "H = U + PV"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "In the Rankine cycle, which component raises the pressure of liquid water?",
    options: ["Boiler", "Condenser", "Feedwater pump", "Steam turbine"],
    answer: "Feedwater pump"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "For a Carnot refrigerator, the coefficient of performance is:",
    options: ["TL/(TH-TL)", "TH/(TH-TL)", "(TH-TL)/TL", "TH/TL"],
    answer: "TL/(TH-TL)"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "Which property remains constant during an ideal throttling process?",
    options: ["Temperature", "Entropy", "Enthalpy", "Pressure"],
    answer: "Enthalpy"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "For a simple compressible system, which differential relation is correct?",
    options: ["dU = T dS - P dV", "dU = P dS - T dV", "dU = T dP + V dS", "dU = V dT + P dS"],
    answer: "dU = T dS - P dV"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "What is the relation between Helmholtz free energy A, internal energy U, temperature T, and entropy S?",
    options: ["A = U - TS", "A = U + TS", "A = TS - U", "A = U/T"],
    answer: "A = U - TS"
},
{
    topic: "thermodynamics",
    difficulty: "hard",
    question: "For an ideal gas, the ratio of specific heats γ is equal to:",
    options: ["Cp/Cv", "Cv/Cp", "Cp + Cv", "Cp - Cv"],
    answer: "Cp/Cv"
},
//FLUID MECHANICS QUESTIONS
    //FLUID MECHANICS - EASY (20 QUESTIONS)
    {
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is fluid mechanics?",
    options: ["Study of fluids at rest and in motion", "Study of solid structures", "Study of electricity", "Study of heat engines"],
    answer: "Study of fluids at rest and in motion"
    },
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which of the following is a fluid?",
    options: ["Steel", "Water", "Wood", "Glass"],
    answer: "Water"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the SI unit of density?",
    options: ["kg/m³", "N/m²", "Pa", "m/s"],
    answer: "kg/m³"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the SI unit of dynamic viscosity?",
    options: ["Pa·s", "m/s", "kg/m³", "N"],
    answer: "Pa·s"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the SI unit of kinematic viscosity?",
    options: ["m²/s", "Pa·s", "kg/m³", "N/m"],
    answer: "m²/s"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which instrument is used to measure atmospheric pressure?",
    options: ["Thermometer", "Barometer", "Ammeter", "Hygrometer"],
    answer: "Barometer"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the pressure at a point in a static fluid called?",
    options: ["Hydrostatic pressure", "Vapour pressure", "Atmospheric temperature", "Dynamic viscosity"],
    answer: "Hydrostatic pressure"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the approximate density of water?",
    options: ["100 kg/m³", "500 kg/m³", "1000 kg/m³", "5000 kg/m³"],
    answer: "1000 kg/m³"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which principle states that pressure applied to an enclosed fluid is transmitted equally in all directions?",
    options: ["Bernoulli's principle", "Pascal's law", "Newton's law", "Archimedes' principle"],
    answer: "Pascal's law"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the SI unit of pressure?",
    options: ["Pascal", "Joule", "Watt", "Newton"],
    answer: "Pascal"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which force acts vertically upward on a body immersed in a fluid?",
    options: ["Frictional force", "Buoyant force", "Magnetic force", "Centrifugal force"],
    answer: "Buoyant force"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What does viscosity measure?",
    options: ["Resistance to fluid flow", "Fluid temperature", "Fluid colour", "Fluid volume"],
    answer: "Resistance to fluid flow"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which equation represents the continuity principle for incompressible flow?",
    options: ["A1V1 = A2V2", "P1V1 = P2V2", "F = ma", "Q = mcΔT"],
    answer: "A1V1 = A2V2"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the SI unit of volume flow rate?",
    options: ["m³/s", "kg/s", "N/m²", "m/s²"],
    answer: "m³/s"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which law explains the upward buoyant force on an immersed object?",
    options: ["Archimedes' principle", "Ohm's law", "Hooke's law", "Faraday's law"],
    answer: "Archimedes' principle"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the pressure due to a liquid column of height h?",
    options: ["ρgh", "ρg/h", "gh/ρ", "ρh/g"],
    answer: "ρgh"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which flow has fluid particles moving in irregular paths?",
    options: ["Laminar flow", "Turbulent flow", "Uniform flow", "Steady flow"],
    answer: "Turbulent flow"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which flow occurs in smooth, parallel layers?",
    options: ["Turbulent flow", "Laminar flow", "Rotational flow", "Unsteady flow"],
    answer: "Laminar flow"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "What is the SI unit of surface tension?",
    options: ["N/m", "N/m²", "Pa·s", "kg/m³"],
    answer: "N/m"
},
{
    topic: "fluid mechanics",
    difficulty: "easy",
    question: "Which principle relates pressure, velocity, and elevation in ideal fluid flow?",
    options: ["Bernoulli's principle", "Pascal's law", "Hooke's law", "Newton's third law"],
    answer: "Bernoulli's principle"
},
    //FLUID MECHANICS - MEDIUM (20 QUESTIONS)
    {
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the Reynolds number used to determine?",
    options: ["Flow regime", "Fluid temperature", "Fluid density only", "Surface tension"],
    answer: "Flow regime"
    },
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "For pipe flow, Reynolds number is given by:",
    options: ["ρVD/μ", "μVD/ρ", "ρV/μD", "VD/ρμ"],
    answer: "ρVD/μ"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the approximate critical Reynolds number for flow in a circular pipe?",
    options: ["500", "1000", "2300", "10000"],
    answer: "2300"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "According to Bernoulli's equation, an increase in fluid velocity generally causes:",
    options: ["An increase in static pressure", "A decrease in static pressure", "No pressure change", "Density to become zero"],
    answer: "A decrease in static pressure"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "Which instrument measures the flow rate of a fluid in a pipe using a pressure difference?",
    options: ["Venturimeter", "Barometer", "Thermometer", "Hydrometer"],
    answer: "Venturimeter"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the continuity equation based on?",
    options: ["Conservation of mass", "Conservation of temperature", "Conservation of pressure", "Conservation of viscosity"],
    answer: "Conservation of mass"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "In a horizontal pipe, where is static pressure generally lowest?",
    options: ["At the section with maximum velocity", "At the section with minimum velocity", "At every section equally", "At the pipe entrance only"],
    answer: "At the section with maximum velocity"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the purpose of a Pitot tube?",
    options: ["To measure fluid velocity", "To measure temperature", "To measure viscosity directly", "To measure density"],
    answer: "To measure fluid velocity"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "Which condition is assumed in the ideal Bernoulli equation?",
    options: ["Steady, incompressible, inviscid flow along a streamline", "Highly viscous turbulent flow", "Unsteady compressible flow", "Heat transfer in every section"],
    answer: "Steady, incompressible, inviscid flow along a streamline"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What happens to the velocity of an incompressible fluid when it enters a narrower pipe section?",
    options: ["It increases", "It decreases", "It becomes zero", "It remains unchanged"],
    answer: "It increases"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "Which equation is commonly used to calculate the head loss due to friction in a pipe?",
    options: ["Darcy-Weisbach equation", "Newton's law", "Fourier's law", "Ohm's law"],
    answer: "Darcy-Weisbach equation"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the hydraulic gradient line?",
    options: ["A line representing elevation head plus pressure head", "A line representing velocity only", "A line showing pipe diameter", "A line showing fluid temperature"],
    answer: "A line representing elevation head plus pressure head"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the total energy line in pipe flow?",
    options: ["Elevation head + pressure head + velocity head", "Pressure head only", "Velocity head only", "Elevation head only"],
    answer: "Elevation head + pressure head + velocity head"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "Which type of flow has properties that do not change with time at a fixed point?",
    options: ["Steady flow", "Unsteady flow", "Turbulent flow only", "Rotational flow only"],
    answer: "Steady flow"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the Darcy friction factor for fully developed laminar flow in a circular pipe?",
    options: ["64/Re", "16/Re", "Re/64", "64 × Re"],
    answer: "64/Re"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the main function of a hydraulic press?",
    options: ["Multiply force using fluid pressure", "Reduce fluid density", "Measure flow velocity", "Increase fluid temperature"],
    answer: "Multiply force using fluid pressure"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "Which phenomenon occurs when local fluid pressure falls below vapour pressure?",
    options: ["Cavitation", "Condensation only", "Diffusion", "Conduction"],
    answer: "Cavitation"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the metacentric height used to assess?",
    options: ["Stability of a floating body", "Fluid viscosity", "Pipe roughness", "Flow velocity"],
    answer: "Stability of a floating body"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "What is the SI unit of kinematic viscosity?",
    options: ["m²/s", "Pa·s", "N/m", "kg/m³"],
    answer: "m²/s"
},
{
    topic: "fluid mechanics",
    difficulty: "medium",
    question: "Which device converts hydraulic energy into mechanical energy?",
    options: ["Hydraulic turbine", "Venturimeter", "Manometer", "Barometer"],
    answer: "Hydraulic turbine"
},
    //FLUID MECHANICS - HARD (20 QUESTIONS)
    {
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "For fully developed laminar flow through a circular pipe, the velocity profile is:",
    options: ["Parabolic", "Uniform", "Linear", "Exponential"],
    answer: "Parabolic"
    },
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is the Hagen-Poiseuille equation used to determine?",
    options: ["Pressure drop in laminar pipe flow", "Turbulent flow velocity", "Surface tension", "Buoyant force"],
    answer: "Pressure drop in laminar pipe flow"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is the relationship between Darcy friction factor and Fanning friction factor?",
    options: ["Darcy factor = 4 × Fanning factor", "Darcy factor = Fanning factor / 4", "Both are always zero", "Darcy factor = 2 × Fanning factor"],
    answer: "Darcy factor = 4 × Fanning factor"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "Which equation describes the conservation of momentum in fluid flow?",
    options: ["Navier-Stokes equation", "Ideal gas equation", "Fourier's law", "Ohm's law"],
    answer: "Navier-Stokes equation"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is the physical meaning of the Reynolds number?",
    options: ["Ratio of inertial forces to viscous forces", "Ratio of pressure to temperature", "Ratio of gravity to density", "Ratio of surface tension to pressure"],
    answer: "Ratio of inertial forces to viscous forces"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "For a Newtonian fluid, shear stress is directly proportional to:",
    options: ["Velocity gradient", "Pressure only", "Density only", "Temperature squared"],
    answer: "Velocity gradient"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "Which dimensionless number represents the ratio of inertial forces to gravitational forces?",
    options: ["Reynolds number", "Froude number", "Weber number", "Mach number"],
    answer: "Froude number"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "Which dimensionless number represents the ratio of inertial forces to surface tension forces?",
    options: ["Weber number", "Reynolds number", "Froude number", "Prandtl number"],
    answer: "Weber number"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is the boundary layer in fluid mechanics?",
    options: ["Thin region near a surface where viscous effects are important", "Region where pressure is always zero", "Area outside the fluid", "Region where density is infinite"],
    answer: "Thin region near a surface where viscous effects are important"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is the condition for a floating body to be in stable equilibrium?",
    options: ["Metacentre lies above the centre of gravity", "Metacentre lies below the centre of gravity", "Centre of gravity is always above the metacentre", "Buoyant force is zero"],
    answer: "Metacentre lies above the centre of gravity"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "Which equation relates the pressure difference and elevation difference in a simple U-tube manometer?",
    options: ["Hydrostatic pressure balance", "Bernoulli equation only", "Continuity equation only", "Navier-Stokes equation only"],
    answer: "Hydrostatic pressure balance"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is the displacement thickness in boundary layer theory?",
    options: ["Measure of mass flow reduction due to the boundary layer", "Actual pipe diameter", "Distance travelled by a fluid particle", "Thickness of a solid wall"],
    answer: "Measure of mass flow reduction due to the boundary layer"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "For a two-dimensional incompressible flow, the continuity equation is:",
    options: ["∂u/∂x + ∂v/∂y = 0", "∂u/∂x - ∂v/∂y = 1", "u + v = 0", "uv = constant"],
    answer: "∂u/∂x + ∂v/∂y = 0"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What does the stream function represent in a two-dimensional incompressible flow?",
    options: ["A function whose constant values represent streamlines", "Fluid temperature", "Fluid density only", "Pressure at a single point"],
    answer: "A function whose constant values represent streamlines"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "Which condition describes an irrotational flow?",
    options: ["Vorticity is zero", "Velocity is zero everywhere", "Pressure is zero", "Density is infinite"],
    answer: "Vorticity is zero"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is the purpose of dimensional analysis in fluid mechanics?",
    options: ["To develop dimensionless relationships between variables", "To measure temperature directly", "To eliminate conservation laws", "To calculate fluid colour"],
    answer: "To develop dimensionless relationships between variables"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "According to Buckingham Pi theorem, if a problem has n variables and k fundamental dimensions, the number of dimensionless groups is:",
    options: ["n - k", "n + k", "n × k", "k - n"],
    answer: "n - k"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is water hammer in a pipeline?",
    options: ["Pressure surge caused by a rapid change in fluid velocity", "Decrease in fluid density", "Gradual increase in temperature", "Formation of a boundary layer"],
    answer: "Pressure surge caused by a rapid change in fluid velocity"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "Which equation is used to describe the motion of an ideal fluid along a streamline?",
    options: ["Euler's equation", "Fourier's equation", "Ohm's equation", "Newton's cooling equation"],
    answer: "Euler's equation"
},
{
    topic: "fluid mechanics",
    difficulty: "hard",
    question: "What is the purpose of a draft tube in a reaction turbine?",
    options: ["Recover kinetic energy and allow the turbine to be installed above the tailrace", "Increase water temperature", "Measure atmospheric pressure", "Reduce generator voltage"],
    answer: "Recover kinetic energy and allow the turbine to be installed above the tailrace"
},
//STRUCTURAL ENGINEERING QUESTIONS
    //STRUCTURAL ENGINEERING - EASY (20 QUESTIONS)
    {
    topic: "structural engineering",
    difficulty: "easy",
    question: "What is structural engineering mainly concerned with?",
    options: ["Design of structures", "Food production", "Computer programming", "Chemical reactions"],
    answer: "Design of structures"
    },
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which material is commonly used in reinforced concrete?",
    options: ["Steel", "Plastic", "Rubber", "Glass"],
    answer: "Steel"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What does RCC stand for?",
    options: ["Reinforced Cement Concrete", "Ready Cement Compound", "Rapid Concrete Construction", "Recycled Cement Concrete"],
    answer: "Reinforced Cement Concrete"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which structural element primarily carries loads horizontally?",
    options: ["Beam", "Column", "Footing", "Pile"],
    answer: "Beam"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which structural element primarily carries compressive loads vertically?",
    options: ["Column", "Beam", "Slab", "Lintel"],
    answer: "Column"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What is a foundation?",
    options: ["Lowest supporting part of a structure", "Roof covering", "Wall decoration", "Floor finish"],
    answer: "Lowest supporting part of a structure"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which force tends to stretch a structural member?",
    options: ["Tension", "Compression", "Shear", "Torsion"],
    answer: "Tension"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which force tends to shorten a structural member?",
    options: ["Compression", "Tension", "Bending", "Torsion"],
    answer: "Compression"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What is the SI unit of force?",
    options: ["Newton", "Pascal", "Joule", "Watt"],
    answer: "Newton"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What is the SI unit of stress?",
    options: ["Pascal", "Newton", "Metre", "Kilogram"],
    answer: "Pascal"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which material is commonly used for reinforcement in RCC?",
    options: ["Steel bars", "Wooden rods", "Plastic sheets", "Copper wires"],
    answer: "Steel bars"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What is a slab in building construction?",
    options: ["Flat structural element", "Vertical support only", "Foundation trench", "Roof drainage pipe"],
    answer: "Flat structural element"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which load is caused by the weight of a structure itself?",
    options: ["Dead load", "Live load", "Wind load", "Impact load"],
    answer: "Dead load"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which load includes the weight of people and movable furniture?",
    options: ["Live load", "Dead load", "Self-weight", "Thermal load"],
    answer: "Live load"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What is a truss made up of?",
    options: ["Connected structural members", "Only concrete blocks", "Glass panels", "Soil layers"],
    answer: "Connected structural members"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What does a simply supported beam have?",
    options: ["A support at each end", "No supports", "Only one fixed end", "Four fixed ends"],
    answer: "A support at each end"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What is bending moment?",
    options: ["Turning effect of a force about a section", "Weight per unit volume", "Resistance to flow", "Change in temperature"],
    answer: "Turning effect of a force about a section"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "Which instrument is commonly used to measure angles in surveying?",
    options: ["Theodolite", "Thermometer", "Barometer", "Ammeter"],
    answer: "Theodolite"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What is the main purpose of a retaining wall?",
    options: ["Hold back soil", "Support electrical cables", "Store drinking water", "Reduce room temperature"],
    answer: "Hold back soil"
},
{
    topic: "structural engineering",
    difficulty: "easy",
    question: "What does structural stability mean?",
    options: ["Ability to maintain balance under loads", "Ability to change colour", "Ability to absorb water", "Ability to conduct electricity"],
    answer: "Ability to maintain balance under loads"
},
    //STRUCTURAL ENGINEERING - MEDIUM (20 QUESTIONS)
    {
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the relationship between stress and strain within the elastic limit?",
    options: ["Hooke's Law", "Newton's Law", "Pascal's Law", "Bernoulli's Principle"],
    answer: "Hooke's Law"
    },
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the modulus of elasticity?",
    options: ["Ratio of stress to strain", "Ratio of load to area", "Product of stress and strain", "Ratio of force to length"],
    answer: "Ratio of stress to strain"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the point of contraflexure in a beam?",
    options: ["Point where bending moment changes sign", "Point of maximum shear force", "Point of zero deflection only", "Point of maximum load"],
    answer: "Point where bending moment changes sign"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "Which type of beam is fixed at both ends?",
    options: ["Fixed beam", "Simply supported beam", "Cantilever beam", "Overhanging beam"],
    answer: "Fixed beam"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the neutral axis of a beam?",
    options: ["Axis where bending stress is zero", "Axis of maximum tension", "Axis of maximum compression", "Axis of maximum shear"],
    answer: "Axis where bending stress is zero"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the unit of Young's modulus?",
    options: ["Pascal", "Newton", "Metre", "Joule"],
    answer: "Pascal"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "Which section property measures resistance to bending?",
    options: ["Second moment of area", "Area only", "Perimeter", "Length"],
    answer: "Second moment of area"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the maximum bending moment for a simply supported beam with a central point load P and span L?",
    options: ["PL/4", "PL/2", "PL/8", "PL"],
    answer: "PL/4"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the maximum bending moment for a cantilever beam with a point load P at its free end and length L?",
    options: ["PL", "PL/2", "PL/4", "PL/8"],
    answer: "PL"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "Which method is commonly used to analyze statically indeterminate structures?",
    options: ["Moment distribution method", "Only graphical scaling", "Chain surveying", "Levelling"],
    answer: "Moment distribution method"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the degree of static indeterminacy?",
    options: ["Number of excess unknown forces beyond equilibrium equations", "Number of materials used", "Total structural weight", "Number of floors"],
    answer: "Number of excess unknown forces beyond equilibrium equations"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "Which support provides one reaction force in a two-dimensional structure?",
    options: ["Roller support", "Fixed support", "Pin support", "Built-in support"],
    answer: "Roller support"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the main function of stirrups in an RCC beam?",
    options: ["Resist shear and hold reinforcement in position", "Increase concrete colour", "Reduce beam length", "Prevent all bending"],
    answer: "Resist shear and hold reinforcement in position"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the purpose of development length in reinforcement?",
    options: ["Ensure adequate bond and force transfer", "Reduce concrete density", "Increase column height", "Measure beam deflection"],
    answer: "Ensure adequate bond and force transfer"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "Which failure is commonly associated with slender compression members?",
    options: ["Buckling", "Fatigue only", "Corrosion only", "Abrasion"],
    answer: "Buckling"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the effective length of a column used for?",
    options: ["Assessing its buckling behaviour", "Calculating concrete colour", "Measuring floor area", "Finding water content"],
    answer: "Assessing its buckling behaviour"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What does the factor of safety represent?",
    options: ["Ratio of limiting strength to working stress", "Ratio of length to width", "Ratio of dead load to live load", "Ratio of strain to stress"],
    answer: "Ratio of limiting strength to working stress"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "Which type of stress develops due to a twisting moment?",
    options: ["Shear stress", "Direct tensile stress only", "Bearing stress only", "Thermal stress only"],
    answer: "Shear stress"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the main purpose of a structural expansion joint?",
    options: ["Allow movement due to temperature and other effects", "Increase the dead load", "Prevent all deflection", "Replace foundations"],
    answer: "Allow movement due to temperature and other effects"
},
{
    topic: "structural engineering",
    difficulty: "medium",
    question: "What is the purpose of a shear wall in a building?",
    options: ["Resist lateral loads", "Support plumbing fixtures only", "Reduce floor thickness", "Carry only vertical loads"],
    answer: "Resist lateral loads"
},
    //STRUCTURAL ENGINEERING - HARD (20 QUESTIONS)
    {
    topic: "structural engineering",
    difficulty: "hard",
    question: "Which theorem relates the change in slope between two points on an elastic curve to the area of the M/EI diagram?",
    options: ["First moment-area theorem", "Castigliano's theorem", "Maxwell's theorem", "Mohr's circle theorem"],
    answer: "First moment-area theorem"
    },
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "According to Euler's buckling theory, the critical load of a pinned-pinned column is proportional to:",
    options: ["1/L²", "1/L", "L", "L²"],
    answer: "1/L²"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the effective length factor for an ideal column fixed at both ends?",
    options: ["0.5", "0.7", "1.0", "2.0"],
    answer: "0.5"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "Which theorem states that the deflection at a point can be found using the partial derivative of strain energy with respect to the applied load?",
    options: ["Castigliano's theorem", "Bernoulli's theorem", "Rankine's theorem", "Pascal's theorem"],
    answer: "Castigliano's theorem"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What does the moment distribution method use to analyze continuous beams and frames?",
    options: ["Distribution of unbalanced joint moments", "Only axial forces", "Fluid pressure", "Temperature gradients only"],
    answer: "Distribution of unbalanced joint moments"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "For a prismatic member with the far end fixed, what is the carry-over factor?",
    options: ["1/2", "1/3", "1", "0"],
    answer: "1/2"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the shape factor of a cross-section?",
    options: ["Ratio of plastic section modulus to elastic section modulus", "Ratio of area to perimeter", "Ratio of stress to strain", "Ratio of load to span"],
    answer: "Ratio of plastic section modulus to elastic section modulus"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the plastic hinge?",
    options: ["A region where a section develops its full plastic moment and undergoes rotation", "A support that cannot rotate", "A point of zero shear force", "A connection that carries no load"],
    answer: "A region where a section develops its full plastic moment and undergoes rotation"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the maximum number of plastic hinges required to form a collapse mechanism in a structure with degree of static indeterminacy r?",
    options: ["r + 1", "r", "2r", "2r + 1"],
    answer: "r + 1"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "Which method is based on minimizing total potential energy?",
    options: ["Principle of minimum potential energy", "Moment distribution method", "Three-moment equation", "Slope-deflection method"],
    answer: "Principle of minimum potential energy"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What does the stiffness matrix of a structure relate?",
    options: ["Nodal forces to nodal displacements", "Stress to temperature only", "Mass to density only", "Length to area"],
    answer: "Nodal forces to nodal displacements"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "In the finite element method, what is a shape function used for?",
    options: ["Interpolating field variables within an element", "Calculating material colour", "Measuring construction time", "Determining soil classification only"],
    answer: "Interpolating field variables within an element"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the main purpose of eigenvalue analysis in structural engineering?",
    options: ["Determine natural frequencies and mode shapes", "Calculate concrete workability", "Measure water absorption", "Find paint thickness"],
    answer: "Determine natural frequencies and mode shapes"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "Which type of analysis accounts for geometric changes that affect structural response?",
    options: ["Geometrically nonlinear analysis", "Linear static analysis only", "Simple area analysis", "Material classification"],
    answer: "Geometrically nonlinear analysis"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the P-delta effect?",
    options: ["Additional moments caused by axial load acting through lateral displacement", "Change in concrete colour", "Reduction in material density", "Increase in foundation depth"],
    answer: "Additional moments caused by axial load acting through lateral displacement"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the main purpose of response spectrum analysis?",
    options: ["Estimate structural response to earthquake ground motion", "Calculate rainfall intensity", "Measure wind direction only", "Determine concrete setting time"],
    answer: "Estimate structural response to earthquake ground motion"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What does ductility describe in a structural material?",
    options: ["Ability to undergo deformation before failure", "Ability to resist all loads without deformation", "Ability to conduct heat", "Ability to absorb water"],
    answer: "Ability to undergo deformation before failure"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the main purpose of capacity design in earthquake-resistant structures?",
    options: ["Control the locations and sequence of inelastic behaviour", "Eliminate the need for reinforcement", "Increase building weight", "Avoid all structural analysis"],
    answer: "Control the locations and sequence of inelastic behaviour"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "Which condition is necessary for a stable, statically determinate planar structure?",
    options: ["Three independent equilibrium equations with stable supports", "Only one support reaction", "No external reactions", "All members must be vertical"],
    answer: "Three independent equilibrium equations with stable supports"
},
{
    topic: "structural engineering",
    difficulty: "hard",
    question: "What is the main objective of structural optimization?",
    options: ["Find an efficient design satisfying safety and serviceability requirements", "Maximize material use", "Ignore construction cost", "Eliminate all structural members"],
    answer: "Find an efficient design satisfying safety and serviceability requirements"
},
//ROBOTICS QUESTIONS
    //ROBOTICS - EASY (20 QUESTIONS)
    {
    topic: "robotics",
    difficulty: "easy",
    question: "What is a robot?",
    options: ["A programmable machine", "A natural organism", "A type of mineral", "A computer virus"],
    answer: "A programmable machine"
    },
{
    topic: "robotics",
    difficulty: "easy",
    question: "What is the main purpose of robotics?",
    options: ["Design and use of robots", "Growing plants", "Producing electricity only", "Studying planets only"],
    answer: "Design and use of robots"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which component acts as the brain of a robot?",
    options: ["Controller", "Wheel", "Battery", "Gripper"],
    answer: "Controller"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which component allows a robot to detect its surroundings?",
    options: ["Sensor", "Actuator", "Frame", "Gear"],
    answer: "Sensor"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What is an actuator used for in a robot?",
    options: ["Creating movement", "Storing programs only", "Displaying images", "Measuring temperature only"],
    answer: "Creating movement"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which of the following is an example of an industrial robot?",
    options: ["Welding robot", "Desk lamp", "Wall clock", "Calculator"],
    answer: "Welding robot"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What does AI stand for?",
    options: ["Artificial Intelligence", "Automatic Internet", "Advanced Information", "Applied Integration"],
    answer: "Artificial Intelligence"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which power source is commonly used in mobile robots?",
    options: ["Battery", "Coal furnace", "Petrol generator only", "Wood"],
    answer: "Battery"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What is a robot arm?",
    options: ["A mechanical arm used to perform tasks", "A computer monitor", "A power cable", "A cooling fan"],
    answer: "A mechanical arm used to perform tasks"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What is a gripper used for?",
    options: ["Holding and handling objects", "Measuring speed", "Producing sound", "Charging batteries"],
    answer: "Holding and handling objects"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which sensor can detect nearby objects?",
    options: ["Proximity sensor", "Humidity sensor", "Light bulb", "Speaker"],
    answer: "Proximity sensor"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What does a mobile robot do?",
    options: ["Moves from one location to another", "Always stays fixed", "Only performs calculations", "Works without power"],
    answer: "Moves from one location to another"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which robot is commonly used for vacuum cleaning?",
    options: ["Domestic service robot", "Surgical robot", "Underwater robot", "Space rover"],
    answer: "Domestic service robot"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What is the function of a robot controller?",
    options: ["Control robot operations", "Provide food", "Paint the robot", "Store water"],
    answer: "Control robot operations"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which joint allows rotational movement?",
    options: ["Revolute joint", "Fixed joint", "Rigid connection", "Welded joint"],
    answer: "Revolute joint"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What does automation mean?",
    options: ["Using technology to perform tasks with reduced human intervention", "Doing every task manually", "Turning off machines", "Removing sensors"],
    answer: "Using technology to perform tasks with reduced human intervention"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which robot is designed to explore space?",
    options: ["Space rover", "Welding robot", "Cleaning robot", "Assembly robot"],
    answer: "Space rover"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What is the purpose of a robot wheel?",
    options: ["Enable movement", "Detect sound", "Store data", "Measure pressure"],
    answer: "Enable movement"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "Which field combines mechanical engineering, electronics, and computing?",
    options: ["Mechatronics", "Geology", "Botany", "Astronomy"],
    answer: "Mechatronics"
},
{
    topic: "robotics",
    difficulty: "easy",
    question: "What is a humanoid robot?",
    options: ["A robot designed with human-like features", "A robot shaped like a vehicle only", "A robot used only underwater", "A stationary computer"],
    answer: "A robot designed with human-like features"
},
    //ROBOTICS - MEDIUM (20 QUESTIONS)
    {
    topic: "robotics",
    difficulty: "medium",
    question: "What is the degree of freedom (DOF) of a robot?",
    options: ["Number of independent movements", "Number of sensors", "Number of motors only", "Number of batteries"],
    answer: "Number of independent movements"
    },
{
    topic: "robotics",
    difficulty: "medium",
    question: "Which coordinate system is commonly used to describe robot arm positions?",
    options: ["Cartesian coordinate system", "Binary system", "Decimal number system", "Octal system"],
    answer: "Cartesian coordinate system"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is forward kinematics?",
    options: ["Calculating end-effector position from joint variables", "Finding joint variables from end-effector position", "Measuring battery voltage", "Detecting objects using cameras"],
    answer: "Calculating end-effector position from joint variables"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is inverse kinematics?",
    options: ["Finding joint variables for a desired end-effector position", "Calculating motor temperature", "Measuring robot weight", "Finding battery capacity"],
    answer: "Finding joint variables for a desired end-effector position"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "Which sensor measures angular velocity?",
    options: ["Gyroscope", "Thermistor", "Microphone", "Ultrasonic distance sensor"],
    answer: "Gyroscope"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is the purpose of an encoder in robotics?",
    options: ["Measure position or rotational movement", "Generate mechanical force", "Store electrical energy", "Detect chemical substances"],
    answer: "Measure position or rotational movement"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "Which motor is commonly used in precise robot positioning?",
    options: ["Servo motor", "Simple fan motor", "Combustion engine", "Steam engine"],
    answer: "Servo motor"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is a robot's end effector?",
    options: ["Device attached to the end of a robot arm", "Main power supply", "Central processor", "Robot base"],
    answer: "Device attached to the end of a robot arm"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is the workspace of a robot?",
    options: ["Region the robot's end effector can reach", "Area occupied by its controller only", "Battery storage space", "Computer memory"],
    answer: "Region the robot's end effector can reach"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "Which programming language is commonly used in robotics?",
    options: ["Python", "HTML only", "CSS only", "SQL only"],
    answer: "Python"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What does ROS stand for in robotics?",
    options: ["Robot Operating System", "Robotic Output Sensor", "Remote Operating Signal", "Real-time Object Storage"],
    answer: "Robot Operating System"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is the main purpose of a PID controller?",
    options: ["Reduce control error", "Increase robot weight", "Store images", "Generate mechanical parts"],
    answer: "Reduce control error"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "Which type of robot commonly uses tracks instead of wheels?",
    options: ["Tracked mobile robot", "Delta robot", "SCARA robot", "Cartesian robot"],
    answer: "Tracked mobile robot"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is the function of a force sensor in a robot?",
    options: ["Measure applied force", "Measure colour", "Store programs", "Generate network signals"],
    answer: "Measure applied force"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "Which robot configuration uses three perpendicular linear axes?",
    options: ["Cartesian robot", "SCARA robot", "Polar robot", "Humanoid robot"],
    answer: "Cartesian robot"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is path planning in robotics?",
    options: ["Finding a suitable route to a destination", "Increasing motor temperature", "Changing robot colour", "Charging a battery"],
    answer: "Finding a suitable route to a destination"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What does SLAM stand for?",
    options: ["Simultaneous Localization and Mapping", "System Logic and Motion", "Sensor Location and Measurement", "Simple Linear Actuator Mechanism"],
    answer: "Simultaneous Localization and Mapping"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "Which sensor is commonly used to measure distance using sound waves?",
    options: ["Ultrasonic sensor", "Temperature sensor", "Colour sensor", "Touch screen"],
    answer: "Ultrasonic sensor"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is a manipulator in robotics?",
    options: ["Mechanical system used to move and handle objects", "Battery charging circuit", "Wireless communication protocol", "Image storage device"],
    answer: "Mechanical system used to move and handle objects"
},
{
    topic: "robotics",
    difficulty: "medium",
    question: "What is the purpose of robot calibration?",
    options: ["Improve accuracy by correcting measurement and positioning errors", "Increase battery size", "Change the robot's colour", "Remove all sensors"],
    answer: "Improve accuracy by correcting measurement and positioning errors"
},
    //ROBOTICS - HARD (20 QUESTIONS)
    {
    topic: "robotics",
    difficulty: "hard",
    question: "What is the Denavit-Hartenberg convention used for?",
    options: ["Representing robot link and joint transformations", "Measuring battery capacity", "Detecting sound waves", "Calculating motor temperature"],
    answer: "Representing robot link and joint transformations"
    },
{
    topic: "robotics",
    difficulty: "hard",
    question: "What does a homogeneous transformation matrix represent?",
    options: ["Combined rotation and translation", "Only force and torque", "Only velocity and acceleration", "Battery voltage and current"],
    answer: "Combined rotation and translation"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the Jacobian matrix used for in robotics?",
    options: ["Relating joint velocities to end-effector velocity", "Measuring battery charge", "Calculating robot colour", "Storing sensor images"],
    answer: "Relating joint velocities to end-effector velocity"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What does a singularity in a robot manipulator indicate?",
    options: ["Loss of one or more instantaneous motion capabilities", "Maximum battery capacity", "Perfect positioning accuracy", "Complete sensor failure"],
    answer: "Loss of one or more instantaneous motion capabilities"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the purpose of the manipulator dynamics equation?",
    options: ["Relate joint torques to motion and external forces", "Calculate image resolution", "Measure wireless signal strength", "Determine battery chemistry"],
    answer: "Relate joint torques to motion and external forces"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "Which equation describes the standard rigid-body manipulator dynamics?",
    options: ["M(q)q̈ + C(q,q̇)q̇ + G(q) = τ", "V = IR", "F = ma only", "P = VI"],
    answer: "M(q)q̈ + C(q,q̇)q̇ + G(q) = τ"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the main purpose of impedance control?",
    options: ["Control the dynamic relationship between force and motion", "Increase image brightness", "Measure battery temperature", "Store robot trajectories"],
    answer: "Control the dynamic relationship between force and motion"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What does the term redundancy mean in robot manipulators?",
    options: ["Having more degrees of freedom than required for a task", "Having no movable joints", "Using only one sensor", "Having no controller"],
    answer: "Having more degrees of freedom than required for a task"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the null space of a robot Jacobian associated with?",
    options: ["Joint motions that produce no instantaneous end-effector velocity", "Maximum battery output", "Robot image processing", "External network communication"],
    answer: "Joint motions that produce no instantaneous end-effector velocity"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "Which method is commonly used to solve nonlinear inverse kinematics numerically?",
    options: ["Jacobian pseudoinverse method", "Binary search on image pixels", "Simple sorting", "Bubble sort"],
    answer: "Jacobian pseudoinverse method"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the main advantage of quaternion representation for 3D orientation?",
    options: ["Avoids gimbal lock", "Requires no mathematical operations", "Stores only position", "Eliminates all sensor errors"],
    answer: "Avoids gimbal lock"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What does sensor fusion combine?",
    options: ["Information from multiple sensors", "Only motor temperatures", "Different battery sizes", "Mechanical links only"],
    answer: "Information from multiple sensors"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is an occupancy grid used for in mobile robotics?",
    options: ["Representing free, occupied, and unknown areas", "Measuring motor torque", "Storing joint angles only", "Calculating battery voltage"],
    answer: "Representing free, occupied, and unknown areas"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "Which algorithm is widely used for graph-based robot path planning?",
    options: ["A* algorithm", "Bubble sort", "Binary search", "Merge sort"],
    answer: "A* algorithm"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the main purpose of a Kalman filter in robotics?",
    options: ["Estimate system state from noisy measurements", "Increase motor power", "Generate mechanical force", "Design robot frames"],
    answer: "Estimate system state from noisy measurements"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is visual odometry?",
    options: ["Estimating camera motion from consecutive images", "Measuring sound intensity", "Calculating battery life", "Measuring mechanical pressure"],
    answer: "Estimating camera motion from consecutive images"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the purpose of trajectory planning?",
    options: ["Generate a time-based motion path", "Select a robot's colour", "Increase network bandwidth", "Measure room temperature"],
    answer: "Generate a time-based motion path"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the difference between kinematics and dynamics?",
    options: ["Kinematics studies motion; dynamics considers forces and torques", "Both study only electrical circuits", "Dynamics ignores forces", "Kinematics studies only materials"],
    answer: "Kinematics studies motion; dynamics considers forces and torques"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What does a robot's condition number near a singularity generally indicate?",
    options: ["Poor numerical conditioning and reduced motion capability", "Improved battery efficiency", "Perfect mechanical balance", "Higher image resolution"],
    answer: "Poor numerical conditioning and reduced motion capability"
},
{
    topic: "robotics",
    difficulty: "hard",
    question: "What is the main purpose of model predictive control in robotics?",
    options: ["Optimize future control actions over a moving prediction horizon", "Store historical images only", "Remove all feedback sensors", "Control only the display screen"],
    answer: "Optimize future control actions over a moving prediction horizon"
},
//CYBER SECURITY QUESTIONS
    //CYBER SECURITY - EASY (20 QUESTIONS)
    {
    topic: "cyber security",
    difficulty: "easy",
    question: "What is cyber security?",
    options: ["Protecting systems and data from digital attacks", "Designing buildings", "Developing medicines", "Manufacturing vehicles"],
    answer: "Protecting systems and data from digital attacks"
    },
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What does malware mean?",
    options: ["Malicious software", "Computer hardware", "A programming language", "A network cable"],
    answer: "Malicious software"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is a computer virus?",
    options: ["Malicious code that can replicate by infecting files", "A computer processor", "A type of keyboard", "A network protocol"],
    answer: "Malicious code that can replicate by infecting files"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is phishing?",
    options: ["A deceptive attempt to steal sensitive information", "A method of printing documents", "A type of database", "A computer backup process"],
    answer: "A deceptive attempt to steal sensitive information"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "Which of these is a strong password practice?",
    options: ["Using long and unique passwords", "Using your name only", "Sharing passwords publicly", "Using the same password everywhere"],
    answer: "Using long and unique passwords"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is a firewall?",
    options: ["A system that filters network traffic", "A device used only for printing", "A programming language", "A computer screen"],
    answer: "A system that filters network traffic"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What does HTTPS indicate?",
    options: ["An encrypted connection using HTTP", "A type of computer virus", "A hardware component", "An image format"],
    answer: "An encrypted connection using HTTP"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is encryption?",
    options: ["Converting readable data into a protected form", "Deleting all computer files", "Increasing screen brightness", "Compressing images only"],
    answer: "Converting readable data into a protected form"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is authentication?",
    options: ["Verifying a user's identity", "Deleting a database", "Installing a printer", "Formatting a hard drive"],
    answer: "Verifying a user's identity"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What does antivirus software help detect?",
    options: ["Malicious software", "Broken computer screens", "Low battery levels", "Internet speed"],
    answer: "Malicious software"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is a data breach?",
    options: ["Unauthorized access to or disclosure of data", "A normal software update", "Creating a backup", "Installing a keyboard"],
    answer: "Unauthorized access to or disclosure of data"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is two-factor authentication?",
    options: ["Using two different verification factors", "Using two computers", "Creating two email accounts", "Changing a password twice"],
    answer: "Using two different verification factors"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is spyware?",
    options: ["Software that secretly monitors user activity", "Software used for drawing", "A type of operating system", "A computer cooling system"],
    answer: "Software that secretly monitors user activity"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is ransomware?",
    options: ["Malware that demands payment to restore access to data", "Software used to edit videos", "A type of web browser", "A computer backup tool"],
    answer: "Malware that demands payment to restore access to data"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is a backup?",
    options: ["A separate copy of important data", "A computer virus", "A network attack", "A password hint"],
    answer: "A separate copy of important data"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is social engineering in cyber security?",
    options: ["Manipulating people into revealing information", "Designing social media websites", "Building computer networks", "Creating software animations"],
    answer: "Manipulating people into revealing information"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What does a VPN help provide?",
    options: ["An encrypted connection over a network", "Unlimited device storage", "A faster processor", "Automatic virus removal"],
    answer: "An encrypted connection over a network"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "Why should software updates be installed?",
    options: ["They can fix security vulnerabilities", "They always remove personal files", "They disable all passwords", "They replace computer hardware"],
    answer: "They can fix security vulnerabilities"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "What is the purpose of access control?",
    options: ["Restricting resources to authorized users", "Increasing internet advertisements", "Changing screen resolution", "Deleting all user accounts"],
    answer: "Restricting resources to authorized users"
},
{
    topic: "cyber security",
    difficulty: "easy",
    question: "Which principle ensures that information is accessible when needed?",
    options: ["Availability", "Confidentiality", "Integrity", "Obfuscation"],
    answer: "Availability"
},
    //CYBER SECURITY - MEDIUM (20 QUESTIONS)
    {
    topic: "cyber security",
    difficulty: "medium",
    question: "What are the three components of the CIA triad?",
    options: ["Confidentiality, Integrity, Availability", "Control, Internet, Access", "Cyber, Information, Authentication", "Communication, Identity, Authorization"],
    answer: "Confidentiality, Integrity, Availability"
    },
{
    topic: "cyber security",
    difficulty: "medium",
    question: "Which encryption type uses the same key for encryption and decryption?",
    options: ["Symmetric encryption", "Asymmetric encryption", "Hashing", "Digital signature"],
    answer: "Symmetric encryption"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "Which encryption method uses a public key and a private key?",
    options: ["Asymmetric encryption", "Symmetric encryption", "Simple substitution", "Data compression"],
    answer: "Asymmetric encryption"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is a cryptographic hash function?",
    options: ["A function that produces a fixed-length digest from input data", "A tool for compressing videos", "A method for increasing network speed", "A type of firewall"],
    answer: "A function that produces a fixed-length digest from input data"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is the purpose of a digital signature?",
    options: ["Verify authenticity and integrity of a message", "Hide the computer screen", "Increase storage capacity", "Remove all network traffic"],
    answer: "Verify authenticity and integrity of a message"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is SQL injection?",
    options: ["An attack that manipulates database queries through input", "A method of encrypting files", "A type of computer hardware", "A network backup process"],
    answer: "An attack that manipulates database queries through input"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What does XSS stand for?",
    options: ["Cross-Site Scripting", "Extended Security System", "External Server Storage", "Cross System Software"],
    answer: "Cross-Site Scripting"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is a denial-of-service attack?",
    options: ["An attack that makes a service unavailable", "A method of creating backups", "A type of encryption", "A password management technique"],
    answer: "An attack that makes a service unavailable"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is a brute-force attack?",
    options: ["Repeatedly trying possible credentials", "Encrypting a database", "Updating an operating system", "Creating digital certificates"],
    answer: "Repeatedly trying possible credentials"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is the principle of least privilege?",
    options: ["Give users only the permissions necessary for their tasks", "Give every user administrator access", "Remove all authentication", "Allow unlimited data access"],
    answer: "Give users only the permissions necessary for their tasks"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is a digital certificate used for?",
    options: ["Binding an identity to a public key", "Increasing processor speed", "Compressing network packets", "Storing video files"],
    answer: "Binding an identity to a public key"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "Which protocol is commonly used to secure web communication?",
    options: ["TLS", "FTP", "Telnet", "POP3"],
    answer: "TLS"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is a man-in-the-middle attack?",
    options: ["An attacker secretly intercepts communication between parties", "A user changes their password", "A computer installs an update", "A server creates a backup"],
    answer: "An attacker secretly intercepts communication between parties"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is network segmentation?",
    options: ["Dividing a network into smaller isolated sections", "Combining all passwords", "Deleting network devices", "Increasing screen resolution"],
    answer: "Dividing a network into smaller isolated sections"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is an intrusion detection system (IDS)?",
    options: ["A system that monitors activity for suspicious behaviour", "A tool for editing documents", "A device for charging laptops", "A database backup program"],
    answer: "A system that monitors activity for suspicious behaviour"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is the main difference between IDS and IPS?",
    options: ["IDS detects suspicious activity; IPS can also block it", "IDS encrypts data; IPS compresses it", "IDS stores passwords; IPS deletes them", "There is no difference"],
    answer: "IDS detects suspicious activity; IPS can also block it"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is salting in password storage?",
    options: ["Adding unique random data before hashing a password", "Encrypting a network cable", "Removing password characters", "Sending passwords by email"],
    answer: "Adding unique random data before hashing a password"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is a security patch?",
    options: ["An update that fixes a software vulnerability", "A type of computer monitor", "A network address", "A password recovery question"],
    answer: "An update that fixes a software vulnerability"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What does non-repudiation provide?",
    options: ["Evidence that a party performed an action or sent a message", "Complete anonymity for every user", "Unlimited network access", "Automatic data compression"],
    answer: "Evidence that a party performed an action or sent a message"
},
{
    topic: "cyber security",
    difficulty: "medium",
    question: "What is a zero-day vulnerability?",
    options: ["A vulnerability unknown to the party responsible for fixing it or without an available fix", "A software feature released on day one", "A password that expires daily", "A type of backup schedule"],
    answer: "A vulnerability unknown to the party responsible for fixing it or without an available fix"
},
    //CYBER SECURITY - HARD (20 QUESTIONS)
    {
    topic: "cyber security",
    difficulty: "hard",
    question: "Which cryptographic property makes it computationally infeasible to recover the original input from a secure hash?",
    options: ["Preimage resistance", "Compression ratio", "Key exchange", "Data serialization"],
    answer: "Preimage resistance"
    },
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is forward secrecy in a secure communication protocol?",
    options: ["Compromise of a long-term key does not expose previously established session keys", "All messages use the same permanent key", "Passwords are stored in plain text", "Certificates never expire"],
    answer: "Compromise of a long-term key does not expose previously established session keys"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is the primary purpose of an authenticated encryption mode such as AES-GCM?",
    options: ["Provide confidentiality and integrity", "Only compress plaintext", "Replace digital certificates", "Increase network bandwidth"],
    answer: "Provide confidentiality and integrity"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is a replay attack?",
    options: ["Reusing previously captured valid communication to cause an unintended action", "Deleting encrypted files", "Changing a computer's display settings", "Updating a digital certificate"],
    answer: "Reusing previously captured valid communication to cause an unintended action"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is the purpose of a nonce in many cryptographic protocols?",
    options: ["Ensure freshness or uniqueness of an operation", "Compress encrypted files", "Replace authentication", "Store user passwords"],
    answer: "Ensure freshness or uniqueness of an operation"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is perfect forward secrecy designed to protect?",
    options: ["Past session communications from later long-term key compromise", "All future passwords from being forgotten", "A server from hardware failure", "A network from every possible attack"],
    answer: "Past session communications from later long-term key compromise"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is the main security benefit of mutual TLS authentication?",
    options: ["Both client and server authenticate each other using certificates", "Only the server encrypts stored files", "It removes the need for network access control", "It automatically prevents all malware"],
    answer: "Both client and server authenticate each other using certificates"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What does the principle of defense in depth mean?",
    options: ["Using multiple layers of security controls", "Depending on a single firewall", "Removing all security monitoring", "Giving all users equal permissions"],
    answer: "Using multiple layers of security controls"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is a race condition vulnerability?",
    options: ["A flaw caused by unexpected timing or ordering of concurrent operations", "A problem caused only by slow internet", "A failure of password encryption", "A type of image compression"],
    answer: "A flaw caused by unexpected timing or ordering of concurrent operations"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is the purpose of a Content Security Policy (CSP)?",
    options: ["Restrict the sources of content a web page can load or execute", "Encrypt an entire hard drive", "Manage physical server temperature", "Replace database backups"],
    answer: "Restrict the sources of content a web page can load or execute"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "Which security property does HMAC primarily provide?",
    options: ["Message integrity and authentication", "Confidentiality without encryption", "Data compression", "Anonymous network routing"],
    answer: "Message integrity and authentication"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is the main purpose of a secure key management system?",
    options: ["Protect keys throughout their lifecycle", "Store all keys in public files", "Remove the need for encryption", "Increase processor clock speed"],
    answer: "Protect keys throughout their lifecycle"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is a certificate authority (CA)?",
    options: ["An entity that issues and manages digital certificates", "A device that filters electrical current", "A software compiler", "A database query language"],
    answer: "An entity that issues and manages digital certificates"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What does the term attack surface describe?",
    options: ["All possible points where a system could be exposed to threats", "The physical size of a server", "The number of files in a backup", "The speed of a network connection"],
    answer: "All possible points where a system could be exposed to threats"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is threat modelling?",
    options: ["Systematically identifying threats and evaluating security risks", "Measuring computer temperature", "Compressing network traffic", "Testing screen resolution"],
    answer: "Systematically identifying threats and evaluating security risks"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is the main goal of a security information and event management (SIEM) system?",
    options: ["Collect and analyze security logs and events", "Design computer hardware", "Create website animations", "Replace all user authentication"],
    answer: "Collect and analyze security logs and events"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What does a cryptographic digital signature verify?",
    options: ["Message authenticity and integrity", "The physical location of a sender", "The speed of a network", "The file's storage size"],
    answer: "Message authenticity and integrity"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is the main purpose of a hardware security module (HSM)?",
    options: ["Securely generate, store, and use cryptographic keys", "Increase monitor brightness", "Provide wireless internet access", "Compress database records"],
    answer: "Securely generate, store, and use cryptographic keys"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is a side-channel attack?",
    options: ["Inferring secret information from indirect signals such as timing or power consumption", "An attack that only changes a website's colour", "A normal software installation", "A method of backing up files"],
    answer: "Inferring secret information from indirect signals such as timing or power consumption"
},
{
    topic: "cyber security",
    difficulty: "hard",
    question: "What is the primary purpose of a zero-trust security model?",
    options: ["Continuously verify access instead of automatically trusting users or devices", "Trust every device inside a network", "Disable all identity checks", "Allow unrestricted access to all resources"],
    answer: "Continuously verify access instead of automatically trusting users or devices"
},
//CLOUD COMPUTING QUESTIONS
    //CLOUD COMPUTING - EASY (20 QUESTIONS)
    {
    topic: "cloud computing",
    difficulty: "easy",
    question: "What is cloud computing?",
    options: ["Storing and accessing data over the internet", "Using only local storage", "A programming language", "A computer hardware component"],
    answer: "Storing and accessing data over the internet"
    },
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which of the following is a cloud service provider?",
    options: ["Amazon Web Services", "Microsoft Word", "Notepad", "VLC Media Player"],
    answer: "Amazon Web Services"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What does SaaS stand for?",
    options: ["Software as a Service", "Storage as a System", "Security as a Software", "System as a Service"],
    answer: "Software as a Service"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which company provides Microsoft Azure?",
    options: ["Microsoft", "Google", "Apple", "IBM"],
    answer: "Microsoft"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which cloud model is available for public use?",
    options: ["Public cloud", "Private cloud", "Internal cloud", "Local cloud"],
    answer: "Public cloud"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What does IaaS stand for?",
    options: ["Infrastructure as a Service", "Internet as a System", "Information as a Service", "Integration as a Software"],
    answer: "Infrastructure as a Service"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which of these is an example of cloud storage?",
    options: ["Google Drive", "Calculator", "Paint", "Task Manager"],
    answer: "Google Drive"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What does PaaS stand for?",
    options: ["Platform as a Service", "Program as a System", "Processing as a Service", "Private as a Software"],
    answer: "Platform as a Service"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which technology allows users to access cloud services?",
    options: ["Internet", "Printer cable", "DVD drive", "Keyboard"],
    answer: "Internet"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which of these is a benefit of cloud computing?",
    options: ["Scalability", "No internet access ever needed", "No data storage", "Limited accessibility"],
    answer: "Scalability"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What is a private cloud?",
    options: ["Cloud infrastructure dedicated to one organization", "A cloud open to everyone", "A public website", "A personal computer"],
    answer: "Cloud infrastructure dedicated to one organization"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which company provides Google Cloud?",
    options: ["Google", "Microsoft", "Amazon", "Intel"],
    answer: "Google"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What is cloud storage used for?",
    options: ["Storing data on remote servers", "Printing documents", "Cooling computers", "Typing code"],
    answer: "Storing data on remote servers"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which of these is an example of SaaS?",
    options: ["Google Docs", "A physical hard disk", "A motherboard", "A USB cable"],
    answer: "Google Docs"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What is scalability in cloud computing?",
    options: ["Adjusting resources according to demand", "Deleting all data", "Turning off the internet", "Replacing a keyboard"],
    answer: "Adjusting resources according to demand"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What is a hybrid cloud?",
    options: ["A combination of public and private clouds", "Only a public cloud", "Only a private cloud", "A desktop computer"],
    answer: "A combination of public and private clouds"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which of these is commonly used for cloud collaboration?",
    options: ["Google Workspace", "BIOS", "Device Manager", "Disk Cleanup"],
    answer: "Google Workspace"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What is a cloud server?",
    options: ["A virtual server hosted in a cloud environment", "A computer mouse", "A physical notebook", "A printer"],
    answer: "A virtual server hosted in a cloud environment"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "What does AWS stand for?",
    options: ["Amazon Web Services", "Advanced Web Software", "Automatic Web System", "Amazon Wireless Setup"],
    answer: "Amazon Web Services"
},
{
    topic: "cloud computing",
    difficulty: "easy",
    question: "Which of these is a common cloud computing characteristic?",
    options: ["On-demand resource access", "No resource sharing", "Only offline access", "Fixed resources forever"],
    answer: "On-demand resource access"
},
    //CLOUD COMPUTING - MEDIUM (20 QUESTIONS)
    {
    topic: "cloud computing",
    difficulty: "medium",
    question: "Which cloud service model provides virtual machines, storage, and networking?",
    options: ["IaaS", "SaaS", "PaaS", "FaaS"],
    answer: "IaaS"
    },
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "Which deployment model combines public and private cloud environments?",
    options: ["Hybrid cloud", "Community cloud", "Private cloud", "Public cloud"],
    answer: "Hybrid cloud"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is virtualization in cloud computing?",
    options: ["Creating virtual versions of computing resources", "Deleting physical servers", "Encrypting every file", "Connecting only printers"],
    answer: "Creating virtual versions of computing resources"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "Which technology allows multiple virtual machines to run on one physical machine?",
    options: ["Hypervisor", "Compiler", "Firewall", "Text editor"],
    answer: "Hypervisor"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is elasticity in cloud computing?",
    options: ["Automatically adjusting resources based on demand", "Keeping resources permanently fixed", "Removing all virtual machines", "Disabling network access"],
    answer: "Automatically adjusting resources based on demand"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "Which cloud service model provides a platform for application development?",
    options: ["PaaS", "IaaS", "SaaS", "DaaS"],
    answer: "PaaS"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is a major purpose of a load balancer?",
    options: ["Distributing traffic across multiple servers", "Deleting user accounts", "Encrypting hard drives", "Compressing images"],
    answer: "Distributing traffic across multiple servers"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is a cloud region?",
    options: ["A geographical area containing cloud data centers", "A type of programming language", "A storage file format", "A computer operating system"],
    answer: "A geographical area containing cloud data centers"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is the main purpose of auto-scaling?",
    options: ["Automatically increasing or decreasing resources", "Manually deleting applications", "Stopping all network traffic", "Changing file extensions"],
    answer: "Automatically increasing or decreasing resources"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "Which technology is commonly used to package applications with their dependencies?",
    options: ["Containers", "Spreadsheets", "Word processors", "Image editors"],
    answer: "Containers"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is serverless computing?",
    options: ["Running code without managing the underlying servers", "Running applications without computers", "Using only local storage", "Disabling all servers"],
    answer: "Running code without managing the underlying servers"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is the purpose of a Content Delivery Network (CDN)?",
    options: ["Delivering content from servers closer to users", "Creating database tables", "Managing computer keyboards", "Replacing operating systems"],
    answer: "Delivering content from servers closer to users"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "Which of the following is a cloud computing pricing approach?",
    options: ["Pay-as-you-go", "Pay only once for the internet", "No-cost hardware replacement", "Fixed payment for every user regardless of usage"],
    answer: "Pay-as-you-go"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is a cloud availability zone?",
    options: ["An isolated location within a cloud region", "A programming language", "A type of cloud subscription", "A computer peripheral"],
    answer: "An isolated location within a cloud region"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "Which cloud storage type is suitable for storing files such as images and videos?",
    options: ["Object storage", "CPU cache", "Register storage", "Temporary variables"],
    answer: "Object storage"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What does SLA stand for in cloud computing?",
    options: ["Service Level Agreement", "System Login Access", "Software Link Architecture", "Server Location Address"],
    answer: "Service Level Agreement"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is cloud migration?",
    options: ["Moving applications or data to a cloud environment", "Deleting all cloud accounts", "Replacing a computer monitor", "Creating a new programming language"],
    answer: "Moving applications or data to a cloud environment"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "Which component helps control incoming and outgoing network traffic?",
    options: ["Firewall", "Compiler", "Text editor", "File explorer"],
    answer: "Firewall"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is multi-tenancy in cloud computing?",
    options: ["Multiple customers sharing the same infrastructure securely", "One user owning every data center", "Using multiple keyboards", "Running only one application"],
    answer: "Multiple customers sharing the same infrastructure securely"
},
{
    topic: "cloud computing",
    difficulty: "medium",
    question: "What is the purpose of cloud backup?",
    options: ["Creating copies of data for recovery", "Increasing screen brightness", "Reducing keyboard latency", "Installing operating systems automatically"],
    answer: "Creating copies of data for recovery"
},
    //CLOUD COMPUTING - HARD (20 QUESTIONS)
    {
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which technique allows a hypervisor to allocate physical resources among virtual machines?",
    options: ["Resource scheduling", "Data encryption", "File compression", "Packet filtering"],
    answer: "Resource scheduling"
    },
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which consistency model guarantees that all clients eventually see the latest update?",
    options: ["Eventual consistency", "Strong consistency", "Immediate consistency", "Strict serializability"],
    answer: "Eventual consistency"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What is the primary purpose of a distributed cloud architecture?",
    options: ["Distributing cloud services across different locations", "Using only one physical server", "Eliminating network communication", "Preventing resource sharing"],
    answer: "Distributing cloud services across different locations"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which approach helps maintain service availability when one cloud server fails?",
    options: ["Redundancy and failover", "Single-server dependency", "Manual file deletion", "Disabling backups"],
    answer: "Redundancy and failover"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What does the CAP theorem state about distributed data systems during a network partition?",
    options: ["A system must trade off between consistency and availability", "A system must always provide all three properties", "A system cannot store replicated data", "A system must stop all network communication"],
    answer: "A system must trade off between consistency and availability"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which mechanism is commonly used to isolate workloads in containerized environments?",
    options: ["Namespaces and control groups", "HTML and CSS", "DNS and DHCP only", "SMTP and FTP"],
    answer: "Namespaces and control groups"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What is the main advantage of Infrastructure as Code (IaC)?",
    options: ["Automating infrastructure provisioning through configuration files", "Manually configuring every server", "Removing all cloud resources", "Replacing network protocols"],
    answer: "Automating infrastructure provisioning through configuration files"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which architecture pattern separates an application into independently deployable services?",
    options: ["Microservices architecture", "Monolithic-only architecture", "Single-tier architecture", "Peerless architecture"],
    answer: "Microservices architecture"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What is the purpose of a service mesh in a microservices environment?",
    options: ["Managing service-to-service communication", "Storing physical backup tapes", "Compiling application source code", "Replacing cloud databases"],
    answer: "Managing service-to-service communication"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which strategy distributes replicas across multiple availability zones?",
    options: ["Multi-zone deployment", "Single-instance deployment", "Local-only deployment", "Offline deployment"],
    answer: "Multi-zone deployment"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What is the primary goal of disaster recovery planning in cloud computing?",
    options: ["Restoring services and data after a major disruption", "Increasing application font size", "Reducing the number of users", "Removing all network connections"],
    answer: "Restoring services and data after a major disruption"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which metric measures the maximum acceptable amount of data loss measured in time?",
    options: ["Recovery Point Objective (RPO)", "Recovery Time Objective (RTO)", "Mean Time Between Failures", "Service Level Indicator"],
    answer: "Recovery Point Objective (RPO)"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which metric defines the target time for restoring a service after disruption?",
    options: ["Recovery Time Objective (RTO)", "Recovery Point Objective (RPO)", "Maximum Transmission Unit", "Time to Live"],
    answer: "Recovery Time Objective (RTO)"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What is the main function of an API gateway in a cloud-native application?",
    options: ["Managing and routing client requests to backend services", "Physically connecting hard drives", "Replacing all databases", "Compiling operating systems"],
    answer: "Managing and routing client requests to backend services"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which security principle grants users only the permissions necessary for their tasks?",
    options: ["Principle of least privilege", "Open access principle", "Shared password principle", "Unlimited access principle"],
    answer: "Principle of least privilege"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What is the purpose of a cloud key management service?",
    options: ["Creating, storing, and managing encryption keys", "Managing keyboard layouts", "Scheduling CPU instructions", "Compressing network packets"],
    answer: "Creating, storing, and managing encryption keys"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which storage approach is best suited for frequently changing structured records requiring queries?",
    options: ["Managed relational database", "Object storage", "Archive storage", "CDN cache"],
    answer: "Managed relational database"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What is the purpose of a message queue in distributed cloud applications?",
    options: ["Enabling asynchronous communication between services", "Increasing monitor resolution", "Replacing authentication systems", "Storing only static images"],
    answer: "Enabling asynchronous communication between services"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "Which approach helps reduce vendor lock-in in cloud architecture?",
    options: ["Using open standards and portable technologies", "Depending entirely on one proprietary service", "Avoiding documentation", "Using undocumented interfaces"],
    answer: "Using open standards and portable technologies"
},
{
    topic: "cloud computing",
    difficulty: "hard",
    question: "What is the primary purpose of observability in cloud-native systems?",
    options: ["Understanding system behavior through logs, metrics, and traces", "Increasing storage prices", "Disabling monitoring", "Removing application dependencies"],
    answer: "Understanding system behavior through logs, metrics, and traces"
},
];


// QUIZ VARIABLES

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = "";
let answerReview = [];

// DISPLAY QUESTION

function displayQuestion() {

    const question = currentQuestions[currentQuestionIndex];

    document.getElementById("quizTitle").textContent =
        document.getElementById("topicInput").value + " QUIZ";

    document.getElementById("questionNumber").textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + currentQuestions.length;

    document.getElementById("questionText").textContent =
        question.question;

    const optionsContainer =
        document.getElementById("optionsContainer");

    optionsContainer.innerHTML = "";

    selectedAnswer = "";

    question.options.forEach(function(option) {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {

            selectedAnswer = option;

            const allButtons =
                optionsContainer.querySelectorAll("button");

            allButtons.forEach(function(btn) {
                btn.style.background = "#29204b";
            });

            button.style.background = "#6841b5";

        });

        optionsContainer.appendChild(button);

    });
}


// GENERATE QUIZ

generateBtn.addEventListener("click", function() {

    const topic = document.getElementById("topicInput").value.trim();
    const difficulty = document.getElementById("difficulty").value;

    if (topic === "") {
        alert("Please enter a topic!");
        return;
    }

    const normalizedTopic = topic.toLowerCase();

    currentQuestions = questionBank.filter(function(question) {
        return normalizedTopic.includes(question.topic) &&
               question.difficulty === difficulty.toLowerCase();
    });

    const questionCount = Number(
        document.getElementById("questionCount").value
    );

    currentQuestions.sort(function() {
        return Math.random() - 0.5;
    });

    const availableQuestionCount = currentQuestions.length;

    currentQuestions = currentQuestions.slice(0, questionCount);

    if (availableQuestionCount === 0) {
        alert("Questions for this topic and difficulty are not available yet.");
        return;
    }

    if (availableQuestionCount < questionCount) {
        alert("Only " + availableQuestionCount +
              " questions are available for this topic and difficulty. The quiz will use all of them.");
    }

    currentQuestionIndex = 0;
    score = 0;

    nextBtn.style.display = "inline-block";
    document.getElementById("scoreDisplay").textContent = "";

    const quizSection = document.getElementById("quizSection");

    quizSection.style.display = "block";

    displayQuestion();

    quizSection.scrollIntoView({
        behavior: "smooth"
    });

});


// NEXT QUESTION

nextBtn.addEventListener("click", function() {

    if (selectedAnswer === "") {
        alert("Please select an answer first!");
        return;
    }

    const correctAnswer =
        currentQuestions[currentQuestionIndex].answer;

    if (selectedAnswer === correctAnswer) {
    score++;
}

answerReview.push({
    question: currentQuestions[currentQuestionIndex].question,
    yourAnswer: selectedAnswer,
    correctAnswer: correctAnswer
});

currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {

        displayQuestion();

    } else {

        document.getElementById("questionNumber").textContent =
            "QUIZ COMPLETED!";

        document.getElementById("questionText").textContent =
            "You have completed your quiz!";

        document.getElementById("optionsContainer").innerHTML = "";

        nextBtn.style.display = "none";

        document.getElementById("scoreDisplay").textContent =
            "Your Score: " + score + " / " + currentQuestions.length;
        let reviewHTML = "<h2>Answer Review</h2>";

answerReview.forEach(function(item, index) {

    reviewHTML += `
        <div class="review-item">
            <h3>Question ${index + 1}: ${item.question}</h3>
            <p>Your Answer:
            <span style="color:${item.yourAnswer === item.correctAnswer ? 'green' : 'red'};">
            ${item.yourAnswer}
            </span>
            </p>
            <p>Correct Answer: <span style="color:green;">${item.correctAnswer}</span></p>
        </div>
    `;

});

document.getElementById("scoreDisplay").innerHTML += reviewHTML;
    }

});
const uploadBtn = document.getElementById("uploadBtn");
const notesFile = document.getElementById("notesFile");

uploadBtn.addEventListener("click", function() {
    notesFile.click();
});
let uploadedNotesText = "";
notesFile.addEventListener("change", function() {

    const file = notesFile.files[0];

    if (!file) {
        return;
    }

    if (file.type === "text/plain" || file.name.endsWith(".txt")) {

        const reader = new FileReader();

        reader.onload = function(event) {
            const notesContent = event.target.result;
            uploadedNotesText = notesContent;

            console.log("Uploaded Notes:", notesContent);
            document.getElementById("notesPreview").innerHTML =
    "<h3>Your Uploaded Notes</h3><pre></pre>";

document.querySelector("#notesPreview pre").textContent = notesContent;
            alert("Your notes have been read successfully!");
        };

        reader.readAsText(file);

    } else {
        alert("PDF reading will be added next!");
    }

});
function createNotesQuestions(notes) {

    const sentences = notes
        .split(/[.!?]/)
        .map(sentence => sentence.trim())
        .filter(sentence => sentence.split(/\s+/).length >= 5);

    const questions = [];

    const allWords = notes.match(/\b[A-Za-z]{4,}\b/g) || [];

    sentences.forEach(function(sentence) {

        const words = sentence.split(/\s+/);

        const answerIndex = words.findIndex(word =>
            /^[A-Za-z]{4,}[,.]?$/.test(word)
        );

        if (answerIndex === -1) return;

        const answer = words[answerIndex].replace(/[,.]$/, "");

        const questionWords = [...words];
        questionWords[answerIndex] = "________";

        const wrongOptions = [...new Set(allWords.filter(word =>
            word.toLowerCase() !== answer.toLowerCase()
        ))];

        wrongOptions.sort(() => Math.random() - 0.5);

        const options = [
            answer,
            ...wrongOptions.slice(0, 3)
        ];

        options.sort(() => Math.random() - 0.5);

        questions.push({
            question: questionWords.join(" "),
            options: options,
            answer: answer
        });

    });

    return questions;
}
const generateNotesQuizBtn = document.getElementById("generateNotesQuizBtn");

generateNotesQuizBtn.addEventListener("click", function() {

    if (uploadedNotesText.trim() === "") {
        alert("Please upload your notes first!");
        return;
    }

    let generatedQuestions = createNotesQuestions(uploadedNotesText);

const selectedCount = document.getElementById("notesQuestionCount").value;

if (selectedCount !== "all") {
    generatedQuestions = generatedQuestions.slice(0, Number(selectedCount));
}

if (generatedQuestions.length === 0) {
    alert("Not enough suitable text found. Please upload longer notes.");
    return;
}

currentQuestions = generatedQuestions;
currentQuestionIndex = 0;
score = 0;
selectedAnswer = "";
answerReview = [];

document.getElementById("quizSection").style.display = "block";

document.getElementById("quizTitle").textContent = "QUIZ FROM YOUR NOTES";

displayQuestion();

document.getElementById("quizSection").scrollIntoView({
    behavior: "smooth"
});

alert("Generated " + generatedQuestions.length + " practice questions!");

});