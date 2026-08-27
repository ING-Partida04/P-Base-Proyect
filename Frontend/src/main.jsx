import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { Main_Providers } from './context/MainProviders.jsx'

import Main from './pages/Main.jsx'
import Test from './pages/Test.jsx'

import './Index.css'

import { Toaster } from 'sonner'

// React Router
const router = createBrowserRouter([
    {
        path: '/',
        element: <Main/>,
        children: [
            {
                index: true,
                element: <Test/>,
            }
        ]
    },
]);

createRoot(document.getElementById('root')).render(
    <Main_Providers>
        <Toaster
          position="top-right"
          duration={5000}
          richColors
          closeButton
        />
        <RouterProvider router={router}/>
    </Main_Providers>,
)