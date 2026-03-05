import React from "react";
function App() {
  const [text, setText] = React.useState("");
  function handleType(event){
    setText(event.target.value)
  }
  /* You will need to use a boolean state to keep the value of the text entered */
  function convertToUpperCase() {
    return text.toUpperCase();
  }
  /* You will need a function to handle a key pressed on the first input and update the state*/
  return (
    <main>
      <h1>Upper Case Converter</h1>
      <label>Enter any text !</label>
      <input onChange={handleType}/>

      <p>
        <label>Here is the text in upper case</label>

        {/* This input will need to display the text entered in lower case */}
        <input disabled value={convertToUpperCase()}/>
      </p>
    </main>
  );
}

export default App;
