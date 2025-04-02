import React, { useEffect, useState } from 'react';
import useChatStore from '../../store/useChatStore.js';
import SidebarSkeleton from './SidebarSkelton.js';
import { Users } from 'lucide-react';
import styled from 'styled-components';
import { useAuthStore } from '../../store/useAuthStore.js';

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
  justify-content: space-between; /* Added space between title and toggle */
  gap: 8px;
  width: 100%; /* Ensure header takes full width */
`;

const ContactsLabel = styled.span`
  font-weight: 500;
  display: none;
  @media (min-width: 1024px) {
    display: block;
  }
`;

const FilterButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.875rem;
  color: #555;
  outline: none;
  &:hover {
    color: #333;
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

const NoOnlineUsers = styled.div`
  padding: 20px;
  text-align: center;
  color: #777;
`;

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUserLoading } = useChatStore();
  const onlineUsers = useAuthStore((state) => state.onlineUsers);
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  if (isUserLoading) return <SidebarSkeleton />;

  const usersToDisplay = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  return (
    <SidebarContainer>
      <SidebarHeader>
        <HeaderContent>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={24} />
            <ContactsLabel>Contacts</ContactsLabel>
          </div>
          <FilterButton onClick={() => setShowOnlineOnly(!showOnlineOnly)}>
            {showOnlineOnly ? 'Show All' : 'Show Online'}
          </FilterButton>
        </HeaderContent>
      </SidebarHeader>

      <UserList>
        {usersToDisplay.length > 0 ? (
          usersToDisplay.map((user) => (
            <UserButton
              key={user._id}
              onClick={() => setSelectedUser(user)}
              isSelected={selectedUser && selectedUser._id === user._id}
            >
              <AvatarContainer>
                <AvatarImage src={user.image || '/avatar.jpg'} alt={user.name} />
                {onlineUsers.includes(user._id) && (
                  <span
                  style={{
  position: 'absolute',
  bottom: 0,
  right: 0,
  width: '0.75rem',
  height: '0.75rem',
  backgroundColor: '#22c55e',
  borderRadius: '50%',
  border: '0.125rem solid #1e293b',
  boxShadow: '0 0 0.5rem 0.2rem rgba(34, 197, 94, 0.7)', /* Glowing effect */
}}
                  />
                )}
              </AvatarContainer>
              <UserInfoContainer>
                <FullName>{user.name}</FullName>
                <div>
                  {onlineUsers.includes(user._id) && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        width: '0.75rem',
                        height: '0.75rem',
                        backgroundColor: '#22c55e',
                        borderRadius: '50%',
                        border: '0.125rem solid #1e293b',
                      }}
                    />
                  )}
                </div>
              </UserInfoContainer>
            </UserButton>
          ))
        ) : (
          <NoOnlineUsers>
            {showOnlineOnly ? 'No online users' : 'No users available'}
          </NoOnlineUsers>
        )}
      </UserList>
    </SidebarContainer>
  );
};

export default Sidebar;