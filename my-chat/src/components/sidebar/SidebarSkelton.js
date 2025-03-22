import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Users } from 'lucide-react';

const skeletonAnimation = keyframes`
  0% {
    background-color: #f0f0f0;
  }
  50% {
    background-color: #e0e0e0;
  }
  100% {
    background-color: #f0f0f0;
  }
`;

const SidebarSkeletonContainer = styled.aside`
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

const SkeletonList = styled.div`
  overflow-y: auto;
  width: 100%;
  padding-top: 12px;
`;

const SkeletonItem = styled.div`
  width: 100%;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const AvatarSkeleton = styled.div`
  position: relative;
  margin-left: auto;
  margin-right: auto;
  @media (min-width: 1024px) {
    margin-left: 0;
  }
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #f0f0f0;
  animation: ${skeletonAnimation} 1.5s infinite ease-in-out;
`;

const UserInfoSkeleton = styled.div`
  display: none;
  @media (min-width: 1024px) {
    display: block;
    text-align: left;
    min-width: 0;
    flex: 1;
  }
`;

const NameSkeleton = styled.div`
  height: 16px;
  width: 128px;
  margin-bottom: 8px;
  background-color: #f0f0f0;
  animation: ${skeletonAnimation} 1.5s infinite ease-in-out;
`;

const StatusSkeleton = styled.div`
  height: 12px;
  width: 64px;
  background-color: #f0f0f0;
  animation: ${skeletonAnimation} 1.5s infinite ease-in-out;
`;

const SidebarSkeleton = () => {
  const skeletonContacts = Array(8).fill(null);

  return (
    <SidebarSkeletonContainer>
      <SidebarHeader>
        <HeaderContent>
          <Users size={24} />
          <ContactsLabel>Contacts</ContactsLabel>
        </HeaderContent>
      </SidebarHeader>

      <SkeletonList>
        {skeletonContacts.map((_, idx) => (
          <SkeletonItem key={idx}>
            <AvatarSkeleton />
            <UserInfoSkeleton>
              <NameSkeleton />
              <StatusSkeleton />
            </UserInfoSkeleton>
          </SkeletonItem>
        ))}
      </SkeletonList>
    </SidebarSkeletonContainer>
  );
};

export default SidebarSkeleton;