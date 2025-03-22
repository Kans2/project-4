import React from 'react';
import styled, { keyframes } from 'styled-components';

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

const SkeletonContainer = styled.div`
  flex-grow: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ChatItem = styled.div`
  display: flex;
  align-items: flex-start;
  flex-direction: ${(props) => (props.isStart ? 'row' : 'row-reverse')};
  gap: 16px;
`;

const AvatarContainer = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
`;

const AvatarSkeleton = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: #f0f0f0;
  animation: ${skeletonAnimation} 1.5s infinite ease-in-out;
`;

const HeaderSkeleton = styled.div`
  height: 16px;
  width: 64px;
  margin-bottom: 4px;
  background-color: #f0f0f0;
  animation: ${skeletonAnimation} 1.5s infinite ease-in-out;
`;

const BubbleSkeleton = styled.div`
  height: 64px;
  width: 200px;
  background-color: #f0f0f0;
  animation: ${skeletonAnimation} 1.5s infinite ease-in-out;
`;

const MessageSkeleton = () => {
    const skeletonMessages = Array(6).fill(null);

    return (
        <SkeletonContainer>
            {skeletonMessages.map((_, idx) => (
                <ChatItem key={idx} isStart={idx % 2 === 0}>
                    <AvatarContainer>
                        <AvatarSkeleton />
                    </AvatarContainer>
                    <div>
                        <HeaderSkeleton />
                        <BubbleSkeleton />
                    </div>
                </ChatItem>
            ))}
        </SkeletonContainer>
    );
};

export default MessageSkeleton;