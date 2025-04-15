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
    width:288px;
  }

  border-right: 1px solid #ddd;
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
  background-color: #fff;
`;

const SidebarHeader = styled.div`
  border-bottom: 1px solid #ddd;
  width: 100%;
  padding: 20px;
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const ContactsLabel = styled.span`
  font-weight: 600;
  display: none;
  @media (min-width: 1024px) {
    display: block;
    font-size: 1rem;
  }
`;

const FilterButton = styled.button`
  background: ${(props) => (props.active ? '#e0f7ea' : 'transparent')};
  border: none;
  border-radius: 6px;
  padding: 6px 10px;
  cursor: pointer;
  font-size: 0.875rem;
  color: ${(props) => (props.active ? '#047857' : '#555')};
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: #d1fae5;
    color: #065f46;
  }

  @media (max-width: 1023px) {
    display: none; /* hide original on mobile */
  }
`;



const UserList = styled.div`
  overflow-y: auto;
  width: 100%;
  padding-top: 12px;
  flex-grow: 1;
`;

const SectionTitle = styled.div`
  padding: 0 16px;
  margin: 10px 0 4px;
  font-size: 0.875rem;
  color: #999;
  font-weight: 600;
`;

const UserButton = styled.button`
  width: 100%;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: ${(props) => (props.isSelected ? '#f0f4f8' : 'transparent')};
  transition: background-color 0.2s ease;
  border: none;
  cursor: pointer;
  &:hover {
    background-color: #f7fafd;
  }
`;

const AvatarContainer = styled.div`
  position: relative;
`;

const AvatarImage = styled.img`
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 50%;
`;

const OnlineDot = styled.span`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 0.75rem;
  height: 0.75rem;
  background-color: #22c55e;
  border-radius: 50%;
  border: 0.125rem solid #fff;
  box-shadow: 0 0 0.5rem 0.2rem rgba(34, 197, 94, 0.6);
`;

const FilterWrapper = styled.div`
padding: 12px 16px;

@media (min-width: 1024px) {
  display: none; /* Hide on desktop */
}
`;


const UserInfoContainer = styled.div`
  display: none;
  @media (min-width: 1024px) {
    display: block;
    text-align: left;
    min-width: 0;
    overflow: hidden;
  }
`;

const FullName = styled.div`
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const NoUsersText = styled.div`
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

  const online = users.filter((user) => onlineUsers.includes(user._id));
  const offline = users.filter((user) => !onlineUsers.includes(user._id));

  return (
    <SidebarContainer>
      <SidebarHeader>
        <HeaderContent>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={22} />
            <ContactsLabel>Contacts</ContactsLabel>
          </div>
          <FilterButton
            onClick={() => setShowOnlineOnly((prev) => !prev)}
            active={showOnlineOnly}
          >
            {showOnlineOnly ? 'Show All' : 'Show Online'}
          </FilterButton>
        </HeaderContent>
      </SidebarHeader>
      <FilterWrapper>
  <FilterButton
    onClick={() => setShowOnlineOnly((prev) => !prev)}
    active={showOnlineOnly}
    style={{ display: 'block' }} // override display none from styled-component
  >
    {showOnlineOnly ? 'Show All' : 'Show Online'}
  </FilterButton>
</FilterWrapper>


      <UserList>
        {showOnlineOnly ? (
          <>
            {online.length > 0 ? (
              <>
                <SectionTitle>Online</SectionTitle>
                {online.map((user) => (
                  <UserButton
                    key={user._id}
                    onClick={() => setSelectedUser(user)}
                    isSelected={selectedUser && selectedUser._id === user._id}
                  >
                    <AvatarContainer>
                      <AvatarImage src={user.image || 'images/avatar.jpg'} alt={user.name} />
                      <OnlineDot />
                    </AvatarContainer>
                    <UserInfoContainer>
                      <FullName>{user.name}</FullName>
                    </UserInfoContainer>
                  </UserButton>
                ))}
              </>
            ) : (
              <NoUsersText>No online users</NoUsersText>
            )}
          </>
        ) : (
          <>
            {online.length > 0 && (
              <>
                <SectionTitle>Online</SectionTitle>
                {online.map((user) => (
                  <UserButton
                    key={user._id}
                    onClick={() => setSelectedUser(user)}
                    isSelected={selectedUser && selectedUser._id === user._id}
                  >
                    <AvatarContainer>
                      <AvatarImage src={user.image || '/avatar.jpg'} alt={user.name} />
                      <OnlineDot />
                    </AvatarContainer>
                    <UserInfoContainer>
                      <FullName>{user.name}</FullName>
                    </UserInfoContainer>
                  </UserButton>
                ))}
              </>
            )}
            {offline.length > 0 && (
              <>
                <SectionTitle>Offline</SectionTitle>
                {offline.map((user) => (
                  <UserButton
                    key={user._id}
                    onClick={() => setSelectedUser(user)}
                    isSelected={selectedUser && selectedUser._id === user._id}
                  >
                    <AvatarContainer>
                      <AvatarImage src={user.image || '/avatar.jpg'} alt={user.name} />
                    </AvatarContainer>
                    <UserInfoContainer>
                      <FullName>{user.name}</FullName>
                    </UserInfoContainer>
                  </UserButton>
                ))}
              </>
            )}
            {users.length === 0 && <NoUsersText>No users found</NoUsersText>}
          </>
        )}
      </UserList>
    </SidebarContainer>
  );
};

export default Sidebar;
