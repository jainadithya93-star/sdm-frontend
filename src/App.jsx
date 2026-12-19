import react from "react";
import Components from "./components/Components";
import {BrowserRouter,Routes,Route} from"react-router-dom"
import Home from "./components/Home";
import About from "./components/About";
import Product from "./components/Product";
import State from "./components/State";
import Form from "./components/Form";
function App(){
return(
  <>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/adi" element={<About/>}/>
  <Route path="/adithya" element={<Product/>}/>
  <Route path="/state" element={<State/>}/>
  <Route path="/form" element={<Form/>}/>
</Routes>
</BrowserRouter>
  </>
)
}
export default App;