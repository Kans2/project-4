import React from 'react';
import useChatStore from '../store/useChatStore';
import { useEffect } from 'react';
import styled from 'styled-components';
import ChatHeader from './ChatHeader.js';
import MessageInput from '../components/MessageInput.js';
import MessageSkeleton from '../components/MessageSkeleton.js';
export default function ChatContainer() {

  const {messages,getMessages,isMessagesLoading,selectedUser} = useChatStore();

  useEffect(()=>{
    getMessages(selectedUser._id)
  },[selectedUser._id,getMessages]);
  
  const Skelton = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

  if(isMessagesLoading) return (
   <Skelton>
      <ChatHeader/>
      <MessageSkeleton/>
      <MessageInput/>
    </Skelton>
  )
  return (
      <div>
        <ChatHeader/>
        <p>messages........</p>
        <MessageInput/>
      </div>
  )
}
