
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
export default All;