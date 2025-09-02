import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LogIn from "./pages/LogIn";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import NavBar from "./components/NavBar";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import ManProduct from "./pages/ManProduct";
import ProductDetail from "./pages/ProductDetail";
import Test from "./pages/Test";
import ProductDetail_2 from "./pages/ProductDetail_2";
import ImageSlider from "./components/ImageSlider";
import AppLayout from "./AppLayout";
import ScrollToTop from "./components/ScrollToTop";
import WomenProduct from "./pages/WomenProduct";
import PageHeader from "./components/PageTitle";
import Kid from "./pages/Kid";
import CartPage from "./pages/CartPage";
import WishList from "./pages/WishList";
 

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <ScrollToTop/>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/navbar" element={<NavBar />} />
          <Route path="/service" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/man" element={<ManProduct />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/product2/:id" element={<ProductDetail_2 />} />
          <Route path="/women" element={<WomenProduct />} />
          <Route path="/kid" element={<Kid />} />
          <Route path="/cart" element={<CartPage/>} />
          <Route path="/wish" element={<WishList/>} />
        

        </Route>

        
        <Route path="/" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/test" element={<ImageSlider />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
