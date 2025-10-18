import { useState } from "react";

let myCss1 = {
  fontSize: 25,
  color: 'red'
}

export default function Counter(props) {
  const [count, setCount] = useState(props.initCount)  
  return (
        <div>

            <p style={myCss1}>Count: {count}</p>
            <button type="button" onClick={() => setCount(count+1)} >Increase</button>
            <button type="button" onClick={() => setCount(count-1)} >Decrease</button>
            <button type="button" onClick={() => setCount(count == 0)} >Reset</button>
        
        </div>
    )
}