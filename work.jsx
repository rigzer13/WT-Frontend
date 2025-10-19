import React from "react"
function greet(props){
    return <h1>Jayanth , your fav anime ...? i guess its {props.name}</h1>
}
function Button(){
    return <button onClick={Display}>CLick </button>
}
function Hello(props){
return <h1>Your ID :{props.id}</h1>
}

 function Display(){
    document.body.style.backgroundColor="gray"
   }
function All(){

  let props={name:"One piece",id:123}
  const numbers = [1, 2, 3];
  const items=numbers.map(num=><li key={num}>
    {num * num}</li>)

    const [n,update]=React.useState(0);
    function increment(){
        update(n+1)
    }
      function decrement(){
        update(n-1)
    }

   return(
    <>
    <Button/>
    {greet(props)}
    <Hello {...props}/>
    <h1>yosh</h1>
    <img src="Screenshot 2025-09-18 145353.png" alr="NOPE"></img><div>
    <label for="tell">Telephone : </label>
    <input type="tel" id="tell" pattern="[0-9]{10}"/>
    </div> 
    {items}
    
    <button onClick={increment}>TO increase</button>
    <button onClick={decrement}>TO decrease</button>
    </>

   )
}
export default All

