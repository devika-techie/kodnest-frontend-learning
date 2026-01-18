// import Button from "./Button"
import Home from "./Components/Home";
// import About from "./Components/About";
// import Contact from "./Components/Contact";
import Greeting from "./Components/Greeting";
import { useEffect, useState } from "react";




function App(){
  // let name = "Devika";
  // let [name, setName] = useState("Devika");
  // let[count, setCount] = useState(0);
  // let age = 23;
  // let update = () => {
  //   setName("Chandhu");
  // useEffect(()=>console.log("you clicked"),[count]);
  // let inc = () => {
  //   setCount(count += 1);
  // }
  // let dec = () => {
  //   setCount(count -= 1);
  // }
  // let reset = () => {
  //   count = 0;
  //   setCount(count);
  let[count, setCount] = useState(0);
  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000)
  });
    

  // }
  

    // name = "Chandhu";
    // alert(name);
  
  return(
    <div>
      <h1> I' ve rendered {count} times!</h1>
    {/* <h1>Welcome to react - {name} and your age is {age}</h1> */}
    {/* <Home name = {name}/>
    <Greeting name = "Gopika" age = {age}/> */}

    {/* <h1>Hello {name}</h1> */}
    {/* <h1>The count is: {count}</h1>
    <button onClick={inc}>+</button> */}
     {/* <button onClick={dec}>-</button>
     <button onClick={reset}>reset</button> */}
    {/* <About/>
    <Contact />
    <Button /> */}

    </div>
  );
}
export default App;