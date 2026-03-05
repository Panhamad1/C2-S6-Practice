import React from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */

  /* You will need some function to handle the key pressed and button events */
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);

  function onA(event){
    setA(event.target.value)
  }
  function onB(event){
    setB(event.target.value)
  }
  function compute(){
    if(isNaN(a) || isNaN(b)){
      return "A and B must be numbers";
    }
    return Number(a) + Number(b);
  }
  function isError(){
    return isNaN(a) || isNaN(b) ? "error" : "";
  }
  return (
    <main>
      <h1>Calculator</h1>
      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={compute()} className={isError()}/>
      <button>Compute</button>
    </main>
  );
}

export default App;
