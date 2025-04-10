import React, { useState, useEffect,useRef} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Import axios for API requests
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';

import { FaCamera } from "react-icons/fa6";
function Profile() {
    const navigate = useNavigate();

    const userData = JSON.parse(localStorage.getItem('user-info'));

   


    const { name: initialName, email: initialEmail, image: initialImage } = userData || {};

    const [profile, setProfile] = useState({
        name: initialName || '',
        email: initialEmail || '',
        number: '',
        interests: '',
        image: initialImage || null,
        file: null,
    });
    
    const [errors, setErrors] = useState({
      name: '',
      interests: '',
  });

  const fileInputRef = useRef(null);

    useEffect(() => {
        setProfile((prev) => ({
            ...prev,
            name: initialName || '',
            email: initialEmail || '',
            image: initialImage || null,
        }));
    }, [initialName, initialEmail, initialImage]);

    const handleChange = (e) => {
      if (e.target.name === 'file') {
          setProfile({ ...profile, file: e.target.files[0], image: URL.createObjectURL(e.target.files[0]) });
      } else {
          setProfile({ ...profile, [e.target.name]: e.target.value });
      }
  };

    const handleIconClick = () => {
      fileInputRef.current.click();
  };

    const validateForm = () => {
      let valid = true;
      const newErrors = { name: '', interests: '' };

      if (!profile.name.trim()) {
          newErrors.name = 'Username is required';
          valid = false;
      }

      if (!profile.interests.trim()) {
          newErrors.interests = 'Interests are required';
          valid = false;
      }

      setErrors(newErrors);
      return valid;
  };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const formData = new FormData();
        formData.append('name', profile.name);
        formData.append('email', profile.email);
        formData.append('number', profile.number);
        formData.append('interests', profile.interests);
        if (profile.file) {
            formData.append('image', profile.file);
        }
        const token = JSON.parse(localStorage.getItem('user-info'))?.token;

        try {
            // Replace '/api/profile' with your actual API endpoint
         const response =   await axios.post(`/user/newProfile`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`,
                },
            });
            toast.success('Profile Updated Sucessfully');
            console.log('Profile updated successfully:', response.data);

            navigate('/chat');
        } catch (error) {

            console.error('Error saving profile:', error);
            toast.error('Error While Saving Profile ',error)
            // Handle error (e.g., show error message)
        }
    };
   
    const statusMap = {
      0: 'Inactive',
      1: 'Active',
      2: 'Pending',
  };
// ...

    return (
      <>
       <div>
        <Navbar/>
       </div>
      <div className="profile-container">
      <h2>Profile</h2>
      <br></br>
      <p>Your Profile Information</p>
      <form onSubmit={handleSubmit} className="profile-form">
          <div className="profile-image-container">
              <img src={profile.image || '/images/avatar.jpg'} alt="Profile" className="profile-image"  onError={(e) => {
    e.target.onerror = null; // Prevents infinite loop if fallback fails
    e.target.src = '/images/avatar.jpg';
  }}/>
              <div className="camera-icon" onClick={handleIconClick}>
                  <FaCamera/>
              </div>
              <input
                  type="file"
                  id="file"
                  name="file"
                  onChange={handleChange}
                  ref={fileInputRef}
                  style={{ display: "none" }}
              />
          </div>
         
          <div className="input-group">
              <label htmlFor="name">Username:</label>
              <input type="text" id="name" name="name" value={profile.name} onChange={handleChange} />
              {errors.name && <p className="error-text">{errors.name}</p>}
          </div>
          
          <div className="input-group">
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" value={profile.email} readOnly />
          </div>
          
          <div className="input-group">
              <label htmlFor="number">Number (Optional):</label>
              <input type="text" id="number" name="number" value={profile.number} onChange={handleChange} />
          </div>
          
          <div className="input-group">
              <label htmlFor="interests">Interests:</label>
              <input type="text" id="interests" name="interests" value={profile.interests} onChange={handleChange} />
              {errors.interests && <p className="error-text">{errors.interests}</p>}
          </div>
          
          <button type="submit" className="save-btn">Save</button>
         
      </form>
 

      
      {userData && (
                <div style={styles.accountInfo}>
                    <h3>Account Information</h3>
                  
                    <p style={{display:'flex',justifyContent:'space-between'}}>
                        Account Status:
                        
                        <span style={styles.statusContainer}>
                            {userData.status === 1 ? ( // Check if status is 1 (Active)
                                <>
                                    <span style={styles.activeDot}></span> {statusMap[userData.status]}
                                </>
                            ) : (
                                statusMap[userData.status] || 'Unknown' // Display status or "Unknown"
                            )}
                        </span>
                    </p>
                </div>
            )}

     </div>
     <Footer/>
  </>
  

    );
}



const styles = {
  // ... (other styles) ...
  accountInfo: {
      marginTop: '20px',
      padding: '15px',
      border: '1px solid #ddd',
      borderRadius: '5px',
  },
  statusContainer: {
      display: 'inline-flex',
      alignItems: 'center',
      marginLeft: '5px',
  },
  activeDot: {
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      backgroundColor: 'green',
      marginRight: '5px',
      boxShadow: '0 0 5px green, 0 0 10px green', // Glowing effect
      animation: 'glow 1.5s infinite alternate', // Glowing animation
  },
};


export default Profile;































