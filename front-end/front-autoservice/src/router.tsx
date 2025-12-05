import {createBrowserRouter } from "react-router-dom";
import {Main} from "../src/layout/Main";

  const router =   createBrowserRouter ([


    {
        path:'',element:<MainLayout/>,children :[
            {index :true,element:<Navigate to={'cars'} />},
            { path:'cars',element:<CarsPage />},
            {path:'login',element:<LoginPage /> },
            { path:'register',elment :<RegisterPage />}

        ]
    }
]);


export {
    router
}