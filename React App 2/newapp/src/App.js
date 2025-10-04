// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;


// ////// CONDITIONAL RENDERING--------------

// /// Conditionl (ternery) Operator---

// // function App()
// // {
// //   const isLoggedIn = true;
// //   return(
// //     <div>
// //       {isLoggedIn ? <h1>Welcome Back &#128075;</h1>:<h1>Please Login</h1>}
// //     </div>
// //   )
// // }

// // export default App;


// /// Logical Operator---


// // function App()
// // {
// //   const hasNotification = true;
// //   return(
// //     <div>
// //       <h1>
// //         Dashboard
// //       </h1>
// //       {hasNotification && <p> You have a notification</p>}
// //     </div>
// //   )
// // }

// // export default App;


// // Switch Case---


// // function App()
// // {
// //   const role = "x";
// //   let content;
// //   switch(role){
// //     case "admin":
// //       content = <h1> Welcome Admin</h1>
// //       break;
// //     case "moderator":
// //       content = <h1>Welcome moderator &#128737;</h1>
// //       break;
// //     default:
// //       content = <h1>
// //         Welocme User &#128578;
// //       </h1>
// //   }
// //   return(
// //     <div>
// //       {content}
// //     </div>
// //   )
// // }

// // export default App;

// /// Dark & Light mode---

// // import React,{useState} from "react";
// // function App()
// // {
// //   const [darkMode, setDarkMode] =  useState(true);
// //   return(
// //     <div style={{background:darkMode ? "black":"white",  color:darkMode?"white":"black",
// //       height:"100vh",display: "flex",
// //         flexDirection: "column",
// //         alignItems: "center"
// //         }}>
// //       <h1>
// //         {darkMode ? "🌙 Dark Mode": "☀ Light Mode"}
// //       </h1>
// //       <button onClick={()=>setDarkMode(!darkMode)}> Toggle Mode</button>
// //     </div>
// //   )
// // }

// // export default App;

// // 2 ----

// // import React, { useState } from "react";

// // function App() {
// //   const [darkMode, setDarkMode] = useState(false);

// //   return (
// //     <div
// //       style={{
// //         background: darkMode ? "black" : "white",
// //         height: "100vh",
// //         color: darkMode ? "white" : "black",
// //         display: "flex",
// //         flexDirection: "column",
// //         alignItems: "center",
// //         justifyContent: "center"
// //       }}
// //     >
// //       <h1>
// //         {darkMode ? "🌙 Dark Mode" : "☀ Light Mode"}
// //       </h1>
// //       <button onClick={() => setDarkMode(!darkMode)}>Toggle Mode</button>
// //     </div>
// //   );/
// // }

// // export default App;

// /// Project----

// import React,{useState, useEffect} from "react";
// import ThemeToggle from "./ThemeToggle";
// import Greeting from "./Greeting";
// import Auth from "./Auth";
// function App(){
//     const[isLoggedIn, setIsLoggedIn] = useState(false)
//     const [darkMode, setDarkMode] = useState(false)
//     const [time, setTime] = useState(new Date());
//     useEffect(()=>{
//         const timer = setInterval(()=> setTime (new Date()),1000);
//         return() => clearInterval(timer);
//     },[]);
//     return(
//         <div style={{
//             background: darkMode? "#121212":"#f5f5f5",
//             color: darkMode? "white":"black",
//             height:"100vh",
//             textAlign:"center",
//             paddingTop:"50px",
//             transition:"all 0.3s easy"
//         }}>
//             <ThemeToggle darkMode={darkMode}
//             setDarkMode={setDarkMode}/>
//             <Auth isLoggedIn={isLoggedIn}
//             setIsLoggedIn={setIsLoggedIn}>
//             <Greeting isLoggedIn = {isLoggedIn}
//             time = {time}/></Auth>
//         </div>
//     )
// }

// export default App;

/// List----
// import React from "react";
// function App(){
//   const students = ["Arav","Ram","Priya","Rohit","Simran"]
//   return(
//     <div>
//       <h1>
//         &#128221; Student List
//       </h1>
//       <ul>
//         {students.map((student,index)=>(
//           <li key = {index}>{student}</li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default App;

// 2----

// function App(){
//   const Products = [{id:101, name:"Laptap"},{id:102, name:"JAI Hind FLAG"},{id:103, name:"PROPS FOR THREATER"}]
//   return(
//     <div>
//       <h1>
//         &#128221; Products List
//       </h1>
//       <ul>
//         {Products.map((item)=>(
//           <li key = {item.id}>{item.name}</li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default App;

// 3---

// function App(){
//   const CheckOutLIst = [{id:1, name:"Laptap", price: "$100"},{id:3, name:"Hindustan FLAG", price: "$50"},{id:0, name:"PROPS FOR THREATER", price: "$10"}, {id:2, name:"THREATER SCREEN", price: "$300"}]
//   return(
//     <div>
//       <h1>
//         &#128221; Products List 
//       </h1>
//       <ul>
//         {CheckOutLIst.map((item)=>(
//           <li key = {item.id}>{item.name} : {item.price}</li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default App;

/// FORMS----

import React,{useState} from "react";
function App(){
  const [name, setName] = useState("");
  const[email, setEmail] = useState("");
  const [agree, setAgree] = useState("");
  const handelSubmit = (e)=>{
    e.preventDefault();
    if(!agree){
      alert("⚠ Plaese Accept the Term!");
      return;
    }
    alert(`✅ form subbmited!
      Name : ${name}
      Email : ${email}`)
  }
  return(
    <form onSubmit={handelSubmit} style={{
      padding:"20px",
      border:"1px solid #ddd",
      borderRadius:"10px"
    }}>
      <h2>Form</h2>
      <div style={{
        marginBottom:"10px"
      }}>
        <label>Name:</label>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
      </div>
      <div style={{
        marginBottom:"10px"
      }}>
        <label>Email:</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      </div>
      <div style={{
        marginBottom:"10px"
      }}>
        <label>Agree &#9989;:
        <input type="checkbox" checked={agree} onChange={(e)=>setAgree(e.target.checked)} /> I Agree &#9989;
        </label>

      </div>
      <button type="Submit"> Submit</button>
    </form>
  )
}

export default App;