// src/pages/Cart.jsx
import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Cart = () => {
  const {
    products,
    cartItems,
    removeFromCart,
    updateCartItem,
    addresses = [],
  } = useContext(AppContext);

  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const navigate = useNavigate();

  // calculate total amount
  const totalAmount = Object.keys(cartItems).reduce((acc, id) => {
    const product = products.find((p) => p._id === id);
    return acc + (product ? product.price * cartItems[id] : 0);
  }, 0);

  // place order
  const placeOrder = () => {
    if (!selectedAddress) {
      toast.error("Please select an address first!");
      return;
    }
    navigate("/payment");
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <h1 className="text-2xl font-semibold mb-6">Your Cart</h1>

      {/* Cart Items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {Object.keys(cartItems).length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            products
              .filter((p) => cartItems[p._id] > 0)
              .map((product) => (
                <div
                  key={product._id}
                  className="flex items-center justify-between border rounded-lg p-4 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div>
                      <h2 className="font-medium">{product.name}</h2>
                      <p className="text-sm text-gray-500">
                        ₹{product.price} × {cartItems[product._id]}
                      </p>
                      <p className="font-semibold">
                        ₹{product.price * cartItems[product._id]}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateCartItem(
                          product._id,
                          Math.max(cartItems[product._id] - 1, 1)
                        )
                      }
                      className="px-2 py-1 border rounded"
                    >
                      -
                    </button>
                    <span>{cartItems[product._id]}</span>
                    <button
                      onClick={() =>
                        updateCartItem(product._id, cartItems[product._id] + 1)
                      }
                      className="px-2 py-1 border rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(product._id)}
                      className="ml-4 text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
          )}
        </div>

        {/* Order Summary */}
        <div className="border rounded-lg p-4 shadow-sm h-fit">
          <h2 className="text-lg font-medium mb-4">Order Summary</h2>
          <p className="flex justify-between">
            <span>Total Items:</span>
            <span>{Object.keys(cartItems).length}</span>
          </p>
          <p className="flex justify-between mb-2">
            <span>Total Amount:</span>
            <span className="font-semibold">₹{totalAmount}</span>
          </p>

          {/* Address Dropdown */}
          <div className="relative mb-4">
            <button
              onClick={() => setShowAddress(!showAddress)}
              className="w-full border px-3 py-2 rounded text-left"
            >
              {selectedAddress
                ? `${selectedAddress.street}, ${selectedAddress.city}`
                : "Select Address"}
            </button>

            {showAddress && (
              <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-10 rounded shadow">
                {addresses.length > 0 ? (
                  addresses.map((addr, index) => (
                    <p
                      key={index}
                      onClick={() => {
                        setSelectedAddress(addr);
                        setShowAddress(false);
                      }}
                      className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {addr.street}, {addr.city}, {addr.state}, {addr.country}
                    </p>
                  ))
                ) : (
                  <p className="text-gray-500 p-2">No addresses saved yet.</p>
                )}
                <p
                  onClick={() => navigate("/add-address")}
                  className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10"
                >
                  + Add Address
                </p>
              </div>
            )}
          </div>

          <button
            onClick={placeOrder}
            className="w-full py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
