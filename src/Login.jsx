import { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, Alert, Avatar } from '@mui/material';
import LockPersonIcon from '@mui/icons-material/LockPerson';

export default function Login({ onLoginSuccess }) {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, senha })
      });
      
      const isLogado = await response.json();
      
      if (isLogado) {
        setErro(false);
        onLoginSuccess();
      } else {
        setErro(true);
      }
    } catch (error) {
      console.error("Erro ao conectar", error);
      setErro(true);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <Paper 
        elevation={10} 
        sx={{ 
          padding: 5, 
          width: '100%', 
          maxWidth: 420,
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          borderTop: '8px solid #064e3b', // Linha grossa verde escura
          borderRadius: 2
        }}
      >
        <Avatar sx={{ mb: 2, bgcolor: '#000000', width: 64, height: 64 }}>
          <LockPersonIcon sx={{ color: '#ffffff', fontSize: 32 }} />
        </Avatar>

        <Typography variant="h5" align="center" gutterBottom sx={{ mb: 1, letterSpacing: '-0.5px' }}>
          Acesso ao Sistema
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4, fontWeight: 'bold' }}>
          Insira suas credenciais
        </Typography>
        
        {erro && <Alert severity="error" sx={{ mb: 3, width: '100%' }}>Credenciais inválidas.</Alert>}

        <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 3, width: '100%' }}>
          <TextField 
            label="Usuário" 
            variant="outlined" 
            fullWidth 
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
          <TextField 
            label="Senha" 
            type="password" 
            variant="outlined" 
            fullWidth 
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary" size="large" fullWidth sx={{ mt: 1 }}>
            Entrar
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}