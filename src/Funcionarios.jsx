import { useState, useEffect } from 'react';
import { Container, Typography, TextField, Box, Paper, InputAdornment } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import SearchIcon from '@mui/icons-material/Search';

const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'nome', headerName: 'Nome do Colaborador', flex: 1, minWidth: 200 },
  { field: 'cargo', headerName: 'Cargo Atual', width: 200 },
  { 
    field: 'salario', 
    headerName: 'Remuneração', 
    width: 180,
    valueFormatter: (params) => {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(params.value);
    }
  },
];

export default function Funcionarios() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    fetch('http://localhost:8080/api/funcionarios')
      .then(response => response.json())
      .then(data => setFuncionarios(data))
      .catch(error => console.error("Erro", error));
  }, []);

  const funcionariosFiltrados = funcionarios.filter(f => 
    f.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#000000' }}>
          Quadro de Funcionários
        </Typography>
        
        <TextField
          placeholder="Buscar por nome..."
          variant="outlined"
          size="small"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          sx={{ width: 300, bgcolor: 'white' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: '#000000' }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Paper elevation={4} sx={{ height: 450, width: '100%', overflow: 'hidden', borderRadius: 2 }}>
        <DataGrid
          rows={funcionariosFiltrados}
          columns={columns}
          initialState={{
            pagination: { paginationModel: { page: 0, pageSize: 5 } },
          }}
          pageSizeOptions={[5, 10]}
          disableRowSelectionOnClick
          sx={{
            border: 'none',
            
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#000000',
              color: '#ffffff',
              fontSize: '1rem',
              fontWeight: 'bold',
            },
           
            '& .MuiDataGrid-iconButtonContainer': {
              visibility: 'visible',
              color: '#ffffff',
            },
            '& .MuiDataGrid-sortIcon': {
              color: '#ffffff',
            },
            
            '& .MuiDataGrid-row:hover': {
              backgroundColor: '#e6f4ea', 
            }
          }}
        />
      </Paper>
    </Container>
  );
}