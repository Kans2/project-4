import React, { useState, useEffect,useRef} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Import axios for API requests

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
         const response =   await axios.post(`http://localhost:8080/user/newProfile`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`,
                },
            });
            console.log('Profile updated successfully:', response.data);

            navigate('/chat');
        } catch (error) {
            console.error('Error saving profile:', error);
            // Handle error (e.g., show error message)
        }
    };

    return (
      <div style={styles.container}>
      <h2 style={styles.heading}>Profile</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.profilePictureContainer}>
              <img
                  src={profile.image || 'placeholder-image.png'}
                  alt="Profile"
                  style={styles.profilePicture}
              />
              <div onClick={handleIconClick} style={styles.uploadIcon}>
                  +
              </div>
              <input
                  type="file"
                  id="file"
                  name="file"
                  onChange={handleChange}
                  ref={fileInputRef}
                  style={{ display: 'none' }}
              />
          </div>
          <div style={styles.inputGroup}>
              <label htmlFor="name" style={styles.label}>Username:</label>
              <input type="text" id="name" name="name" value={profile.name} onChange={handleChange} style={styles.input} />
              {errors.name && <p style={styles.error}>{errors.name}</p>}
          </div>
          <div style={styles.inputGroup}>
              <label htmlFor="email" style={styles.label}>Email:</label>
              <input type="email" id="email" name="email" value={profile.email} readOnly style={styles.input} />
          </div>
          <div style={styles.inputGroup}>
              <label htmlFor="number" style={styles.label}>Number (Optional):</label>
              <input type="text" id="number" name="number" value={profile.number} onChange={handleChange} style={styles.input} />
          </div>
          <div style={styles.inputGroup}>
              <label htmlFor="interests" style={styles.label}>Interests:</label>
              <input type="text" id="interests" name="interests" value={profile.interests} onChange={handleChange} style={styles.input} />
              {errors.interests && <p style={styles.error}>{errors.interests}</p>}
          </div>
          <button type="submit" style={styles.button}>Save</button>
      </form>
  </div>
    );
}

const styles = {
  container: {
      maxWidth: '400px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
  },
  heading: {
      textAlign: 'center',
      marginBottom: '20px',
      color: '#333',
  },
  form: {
      display: 'flex',
      flexDirection: 'column',
  },
  profilePictureContainer: {
      position: 'relative',
      width: '150px',
      height: '150px',
      borderRadius: '50%',
      overflow: 'hidden',
      margin: '0 auto 20px',
  },
  profilePicture: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
  },
  uploadIcon: {
      position: 'absolute',
      bottom: '10px',
      right: '10px',
      background: 'rgba(0, 0, 0, 0.5)',
      color: 'white',
      padding: '5px',
      borderRadius: '50%',
      cursor: 'pointer',
  },
  inputGroup: {
      marginBottom: '15px',
  },
  label: {
      display: 'block',
      marginBottom: '5px',
      color: '#555',
  },
  input: {
      width: '100%',
      padding: '10px',
      borderRadius: '5px',
      border: '1px solid #ddd',
      boxSizing: 'border-box',
  },
  error: {
      color: 'red',
      marginTop: '5px',
  },
  button: {
      backgroundColor: '#007bff',
      color: 'white',
      padding: '10px 15px',
      borderRadius: '5px',
      border: 'none',
      cursor: 'pointer',
  },
};


export default Profile;

































/*
import React,{ useEffect,useState,useRef} from 'react';
import axios from 'axios';
import { Camera } from "lucide-react";
import {useNavigate} from 'react-router-dom';

export default function Profile() {
  const [profile,setProfile] = useState({name:"",bio:"",interests:[],profilePic:"",phone:"",email:""});
  const [errors,setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleInterestsChange = (e) => {
    setProfile({ 
      ...profile, 
      interests: e.target.value.split(",").map(i => i.trim()).filter(i => i) // Removes empty values
    });
  };
  
  
  const validateForm = () => {
    let tempErrors = {};
  
    if (!profile.name?.trim()) tempErrors.name = "Name is required!";
    if (!profile.bio?.trim()) tempErrors.bio = "Bio is required!";
    
    // Mobile number validation (must be 10 digits)
    if (!profile.phone?.trim()) {
      tempErrors.phone = "Mobile number is required!";
    }

    if (!profile.interests || profile.interests.length === 0 || profile.interests.every(i => i.trim() === "")) {
      tempErrors.interests = "At least one interest is required!";
    }
  
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0; // Returns `true` if no errors
  };
  
  
  
  


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const { data } = await axios.get(`/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(data);
      } catch (err) {
        console.error("Error fetching profile", err);
      }
    };
  
    fetchProfile();
  }, []);
  

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value || " "});
  };
  



  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
  
    const formData = new FormData();
    formData.append("profilePic", file); // Use 'profilePic' to match backend
  
    try {
      const token = localStorage.getItem("authToken");
      const { data } = await axios.post(`/user/upload`, formData, {  // Ensure API path is correct
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
  
      setProfile((prevProfile) => ({ ...prevProfile, profilePic: data.profilePic }));
    } catch (err) {
      console.error("Error uploading image", err);
    }
  };
  // Handle clicking on the camera icon
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleSave = async () => {
    if (!validateForm()) return;
  
    try {
      const token = localStorage.getItem("authToken");
      const { data } = await axios.post(`user/update`, profile, {
        headers: { Authorization: `Bearer ${token}` },
      });
  
      alert("Profile saved!");
      setProfile(data);
      navigate('/chat');
    } catch (err) {
      console.error("Error saving profile", err);
    }
  };
  

  return (
    <div className="profile-container">
    <div className="profile-card">
      <h2 className="profile-title">Profile</h2>
      <div className="profile-img-container">
  <img
     src={profile.profilePic} 
    alt="Profile"
    className="profile-img"
  />
  <input
    type="file"
    accept="image/*"
    ref={fileInputRef}
    onChange={handleImageUpload}
    hidden
  />
  <button className="upload-icon" onClick={triggerFileInput}>
    <Camera size={20} />
  </button>
</div>



      <div className="input-group">
        <label>User name:</label>
        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleChange}
         
        />
          {errors.name && <p className="error-text">{errors.name}</p>}
      </div>
        
        <div className="input-group">
        <label>email</label>
        <input
          type="email"
          name="mail"
          value={profile.email}
        />
    
      </div>
     
<div className="input-group">
  <label>Mobile Number:</label>
  <input
    type="text"
    name="phone"
    value={profile.phone}
    onChange={handleChange}
 
  />
    {errors.phone && <p className="error-text">{errors.phone}</p>}
</div>


     
      <div className="input-group">
        <label>Bio:</label>
        <textarea
          name="bio"
          value={profile.bio}
          onChange={handleChange}
        />
         {errors.bio && <p className="error-text">{errors.bio}</p>}
      </div>
    

  
      <div className="input-group">
          <label>Interests:</label>
          <input
            type="text"
            name="interests"
            value={profile.interests.join(", ")}
            onChange={handleInterestsChange
            }
          />
            {errors.interests && <p className="error-text">{errors.interests}</p>}
        </div>

      <button className="save-btn" onClick={handleSave}>
        Save Profile
      </button>
    </div>
  </div>
);
};
*/