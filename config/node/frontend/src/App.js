import {RouterProvider} from "react-router-dom";
import Home from './routes/Home'
import About from './routes/About'
import Services from './routes/Services'
import ListOfItems from "./routes/ListOfItems";
import NewUser from "./routes/NewUser";
import Map from "./routes/Map";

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
