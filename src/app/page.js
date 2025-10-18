'use client'
import Image from "next/image";
import Header from "./components/header"
import { useState } from "react";
import Counter from "./components/counter"

// let myCss = {
//   fontSize: 100,
//   color: 'skyblue'
// }

// let myCss1 = {
//   fontSize: 25,
//   color: 'red'
// }

//function Header(){
//   return (
//     <>
//       <p style ={myCss}>This is Header</p>
//     </>
//   );
// }

// function Counter(props) {
//   const [count, setCount] = useState(props.initCount)  
//   return (
//         <div>

//             <p style={myCss}>Count: {count}</p>
//             <button type="button" onClick={() => setCount(count+1)} >Increase</button>
//             <button type="button" onClick={() => setCount(count-1)} >Decrease</button>
//             <button type="button" onClick={() => setCount(count == 0)} >Reset</button>
        
//         </div>
//     )
// }

function Footer(){
  return (
    <>
      <p>This is Footer</p>
    </>
  );
}

export default function Home() {
  return (
    <div>
      <Header />
      <Counter initCount={10}/>
      <Counter initCount={-10}/>
      <p>My name is Fluk</p>
      <Footer />
    </div>
  );
}
