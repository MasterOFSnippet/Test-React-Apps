import React from "react";

function Greeting({ isLoggedIn, time }) {
  if (!isLoggedIn) return null;

  const hour = time.getHours();
  let greeting = "Good Evening 🌙";
  if (hour < 12) greeting = "Good Morning ☀";
  else if (hour < 18) greeting = "Good Afternoon 🌤";

  return (
    <>
      <h2>{greeting}, Arav Bhai 👋</h2>
      <h3>⏰ {time.toLocaleTimeString()}</h3>
    </>
  );
}

export default Greeting;