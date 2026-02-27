import React from 'react'
import Navbar from './components/Navbar'
import { Routes,Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Contactinfo from "./components/Contactinfo";
import Contactform from "./components/Contactform";
import RootLayout from './layout/RootLayout';
import ContactLayout from './layout/ContactLayout';
import NotFound from "./components/NotFound";
import JobsLayout from './layout/JobsLayout';
import Jobs, { jobsLoader } from './pages/Jobs';
import JobsDetails, { jobsDetailsLoader } from './components/JobsDetails';
import Error from './components/Error';

function App() {

   {/* Newer Way of creating Routes and Route */}


  const myRoute = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
         <Route index element={<Home/>}/> 
        <Route path='products' element={<Products/>}/> 
        <Route path='about' element={<About/>}/> 
        <Route path='contact' element={<ContactLayout/>}>
          <Route path='info' element={<Contactinfo/>}/>
          <Route path='form' element={<Contactform/>}/>
        </Route>
           <Route path='jobs' element={<JobsLayout/>} errorElement={<Error/>}>
            <Route index element={<Jobs/>} loader={jobsLoader}/>
            <Route path=':id' element={<JobsDetails/>} loader={jobsDetailsLoader}/>
          </Route>
        <Route path='*' element={<NotFound/>}/>
      </Route>
    )
  )

  return (
    //          Older Way of creating Routes and Route

    // <div>
    //   <Navbar/>
    //   <div className='container'>
    //   <Routes>
    //     <Route path='/' element={<Home/>}/> 
    //     <Route path='/products' element={<Products/>}/> 
    //     <Route path='/about' element={<About/>}/> 
    //     <Route path='/contact' element={<Contact/>}/> 
    //   </Routes>
    //   </div>
    // </div>

    <RouterProvider router={myRoute}/>
  )
}

export default App