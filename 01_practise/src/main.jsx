import { createRoot } from 'react-dom/client'
// import App from './App.jsx'

// const myelement = (
//   <table border={2}>
//     <tbody>
//       <tr>
//         <th>Name</th>
//         <th>Email</th>
//       </tr>
//       <tr>
//         <th>John</th>
//         <th>John123@g.com</th>
//       </tr>
//       <tr>
//         <th>Lisa</th>
//         <th>Lisa123@y.com</th>
//       </tr>
//     </tbody>

//   </table>
// )

// const myelement = <h1>JSX is better than JS</h1>
// const myelement = <h1>JSX is {5*2} times beter than JS.</h1>

// const myelement = (
//   <ul>
//     <li>Milk</li>
//     <li>Eggs</li>
//     <li>Cheese</li>
//   </ul>
// )
    const myelement = (
    <div>
       <p>I am a paragraph.</p>
       <p>I am a paragraph too.</p>
   </div>
);
createRoot(document.getElementById('root')).render(
    myelement
)
