import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const Payment = () => {
  const { addresses, cartItems, products, navigate } = useAppContext();
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);

  // ✅ Fix: Calculate total amount directly from cartItems
  const calculateTotal = () => {
    let total = 0;
    for (let productId in cartItems) {
      const product = products.find((p) => p._id === productId);
      if (product) {
        total += product.price * cartItems[productId];
      }
    }
    return total;
  };

  const totalAmount = calculateTotal();

  const handleProceedToPay = () => {
    if (!selectedAddress) {
      alert("⚠️ Please select an address before proceeding.");
      return;
    }

    if (!paymentMethod) {
      alert("⚠️ Please select a payment method.");
      return;
    }

    alert(`✅ Order placed successfully!\n
Payment Mode: ${paymentMethod}\n
Delivering to: ${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`);

    navigate("/thankyou"); // redirect to order success page
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-4">Choose Delivery Address</h2>

      {addresses.length === 0 ? (
        <p className="text-gray-500">No address saved. Please add one first.</p>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr, index) => (
            <label
              key={index}
              className={`block border p-3 rounded cursor-pointer ${
                selectedAddress === addr
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300"
              }`}
            >
              <input
                type="radio"
                name="address"
                value={index}
                checked={selectedAddress === addr}
                onChange={() => setSelectedAddress(addr)}
                className="mr-2"
              />
              {addr.street}, {addr.city}, {addr.state}, {addr.country}
            </label>
          ))}
        </div>
      )}

      {/* ✅ Payment Options */}
      <h2 className="text-2xl font-semibold mt-8 mb-4">Select Payment Method</h2>
      <div className="space-y-3">
        {["Cash on Delivery (COD)", "UPI", "Credit/Debit Card"].map((method) => (
          <label
            key={method}
            className={`block border p-3 rounded cursor-pointer ${
              paymentMethod === method
                ? "border-green-500 bg-green-50"
                : "border-gray-300"
            }`}
          >
            <input
              type="radio"
              name="payment"
              value={method}
              checked={paymentMethod === method}
              onChange={() => setPaymentMethod(method)}
              className="mr-2"
            />
            {method}
          </label>
        ))}
      </div>

      {/* ✅ Total & Add New Address */}
      <div className="mt-6 flex justify-between items-center">
        <h3 className="text-xl font-medium">Total Amount: ₹{totalAmount}</h3>
        <button
          onClick={() => navigate("/add-address")}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          + Add New Address
        </button>
      </div>

      <button
        onClick={handleProceedToPay}
        className="mt-6 w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
      >
        Proceed to Pay
      </button>
    </div>
  );
};

export default Payment;
