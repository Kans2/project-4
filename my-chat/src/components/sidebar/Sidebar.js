import React, { useEffect } from 'react';
import  useChatStore  from '../../store/useChatStore.js';
import SidebarSkeleton from './SidebarSkelton.js';
import { Users } from 'lucide-react';
import styled from 'styled-components';

const SidebarContainer = styled.aside`
  height: 100%;
  width: 80px;
  @media (min-width: 1024px) {
    width: 288px;
  }
  border-right: 1px solid #ddd;
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
`;

const SidebarHeader = styled.div`
  border-bottom: 1px solid #ddd;
  width: 100%;
  padding: 20px;
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ContactsLabel = styled.span`
  font-weight: 500;
  display: none;
  @media (min-width: 1024px) {
    display: block;
  }
`;

const UserList = styled.div`
  overflow-y: auto;
  width: 100%;
  padding-top: 12px;
`;

const UserButton = styled.button`
  width: 100%;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: ${(props) => (props.isSelected ? '#e0e0e0' : 'transparent')};
  transition: background-color 0.2s ease;
  &:hover {
    background-color: #f0f0f0;
  }
`;

const AvatarContainer = styled.div`
  position: relative;
  margin-left: auto;
  margin-right: auto;
  @media (min-width: 1024px) {
    margin-left: 0;
  }
`;

const AvatarImage = styled.img`
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 50%;
`;

const UserInfoContainer = styled.div`
  display: none;
  @media (min-width: 1024px) {
    display: block;
    text-align: left;
    min-width: 0;
  }
`;

const FullName = styled.div`
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const OnlineStatus = styled.div`
  font-size: 0.875rem;
  color: #888;
`;

const Sidebar = () => {
    const { getUsers, users, selectedUser, setSelectedUser, isUserLoading } = useChatStore();

     const onlineUsers = [];

    useEffect(() => {
        getUsers();
    }, [getUsers]);

    if (isUserLoading) return <SidebarSkeleton />;

    return (
        <SidebarContainer>
            <SidebarHeader>
                <HeaderContent>
                    <Users size={24} />
                    <ContactsLabel>Contacts</ContactsLabel>
                </HeaderContent>
            </SidebarHeader>

            <UserList>
                {users.map((user) => (
                    <UserButton
                        key={user._id}
                        onClick={() => setSelectedUser(user)}
                        isSelected={selectedUser && selectedUser._id === user._id}
                    >
                        <AvatarContainer>
                            <AvatarImage src={user.image || '/avatar.jpg' } alt={user.name} />
                            {/* Replace with your online status logic if needed */}
                           {onlineUsers.includes(user._id) && (<span/>)}
                        </AvatarContainer>
                        <UserInfoContainer>
                            <FullName>{user.name}</FullName>
                            <div>
                           {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                           </div>
                        </UserInfoContainer>
                    </UserButton>
                ))}
            </UserList>
        </SidebarContainer>
    );
};

export default Sidebar;