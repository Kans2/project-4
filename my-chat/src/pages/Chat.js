// Chat.js
import React from 'react';
import  useChatStore  from '../store/useChatStore.js';
import Sidebar from '../components/sidebar/Sidebar.js';
import NoChatSelected from '../components/NoChatSelected.js';
import ChatContainer from '../components/ChatContainer.js';
import styled from 'styled-components';
import Navbar from '../components/Navbar.js';

const PageContainer = styled.div`
  height: 100vh;
  background-color: #f2f2f2;
`;

const ContentContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 50px;
  padding-left: 16px;
  padding-right: 16px;
`;

const ChatWrapper = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 1200px;
  height: calc(100vh - 128px);
`;

const ChatContent = styled.div`
  display: flex;
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
`;



const Chat = () => {
    const { selectedUser } = useChatStore();

    return (
        <PageContainer>
        <Navbar/>
            <ContentContainer>
                <ChatWrapper>
                    <ChatContent>
                        <Sidebar />
                        {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
                    </ChatContent>
                </ChatWrapper>
            </ContentContainer>
        </PageContainer>
    );
};

export default Chat;