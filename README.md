# Q/A of React

## 1.What is JSX, and why is it used?

#### Answer:-

####  JSX is a syntax extension for JavaScript. It stands for JavaScript XML. It allows to write HTML like markup inside a JavaScript file. Using JSX makes the code easier to read and write, so it's much cleaner and easier to understand. In addition, it is easy to create interactive UI, change UI according to conditional rendering and do user interaction and  component reuse and nesting. As a result, it is optimized for performance.

## 2.What is the difference between State and Props?

#### Answer:-

#### In React, props are a way to pass data from a parent component to a child component. Props cannot be altered within the component since they are read only. Props can be used to create reusable components. Additionally, using props makes components much more flexible.
#### In React, state is a variable that holds data inside a component and automatically updates the UI when it changes. This is not like a normal JavaScript variable, because the UI does not update when a normal variable changes. React re-renders the component when it's state changes. In other words, state can be used to manage data and props can be used to send data.

## 3.What is the useState hook, and how does it work?

#### Answer:-

#### useState is a React Hook function that helps to add and manage state inside a component. It creates a local state variable inside the component. Previously, state could only be used in class components, but now useState allows to use state in functional components as well. Two items are returned by useState, a state variables that read the current state value and a function called setStateFunction that changes the state value. InitialValue, the states initial value is contained in useState. Whenever, the state is updating using setStateFunction, React re renders the components and displays the new value in the UI. It can also store information from previous render. 

    const [stateVariable, setStateFunction] = useState(initialValue);

## 4.How can you share state between components in React?

#### Answer:-

#### There are three ways to share state between components in React. State lifting up: the state needs to be shared between multiple child components is lifted to a common parent component. Props are then used to send it to the child component. Context API is used for medium projects. If state needs to be sent many levels down, then the React Context API can be used. In addition, state management libraries such as the Redux library can be used in large projects to manage state globally. 

## 5.How is event handling done in React?

#### Answer:-

#### React's event handling enables it to detect user actions and execute a function in response. In React, event names are camelCase. There are different ways to handle events in React. 
#### 1. Inline arrow function: It is better to use inline arrow functions for small events. 

#### ***For example:-*** 

    <button onClick={()=>handleClicked()}>Clicked Here</button>
    
#### 2. Write the event handler function separately: It is clean, readable and best practice in large projects.

#### ***For example:-***
 
    const handleClicked = () => {
        alert('Clicked here!!');
    }
    <button onClick={handleClicked}>Clicked Me</button>

#### 3. Event handler with parameters: To send parameters, an arrow function wrapper is used.

#### ***For example:-***

    const handleClicked = (text) => {
        alert('Clicked here!!');
    }
    <button onClick={()=>handleClicked('React')}>Clicked Me</button>




