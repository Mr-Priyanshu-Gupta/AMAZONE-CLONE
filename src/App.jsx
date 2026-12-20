import './App.css';
import Navbar from './components/navbar';
import HomeScreen from './Screen/HomeScreen/homeScreen';
import { Routes,Route } from 'react-router-dom';
import Product from './Screen/Products/Product';
import Footer from './components/Footer/Footer';
import Cart from './Screen/Cart/Cart';

function App() {

  return (
    <>
    <div className="App">
       <Navbar/>
       <Routes>
         <Route path='/' element={<HomeScreen/>} />
         <Route path='/Product' element={<Product/>} />
         <Route path='/Cart' element={<Cart/>} />
       </Routes>
       <Footer/>
       
      </div>
    </>
  );
}

export default App
