import {RouterProvider} from "react-router-dom";
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ListOfItems from "./pages/ListOfItems";
import NewUser from "./pages/NewUser";
import Map from "./pages/Map";

function App() {
  return (
    <div className="App">
      {/* <RouterProvider router={routers} /> */}
      <Home />
      <About />
      <Services />
      <ListOfItems />
      <NewUser />
      <Map />
    </div>
  );
}

export default App;
