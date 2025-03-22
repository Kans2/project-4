// SettingsPage.js
import React, { useState, useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { ChromePicker } from 'react-color';
import { Send } from 'lucide-react';

const themes = [
    { id: 'light', name: 'Light', background: '#f0f0f0', textColor: '#333' },
    { id: 'dark', name: 'Dark', background: '#282c34', textColor: '#f0f0f0' },
    { id: 'blue', name: 'Blue', background: '#e0f7fa', textColor: '#1565c0' },
    { id: 'green', name: 'Green', background: '#e8f5e9', textColor: '#2e7d32' },
    { id: 'purple', name: 'Purple', background: '#f3e5f5', textColor: '#6a1b9a' },
    { id: 'orange', name: 'Orange', background: '#fff3e0', textColor: '#e65100' },
    { id: 'custom', name: 'Custom', background: '#ffffff', textColor: '#000000' },
];

const PREVIEW_MESSAGES = [
    { id: 1, content: "Hello there! How's your day?", isSent: false },
    { id: 2, content: "It's going well, thanks! Just exploring theme options.", isSent: true },
];

const Settings = () => {
    const [selectedTheme, setSelectedTheme] = useState(themes[0]);
    const [customColor, setCustomColor] = useState('#ffffff');

    useEffect(() => {
        localStorage.setItem('selectedTheme', JSON.stringify(selectedTheme));
    }, [selectedTheme]);

    const handleThemeChange = (theme) => {
        setSelectedTheme(theme);
    };

    const handleColorChange = (color) => {
        setCustomColor(color.hex);
        setSelectedTheme({ ...selectedTheme, background: color.hex });
    };

    return (
        <>
            <GlobalStyle background={selectedTheme.background} textColor={selectedTheme.textColor} />
            <SettingsContainer>
                <ThemeList>
                    {themes.map((theme) => (
                        <ThemeItem
                            key={theme.id}
                            onClick={() => handleThemeChange(theme)}
                            selected={selectedTheme.id === theme.id}
                        >
                            {theme.name}
                        </ThemeItem>
                    ))}
                </ThemeList>

                {selectedTheme.id === 'custom' && (
                    <ColorPickerContainer>
                        <ChromePicker color={customColor} onChange={handleColorChange} />
                    </ColorPickerContainer>
                )}

                {/* Preview Section */}
                <PreviewSection>
                    <PreviewTitle>Preview</PreviewTitle>
                    <PreviewChatContainer background={selectedTheme.background}>
                        <PreviewChatInnerContainer>
                            <ChatHeader>
                                <Avatar>A</Avatar>
                                <ChatInfo>
                                    <UserName>Alice Smith</UserName>
                                    <UserStatus>Online</UserStatus>
                                </ChatInfo>
                            </ChatHeader>
                            <ChatMessages>
                                {PREVIEW_MESSAGES.map((message) => (
                                    <ChatMessage key={message.id} isSent={message.isSent}>
                                        <MessageContent isSent={message.isSent}>
                                            <MessageText>{message.content}</MessageText>
                                            <MessageTime isSent={message.isSent}>12:00 PM</MessageTime>
                                        </MessageContent>
                                    </ChatMessage>
                                ))}
                            </ChatMessages>
                            <ChatInput>
                                <InputText type="text" value="This is a preview" readOnly placeholder="Type a message..." />
                               
                                    <Send size={18} style={{cursor:'pointer'}}/>
                                
                            </ChatInput>
                        </PreviewChatInnerContainer>
                    </PreviewChatContainer>
                </PreviewSection>
            </SettingsContainer>
        </>
    );
};

const GlobalStyle = createGlobalStyle`
    body {
        background: ${(props) => props.background};
        color: ${(props) => props.textColor};
        transition: background 0.3s ease, color 0.3s ease;
    }
`;

const SettingsContainer = styled.div`
    display: flex;
    flex-direction: column;
    padding: 20px;
`;

const ThemeList = styled.div`
    display: flex;
    margin-bottom: 20px;
`;

const ThemeItem = styled.div`
    padding: 10px 15px;
    border: 1px solid #ccc;
    margin-right: 10px;
    cursor: pointer;
    background: ${(props) => (props.selected ? '#e0e0e0' : 'transparent')};
`;

const ColorPickerContainer = styled.div`
    margin-bottom: 20px;
`;

const PreviewSection = styled.div`
    margin-top: 20px;
`;

const PreviewTitle = styled.h3`
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 10px;
`;

const PreviewChatContainer = styled.div`
    border: 1px solid #ccc;
    border-radius: 8px;
    overflow: hidden;
    background-color: ${(props) => props.background};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const PreviewChatInnerContainer = styled.div`
    max-width: 400px;
    margin: 0 auto;
`;

const ChatHeader = styled.div`
    padding: 12px;
    border-bottom: 1px solid #eee;
    background-color: #f0f0f0;
    display: flex;
    align-items: center;
`;

const Avatar = styled.div`
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: #007bff;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    margin-right: 10px;
`;

const ChatInfo = styled.div`
    display: flex;
    flex-direction: column;
`;

const UserName = styled.h3`
    font-size: 0.9rem;
    font-weight: 600;
`;

const UserStatus = styled.p`
    font-size: 0.8rem;
    color: #888;
`;

const ChatMessages = styled.div`
    padding: 12px;
    space-y: 8px;
    min-height: 150px;
    max-height: 150px;
    overflow-y: auto;
`;

const ChatMessage = styled.div`
    display: flex;
    justify-content: ${(props) => (props.isSent ? 'flex-end' : 'flex-start')};
`;

const MessageContent = styled.div`
    max-width: 80%;
    border-radius: 8px;
    padding: 10px;
    background-color: ${(props) => (props.isSent ? '#007bff' : '#e0e0e0')};
    color: ${(props) => (props.isSent ? 'white' : '#333')};
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
`;

const MessageText = styled.p`
    font-size: 0.9rem;
`;

const MessageTime = styled.p`
    font-size: 0.7rem;
    color: ${(props) => (props.isSent ? 'rgba(255, 255, 255, 0.7)' : '#888')};
    margin-top: 4px;
`;

const ChatInput = styled.div`
    padding: 12px;
    border-top: 1px solid #eee;
    background-color: #f0f0f0;
    display: flex;
    align-items: center;
`;

const InputText = styled;

export default Settings;