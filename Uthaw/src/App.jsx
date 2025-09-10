import { } from 'react'

import { RouterProvider } from 'react-router'
import { Routers } from './Routers/Router'

function App() {
  return (
    <>
     <RouterProvider router={Routers}></RouterProvider>
    </>
  )
}

export default App
