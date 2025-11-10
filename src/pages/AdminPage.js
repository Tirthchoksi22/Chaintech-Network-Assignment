import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminPage = ({ setIsAuthenticated, setIsAdmin }) => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editName, setEditName] = useState('');
  const [editPosition, setEditPosition] = useState('');
  const [editBio, setEditBio] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
    setUsers(storedUsers);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('isAdmin');
    setIsAuthenticated(false);
    setIsAdmin(false);
    navigate('/login');
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setEditName(user.name);
    setEditPosition(user.position);
    setEditBio(user.bio);
  };

  const handleSaveUser = () => {
    const updatedUsers = users.map((user) =>
      user.email === editingUser.email ? { ...user, name: editName, position: editPosition, bio: editBio } : user
    );
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    setEditingUser(null);
    alert('User updated successfully');
  };

  const handleDeleteUser = (email) => {
    const updatedUsers = users.filter((user) => user.email !== email);
    setUsers(updatedUsers);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    alert('User deleted successfully');
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-gradient-to-br from-blue-50 to-white min-h-screen w-full">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 w-full">
        <h2 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-4 sm:mb-0">User Management</h2>
        <button
          onClick={handleLogout}
          className="py-2 px-6 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-200 w-full sm:w-auto shadow-md hover:shadow-lg"
        >
          Logout
        </button>
      </div>

      {editingUser ? (
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg mb-6 w-full border border-blue-100">
          <h3 className="text-lg sm:text-xl font-bold text-blue-600 mb-4">Edit User</h3>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Name"
            className="w-full p-3 mb-4 bg-white text-gray-800 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <input
            type="text"
            value={editPosition}
            onChange={(e) => setEditPosition(e.target.value)}
            placeholder="Position"
            className="w-full p-3 mb-4 bg-white text-gray-800 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <textarea
            value={editBio}
            onChange={(e) => setEditBio(e.target.value)}
            placeholder="Bio"
            className="w-full p-3 bg-white text-gray-800 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            rows="4"
          ></textarea>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSaveUser}
              className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200 shadow-md hover:shadow-lg"
            >
              Save Changes
            </button>
            <button
              onClick={() => setEditingUser(null)}
              className="flex-1 py-3 bg-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-400 transition duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto w-full">
          <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden border border-blue-100">
            <thead>
              <tr className="bg-blue-600 text-white text-left">
                <th className="p-4 text-sm md:text-base font-semibold">Name</th>
                <th className="p-4 text-sm md:text-base font-semibold">Email</th>
                <th className="p-4 text-sm md:text-base font-semibold">Position</th>
                <th className="p-4 text-sm md:text-base font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.email} className={`text-gray-800 border-t border-blue-100 ${index % 2 === 0 ? 'bg-white' : 'bg-blue-50'}`}>
                  <td className="p-4 text-sm md:text-base font-medium">{user.name}</td>
                  <td className="p-4 text-sm md:text-base">{user.email}</td>
                  <td className="p-4 text-sm md:text-base">{user.position || 'N/A'}</td>
                  <td className="p-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => handleEditUser(user)}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200 shadow-sm hover:shadow-md text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user.email)}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200 shadow-sm hover:shadow-md text-sm font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
