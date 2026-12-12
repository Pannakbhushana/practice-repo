export interface Question {
  id: string;
  text: string;
  answer: string;
  isRevised: boolean;
  setId: string;
}

export interface QuestionSet {
  id: string;
  name: string;
  description: string;
}

export const DEFAULT_SETS: QuestionSet[] = [
  {
    id: "javascript",
    name: "JavaScript Core & Advanced",
    description: "Scope, closures, event loop, promises, prototypes, memory management, and asynchronous operations."
  },
  {
    id: "react",
    name: "React & Redux",
    description: "Hooks, reconciliation, state management, components lifecycle, virtual DOM, and Redux patterns."
  },
  {
    id: "typescript",
    name: "TypeScript",
    description: "Type system, interfaces, generics, narrowing, utility types, and typing React code."
  },
  {
    id: "nextjs",
    name: "Next.js",
    description: "CSR vs SSR vs SSG vs ISR, Server Components, Routing, Caching, and Hydration."
  },
  {
    id: "css",
    name: "CSS & Styling",
    description: "Box model, positioning, layout elements, pseudo-elements, and rendering pipeline."
  },
  {
    id: "web-networking",
    name: "Web APIs & Networking",
    description: "HTTP/HTTPS, CORS, Storage (Cookies, localStorage), Authentication, and browser execution."
  },
  {
    id: "performance",
    name: "Performance Optimization",
    description: "Core Web Vitals, bundle optimization, lazy loading, debouncing, and list virtualization."
  },
  {
    id: "scenarios",
    name: "Scenario-based & Practical",
    description: "Debugging unexpected re-renders, 10k table row rendering, debouncing search inputs, and RBAC."
  }
];

export const DEFAULT_QUESTIONS: Question[] = [
  {
    "id": "js-1",
    "text": "What is JavaScript Runtime Environment?",
    "answer": "A JavaScript runtime is an environment which provides all the necessary components in order to use and run a JavaScript program.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-2",
    "text": "What are the components of JavaScript Runtime?",
    "answer": "(i) JavaScript Engine\n(ii) Web API\n(iii) Callback Queue / Task Queue\n(iv) Microtask Queue",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-3",
    "text": "What is JavaScript Engine?",
    "answer": "A JavaScript Engine is simply a computer program which executes JavaScript code.\n\nThe heart of any JavaScript runtime is always a JavaScript engine; without a JavaScript engine, there is no JavaScript runtime and there is no JavaScript at all.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-4",
    "text": "Give some examples of JavaScript engines.",
    "answer": "(i) V8 – Used by Google\n(ii) SpiderMonkey – Mozilla\n(iii) JavaScriptCore",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-5",
    "text": "What are JavaScript components?",
    "answer": "(i) HEAP\n(ii) Call Stack\n(iii) Web API\n(iv) Callback Queue\n(v) Microtask Queue",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-6",
    "text": "What is HEAP?",
    "answer": "HEAP is an unstructured memory pool which stores all the objects that a JavaScript application needs.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-7",
    "text": "What is Call Stack?",
    "answer": "The call stack is where JavaScript code gets executed using something called an execution context.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-8",
    "text": "What is Web API?",
    "answer": "Web API provides extra functionalities to the JavaScript engine, which are not part of the JavaScript language itself (i.e., console.log()).",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-9",
    "text": "What is Callback Queue?",
    "answer": "Callback queue is a data structure that contains all the callback functions that are ready to be executed.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-10",
    "text": "What is Microtask Queue?",
    "answer": "Microtask queue stores special callback functions which have higher priority than the callback functions waiting inside the callback queue.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-11",
    "text": "What is JavaScript?",
    "answer": "JavaScript is a single-threaded, non-blocking, asynchronous, concurrent language.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-12",
    "text": "What is Event Loop?",
    "answer": "Event loop is a mechanism that allows JavaScript to manage and process tasks without blocking the main execution thread.\n\nThe event loop continuously checks for pending tasks in the callback queue, and when the call stack gets empty, it pushes the callback to the call stack to execute.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-13",
    "text": "What is the difference between Callback Queue and Microtask Queue?",
    "answer": "When we have asynchronous code in our program, that asynchronous JavaScript code is handed over to the Web API where it does its job, and the callback function attached to the asynchronous code gets registered and waits in the Web API. Once the job of the asynchronous JavaScript code is completed, the registered callback function is either passed to the callback queue or to the microtask queue.\n\nMost of the callback functions associated with asynchronous code have to wait for their execution in the callback queue. But there are some callback functions—for example, the callback function associated with a Promise—that wait for execution in the microtask queue.\n\nThe callback function in the microtask queue takes priority over the callback function in the callback queue. That means the callback function in the microtask queue gets executed first.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-14",
    "text": "What is Hoisting?",
    "answer": "Hoisting is a behavior in JavaScript where variable and function declarations are moved to the top of their containing scope during the compilation phase, before the code is executed.\n\nThis means that regardless of where variables and functions are declared in the code, they are treated as if they are declared at the beginning of their scope.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-15",
    "text": "What is Closure?",
    "answer": "A closure is a combination of a function and the environment in which it was created. It allows a function to access variables from its surrounding scope, even after the outer function has finished executing.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-16",
    "text": "What is var, let, and const? What is the difference between them?",
    "answer": "In JavaScript, var, let, and const are used to declare a variable.\n\n• var – var is globally-scoped (or function-scoped); a variable declared with var can be accessed outside the block.\n• let – let is block-scoped; a variable declared with the let keyword can only be accessed within a particular block.\n• const – A variable declared with const is also block-scoped, but it cannot be reassigned.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-17",
    "text": "What is call, apply, and bind?",
    "answer": "call, apply, and bind are methods that allow us to manipulate the 'this' context of a function and optionally pass arguments to it. They are commonly used to control the execution context of a function or to borrow methods from one object to use with another.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "react-1",
    "text": "What are Hooks?",
    "answer": "Hooks are functions which hook into React state and lifecycle features from function components. They allow us to use state and other React features without writing a class component.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-2",
    "text": "What is useEffect?",
    "answer": "The useEffect hook allows us to perform side effects in function components. It takes two parameters: a callback function that represents the side effect, and an optional dependency array that specifies the variables or values that the effect depends on.\n\nWhen the component renders, the callback function is executed after the rendering is committed to the screen.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-3",
    "text": "What is useRef?",
    "answer": "The useRef hook allows us to create a mutable reference that persists across component re-renders. It returns a mutable ref object with a current property.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-4",
    "text": "What is useState hook?",
    "answer": "The useState hook is used to add state to a functional component. It allows us to declare and manage state variables within a functional component.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-18",
    "text": "What is rest operator?",
    "answer": "The rest operator, denoted by three dots (...), is used to represent an indefinite number of arguments as an array. It allows us to gather remaining function arguments or elements into a single array.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-19",
    "text": "What is the spread operator?",
    "answer": "The spread operator, denoted by three dots (...), is used to expand an iterable such as an array or string into individual elements. It allows us to create a copy of an existing array, merge arrays or objects, pass multiple arguments to a function, and more.\n\ni.e.\nconst original = [1, 2, 3];\nconst copy = [...original];\nconsole.log(copy); // -> [1, 2, 3]",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-20",
    "text": "What is Memoization?",
    "answer": "Memoization is a technique used to optimize the performance of functions by caching the result of an expensive function call and returning the cached result when the same input occurs again. It is a form of caching that helps to avoid redundant computations.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-21",
    "text": "What is map?",
    "answer": "The map method creates a new array by calling a provided function on every element in the original array. It returns a new array containing the results of applying the provided function to each element of the original array.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-22",
    "text": "What is forEach?",
    "answer": "The forEach method simply iterates over every element of an array and executes a provided function for each element. It does not return anything.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-23",
    "text": "What is framework and library?",
    "answer": "• Library – A library is a collection of pre-written code that provides specific functionalities. The developer retains control and uses the library's functions as needed.\n\n• Framework – A framework is a comprehensive software structure that provides a set of rules and conventions. The framework calls the developer's code based on its structure, and the developer fills in the details within that structure.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "react-5",
    "text": "What is Redux?",
    "answer": "Redux is a predictable state management library for JavaScript applications, primarily used with frameworks like React. It provides a centralized and predictable way to manage state, making it easier to develop complex applications with consistent data flow.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-6",
    "text": "What are the principles in Redux?",
    "answer": "There are three principles of Redux:\n\n* First Principle – The global state of our application is stored as an object inside a single store.\n\n* Second Principle – We are not allowed to directly update the state object.\n• The only way to change the state is to emit an action.\n• To update the state of our application, we need to let Redux know about changes with an action.\n\n* Third Principle – The changes are made with pure reducers.\n• To specify how the state tree is transformed by an action, we write pure reducers.\n• A reducer takes two parameters, initial state and action, and returns a new state.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-24",
    "text": "What will be the output of [] === []?",
    "answer": "In JavaScript, the expression [] === [] compares two different array objects, and objects are compared by reference, not by value. Hence, the expression will evaluate to false.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-25",
    "text": "What are callback functions?",
    "answer": "A callback function is a function that is passed as an argument to another function and is intended to be invoked or called at a later point in time.\n\nThe callback function is used to provide a way for a function to execute code asynchronously or to handle the result of an asynchronous operation.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "react-7",
    "text": "What is JSX?",
    "answer": "JSX is an extension to the JavaScript syntax used in frameworks like React. It allows developers to write HTML-like code within JavaScript, combining the power of JavaScript and HTML together.\n\nJSX provides a concise and declarative way to describe the structure and composition of a user interface.\n\nIt looks similar to HTML, but is not exactly the same. JSX syntax is transformed into JavaScript function calls, which ultimately create and update the DOM elements.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-8",
    "text": "What is React?",
    "answer": "React is an open-source JavaScript library for building user interfaces in web applications. It enables developers to create reusable UI components that efficiently update and render based on changes in data or application state.\n\nReact's declarative approach and virtual DOM optimization make it a popular choice for building interactive and efficient web interfaces.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-9",
    "text": "What are the advantages of React?",
    "answer": "1. Reusability – We can create a small, reusable piece of UI and call the component again and again if necessary.\n2. Efficiency – React uses a clever method called the Virtual DOM to update only the part of our app that changes, which makes it faster.\n3. Declarative – We tell React what we want the UI to look like based on the data, and React takes care of updating the actual interface to match.\n4. One-way data flow – Data flows in one direction, which reduces unexpected bugs.\n5. Ecosystem – React has a rich ecosystem of tools and libraries that work well together.\n6. Search Engine Friendly – React can be used with server-side rendering to make our app more search-engine friendly and improve performance.\n7. Maintainability – Due to its modular structure and reusable components, React is easier to maintain.\n8. Flexibility – React plays well with other technologies and can be integrated into an existing project without much hassle.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-10",
    "text": "What is React Component Lifecycle?",
    "answer": "The React component lifecycle refers to the different stages a component goes through during its existence in the UI, which are:\n\n(i) Mounting – This phase occurs when a component is created and added to the DOM.\n(ii) Updating – When a component's state or props change, this phase occurs, where the UI gets updated.\n(iii) Unmounting phase – This phase occurs when a component is being removed from the DOM, used for cleaning up resources and subscriptions.\n(iv) Error Handling phase – This phase is related to handling errors in a component's child components.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-11",
    "text": "Can we update props easily?",
    "answer": "No! We cannot update props directly in a React component, and attempting to do so goes against the design principle of React.\n\nProps are meant to be read-only and provided by a parent component to its child components. This unidirectional flow of data ensures a clear and predictable data flow in the application.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-12",
    "text": "What is a pure component?",
    "answer": "In React, a pure component is a specific type of component that is designed to optimize performance by automatically implementing a shouldComponentUpdate() method that does a shallow comparison of props and state.\n\nThis shallow comparison checks whether the new props or state are different from the previous ones, and if they are not, it prevents unnecessary re-rendering.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-13",
    "text": "What is a controlled component and an uncontrolled component?",
    "answer": "A controlled component is one where React maintains and controls the state of the form element (input, radio). This means that the value of the form element is controlled by React's state and updated through props and state.\n\nAn uncontrolled component is one where the form element maintains its own state separate from React's state. React doesn't directly control the value of the element; instead, we interact with the DOM directly to access or modify its value.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "perf-1",
    "text": "What is lazy loading?",
    "answer": "Lazy loading is a technique used in web development to improve the performance and load time of a web page. When a web page loads, it typically loads all the resources at once. This can slow down the initial loading time, especially if there is a lot of content to load.\n\nLazy loading involves loading only the essential content initially, and deferring the loading of non-essential content until it is actually needed.",
    "isRevised": false,
    "setId": "performance"
  },
  {
    "id": "react-14",
    "text": "What is Higher-Order Component (HOC)?",
    "answer": "A Higher-Order Component is a design pattern in React that allows us to reuse component logic and enhance the functionality of components in a modular way. HOCs are often used for tasks like:\n(i) Code Reusability\n(ii) Props Manipulation\n(iii) State Management",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-15",
    "text": "What are optimization techniques in React?",
    "answer": "(i) Functional Components and Hooks – They are more efficient than class components and traditional lifecycle methods. They allow for better optimization of component rendering and state management.\n(ii) Memoization – It involves caching the result of expensive function calls so that they can be reused when the same input occurs again.\n(iii) Virtualization – Virtualization techniques, like using the react-virtualized library, can be applied to lists or large sets of data. This avoids rendering all elements at once and instead renders only the visible ones, improving performance.\n(iv) Code splitting – Code splitting involves splitting our JavaScript bundle into smaller chunks that can be loaded on demand. This can speed up the initial load time of our app.\n(v) Lazy loading\n(vi) Optimize Render Performance – Avoid expensive operations within render methods, like heavy computation or API requests. Instead, move those operations to lifecycle methods or useEffect.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-26",
    "text": "What is primitive and non-primitive data type?",
    "answer": "• Primitive Data Type – It is the most basic type of data in a programming language. They are usually built into the language itself and represent a simple value (i.e., Integer, Floating-point, Boolean, Byte).\n\n• Non-Primitive Data Type – Non-primitive data types, also known as reference data types, are more complex and are built using primitive data structures like collections of values, objects, and functions (i.e., array, string, object, function, class, etc.).",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-27",
    "text": "What is map?",
    "answer": "The map function is used to create a new array by applying a provided function to each element of an existing array.\n\nIt does not modify the original array; instead, it transforms its elements into new values. The resulting array has the same length as the original array.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-28",
    "text": "What is filter?",
    "answer": "The filter function is used to create a new array containing only the elements that satisfy a given condition.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-29",
    "text": "What is reduce?",
    "answer": "The reduce function is used to accumulate values from an array into a single value. It applies a callback function to each element in the array, taking an accumulated result and the current element as arguments, and produces a single value as the result.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-30",
    "text": "What is currying?",
    "answer": "Currying is a concept in computer science and functional programming where a function that takes multiple arguments is transformed into a series of functions that each take a single argument.\n\nIn other words, instead of passing all the arguments to a function at once, we pass them one by one to a sequence of functions, each of which returns another function until all the necessary arguments are provided and the final result is obtained.\n\nExample:\nfunction curriedAdd(a) {\n  return function(b) {\n    return (a + b);\n  }\n}\nconst add5 = curriedAdd(5);\nconst result = add5(3);",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-31",
    "text": "What is scope chain?",
    "answer": "When we create a function inside a function, the inner function has access to the variables of the outer function. This creates a chain of scope that the inner function can traverse to look for the variables and functions it needs.\n\nThis is known as scope chain, or lexical scope or closure chain.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-32",
    "text": "What is callback hell?",
    "answer": "Callback hell, also known as the \"pyramid of doom\", is a term used to describe a situation in asynchronous programming where nested callbacks become deeply nested and complex, making the code hard to read, understand, and maintain.\n\nThis often occurs when dealing with multiple asynchronous operations, especially when using callback-based APIs.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-33",
    "text": "What is Promise in JavaScript?",
    "answer": "A Promise is a built-in object that represents a value that might be available now, in the future, or never.\n\nPromises are a way to handle asynchronous operations, such as fetching data from a server or reading files, in a more organized and manageable manner. They help avoid deeply nested callback structures, often referred to as \"callback hell\".\n\nPromises have three states:\n(i) Pending: It is the initial state of a promise; it is neither fulfilled nor rejected.\n(ii) Fulfilled: This is a state where the operation completed successfully, and the promise has a resulting value.\n(iii) Rejected: This is a state where the operation failed, and the promise has a reason for the failure.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-34",
    "text": "What is Promise.all()?",
    "answer": "Promise.all() is a static method provided by the Promise object that allows us to work with an array of promises and wait for all of them to either fulfill or reject. It returns a new promise that is fulfilled with an array of values if all the input promises fulfill, or rejected with the reason of the first promise that rejected.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-35",
    "text": "What is Temporal Dead Zone (TDZ)?",
    "answer": "The Temporal Dead Zone refers to the period in which a variable exists but is not yet initialized with a value. This occurs specifically with variables declared using let and const keywords.\n\nDuring the Temporal Dead Zone, if we try to access the variable, we will encounter a runtime error.\n\nThe Temporal Dead Zone exists from the start of the current scope until the point where the variable is actually declared.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "css-1",
    "text": "What is Box Model?",
    "answer": "The Box Model is a fundamental concept in CSS that describes how elements in a web page are laid out and how their dimensions are calculated.",
    "isRevised": false,
    "setId": "css"
  },
  {
    "id": "css-2",
    "text": "What is positioning in CSS?",
    "answer": "Positioning in CSS refers to the process of determining the layout and placement of elements on a webpage. CSS provides a variety of positioning techniques that allow us to control the position of elements relative to their normal flow in the document.\n\nThere are several types of positioning in CSS:\n\n(i) Static positioning – This is the default positioning behavior for elements. Elements are laid out in the order they appear in the HTML and their position is determined by the document flow. Static positioning is not affected by properties like top, right, bottom, or left.\n\n(ii) Relative positioning – When an element is positioned relatively, it is moved from its normal position based on the values given for the top, right, bottom, or left properties. However, the element's original space is still reserved in the layout, and other elements are not affected by its movement.\n\n(iii) Absolute positioning – Absolute positioning removes an element from the normal flow of the document and positions it relative to its closest positioned ancestor. Absolute positioned elements are completely removed from the layout flow, and they don't leave a space behind. They are positioned using the top, right, bottom, and left properties.\n\n(iv) Fixed positioning – Fixed positioning is similar to absolute positioning, but the element is positioned relative to the browser window/viewport rather than any ancestor element. This means that even if the user scrolls the page, the fixed element remains in the same position on the screen. It is useful for creating things like a navigation bar that stays at the top of the page as we scroll.\n\n(v) Sticky positioning – It combines aspects of both relative and fixed positioning. An element with this positioning is initially positioned according to the normal flow of the document. However, as the user scrolls, the element becomes sticky and remains fixed in its position until a certain point is reached.",
    "isRevised": false,
    "setId": "css"
  },
  {
    "id": "css-3",
    "text": "What is pseudo-element in CSS?",
    "answer": "A pseudo-element in CSS is a virtual element that we can target and style using CSS rules, without needing to add extra HTML to our document.\n\nPseudo-elements allow us to create and style elements that don't exist in the actual HTML structure, but can enhance the design and layout of our web page.\n\nPseudo-elements are denoted by double colons (::) followed by a keyword representing the pseudo-element. Some of the common pseudo-elements are: ::before, ::after, ::first-letter, ::first-line.",
    "isRevised": false,
    "setId": "css"
  },
  {
    "id": "js-36",
    "text": "What is shallow copy and deep copy?",
    "answer": "• Shallow Copy – Creates a new object or array and copies the top-level structure and values from the original object or array. However, if the original object contains nested objects or arrays, the references to those nested objects are copied, not the actual objects themselves. This means that changes made to the nested objects in the copied object will also affect the original object and vice versa.\n\n• Deep Copy – Creates a completely new object or array along with new copies of all the nested objects and arrays within the original object or array. This ensures that changes made to the nested objects within the copied object will not affect the original object and vice versa.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "react-16",
    "text": "What is the difference between state and props?",
    "answer": "• State – State is a mechanism for managing internal, mutable data within a component. Each component can have its own state, and when state changes, React automatically re-renders the component to reflect those changes in the UI.\n\nKey points:\n- State is defined and managed within a component using the useState hook.\n- State is mutable and can be changed using setState.\n- State should only be used for data that can change over time and affects the component's rendering.\n- When the state of a component changes, React re-renders the component and its children with the updated state values.\n\n• Props – Props are data that is passed from a parent component to a child component. They are read-only data and cannot be modified by the child component.\n\nKey points:\n- Props are set by the parent component and are passed down to its child component.\n- Props are immutable; they cannot be changed directly by the child component.\n- Props can be any type of data, including primitive values or complex data structures.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-37",
    "text": "What is Heap Memory?",
    "answer": "The heap is a region of memory used for dynamic memory allocation. It is where objects are created during runtime, such as when we use the new keyword to instantiate an object. The heap memory is managed by the language runtime's memory management system, which automatically handles memory allocation and deallocation.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "react-17",
    "text": "What is the difference between React and Redux?",
    "answer": "React and Redux are different in many ways:\n\n1. In terms of Purpose:\n• React – React is a JavaScript library for building user interfaces. It provides a component-based architecture that allows us to create reusable UI components and efficiently manage the rendering of those components as the application state changes.\n• Redux – Redux is a JavaScript library for managing the state of an application. It provides a predictable state container that helps manage complex state changes and interactions between different parts of an application.\n\n2. In terms of State Management:\n• React – React has its own built-in state management system. Each component can have its own local state, which represents data that can change over time and triggers re-rendering when updated.\n• Redux – Redux centralizes the state of an application into a single \"store\". All components can access the store and subscribe to changes in the state. State changes are managed through actions and reducers, making it easier to track and control state changes in a large application.\n\n3. In terms of Data Flow:\n• React – React follows a unidirectional data flow: from parent component to child components via props. Child components can request state changes by invoking callbacks passed down as props.\n• Redux – Redux enforces a strict unidirectional data flow. Actions are dispatched to the store, which triggers reducers to update the state. Components can connect to the store to receive updates when the state changes.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-18",
    "text": "What is the difference between Redux and Context API?",
    "answer": "(i) Redux is a powerful and comprehensive state management library suitable for managing complex state in large applications. It provides a clear structure for managing state using actions, reducers, and a central store.\nContext API is a part of React and provides a way to share state across components in a simpler manner, though it might become less manageable in large applications with more complex state interactions.\n\n(ii) Redux has a rich ecosystem of middleware that allows us to intercept actions and add additional functionality, such as asynchronous operations, logging, and more. This makes it highly extensible.\nContext API is simpler in terms of middleware; while we can implement middleware-like behavior using context providers, it's not as extensible as Redux middleware.\n\n(iii) Redux has a certain level of boilerplate code, as we need to define actions, reducers, and possibly middleware. This can lead to a steeper learning curve, but it offers clear patterns for managing state.\nContext API is built into React, so there is less external setup required.\n\n(iv) Being a standalone library, Redux adds an additional package to our application, whereas Context API doesn't add any extra bundle size to our application.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-38",
    "text": "Explain Async/Await.",
    "answer": "Async and Await are two features introduced in JavaScript to work with asynchronous code in a more readable and structured manner. They provide a way to simplify working with promises, making asynchronous programming feel more like writing synchronous code.\n\n• The async keyword is used to declare a function as asynchronous. An async function always returns a promise, which resolves to the value returned by the function or rejects with an error thrown inside the function.\n\n• The await keyword can only be used inside an async function. It pauses the execution of the function until the promise is resolved or rejected. It allows us to work with promises in a more synchronous-like style.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-39",
    "text": "Explain OOP concepts.",
    "answer": "OOP stands for Object-Oriented Programming. The main purpose of OOP is to deal with real-world entities using a programming language.\n\nThere are four core concepts in OOP: Encapsulation, Abstraction, Inheritance, and Polymorphism, often referred to as the four pillars of OOP.\n\n• Inheritance – When we construct a new class from an existing class, the new class can access all the features and properties from the existing class. This behavior is called inheritance.\n\n• Abstraction – It is a process of hiding the implementation details from the user; only the highlighted set of services is provided to the user.\n\n• Polymorphism – It is a behavior in OOP where the same object behaves differently. It allows us to write code that can work with objects of various types in a unified way.\n\n• Encapsulation – Encapsulation is a mechanism through which we can wrap the data members and member methods of a class into a single unit.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "react-19",
    "text": "What is mounting a component in React?",
    "answer": "In React, \"mounting\" refers to the process of creating a new instance of a component and adding it to the DOM. It is one of the lifecycle phases that a React component goes through.\n\nThere are several methods associated with the mounting phase that allow us to perform actions at different points during this process.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-20",
    "text": "What is unmounting a component in React?",
    "answer": "The process of unmounting a component in React refers to the removal of a component from the DOM, effectively destroying its instance and cleaning up any resources it might have acquired during its lifecycle.\n\nWhen a component is unmounted, React calls a special method called componentWillUnmount just before the component is removed from the DOM. This is the ideal place to perform any necessary cleanup, like canceling network requests. By doing so, we prevent potential memory leaks or unexpected behavior.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "web-1",
    "text": "What is Local Storage?",
    "answer": "Local storage is a web storage API that allows us to store key-value pairs locally in a user's web browser. It provides a simple way to store persistent data that can be accessed across different browser sessions and even after the user closes the browser.",
    "isRevised": false,
    "setId": "web-networking"
  },
  {
    "id": "web-2",
    "text": "What is Session Storage?",
    "answer": "Session storage is another web storage API, similar to local storage, but the data stored in session storage has a different scope and lifetime.\n\nData stored in session storage is only available for the duration of the current browser session. If the user closes the browser or navigates away from the current page, the data stored in session storage will be cleared, and each tab or window has its own isolated session storage. Data stored in one tab or window is not accessible from others.",
    "isRevised": false,
    "setId": "web-networking"
  },
  {
    "id": "react-21",
    "text": "What is lifecycle method in React?",
    "answer": "In React, lifecycle methods are special methods that are part of a class-based component's lifecycle and allow us to hook into various stages of a component's existence. They enable us to perform tasks at specific points in a component's lifecycle, such as when it is created, updated, or destroyed.\n\nThese methods provide opportunities to initialize state, perform side effects, and manage resources associated with a component.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-22",
    "text": "What is useMemo?",
    "answer": "The useMemo hook is a built-in React hook used to memoize the result of a component computation and cache it.\n\nMemoization is an optimization technique that can help improve the performance of our React components by preventing unnecessary recalculation of expensive operations.\n\nThe basic idea behind useMemo is to compute a value and store it so that the computation is only re-executed when one or more of its dependencies change.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-23",
    "text": "What is useCallback hook?",
    "answer": "The useCallback hook is a built-in React hook that is used to memoize a function.\n\nIt is particularly useful when we need to prevent unnecessary re-renders of child components that receive functions as props, which can be the case in certain scenarios.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-24",
    "text": "What is props drilling in React?",
    "answer": "Props drilling in React refers to the process of passing data from a parent component to deeply nested child components through intermediary child components.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-25",
    "text": "What are classes or class components?",
    "answer": "In React, \"classes\" typically refers to class-based components, which are a way to define and create React components using JavaScript ES6 classes. Class-based components were the primary way of creating React components until Hooks were introduced in React 16.8, while class-based components are still supported in React.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-26",
    "text": "How to manage state in React?",
    "answer": "In functional components, we can manage state by using built-in hooks provided by React, like the useState hook and useEffect hook.\n\nThrough the useState hook, we can initialize the state, and through useEffect, we can handle side effects.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-27",
    "text": "Why use Redux?",
    "answer": "Redux is a state management library for JavaScript and is often used in React applications, though it can be used with other JavaScript frameworks as well.\n\nThere are many reasons why we can choose to use Redux:\n(i) Centralized State Management – Redux centralizes the state of our application into a single store, which allows us to access the state from anywhere in our application.\n(ii) Predictable state updates – In Redux, state updates are done through pure functions called reducers. These reducers take the current state and an action as input and return a new state.\n(iii) Scalability – Redux works well for both small and large applications. As our application grows, Redux scales with it.\n(iv) Middleware support – Redux has a middleware system that allows us to add custom logic between the dispatch of an action and the moment it reaches the reducer. This is useful for handling asynchronous operations.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-28",
    "text": "Class component vs. Functional component",
    "answer": "In React, there are two primary ways to create components: class components and functional components. Both serve the same fundamental purpose of representing UI elements, but they have different syntax, capabilities, and best use-cases:\n\n• Class components are defined using JavaScript classes. They use a render method to return JSX that makes up the component UI. Whereas functional components are defined as JavaScript functions that take props as input and return JSX.\n\n• Class components can manage state using this.state and update it with this.setState(). They can also use lifecycle methods like componentDidUpdate, componentDidMount, etc., to manage side effects and control component behavior. Functional components can manage state using the useState hook, which allows us to add state management to functional components without the need for classes.\n\n• Class components have access to lifecycle methods such as componentDidMount, componentDidUpdate, and componentWillUnmount, which can be used for tasks like data fetching, animation, and cleanup. Functional components can replicate the behavior of class component lifecycle methods using the useEffect hook.\n\n• Functional components are often considered more concise and easier to read than class components.\n\n• Functional components can make use of custom hooks, making it easier to share and reuse logic across different components.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-29",
    "text": "What is react-router-dom?",
    "answer": "react-router-dom is a popular package in the React ecosystem that provides a set of routing components and utilities for building single-page applications with client-side navigation. It is commonly used to define different routes.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-30",
    "text": "Is it possible to create custom hooks in React? How?",
    "answer": "Yes, it is possible to create custom hooks in React, and doing so is a powerful way to encapsulate and reuse logic across multiple components.\n\nCustom hooks are regular JavaScript functions that use built-in hooks or other custom hooks to provide a specific piece of functionality.\n\nIn order to create a custom hook in React:\n• First, we create a JavaScript function that encapsulates the desired functionality. The function name should begin with the prefix \"use\" to indicate that it is a custom hook.\n• Inside our custom hook function, we can use any of the existing React hooks or other custom hooks needed; we can also use regular JavaScript logic and functions.\n• Typically, custom hooks return values or functions that can be used by the components that use the hook.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-31",
    "text": "What is middleware in Redux?",
    "answer": "In Redux, middleware is a mechanism that allows us to intercept and handle actions as they are dispatched before they reach the reducers. Middleware provides a way to add custom logic and behavior to our Redux application, such as logging, making API calls, routing, or modifying actions. It enhances Redux's capabilities and can help us manage side effects in a controlled and reusable manner.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-40",
    "text": "Why is JavaScript considered a single-threaded language?",
    "answer": "JavaScript is considered a single-threaded language because it has a single main thread of execution, which means it processes one operation at a time in a single sequence. This single-threaded nature is deeply rooted in JavaScript's history and design principles.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-41",
    "text": "What are collections?",
    "answer": "In programming, a \"collection\" generally refers to a data structure that stores and manages a group of items or elements. Collections are used to organize, store, and manipulate data efficiently (i.e., Array, Stack, Queue, Trees).",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "react-32",
    "text": "What is React Fiber or Fiber?",
    "answer": "React Fiber is a major reimplementation of the algorithm and architecture of the React library for building user interfaces. It was introduced in React version 16 to address performance and concurrency challenges, making it more efficient and capable of handling complex user interfaces and animations.\n\nFiber introduced the ability to prioritize different types of work. React can now differentiate between high-priority updates and low-priority updates to provide a smoother user experience.\n\nFiber introduces the concept of incremental rendering. Instead of trying to complete the entire reconciliation process in a single tick, it breaks the work into smaller units and works on them progressively over multiple animation frames.\n\nFiber enables time-slicing, allowing React to interrupt and resume rendering work based on the available time in a frame. This ensures that updates do not block the main thread for too long, preventing UI freezes.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-42",
    "text": "What is EventEmitter?",
    "answer": "An EventEmitter is a concept often associated with event-driven programming and is frequently used in many programming languages and frameworks. It serves as a mechanism for handling and responding to events or signals within a software system. In Node.js, for example, the EventEmitter is a built-in class that provides an implementation of the observer pattern, allowing us to create, emit, and listen for custom events.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "css-4",
    "text": "Difference between Block Element and Inline Element",
    "answer": "In HTML and CSS, elements are categorized into two main types: block-level elements and inline-level elements. These categories determine how elements behave in terms of layout and their interaction with other elements on a web page.\n\nFor example, block elements take up the full available width of their parent container by default and stack vertically on top of each other, whereas an inline element does not take full width.\n\nBlock-level elements typically start on a new line, pushing any content following them to a new line, whereas inline elements do not start on a new line.\n\n• Block elements – h1, h2, p, div\n• Inline elements – img, span, input, textarea",
    "isRevised": false,
    "setId": "css"
  },
  {
    "id": "react-33",
    "text": "What is Ref in React?",
    "answer": "In React, a ref is a special attribute that can be used to create a reference to a DOM element or to a React component instance. Refs are primarily used to access and interact with the DOM or with the internal state and methods of a React component. They provide a way to escape the typical React data flow and directly interact with specific elements or components when necessary.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-34",
    "text": "What are the lifecycle methods of React functional components?",
    "answer": "In React, functional components can manage their lifecycle and side effects using hooks, for example:\n\n(i) useState – This hook is used for managing state within a functional component. It is equivalent to this.state and this.setState() used in class components.\n(ii) useEffect – This hook allows us to perform side effects in our functional component. It replaces the componentDidMount, componentDidUpdate, and componentWillUnmount lifecycle methods in class components.\n(iii) useContext – This hook allows us to access the Context API in our functional components, similar to how this.context works in class components.\n(iv) useReducer – This hook is an alternative to useState for managing complex state logic. It is similar to using a reducer with this.setState in class components.\n(v) useRef – This hook allows us to create and access a ref in functional components, which can be used for accessing DOM elements and more.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "web-3",
    "text": "What is DNS?",
    "answer": "DNS, which stands for \"Domain Name System\", is a fundamental technology used on the internet to translate human-readable domain names into IP addresses. It acts as a directory service for the internet, enabling users to access websites and other online services using easy-to-remember domain names, such as www.example.com, instead of numeric IP addresses like 192.0.2.1.",
    "isRevised": false,
    "setId": "web-networking"
  },
  {
    "id": "web-4",
    "text": "Explain client-server architecture.",
    "answer": "Client-server architecture is a common architectural pattern in computing that defines how applications and services are structured and interact with each other within a distributed networked environment. In this architecture, two primary components exist: clients and servers. Each component has specific responsibilities and communicates with the other to achieve a particular task or service.\n\n• Client – The client is a software application or device that requests services, resources, or data from a server. It has responsibilities like:\n- Initiate communication\n- User interface\n- Data processing\n- Display result\n\n• Server – The server is a software application that listens for incoming requests from clients and provides the requested services or resources. It has responsibilities like:\n- Listen to requests\n- Process requests\n- Data storage\n- Security and access control\n- Scalability and load balancing",
    "isRevised": false,
    "setId": "web-networking"
  },
  {
    "id": "react-35",
    "text": "What is Virtual DOM?",
    "answer": "The Virtual DOM is a lightweight JavaScript representation of the real DOM. It exists to make UI updates faster.\n\nWhen state changes in a React component, React updates the Virtual DOM first, then compares it with the previous version using a diffing algorithm. Only the parts that actually changed are updated in the real DOM. This reduces the number of costly direct DOM manipulations and improves performance.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "perf-2",
    "text": "What is Throttling in programming?",
    "answer": "Throttling means limiting how often a function or operation can run within a given time period.\n\n• If the function is called many times, throttling ensures it only executes at most once per X milliseconds.\n• It is useful to prevent performance issues, API overload, or server abuse.\n\nUses: scroll event, mouse move, API rate limit.",
    "isRevised": false,
    "setId": "performance"
  },
  {
    "id": "perf-3",
    "text": "What is Debouncing?",
    "answer": "Debouncing is a programming technique that makes sure a function is not called too frequently. Instead, the function runs only after a certain amount of time has passed since the last call.\n\nUses: search box, button clicks (rapid clicking).",
    "isRevised": false,
    "setId": "performance"
  },
  {
    "id": "perf-4",
    "text": "Debouncing vs Throttling",
    "answer": "• Debouncing:\n- Waits until the user stops triggering the event, then runs the function.\n- Runs after the last event.\n\n• Throttling:\n- Ensures the function runs at most once in a fixed interval, no matter how many times the event fires.\n- Runs continuously at intervals while events are firing.",
    "isRevised": false,
    "setId": "performance"
  },
  {
    "id": "web-5",
    "text": "What is CORS?",
    "answer": "CORS (Cross-Origin Resource Sharing) is a security mechanism built into web browsers that controls how resources (like APIs, fonts, images) can be requested from a different domain than the one that the page was loaded from.\n\nBrowsers block cross-origin requests by default for security purposes (to prevent malicious sites from stealing our data).",
    "isRevised": false,
    "setId": "web-networking"
  },
  {
    "id": "web-6",
    "text": "What is DOM?",
    "answer": "DOM, or Document Object Model, is a tree-like structure representation of an HTML document where every element, attribute, and text is a node. The browser creates this structure, and JavaScript can use it to read, update, add, or remove elements dynamically.",
    "isRevised": false,
    "setId": "web-networking"
  },
  {
    "id": "react-36",
    "text": "What is a Component?",
    "answer": "A component in React is a reusable, independent piece of UI that can be treated as a function or class. Each component represents part of the user interface, can have its own logic, styling, and state, and can be reused across the application.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-37",
    "text": "How can you set up a React application?",
    "answer": "There are mainly two common ways to set up a React application:\n1) Using Create React App, which is the simpler/traditional way:\nnpx create-react-app my-app\n\n2) Using Vite, which is faster and a more modern alternative:\nnpm create vite@latest my-app",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-38",
    "text": "What is Redux?",
    "answer": "Redux is a state management library for JavaScript applications. It provides a single centralized store that holds the entire application's state, and uses actions and reducers to update the state in a predictable way. This makes state easier to manage, debug, and share across components.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-39",
    "text": "What is Context API?",
    "answer": "The Context API is a built-in feature in React that allows us to share data across the component tree without having to pass props down manually at every level. It helps to avoid \"prop drilling\" and is useful for global data like theme, authentication, and user preferences.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "react-40",
    "text": "Difference between Context API and Prop Drilling",
    "answer": "In prop drilling, we pass the data from a parent component to nested child components, so we even have to pass this data to components that actually don't need this data in order to reach the deep-level component where it is needed.\n\nBut in Context API, it stores the data globally, and we can directly access this data without passing it to unneeded components and avoid prop drilling.",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-43",
    "text": "What is Promise.all?",
    "answer": "Promise.all is a method in JavaScript that takes an array of promises and returns a single promise. It resolves when all the promises are fulfilled, or it rejects immediately if any one of them fails.\n\nPromise.all([Promise1, Promise2, Promise3])\n  .then((result) => console.log(result))\n  .catch((error) => console.log(error));\n\nUse case: It is used for fetching multiple data from multiple APIs at the same time.\n\nPromise.all([fetch('/user'), fetch('/post'), fetch('/comment')])\n  .then(async ([userRes, postRes, comRes]) => {\n    const user = await userRes.json();\n  })\n  .catch((err) => console.log(err));",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-44",
    "text": "What is Promise.race?",
    "answer": "Promise.race is a method in JavaScript that takes an array of promises. It returns the result of the first promise that settles (success or failure) and ignores the rest.\n\nUse case: We use this when we have multiple sources of the same data, and we just pick the fastest one.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-45",
    "text": "What are Asynchronous Operations?",
    "answer": "Asynchronous operations are tasks that don't block the main thread. Instead of waiting for the task to complete, JavaScript continues executing other code and handles the result when it is ready.\n\nAsynchronous operations allow JavaScript to start a task, move on, and come back when the task is done.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-46",
    "text": "What is async, await, try-catch?",
    "answer": "• async – The async keyword is used to declare a function as asynchronous. An async function always returns a promise.\n\n• await – await can only be used inside an async function. It pauses the function execution until the promise is resolved or rejected.\n\n• try-catch – Used for error handling. If code in the try block fails, the error is caught in the catch block. With async/await, it helps handle rejected promises cleanly.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-47",
    "text": "Do var, let, and const get hoisted?",
    "answer": "Yes, all are hoisted. The difference is:\n• var -> It is hoisted and initialized with undefined.\n• let & const -> Are hoisted too, but live in the Temporal Dead Zone, so accessing them before declaration throws an error.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-48",
    "text": "What is TDZ?",
    "answer": "Temporal Dead Zone is the time between when a variable is hoisted and when it is actually declared in code.\n\nDuring this time, if we try to access the variable, we will get a ReferenceError.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "web-7",
    "text": "Difference between Local Storage and Cookies",
    "answer": "Both store data in the browser, but they differ in purpose and behavior.\n\n• Local storage is client-side only. Data stays in the browser and is not automatically sent to the server. It is used for storing large data like user preferences or cached data and persists even after the browser is closed. Size: 4–5 MB.\n\n• Cookies, on the other hand, are sent with every HTTP request to the server, making them suitable for storing authentication tokens or session information. They have a smaller size limit and can have an expiry date. Size: 4 KB.",
    "isRevised": false,
    "setId": "web-networking"
  },
  {
    "id": "js-49",
    "text": "What are Asynchronous operations?",
    "answer": "Asynchronous operations are tasks that run in the background without blocking the main program flow. For example, when making an API call, the program doesn't wait for the response; it continues executing other code, and once the data is received, a callback, promise, or async/await handles the result.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-50",
    "text": "What is memory leakage?",
    "answer": "A memory leak is a situation where allocated memory is not properly released, even after it is no longer required.\n\nIn JavaScript, the garbage collector automatically frees memory for unreferenced objects. However, if something is still referenced (even unintentionally), it prevents cleanup—that's a memory leak.\n\nCommon causes in JavaScript:\n• Global variables that never get cleared\n• Unremoved event listeners\n• Forgotten timers or intervals (setInterval, setTimeout)\n• Detached DOM elements still referenced in JS\n\nReal-world example:\nIn a React app, if you add event listeners inside a component and forget to remove them in the useEffect cleanup, it can cause a memory leak because those listeners stay even after the component unmounts.\n\nHow to avoid memory leaks:\nEnsure proper cleanup of event listeners, intervals, and subscriptions in the useEffect cleanup function, and avoid unnecessary global variables or data stored in closures.\n\nExample of cleanup in React useEffect:\nuseEffect(() => {\n  const handleScroll = () => {};\n  window.addEventListener(\"scroll\", handleScroll);\n\n  // cleanup function\n  return () => {\n    window.removeEventListener(\"scroll\", handleScroll);\n    console.log(\"listener removed\");\n  };\n}, []);",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-51",
    "text": "How would you debug a memory leak?",
    "answer": "One way of debugging a memory leak is by using DevTools:\n1) Open DevTools -> Memory Tab\n2) Choose \"Heap snapshot\"\n3) Take one snapshot, then interact with the application, and then take another snapshot.\n4) Compare them to see what objects are still there even after unmounting a component.\n\nIf you see a component instance still retained in memory after navigating away, you know it is not being garbage collected, so you can go to the code and fix it.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-52",
    "text": "What is a data structure?",
    "answer": "A data structure is a structured format for storing and organizing data so operations like search, insert, delete, and update can be performed efficiently.\n\nSome examples of data structures are: arrays, objects, linked lists, stacks, queues, trees, graphs, and hash tables.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-53",
    "text": "What is a data type?",
    "answer": "A data type is a classification that tells the compiler or interpreter what kind of value a variable holds and what operations are allowed on that value. For example, we cannot perform mathematical operations on strings or booleans, but we can perform them on numbers.\n\n• Primitive Data Type – Simple and immutable, and stores a single value. Example: number, string, boolean, null, undefined.\n\n• Non-Primitive Data Type – Complex, mutable, and holds multiple values. Example: object, array, function.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "react-41",
    "text": "What is React.memo?",
    "answer": "React.memo is a higher-order component used to prevent unnecessary re-renders of a component. It memoizes the entire rendered output of a component and re-renders it only if its props change.\n\nfunction MyFunction(props) {\n  return <div>{props.value}</div>;\n}\nexport default React.memo(MyFunction);",
    "isRevised": false,
    "setId": "react"
  },
  {
    "id": "js-54",
    "text": "Difference between '==' and '==='?",
    "answer": "'==' is loose equality, whereas '===' is strict equality.\n\n• '==' compares values after JavaScript automatically converts types if they are different (implicit type conversion before comparison).\n  5 == \"5\" -> 5 == Number(\"5\") -> 5 == 5 -> true\n  If we compare 5 == \"rahul\", Number(\"rahul\") is NaN -> 5 == NaN -> false.\n\n• '===' does not convert the type; it strictly compares both value and type.\n\nExamples:\n1) null == undefined -> true (special case hardcoded in JS)\n   null === undefined -> false\n2) NaN == NaN -> false\n   NaN === NaN -> false\n3) \"\" == 0 -> true\n   \"\" === 0 -> false\n4) \" \" == false -> true\n   \" \" === false -> false\n5) [] == \"\" -> true\n   [] === \"\" -> false",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-55",
    "text": "What is Deep Copy and Shallow Copy?",
    "answer": "• Shallow Copy – Duplicates only the top-level structure; nested objects or arrays are copied by reference, not by value. In other words, a shallow copy shares nested objects or arrays with the original.\n\n• Deep Copy – Completely duplicates the data along with its nested data. Deep copied data becomes independent.\n\nExample:\nconst original = { name: \"Rahul\", address: { city: \"Rewa\" } };\nconst shallow = { ...original };\nconst deep = structuredClone(original); // built-in JS API performs true deep copy\n\nshallow.address.city = \"Gomti\";\ndeep.address.city = \"Pune\";\nconsole.log(original.address.city); // \"Gomti\"",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "css-5",
    "text": "Difference between pseudo-class and pseudo-element?",
    "answer": "• A pseudo-class styles an element based on its state or condition (e.g., :hover).\n\n• A pseudo-element styles a virtual HTML element that we can target and style without extra HTML (e.g., ::before, ::after, ::first-line, ::first-letter).",
    "isRevised": false,
    "setId": "css"
  },
  {
    "id": "js-56",
    "text": "Call, Apply, and Bind execution",
    "answer": "• call:\nlet name = { firstName: \"Rahul\", lastName: \"Mishra\" };\nlet name2 = { firstName: \"Sachin\", lastName: \"Tendulkar\" };\n\nconst printFullName = function (hometown, state) {\n  console.log(this.firstName + \" \" + this.lastName + \" \" + hometown + \" \" + state);\n};\n\nprintFullName.call(name2, \"Mumbai\", \"Maharashtra\");\n\n• apply – The only difference between call and apply is how we pass arguments (as an array):\nprintFullName.apply(name2, [\"Mumbai\", \"Maharashtra\"]);\n\n• bind – Binds the method with the object we pass and returns a function that we can call at a later point in time:\nlet printMyName = printFullName.bind(name2, \"Mumbai\", \"Maharashtra\");\nprintMyName(); // Sachin Tendulkar Mumbai Maharashtra",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-57",
    "text": "What is a constructor function in JavaScript?",
    "answer": "In JavaScript, a constructor function is a special type of function used to create objects.\n\nfunction Person(first, last) {\n  this.firstName = first;\n  this.lastName = last;\n}\nconst person1 = new Person(\"Elon\", \"Musk\");\nconst person2 = new Person(\"Bill\", \"Gates\");\n\nKey points:\n• Follows PascalCase naming convention.\n• Used with the new keyword.\n• 'this' refers to the new object.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-58",
    "text": "What does the new keyword do internally?",
    "answer": "1) Creates a new empty object.\n2) Sets 'this' to point to the object.\n3) Links the object to the constructor's prototype.\n4) Returns the object.",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-59",
    "text": "What happens if you call a constructor without the 'new' keyword?",
    "answer": "'this' will point to window (or undefined in strict mode).\n\nBest practice to enforce 'new':\nfunction Test() {\n  if (!(this instanceof Test)) return new Test();\n}",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-60",
    "text": "What is prototype?",
    "answer": "In JavaScript, every function automatically gets a prototype object, and this object is used for inheritance and shared behavior between all instances created by that function when used as a constructor.\n\nInstead of copying the same function into every object, JavaScript stores it once in the prototype and all objects reference it.\n\nWithout prototype (wastes memory):\nfunction Person(name) {\n  this.name = name;\n  this.sayHello = function () {\n    console.log(this.name + \" says Hello\");\n  };\n}\n\nWith prototype:\nfunction Person(name) {\n  this.name = name;\n}\nPerson.prototype.sayHello = function () {\n  console.log(\"Hello \" + this.name);\n};\nconst p1 = new Person(\"Rahul\");\nconst p2 = new Person(\"Suraj\");\np1.sayHello(); // Hello Rahul\np2.sayHello(); // Hello Suraj",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "js-61",
    "text": "Can a constructor function return a value?",
    "answer": "Yes, returning an object replaces the instance.\n\nfunction A() {\n  this.x = 10;\n  return { y: 20 };\n}\nlet res = new A();\nconsole.log(res); // { y: 20 }",
    "isRevised": false,
    "setId": "javascript"
  },
  {
    "id": "perf-5",
    "text": "What is caching?",
    "answer": "Caching is the process of storing frequently used resources like images, HTML, or API responses in the browser so that repeated requests can be served faster and with reduced load on the server.",
    "isRevised": false,
    "setId": "performance"
  },
  {
    "id": "web-8",
    "text": "What is the difference between cache and localStorage?",
    "answer": "Browser cache stores network resources like images and JavaScript files to improve performance, and it is controlled by HTTP headers, whereas localStorage is a client-side key-value storage mechanism used to store application data manually, such as user preferences, and it persists until explicitly cleared.",
    "isRevised": false,
    "setId": "web-networking"
  }
];
