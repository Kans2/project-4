import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, LogOut } from 'lucide-react';
import styled from 'styled-components';
import { useAuthStore } from '../store/useAuthStore';

const NavbarContainer = styled.nav`
  background-color: #f8f9fa;
  padding: 1rem;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  border-bottom: 1px solid #e0e0e0;
`;

const NavItem = styled.div`
  margin-left: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
`;

const Navbar = () => {
  const navigate = useNavigate();
  const { authUser, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <NavbarContainer>
      {authUser && (
        <>
          <NavItem onClick={() => navigate('/profile')}>
            <IconWrapper>
              <User size={20} />
            </IconWrapper>
            <span>Profile</span>
          </NavItem>
          
          <NavItem onClick={() => navigate('/settings')}>
            <IconWrapper>
              <Settings size={20} />
            </IconWrapper>
            <span>Settings</span>
          </NavItem>

          <NavItem onClick={handleLogout}>
            <IconWrapper>
              <LogOut size={20} />
            </IconWrapper>
            <span>Logout</span>
          </NavItem>
        </>
      )}
    </NavbarContainer>
  );
};

export default Navbar;
