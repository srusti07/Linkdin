import React from 'react';
import { NavLink } from 'react-router-dom';
import { ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  textDecoration: 'none',
  color: 'inherit',
  width: '100%',
  '&.active .MuiListItemButton-root': {
    backgroundColor: theme.palette.action.selected,
    borderLeft: `4px solid ${theme.palette.primary.main}`,
  },
  '&.active .MuiListItemIcon-root': {
    color: theme.palette.primary.main,
  },
}));

const SidebarItem = ({ icon, text, path }) => {
  return (
    <ListItem disablePadding>
      <StyledNavLink to={path} end={path === '/'}>
        <ListItemButton>
          <ListItemIcon>{icon}</ListItemIcon>
          <ListItemText primary={text} />
        </ListItemButton>
      </StyledNavLink>
    </ListItem>
  );
};

export default SidebarItem;