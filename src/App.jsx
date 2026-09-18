import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Seeds from "./pages/Seeds";
import Plants from "./pages/Plants";
import GardeningProducts from "./pages/GardeningProducts";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import SeasonRecommendation from "./pages/SeasonRecommendation";
import ForgotPassword from "./pages/ForgotPassword";
import {CartProvider } from "./context/CartContext";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderHistory from "./pages/OrderHistory";
import AIAssistant from "./pages/AIAssistant";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
       <CartProvider>
      <Routes>
     

        <Route path="/" element={<Home />} />

       <Route
  path="/seeds"
  element={
    <ProtectedRoute>
      <Seeds />
    </ProtectedRoute>
  }
/>

   <Route
  path="/plants"
  element={
    <ProtectedRoute>
      <Plants />
    </ProtectedRoute>
  }
/>

        <Route path="/ForgotPassword" element={<ForgotPassword />} />
            

        <Route
          path="/gardening-products"
          element={
            <ProtectedRoute>
           <GardeningProducts />
            </ProtectedRoute>
        }
        />
      <Route
          path="/ai-assistant"
          element={
            <ProtectedRoute>
            <AIAssistant /> 
            </ProtectedRoute>
          
        }
        />
        <Route
          path="/product/:id"
          element={
           <ProtectedRoute>
          <ProductDetails />
          </ProtectedRoute>}
        />

        <Route path="/cart" element={
          <ProtectedRoute>
          <Cart />
          </ProtectedRoute>
          } />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/profile" element={
          <ProtectedRoute>
          <Profile />
          </ProtectedRoute>
          } />

        <Route
          path="/recommendations"
          element={
          <ProtectedRoute>
          <SeasonRecommendation />
          </ProtectedRoute>
          }
        />
        <Route
  path="/checkout"
  element={
  <ProtectedRoute>
  <Checkout />
  </ProtectedRoute>
  }
/>

<Route
  path="/order-success"
  element={<OrderSuccess />}
/>
<Route
  path="/orders"
  element={
  <ProtectedRoute>
  <OrderHistory/>
  </ProtectedRoute>
  }
/>
   {/* Other routes */}
        <Route path="*" element={<NotFound />} />
      </Routes>
     </CartProvider>

    </BrowserRouter>
  );
}

export default App;