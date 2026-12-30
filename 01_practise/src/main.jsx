import { createRoot } from 'react-dom/client'
import App from './App.jsx'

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

createRoot(document.getElementById('root')).render(
    // myelement
    <App/>

)
