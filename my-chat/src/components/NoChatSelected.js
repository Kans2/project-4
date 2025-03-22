// NoChatSelected.js
import React from 'react';
import styled, { keyframes } from 'styled-components';
import { MessageCircle } from 'lucide-react'; // Assuming you have react-feather installed

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const NoChatSelectedContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  color: #888;
  animation: ${fadeIn} 0.5s ease-out;
`;

const WelcomeIcon = styled(MessageCircle)`
  width: 60px;
  height: 60px;
  color: #007bff;
  margin-bottom: 20px;
`;

const WelcomeMessage = styled.p`
  font-size: 1.8rem;
  font-weight: 500;
  margin-bottom: 10px;
`;

const SubMessage = styled.p`
  font-size: 1.1rem;
`;

const NoChatSelected = () => {
  return (
    <NoChatSelectedContainer>
      <WelcomeIcon />
      <WelcomeMessage>Welcome to the Chat!</WelcomeMessage>
      <SubMessage>Select a user to start chatting.</SubMessage>
    </NoChatSelectedContainer>
  );
};

export default NoChatSelected;