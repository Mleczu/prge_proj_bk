import {createBrowserRouter, createHashRouter} from "react-router-dom";
import { Home, About, ListOfItems, NewUser, Services, Map, Weather } from './LazyImports'

const routes = createBrowserRouter([
    {
        path: '/',
        element: <Home/>
    },
    {
        path: '/about',
        element: <About/>
    },
    {
        path: '/listofitems',
        element: <ListOfItems/>
    },
    {
        path: '/map',
        element: <Map/>
    },
    {
        path: '/newuser',
        element: <NewUser/>
    },
    {
        path: '/services',
        element: <Services/>
    },
    {
        path: '/weather',
        element: <Weather/>
    },
    {
        path: '*',
        element: <div>404</div>
    }
])

export default routes