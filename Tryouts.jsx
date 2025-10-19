import {BrowserRouter,Routes,Route,Link, Outlet } from "react-router-dom";
function Info(){
 return <>
 <h1> This is info page</h1>
 <nav>
  <Link to="1st">First Rule</Link> |{""} 
  <Link to="2nd">Second Rule</Link>
 </nav>
 <Outlet/>
 </>
}
function Home(){
  return <h1> Yokoso -  Home  </h1>
}
function First(){
  return <h1>Do not talk about Fight Club</h1>
}
function Second(){
   return <h1>Do not talk about Fight Club</h1>
}

function App(){
  return <> <BrowserRouter>
 <nav>
 <Link to="/">Home</Link> |{" "}
 <Link to="/info">Information</Link>
 </nav>
 <Routes>
  <Route path="/" element={<Home/>}></Route>
  <Route path="/info" element={<Info/>}>
  <Route path="1st" element={<First/>}></Route>
  <Route path="2nd" element={<Second/>}></Route>
  </Route>
 </Routes>
 </BrowserRouter>
 </>

}
export default App