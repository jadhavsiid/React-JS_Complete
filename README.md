# React Notes

**What is React and why to learn it ??**

- React is an library of JavaScript.
- An library is a collection of ready-made code that you call whenever you need it, so you don't have to write everything by yourself.
- Using React developing and managing complex front end becomes easy.

---

**How does React Work ?**

- **React creates a Virtual DOM in memory -** Instead of manipulating browser's DOM directly, react creates a virtual DOM in memory, where it does all necessary manipulating, before making changes in the browser DOM.

- **React only changes what needs to be changed-** React finds out what changes have been made, and changes only what needs to be changed.

---

**Topics to learn**

- Core of React (state or UI manipulation, JSX).
- Component Reusability.
- Reusability of component (Props).
- How to propagate change (Hooks).

---

**Additional Topic to learn**

- Router (React by default don't have router).
- State Management (Redux, Redux Toolkit, Context API)

---

**Getting Started with creating React app using Vite**

- Run the following command inside your terminal

      npm create vite@latest

- Next give your project name **(No CAPS)**

- Then select a framework as - **React**

- Then select a variant as - **JavaScript (for starters)** / **TypeScript (for amateur)**

- Then in Which linter to use ? - select **ESLint**

- Then will ask whether to add Vite Devtools **(Extra Debugging tool for the build process )** select - **No**

- Select **Yes** for install with npm and start now.

Your React app will be succesfully ready !!!

---

**Understanding files and folder structure**

1. `node_modules/` - All installed packages (React, Vite, ESLint etc.). Don't edit or commit it; npm install recreates it.

2. `public/` - Static files served as they are, such as the favicon and icons.

3. `src/` - (where you write your code)
   - `main.jsx` : entry point that renders App into the page.
   - `App.jsx` : your main component.
   - `App.css `: styles for App.
   - `index.css` : global styles.
   - `assets/` : images and other files you import into components.

4. **Root files**
   - `.gitignore` : files Git should skip.

   - `eslint.config.js`: linting rules.

   - `index.html`: the single HTML page React loads into.

   - `package.json`: project details, scripts and dependencies.

   - `package-lock.json`: exact installed package versions.
   - `README.md`: project notes.

   - `vite.config.js`: Vite settings.

---

**How does React renders HTML ??**

- React renders HTML to the web page
  - via a container

    and

  - via a function called `createRoot()`.

- React uses a container to render HTML in a web page.

- Typically, this container is a `<div id="root"></div>` element inside `index.html` file **(root directory of your project)**.

- The `createRoot` function is located in the `main.jsx` file in the `src` folder, and is built-in function that is used to create a **root node** for a react application.

![React HTML Rendering](./React_HTML_rendering.png)

- The `createRoot()` function takes one argument, an HTML element.

- The purpose of the function is to define the HTML element where a React component should be displayed.

- The `render` method defines what to render in the HTML container.

---

**The Root Node**

- The root node is the HTML element where you want to display the result.
- It is like a container for content, managed by React.
- Root element not necessarily needs to be `<div>` element niether necessarily it needs to have `id = "root"`.
- Root element can be any HTML element.

---

**JSX**

- JSX Stands for JavaScript XML.
- JSX allows us to write HTML in react.
- JSX is not the only way to write HTML elements in react, but using JSX makes it easier to write and add HTML in React without using any `createElement()` and/or `appendChild()` methods.
- JSX converts HTML tags into react elements.
- Eg:

```
main.jsx

    import { createRoot } from 'react-dom/client'

    const myelement = <h1>JSX is better than JS</h1>

    createRoot(document.getElementById('root')).render(
      myelement
    )

```

![First_op](./first_op.png)

- JSX is an extension of the JavaScript language based on ES6, and is translated into regular JavaScript at runtime.

---

**Expressions in JSX**

- With JSX you can write expressions inside curly braces { }.
- The expressions can be a React variable, or a property, or any other valid JavaScript expression. JSX will execute the expression and return the result.

- Eg:

```
main.jsx

    const myelement = <h1> JSX is {5*2} times beter than JS. </h1>
    createRoot(document.getElementById('root')).render(
       myelement
)

```
![Second_op](second_op.png)
---
**Inserting a large HTML block in JSX**
- In order to write multiple HTML lines, put them into parentheses.

- Eg:

```
main.jsx

     const myelement = (
       <ul>
          <li>Milk</li>
          <li>Eggs</li>
          <li>Cheese</li>
       </ul>
)
createRoot(document.getElementById('root')).render(
    myelement
)

```
![third_op](third_op.png)
---
**One Top Level Element**
- The HTML code must be wrapped in ONE top level element.
- So if you like to write two paragraphs, you must put them inside a parent element, like a ```div``` element.
- **Eg:** You can write two paragraphs, but you must put them inside a parent element, like a ```div``` element.

```
main.jsx

    const myelement = (
    <div>
       <p>I am a paragraph.</p>
       <p>I am a paragraph too.</p>
   </div>
);
createRoot(document.getElementById('root')).render(
    myelement
)

```
- JSX will throw an error if the HTML is not correct, or if the HTML misses a parent element.
- Alternatively, you can use a "fragment" (<></>) to wrap multiple lines. This will prevent unnecessarily adding extra nodes to the DOM.
- **Eg:**
```
main.jsx

    const myelement = (
    <>
       <p>I am a paragraph.</p>
       <p>I am a paragraph too.</p>
   </>
);
createRoot(document.getElementById('root')).render(
    myelement
)


