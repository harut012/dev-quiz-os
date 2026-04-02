export const quizData = {
  title: "Modern Web Dev Quiz",
  description: "Challenge yourself with 50 high-speed questions covering the entire modern web stack. From React hooks to Tailwind v4, how deep is your knowledge?",
  questions: [
    {
      id: 1,
      question: "Which hook is used to handle side effects in React?",
      options: ["useState", "useEffect", "useContext", "useReducer"],
      correctAnswer: 1,
      explanation: "useEffect is the standard hook for handling side effects like data fetching, subscriptions, or manually changing the DOM."
    },
    {
      id: 2,
      question: "In Tailwind CSS v4, how do you import the main style library?",
      options: ["@tailwind base;", "@import 'tailwindcss';", "import 'tailwind.css'", "@use 'tailwind'"],
      correctAnswer: 1,
      explanation: "Tailwind CSS v4 replaces the separate @tailwind directives with a single @import 'tailwindcss';"
    },
    {
      id: 3,
      question: "What does JSX stand for?",
      options: ["JavaScript XML", "Java Standard Extension", "JSON Syntax Extension", "JavaScript Xerox"],
      correctAnswer: 0,
      explanation: "JSX stands for JavaScript XML. It allows us to write HTML in React."
    },
    {
      id: 4,
      question: "Which of the following is NOT a JavaScript data type?",
      options: ["String", "Boolean", "Float", "Undefined"],
      correctAnswer: 2,
      explanation: "JavaScript has 'Number', but 'Float' is not a distinct data type like it is in some other languages."
    },
    {
      id: 5,
      question: "What is the primary purpose of a 'key' prop in React lists?",
      options: ["To style elements", "To uniquely identify elements for reconciliation", "To store data", "To handle click events"],
      correctAnswer: 1,
      explanation: "Keys help React identify which items have changed, are added, or are removed, improving performance during reconciliation."
    },
    {
      id: 6,
      question: "What is the correct way to check the type of a variable in JS?",
      options: ["typeof variable", "typeOf(variable)", "variable.type()", "checkType(variable)"],
      correctAnswer: 0,
      explanation: "The 'typeof' operator returns a string indicating the type of the unevaluated operand."
    },
    {
      id: 7,
      question: "Which CSS property is used to create a flex container?",
      options: ["display: block", "display: grid", "display: flex", "position: relative"],
      correctAnswer: 2,
      explanation: "Applying 'display: flex' to an element turns it into a flex container."
    },
    {
      id: 8,
      question: "What does the 'A' in AJAX stand for?",
      options: ["Advanced", "Asynchronous", "Array", "Automated"],
      correctAnswer: 1,
      explanation: "AJAX stands for Asynchronous JavaScript and XML."
    },
    {
      id: 9,
      question: "In React, how do you pass data from parent to child?",
      options: ["Using State", "Using Props", "Using Ref", "Using Redux"],
      correctAnswer: 1,
      explanation: "Props (short for properties) are used to pass data from a parent component down to its children."
    },
    {
      id: 10,
      question: "Which HTTP method is used to update an existing resource?",
      options: ["GET", "POST", "PUT", "DELETE"],
      correctAnswer: 2,
      explanation: "PUT (or PATCH) is used to update existing resources in RESTful APIs."
    },
    {
      id: 11,
      question: "What is the result of '2' + 2 in JavaScript?",
      options: ["4", "22", "undefined", "NaN"],
      correctAnswer: 1,
      explanation: "JavaScript performs string concatenation when one of the operands is a string."
    },
    {
      id: 12,
      question: "Which hook allows you to persist values between renders without causing a re-render?",
      options: ["useMemo", "useCallback", "useRef", "useEffect"],
      correctAnswer: 2,
      explanation: "useRef returns a mutable ref object whose .current property persists across re-renders without triggering a new render."
    },
    {
      id: 13,
      question: "What is the default value of the postion property in CSS?",
      options: ["relative", "absolute", "static", "fixed"],
      correctAnswer: 2,
      explanation: "By default, elements are positioned 'static' (within the normal document flow)."
    },
    {
      id: 14,
      question: "Which array method creates a new array with the results of calling a function on every element?",
      options: ["filter()", "map()", "reduce()", "forEach()"],
      correctAnswer: 1,
      explanation: "The map() method creates a new array populated with the results of calling a provided function on every element in the calling array."
    },
    {
      id: 15,
      question: "What does the 'npm' stand for?",
      options: ["New Package Manager", "Node Package Manager", "Network Package Module", "No Partial Management"],
      correctAnswer: 1,
      explanation: "npm is the default package manager for Node.js."
    },
    {
      id: 16,
      question: "Which git command is used to record changes to the repository?",
      options: ["git add", "git commit", "git push", "git save"],
      correctAnswer: 1,
      explanation: "git commit creates a snapshot of the staged changes in the project history."
    },
    {
      id: 17,
      question: "In CSS Grid, which property defines the space between rows and columns?",
      options: ["margin", "padding", "gap", "spacing"],
      correctAnswer: 2,
      explanation: "The 'gap' (formerly grid-gap) property sets the gutters between rows and columns."
    },
    {
      id: 18,
      question: "What is a 'Closure' in JavaScript?",
      options: ["A way to close a browser tab", "A function bundled together with its lexical environment", "A syntax error", "The end of a loop"],
      correctAnswer: 1,
      explanation: "A closure is the combination of a function and the lexical environment within which that function was declared."
    },
    {
      id: 19,
      question: "Which React hook is used for performance optimization by memoizing expensive calculations?",
      options: ["useEffect", "useMemo", "useCallback", "useReducer"],
      correctAnswer: 1,
      explanation: "useMemo returns a memoized value, recomputing it only when dependencies change."
    },
    {
      id: 20,
      question: "What is the purpose of the 'alt' attribute on an <img> tag?",
      options: ["To style the image", "To provide a fallback description for accessibility", "To set the image width", "To link to another page"],
      correctAnswer: 1,
      explanation: "The 'alt' attribute provides alternative text for screen readers or if the image fails to load."
    },
    {
      id: 21,
      question: "What does DOM stand for?",
      options: ["Data Object Model", "Document Object Model", "Display Object Management", "Document Oriented Mapping"],
      correctAnswer: 1,
      explanation: "The Document Object Model (DOM) is a programming interface for web documents."
    },
    {
      id: 22,
      question: "Which of these is a way to create a private variable in a JS class?",
      options: ["var name", "$name", "#name", "_name"],
      correctAnswer: 2,
      explanation: "Using the '#' prefix before a field name makes it private in JavaScript classes."
    },
    {
      id: 23,
      question: "What is 'Hoisting' in JavaScript?",
      options: ["Moving declarations to the top of their scope", "Executing code line by line", "Deleting unused variables", "Lifting weights"],
      correctAnswer: 0,
      explanation: "Hoisting is JS's behavior of moving variable and function declarations to the top of their respective scopes during compilation."
    },
    {
      id: 24,
      question: "Which CSS unit is relative to the font-size of the root element?",
      options: ["em", "rem", "px", "vh"],
      correctAnswer: 1,
      explanation: "The 'rem' unit stands for 'root em', which is relative to the <html> element's font-size."
    },
    {
      id: 25,
      question: "In React, what is the 'Strict Mode' used for?",
      options: ["To force high performance", "To catch potential problems during development", "To prevent all errors", "To style the app"],
      correctAnswer: 1,
      explanation: "StrictMode is a tool for highlighting potential problems in an application (like unsafe lifecycles or unexpected side effects)."
    },
    {
      id: 26,
      question: "Which method is used to convert a JSON string into a JS object?",
      options: ["JSON.stringify()", "JSON.parse()", "JSON.toObject()", "JSON.convert()"],
      correctAnswer: 1,
      explanation: "JSON.parse() parses a JSON string, constructing the JS value or object described by the string."
    },
    {
      id: 27,
      question: "What is the 'Event Loop' in JavaScript?",
      options: ["A loop for repeating UI events", "A mechanism that handles asynchronous callbacks", "A new type of for-loop", "A physical chip in the CPU"],
      correctAnswer: 1,
      explanation: "The Event Loop is what allows JS to perform non-blocking operations despite being single-threaded."
    },
    {
      id: 28,
      question: "Which HTML tag is used to define an unordered list?",
      options: ["<ol>", "<li>", "<ul>", "<list>"],
      correctAnswer: 2,
      explanation: "<ul> defines an unordered list, typically displayed with bullets."
    },
    {
      id: 29,
      question: "What is the purpose of the 'defer' attribute in a <script> tag?",
      options: ["To ignore the script", "To execute the script after the page has finished parsing", "To reload the script", "To hide the script"],
      correctAnswer: 1,
      explanation: "The 'defer' attribute tells the browser to download the script in parallel and only execute it after the DOM is fully built."
    },
    {
      id: 30,
      question: "Which React hook is used to access the context values?",
      options: ["useContext", "useProvider", "useConsumer", "useStore"],
      correctAnswer: 0,
      explanation: "useContext is used to consume values provided by a Context Provider component."
    },
    {
      id: 31,
      question: "In CSS, what does 'z-index' control?",
      options: ["Horizontal position", "Vertical position", "Stacking order", "Opacity"],
      correctAnswer: 2,
      explanation: "The z-index property specifies the stack order of an element (which element should be 'in front')."
    },
    {
      id: 32,
      question: "Which tool is commonly used to bundle modern JS applications?",
      options: ["Vite", "Word", "Slack", "Postman"],
      correctAnswer: 0,
      explanation: "Vite (and Webpack, Rollup) are popular tools for bundling and serving modern frontend applications."
    },
    {
      id: 33,
      question: "What is 'Semantic HTML'?",
      options: ["HTML with emojis", "HTML that uses tags to convey meaning, not just presentation", "HTML written in Spanish", "HTML with no CSS"],
      correctAnswer: 1,
      explanation: "Semantic HTML uses tags like <article>, <header>, and <nav> to describe the content's purpose to both browsers and search engines."
    },
    {
      id: 34,
      question: "Which JS array method checks if at least one element passes a test?",
      options: ["every()", "some()", "find()", "includes()"],
      correctAnswer: 1,
      explanation: "some() returns true if at least one element in the array passes the test implemented by the provided function."
    },
    {
      id: 35,
      question: "What does the 'display: none' property do?",
      options: ["Makes element transparent", "Changes element color", "Removes the element from the layout flow", "Moves element off-screen"],
      correctAnswer: 2,
      explanation: "display: none removes the element from the page layout, making it as if it never existed in the DOM tree for rendering."
    },
    {
      id: 36,
      question: "How do you define a constant variable in ES6?",
      options: ["var", "let", "const", "fixed"],
      correctAnswer: 2,
      explanation: "The 'const' keyword is used to declare variables whose values are intended to remain unchanged."
    },
    {
      id: 37,
      question: "What is a 'Promise' in JavaScript?",
      options: ["A commitment to finish work", "A placeholder for a future value", "A type of loop", "A way to speed up the internet"],
      correctAnswer: 1,
      explanation: "A Promise is an object representing the eventual completion or failure of an asynchronous operation."
    },
    {
      id: 38,
      question: "Which utility class in Tailwind is used to set the text color to red?",
      options: ["color-red", "font-red", "text-red-500", "paint-red"],
      correctAnswer: 2,
      explanation: "In Tailwind, 'text-red-500' is the standard utility for setting text color."
    },
    {
      id: 39,
      question: "What is the result of 'typeof []'?",
      options: ["'array'", "'list'", "'object'", "'undefined'"],
      correctAnswer: 2,
      explanation: "In JavaScript, arrays are technically specialized objects, so typeof [] returns 'object'."
    },
    {
      id: 40,
      question: "What is 'Shadow DOM'?",
      options: ["A dark mode for websites", "An encapsulated version of the DOM for web components", "A hidden database", "A virus in the browser"],
      correctAnswer: 1,
      explanation: "Shadow DOM allows a component to have its own 'shadow' tree that can't be accidentally accessed from the main document."
    },
    {
      id: 41,
      question: "Which React hook is used for creating a reference to a DOM node?",
      options: ["useNode", "useDom", "useRef", "useState"],
      correctAnswer: 2,
      explanation: "useRef is the standard way to create a reference that can be attached to a DOM element via the 'ref' attribute."
    },
    {
      id: 42,
      question: "What is 'Cross-Site Scripting' (XSS)?",
      options: ["A styling technique", "A vulnerability where malicious scripts are injected into web pages", "A way to link websites", "A type of database"],
      correctAnswer: 1,
      explanation: "XSS is a security vulnerability where an attacker injects client-side scripts into web pages viewed by other users."
    },
    {
      id: 43,
      question: "Which of the following creates a Grid container in CSS?",
      options: ["layout: grid", "display: grid", "grid-template: true", "container: grid"],
      correctAnswer: 1,
      explanation: "display: grid initializes the Grid layout on an element."
    },
    {
      id: 44,
      question: "What is 'Tree Shaking'?",
      options: ["Gardening for developers", "Removing unused code from the final bundle", "A way to organize files", "An optimization for image loading"],
      correctAnswer: 1,
      explanation: "Tree shaking is a term commonly used in the JS context for dead-code elimination during the build process."
    },
    {
      id: 45,
      question: "In React, what are 'Fragments' used for?",
      options: ["To break the app", "To group children without adding extra nodes to the DOM", "To create mini-components", "To speed up rendering"],
      correctAnswer: 1,
      explanation: "React Fragments (<> or <React.Fragment>) let you group a list of children without adding extra nodes to the DOM."
    },
    {
      id: 46,
      question: "What is 'hydration' in the context of SSR (Server-Side Rendering)?",
      options: ["Drinking water while coding", "Attaching event listeners to server-rendered HTML", "Downloading images", "Cleaning the cache"],
      correctAnswer: 1,
      explanation: "Hydration is the process of client-side JS 'picking up' where the server left off, making the static HTML interactive."
    },
    {
      id: 47,
      question: "Which JS method is used to add an element to the end of an array?",
      options: ["pop()", "push()", "shift()", "unshift()"],
      correctAnswer: 1,
      explanation: "push() adds one or more elements to the end of an array and returns the new length."
    },
    {
      id: 48,
      question: "What is 'Lighthouse' in the Chrome DevTools?",
      options: ["A literal light", "An automated tool for improving web page quality (performance, accessibility, SEO)", "A file manager", "A security scanner for passwords"],
      correctAnswer: 1,
      explanation: "Lighthouse is an open-source tool for auditing performance, accessibility, SEO, and more."
    },
    {
      id: 49,
      question: "What does 'SASS' stand for?",
      options: ["Secretly Awesome Style Sheets", "Syntactically Awesome Style Sheets", "Standard Advanced Style Sheets", "Simple Array Styling System"],
      correctAnswer: 1,
      explanation: "SASS is a preprocessor scripting language that is interpreted or compiled into CSS."
    },
    {
      id: 50,
      question: "Which React hook is used to memoize functions to prevent unnecessary re-renders of children?",
      options: ["useMemo", "useCallback", "useFunction", "useEffect"],
      correctAnswer: 1,
      explanation: "useCallback returns a memoized version of the callback that only changes if one of the dependencies has changed."
    }
  ]
};
