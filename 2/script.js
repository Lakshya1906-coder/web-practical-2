import React, { useState, useEffect } from "react";

function App() {
  const [joke, setJoke] = useState("");

  useEffect(() => {
    fetchJoke();
  }, []);

  async function fetchJoke() {
    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await res.json();
      setJoke(data.setup + " - " + data.punchline);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div>
      <h2>Random Joke</h2>
      <p>{joke}</p>
      <button onClick={fetchJoke}>New Joke</button>
    </div>
  );
}

export default App;