import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import CorporateFareIcon from '@mui/icons-material/CorporateFare'; 

export default function MenuSuperior({ onLogout }) {
  return (
    <AppBar position="static" sx={{ backgroundColor: 'primary.main', borderBottom: '5px solid #000000' }}>
      <Toolbar sx={{ padding: '0 24px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <CorporateFareIcon sx={{ color: '#ffffff', mr: 1.5, fontSize: 32 }} />
          <Typography variant="h6" component="div" sx={{ fontWeight: 800, letterSpacing: '1px', color: '#ffffff' }}>
           WORK<span style={{ color: '#000000', backgroundColor: '#ffffff', padding: '2px 6px', marginLeft: '6px', borderRadius: '4px' }}>MANAGEMENT</span>
          </Typography>
        </Box>
        
        <Button 
          onClick={onLogout} 
          sx={{ 
            color: '#ffffff', 
            fontWeight: 'bold',
            border: '2px solid rgba(255,255,255,0.3)',
            '&:hover': { backgroundColor: '#000000', borderColor: '#000000', color: '#ffffff', transform: 'none', boxShadow: 'none' } 
          }}
        >
          Sair
        </Button>
      </Toolbar>
    </AppBar>
  );
}