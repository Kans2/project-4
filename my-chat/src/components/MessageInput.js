import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { Paperclip, Send, X } from 'lucide-react';
import useChatStore from '../store/useChatStore.js';
import  {useAuthStore}  from '../store/useAuthStore.js';
import EmojiPicker from "emoji-picker-react";
import { Smile } from 'lucide-react';

const InputContainer = styled.div`
  padding: 1rem;
  border-top: 1px solid #ddd;
  display: flex;
  flex-direction: column;
  position: relative;
`;

const InputRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InputField = styled.input`
  flex-grow: 1;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  outline: none;
  width:100%;
`;

const SendButton = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
`;

const ImageThumbnailContainer = styled.div`
  position: relative;
  width: 80px;
  height: 80px;
  margin-bottom: 0.5rem;
`;

const ImageThumbnail = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 6px;
  cursor: pointer;
`;

const CancelButton = styled.button`
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  padding: 0.2rem 0.4rem;
  cursor: pointer;
  border-radius: 50%;
`;

const FileInput = styled.input`
  display: none;
`;

const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

const PopupImageContainer = styled.div`
  position: relative;
`;

const PopupImage = styled.img`
  max-width: 90vw;
  max-height: 90vh;
  border-radius: 8px;
`;

const PopupClose = styled.button`
  position: absolute;
  top: -20px;
  right: -20px;
  background: white;
  border: none;
  border-radius: 50%;
  padding: 0.3rem 0.5rem;
  cursor: pointer;
  font-weight: bold;
`;

let typingTimeout;

const MessageInput = () => {
  const [text, setText] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false); // <-- new state

  const sendMessage = useChatStore((state) => state.sendMessage);
  const selectedUser = useChatStore((state) => state.selectedUser);
  const socket = useAuthStore((state) => state.socket);
  const fileInputRef = useRef(null);


  const handleTyping = () => {
    if (!selectedUser || !socket) return;

    socket.emit('typing', { receiverId: selectedUser._id });

    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
      socket.emit('stop-typing', { receiverId: selectedUser._id });
    }, 1500);
  };

  const handleEmojiClick = (emojiData) => {
    setText((prev) => prev + emojiData.emoji);
    setShowEmojiPicker(false);
  };

  const handleSendMessage = async () => {
    if (text.trim() || imagePreview) {
      let imageUrl = null;

      if (imagePreview) {
        try {
          const response = await fetch(imagePreview);
          const blob = await response.blob();
          const formData = new FormData();
          formData.append('file', blob);
          formData.append('upload_preset', process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET);

          const cloudinaryResponse = await fetch(`https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME}/image/upload`, {
            method: 'POST',
            body: formData,
          });

          const data = await cloudinaryResponse.json();
          imageUrl = data.secure_url;
        } catch (error) {
          console.error('Cloudinary upload failed:', error);
          return;
        }
      }

      const messageData = { text: text.trim(), image: imageUrl };
      sendMessage(messageData);
      setText('');
      setImagePreview(null);
      socket.emit('stop-typing', { receiverId: selectedUser._id });
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCancelImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <InputContainer>
      {imagePreview && (
        <ImageThumbnailContainer>
          <ImageThumbnail src={imagePreview} alt="Preview" onClick={() => setIsPopupOpen(true)} />
          <CancelButton onClick={handleCancelImage}><X size={16} /></CancelButton>
        </ImageThumbnailContainer>
      )}

      <InputRow>
        <Paperclip onClick={() => fileInputRef.current.click()} style={{ cursor: 'pointer' }} />
        <FileInput type="file" accept="image/*" onChange={handleImageUpload} ref={fileInputRef} />

        {showEmojiPicker ? (
  <span style={{ cursor: 'pointer' }} onClick={() => setShowEmojiPicker(false)}>❌</span>
) : (
  <span style={{ cursor: 'pointer' }} onClick={() => setShowEmojiPicker(true)}><Smile/></span>
)}


        <InputField
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            handleTyping();
          }}
          placeholder="Type a message..."
        />

        <SendButton onClick={handleSendMessage}>
          <Send />
        </SendButton>
      </InputRow>

      {showEmojiPicker && (
  <div style={{
    position: 'absolute',
    bottom: '3.5rem',
    left: '2.5rem',
    zIndex: 100,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
  }}>
    <EmojiPicker
      onEmojiClick={(emojiData) => {
        setText((prev) => prev + emojiData.emoji);
        setShowEmojiPicker(false);
        fileInputRef.current?.focus();
      }}
      theme="light"
    />
  </div>
)}

      {isPopupOpen && (
        <PopupOverlay onClick={() => setIsPopupOpen(false)}>
          <PopupImageContainer onClick={(e) => e.stopPropagation()}>
            <PopupImage src={imagePreview} alt="Preview Full" />
            <PopupClose onClick={() => setIsPopupOpen(false)}>×</PopupClose>
          </PopupImageContainer>
        </PopupOverlay>
      )}
    </InputContainer>
  );

};

export default MessageInput;
