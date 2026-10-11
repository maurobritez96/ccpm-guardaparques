import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  IconButton, 
  TextField,
  InputAdornment,
  Chip,
  CircularProgress
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { guardaparqueService } from '../services/GuardaparqueService';
import type { GuardaparqueResponse } from '../types/GuardaparquesTypes';

const Guardaparques = () => {
  const navigate = useNavigate();
  const [guardaparques, setGuardaparques] = useState<GuardaparqueResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const cargarGuardaparques = async () => {
      try {
        setLoading(true);
        const data = await guardaparqueService.listar();
        setGuardaparques(data);
      } catch (err) {
        console.error("Error al listar guardaparques:", err);
      } finally {
        setLoading(false);
      }
    };

    cargarGuardaparques();
  }, []);

  const handleEliminar = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('¿Estás seguro de que deseas eliminar este guardaparque?')) {
      try {
        await guardaparqueService.eliminarPorId(id);
        const data = await guardaparqueService.listar();
        setGuardaparques(data);
      } catch (err) {
        console.error("Error al eliminar guardaparque:", err);
        alert("No se pudo eliminar el registro.");
      }
    }
  };

  const filteredGuardaparques = guardaparques.filter(g => 
    `${g.nombre} ${g.apellido} ${g.dni}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.departamento.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      {/* Cabecera */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#333' }}>
          Gestión de Guardaparques
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          sx={{ backgroundColor: '#2e7d32', '&:hover': { backgroundColor: '#1b5e20' } }}
          onClick={() => navigate('/guardaparques/nuevo')}
        >
          Nuevo Guardaparque
        </Button>
      </Box>

      {/* Buscador */}
      <Paper sx={{ p: 2, mb: 3, boxShadow: 1, borderRadius: 2 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Buscar por nombre, apellido, DNI o departamento..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />
      </Paper>

      {/* Tabla */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ boxShadow: 2, borderRadius: 2 }}>
          <Table aria-label="tabla de guardaparques">
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Nombre y Apellido</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>DNI</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Título</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Departamento</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Parque Asignado</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredGuardaparques.length > 0 ? (
                filteredGuardaparques.map((g) => (
                  <TableRow key={g.id} hover sx={{ cursor: 'pointer' }} onClick={() => navigate(`/guardaparques/${g.id}`)}>
                    <TableCell sx={{ fontWeight: '500' }}>{`${g.apellido}, ${g.nombre}`}</TableCell>
                    <TableCell>{g.dni}</TableCell>
                    <TableCell>
                      <Chip label={g.titulo} size="small" variant="outlined" color="primary" />
                    </TableCell>
                    <TableCell>{g.departamento}</TableCell>
                    <TableCell>{g.parque ? g.parque.nombre : 'Sin asignar'}</TableCell>
                    <TableCell align="right">
                      <IconButton 
                        color="primary" 
                        size="small" 
                        title="Ver detalle"
                        onClick={(e) => { e.stopPropagation(); navigate(`/guardaparques/${g.id}`); }}
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton 
                        color="error" 
                        size="small" 
                        title="Eliminar"
                        onClick={(e) => handleEliminar(g.id, e)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No se encontraron guardaparques registrados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

export default Guardaparques;