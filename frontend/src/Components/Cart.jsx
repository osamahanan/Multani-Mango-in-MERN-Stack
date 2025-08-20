import React from 'react';
import { Trash2 } from 'lucide-react';
import { useCart } from './CartContext';
const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingFee = 500;
  const total = subtotal + shippingFee;

  return (
    <div className="bg-gray-100 py-8 px-4 md:px-12">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart ({totalItems} {totalItems === 1 ? "item" : "items"})</h2>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Cart Items */}
        <div className="flex-1 space-y-4">
          {cartItems.map((item) => (
            <div key={item._id} className="bg-white rounded-lg p-4 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <img src={item.image} alt={item.title} className="w-24 h-24 object-contain" />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-gray-600 line-through text-sm">Rs. {item.originalPrice}</p>
                  <p className="text-yellow-600 font-semibold">Rs. {item.price} <span className="bg-yellow-200 px-2 py-0.5 text-xs rounded-md ml-2">-30%</span></p>
                  <p className="text-sm text-gray-500">Variation: {item.variation}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={() => updateQuantity(item._id, item.quantity- 1)} className="border px-2">−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="border px-2">+</button>
              </div>

              <button onClick={() => removeFromCart(item._id)} className="text-red-600 hover:text-red-800">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Right: Order Summary */}
        <div className="w-full lg:w-1/3 bg-white p-6 rounded-lg shadow-md space-y-4">
          <h3 className="text-lg font-semibold border-b pb-2">Order Summary</h3>
          <div className="flex justify-between text-sm">
            <span>Subtotal ({totalItems} items)</span>
            <span>Rs. {subtotal}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Shipping Fee</span>
            <span>Rs. {shippingFee}</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>Rs. {total}</span>
          </div>
          <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-md">
            PROCEED TO CHECKOUT ({totalItems})
          </button>
          <div className="text-sm text-gray-600">
            <p className="flex items-center gap-2"><span>📍</span> Pakistan (Delivery available nationwide)</p>
            <p className="mt-2">✅ 100% Secure Payment</p>
            <button className="text-xs bg-gray-200 px-2 py-1 rounded-md mt-1">COD</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
