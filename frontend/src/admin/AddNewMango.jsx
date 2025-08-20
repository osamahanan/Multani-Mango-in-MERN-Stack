import React, { useState } from 'react';
import axios from 'axios';

const AddMango = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageBase64, setImageBase64] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImageBase64(reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const newMango = {
        name,
        description,
        image: imageBase64,
        price,
      };

      await axios.post('http://localhost:3000/api/mango/save', newMango); // adjust URL if needed
      alert('Mango added successfully!');
      setName('');
      setDescription('');
      setPrice('');
      setImageBase64('');
    } catch (error) {
      console.error('Error adding mango:', error);
      alert('Failed to add mango');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-20 bg-white rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-bold text-yellow-700 mb-6 text-center">Add New Mango 🥭</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-yellow-300 px-4 py-2 rounded-md focus:outline-yellow-500"
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-yellow-300 px-4 py-2 rounded-md focus:outline-yellow-500"
          rows={4}
          required
        />

        <input
          type="number"
          placeholder="Price (PKR)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border border-yellow-300 px-4 py-2 rounded-md focus:outline-yellow-500"
          required
        />

        <label className="flex flex-col items-center justify-center border-2 border-dashed border-yellow-400 py-6 cursor-pointer rounded-lg">
          <svg
            className="w-12 h-12 text-yellow-500 mb-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v6m0 0l-3-3m3 3l3-3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-yellow-600 font-medium">Upload Image</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>

        {imageBase64 && (
          <img src={imageBase64} alt="Preview" className="w-32 h-32 object-cover rounded-full mx-auto mt-4 border-4 border-yellow-400" />
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-yellow-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-yellow-600 transition duration-300"
        >
          {loading ? 'Uploading...' : 'Add Mango'}
        </button>
      </form>
    </div>
  );
};

export default AddMango;
