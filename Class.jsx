// A helper function to format the user's name
function formatName(user) {
  return user.firstName + " " + user.lastName;
}

// A function that returns different JSX depending on user
function Greet(user) {
  if (user) {
    return <h1>Hello, {user.firstName}!</h1>;
  }
  return <h1>Hello, Stranger.</h1>;
}

// Main component
function App() {
  const user = { firstName: "Jayanth", lastName: "K" };
  // Try commenting it: const user = null;

  function Button(){
    return <button onClick={Display}>click</button>
  }
  function Display(){
    document.body.style.backgroundColor="lightblue";
  }

 function Counter(){
    let [init,update]=React.useState(0);
 }
 

  return (
    <div>
      {Greet(user)}
      <Button/>
      <h1>Count:{init}</h1>
    </div>
  );
}

// Make App available to other files
export default App;


function All(){
    const arr=[{id:1,name:"A"},{id:2,name:"B"},{id:3,name:"C"}]
    let m=arr.map((ele)=><p key={ele.id}>{ele.name}</p>)
    return <div>{m}</div>
}

return [
    <p key="1">A</p>,
    <h1 key="2">B</h1>
]




//
function All(props){
    
 let mp=props.items.map((ele)=><li key={ele.id}>{ele.name}</li>);

 return<>
 <ol>
    {mp}
 </ol>
 </>
}



export default All;

export default All;

import React from "react";
import ReactDOM from "react-dom/client";
import All from "./Cchild.jsx";

const arr=[{id:1,name:"A"},{id:2,name:"B"},{id:3,name:"C"}]

let root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<All items={arr}></All>);//



   return <a href={link}>{text}</a>
}
function All(props){
    
 let mp=props.items.map((ele)=><li key={ele.id}>{ele.name}</li>);

 return<>
 <div>
 <ol>
    {mp}
 </ol>
 <img src="5b9975772886a154f4882a30244ad5bc.jpg" height="100" width="100"></img>
 <Link link="https://ssp.karnataka.gov.in/SSPPRE/PreHome" text="Click"></Link>
 </div>
 
 </>
}

function Alert(event){
    event.preventDefault();
    alert("Link currently bot available")
    alert(event.type);
    alert(event.target);
}

function Alert(event){
    event.preventDefault();
    alert("Link currently not available")
}

function All(){
    return <>
   <a href="https://mail.google.com/mail/u/0/#inbox" onClick={Alert}>Click</a>
    </>
}

import React from "react"
function All(){

    const [init,update]=React.useState(0);
    function Increment(){
        var set=setInterval(()=>{update(init+1)},10000);
    }
    setTimeout(()=>{set()},10000);

    return <>
   <h5>
    {init}
    <Increment/>

   </h5>
    </>
}

import React from "react"
function All(){

    const [init,update]=React.useState(0);
    function Increment(){
      React.useEffect(()=>{setTimeout(()=>{update(init+1)},1000)},[init]);
    }
    

    return <>
   <h5>
    {init}
    <Increment/>

   </h5>
    </>
    
    import React from "react"
    
    let link=React.createContext();//not a hook , used to create context
    function Link1(){
        let text=React.useContext(link);
        return <a href="https://mail.google.com/mail/u/0/#inbox">{text}</a>
    }
    function Link2(){
        let text=React.useContext(link);
        return <a href="https://mail.google.com/mail/u/0/#inbox">{text}</a>
    }
    function Link3(){
        let text=React.useContext(link);
        return <a href="https://mail.google.com/mail/u/0/#inbox">{text}</a>
    }
    function All(){
        return<>
        <link.Provider value="Click">
        <Link1/><br></br>
        <Link2/><br></br>
        <Link3/></link.Provider>
        </>
    }