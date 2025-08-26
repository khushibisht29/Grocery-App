import React from 'react'

import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const AddAddress = () => {
  const { addAddress } = useAppContext();

  const [newAddress, setNewAddress] = useState({
    street: "",
    city: "",
    state: "",
    country: "",
  });

  const handleSaveAddress = () => {
    if (
      !newAddress.street.trim() ||
      !newAddress.city.trim() ||
      !newAddress.state.trim() ||
      !newAddress.country.trim()
    ) {
      alert("⚠️ Please fill all fields before saving.");
      return;
    }

    // ✅ Add a unique id with each address
    const addressWithId = {
      id: Date.now(), // unique ID
      ...newAddress,
    };

    addAddress(addressWithId);

    alert("✅ Address Saved Successfully!");

    // Reset form after saving
    setNewAddress({
      street: "",
      city: "",
      state: "",
      country: "",
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-4">Add New Address</h2>

      <input
        type="text"
        placeholder="Street"
        value={newAddress.street}
        onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
        className="w-full border p-2 rounded mb-3"
      />

      <input
        type="text"
        placeholder="City"
        value={newAddress.city}
        onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
        className="w-full border p-2 rounded mb-3"
      />

      <input
        type="text"
        placeholder="State"
        value={newAddress.state}
        onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
        className="w-full border p-2 rounded mb-3"
      />

      <input
        type="text"
        placeholder="Country"
        value={newAddress.country}
        onChange={(e) => setNewAddress({ ...newAddress, country: e.target.value })}
        className="w-full border p-2 rounded mb-4"
      />

      <button
        onClick={handleSaveAddress}
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
      >
        Save Address
      </button>
    </div>
  );
};

export default AddAddress;
