import React from "react";
function Auth({isLoggedIn,setIsLoggedIn,children}){
    return(
        <>
            {isLoggedIn ? (
                <>
                    {children}<button onClick={()=> setIsLoggedIn(false)} style={{
                        marginTop:"20px",
                        padding:"10px 20px",
                        borderRadius:"8px",
                        border:"none",
                        background:"crimson",
                        color:"white",
                        cursor:"pointer"
                    }}>LogOut</button>
                </>
            ):(
                <>
                    <h2>
                        Please Login
                    </h2>
                    <button onClick={()=> setIsLoggedIn(true)} style={{
                        marginTop:"20px",
                        padding:"10px 20px",
                        borderRadius:"8px",
                        border:"none",
                        background:"crimson",
                        color:"white",
                        cursor:"pointer"
                    }}>LogIn</button>
                </>
            )}
        </>
    )
}

export default Auth;