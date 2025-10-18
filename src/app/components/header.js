import Image from "next/image";

let myCss = {
  fontSize: 100,
  color: 'skyblue'
}

export default function Header(){
  return (
    <>
      <p style ={myCss}>This is Header</p>
    </>
  );
}