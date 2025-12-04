import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../../pages/Home/home'
import Layout from '../../features/layout/Layout';
import Privacy from '../../pages/privacy/Privacy';
import Section from '../../pages/Home/section/Section';

export default function App() {
   return <BrowserRouter>
       <Routes>
        <Route path="/" element={<Layout />} >
        <Route index element = {<Home/>}/>
        <Route path = 'privacy' element ={<Privacy/>}/>
        <Route path = 'section/:slug' element = {<Section/>}/>
        </Route>
        </Routes>
    </BrowserRouter>;
}

 
