import React from "react";
function ThemeToggle({darkMode, setDarkMode}){
    return(
        <>
        <h1>
            {darkMode? "Dark Mode": "Light Mode"}
        </h1>
        <button onClick={()=> setDarkMode(!darkMode)}
            style={{
                marginBottom:"20px",
                padding:"10px 20px",
                borderRadius:"8px",
                border:"none",
                cursor:"pointer",
                background: darkMode? "white":"black",
                color: darkMode? "black":"white"
            }}> 
            Toggle Mode
        </button>
        </>
    )
}
export default ThemeToggle;