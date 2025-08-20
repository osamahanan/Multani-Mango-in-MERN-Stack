import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ViewMangoes = () => {
  const [mangoes, setMangoes] = useState([]);

  // Fetch all mango data
  const getAllMangoes = async () => {
    try {
      const { data } = await axios.get('http://localhost:3000/api/mango/get');
      setMangoes(data?.allData || []); // Make sure this matches your backend response
    } catch (error) {
      toast.error('Failed to fetch mangoes');
      console.error('Error fetching mangoes:', error);
    }
  };

  // Delete mango by ID
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/mango/delete/${id}`); // Make sure this endpoint is correct
      toast.success('Mango deleted');
      getAllMangoes(); // Refresh after delete
    } catch (error) {
      toast.error('Delete failed');
      console.error('Error deleting mango:', error);
    }
  };

  useEffect(() => {
    getAllMangoes();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">All Mangoes</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead className="bg-green-700 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Price</th>
              <th className="py-3 px-4 text-left">Description</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mangoes.map((mango) => (
              <tr key={mango._id} className="border-b">
                <td className="py-3 px-4">
                  <img
                    src={mango.image?.url}
                    alt={mango.name}
                    className="h-16 w-16 object-cover rounded"
                  />
                </td>
                <td className="py-3 px-4">{mango.name}</td>
                <td className="py-3 px-4">Rs. {mango.price}</td>
                <td className="py-3 px-4">{mango.description}</td>
                <td className="py-3 px-4 space-x-2">
                  <button
                    onClick={() => handleDelete(mango._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                  {/* Optional Edit button can be added here */}
                </td>
              </tr>
            ))}
            {mangoes.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No mangoes found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewMangoes;
