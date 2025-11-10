import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AccountManagement = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [profilePicture, setProfilePicture] = useState('');
  const [coverPhoto, setCoverPhoto] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      setUser(currentUser);
      setProfilePicture(currentUser.profilePicture || "https://s3-us-west-2.amazonaws.com/s.cdpn.io/195612/avatar.png");
      setCoverPhoto(currentUser.coverPhoto || "https://s3-us-west-2.amazonaws.com/s.cdpn.io/195612/cookies.jpg");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("currentUser");
    setIsAuthenticated(false);
    navigate("/login");
  };

  const updateUserInStorage = (updatedUser) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const updatedUsers = users.map(user => user.email === updatedUser.email ? updatedUser : user);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  };

  const handleSave = () => {
    const updatedUser = { ...user, profilePicture, coverPhoto };
    setUser(updatedUser);
    updateUserInStorage(updatedUser);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newProfilePicture = reader.result;
        setProfilePicture(newProfilePicture);
        setUser((prev) => ({ ...prev, profilePicture: newProfilePicture }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverPhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newCoverPhoto = reader.result;
        setCoverPhoto(newCoverPhoto);
        setUser((prev) => ({ ...prev, coverPhoto: newCoverPhoto }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-white px-4 py-8">
      <div className={`bg-white rounded-xl shadow-lg overflow-hidden border border-blue-100 ${isEditing ? 'w-full max-w-4xl flex flex-col md:flex-row' : 'w-full max-w-md'}`}>
        
        <div className={`relative ${isEditing ? 'flex flex-col items-center md:w-1/3 bg-blue-50 p-6' : ''}`}>
          <div className={`${isEditing ? 'w-full h-32 bg-blue-100 rounded-lg overflow-hidden mb-4' : 'w-full h-48'}`}>
            {coverPhoto ? (
              <img src={coverPhoto} alt="cover" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-200 to-blue-300"></div>
            )}
          </div>

          <div className={`${isEditing ? 'w-24 h-24 -mt-12 mb-4' : '-mt-16'} w-24 h-24 bg-blue-200 rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto`}>
            <img src={profilePicture} alt="avatar" className="w-full h-full object-cover" />
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`${isEditing ? 'absolute bottom-4 right-4' : 'absolute top-4 right-4'} w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all`}
            title="Edit Profile"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </div>

        <div className={`${isEditing ? 'p-6 md:w-2/3' : 'text-center p-6'}`}>
          {isEditing ? (
            <>
              <h3 className="text-xl font-bold text-blue-600 mb-4">Edit Profile</h3>
              <div className="mb-4">
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  className="w-full p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Name"
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  value={user.position}
                  onChange={(e) => setUser({ ...user, position: e.target.value })}
                  className="w-full p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Position"
                />
              </div>
              <div className="mb-4">
                <input
                  type="date"
                  value={user.dob || ''}
                  onChange={(e) => setUser({ ...user, dob: e.target.value })}
                  className="w-full p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Date of Birth"
                />
              </div>
              <div className="mb-4">
                <textarea
                  value={user.bio}
                  onChange={(e) => setUser({ ...user, bio: e.target.value })}
                  className="w-full p-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  placeholder="Bio"
                  rows="3"
                ></textarea>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 mb-2 font-medium">Change Profile Picture</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePictureChange}
                  className="w-full p-2 bg-blue-50 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2 font-medium">Change Cover Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverPhotoChange}
                  className="w-full p-2 bg-blue-50 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200 shadow-md hover:shadow-lg"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-3 bg-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-400 transition duration-200"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-2xl font-bold text-blue-600 mb-2">{user.name}</div>
              <div className="text-base text-gray-600 mb-3 font-medium">{user.position || 'No position set'}</div>
              <p className="text-gray-700 text-sm mb-4 leading-relaxed">{user.bio || 'No bio available'}</p>
              <p className="text-gray-500 text-sm mb-6">
                Date of Birth: {user.dob ? new Date(user.dob).toLocaleDateString() : 'N/A'}
              </p>
            </>
          )}

          <button
            onClick={handleLogout}
            className="w-full py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-200 shadow-md hover:shadow-lg mt-4"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountManagement;
