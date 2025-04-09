import React from 'react';
import { X } from 'lucide-react';
import {useEffect} from 'react';
import  useChatStore  from '../store/useChatStore.js';
//import { useAuthStore } from '../store/useAuthStore';
import styled from 'styled-components';
import { useAuthStore } from '../store/useAuthStore.js';
import ThemeToggle from './ToogleTheme.js';

const HeaderContainer = styled.div`
  width:100%;
  padding: 10px;
  border-bottom: 1px solid #ddd;
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const UserInfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const AvatarContainer = styled.div`
  position: relative;
`;

const AvatarImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
`;

const UserDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

const FullName = styled.h3`
  font-weight: 500;
  margin: 0;
`;

const OnlineStatus = styled.p`
  font-size: 0.875rem;
  color: #888;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
`;

const ChatHeader = () => {
    const { selectedUser, setSelectedUser ,typingUsers} = useChatStore();
    
      
        const onlineUsers = useAuthStore((state) => state.onlineUsers);

    if (!selectedUser) return null; // Or render a placeholder
  
    const isTyping = typingUsers.includes(selectedUser._id); // ✅ Check if user is typing

    return (
        <HeaderContainer>
            <HeaderContent>
                <UserInfoContainer>
                    <AvatarContainer>
                        <AvatarImage src={selectedUser.image || './avatar.jpg'} alt={selectedUser.name} />
                    </AvatarContainer>
                    <UserDetails>
                        <FullName>{selectedUser.name}</FullName>
                        <OnlineStatus>
                            {onlineUsers.includes(selectedUser._id) ? 'Online' : 'Offline'}
                        </OnlineStatus>
                        {isTyping && (
                          <span style={{ color: '#0d6efd', fontSize: '0.75rem' }}>
                            Typing...
                          </span>
                        )}
                    </UserDetails>
                </UserInfoContainer>
                <CloseButton onClick={() => setSelectedUser(null)}>
                    <X />
                </CloseButton>
            </HeaderContent>
        </HeaderContainer>
    );
};

export default ChatHeader;