
import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { Paperclip, Send, X } from 'lucide-react';
import  useChatStore  from '../store/useChatStore.js';

const InputContainer = styled.div`
  padding: 1rem;
  border-top: 1px solid #ddd;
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
`;

const SendButton = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
`;

const ImagePreviewContainer = styled.div`
  position: relative;
  margin-top: 0.5rem;
  max-height: 150px;
  overflow: hidden;
`;

const PreviewImage = styled.img`
  width: 100%;
  object-fit: contain;
`;

const CancelButton = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  padding: 0.2rem;
  cursor: pointer;
  border-radius: 4px;
`;

const FileInput = styled.input`
    display:none;
`;

const MessageInput = () => {
    const [text, setText] = useState('');
    const [imagePreview, setImagePreview] = useState(null);
    const sendMessage = useChatStore((state) => state.sendMessage);
    const fileInputRef = useRef(null);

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
            fileInputRef.current.value = "";
        }
    };

    return (
        <InputContainer>
            <Paperclip onClick={() => fileInputRef.current.click()}/>
            <FileInput type="file" accept="image/*" onChange={handleImageUpload} ref={fileInputRef} />
            <InputField
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message..."
            />
            <SendButton onClick={handleSendMessage}>
                <Send />
            </SendButton>
            {imagePreview && (
                <ImagePreviewContainer>
                    <PreviewImage src={imagePreview} alt="Preview" />
                    <CancelButton onClick={handleCancelImage}>
                        <X />
                    </CancelButton>
                </ImagePreviewContainer>
            )}
        </InputContainer>
    );
};

export default MessageInput;