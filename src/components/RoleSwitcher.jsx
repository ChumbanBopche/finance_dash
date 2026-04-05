import React from 'react';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import { ShieldCheck, User } from 'lucide-react'; // Added User here
import { useApp } from '../context/AppContext';

const RoleSwitcher = () => {
  const { role, setRole } = useApp();

  const handleRoleChange = (event, newRole) => {
    if (newRole !== null) {
      setRole(newRole);
    }
  };

  return (
    <ToggleButtonGroup
      value={role}
      exclusive
      onChange={handleRoleChange}
      aria-label="user role"
      size="small"
      color="primary"
      sx={{ 
        backgroundColor: 'white',
        '& .MuiToggleButton-root': { px: 3 } 
      }}
    >
      <ToggleButton value="viewer" className="flex gap-2 capitalize">
        <User size={16} />
        Viewer
      </ToggleButton>
      <ToggleButton value="admin" className="flex gap-2 capitalize">
        <ShieldCheck size={16} />
        Admin
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default RoleSwitcher;