import { useEffect, useState } from 'react';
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
  Chip
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useNavigate } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import type { ParqueResponse } from '../types/ParquesTypes';
import { parqueService } from '../services/ParqueService';


const Parques = () => {
  const navigate = useNavigate();
  const [parques, setParques] = useState<ParqueResponse[]>([]);

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    parqueService.listar().then(data => setParques(data)).catch(err => console.error(err));
  }, []);

  const handleEliminar = async (id: number, e: React.MouseEvent) => {
      e.stopPropagation();
      if (window.confirm('¿Estás seguro de que deseas eliminar este parque?')) {
        try {
          await parqueService.eliminarPorId(id);
          const data = await parqueService.listar();
          setParques(data);
        } catch (err) {
          console.error("Error al eliminar parque:", err);
          alert("No se pudo eliminar el registro.");
        }
      }
    };
  

  // Filtrado básico por búsqueda
  const filteredParques = parques.filter(p => 
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tipoParque.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      {/* Cabecera */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#333' }}>
          Gestión de Parques
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          sx={{ backgroundColor: '#2e7d32', '&:hover': { backgroundColor: '#1b5e20' } }}
          onClick={() => navigate('/parques/nuevo')} // Redirige a formulario de creación
        >
          Nuevo Parque
        </Button>
      </Box>

      {/* Buscador */}
      <Paper sx={{ p: 2, mb: 3, boxShadow: 1, borderRadius: 2 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Buscar parque por nombre o domicilio..."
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

      {/* Tabla limpia y resumida */}
      <TableContainer component={Paper} sx={{ boxShadow: 2, borderRadius: 2 }}>
        <Table aria-label="tabla de parques">
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Nombre</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Tipo</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Domicilio</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredParques.length > 0 ? (
              filteredParques.map((parque) => (
                <TableRow key={parque.id} hover>
                  <TableCell sx={{ fontWeight: '500' }}>{parque.nombre}</TableCell>
                  <TableCell>
                    <Chip 
                      label={parque.tipoParque} 
                      size="small" 
                      color={parque.tipoParque === 'NACIONAL' ? 'primary' : 'success'} 
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>{parque.domicilio}</TableCell>
                  <TableCell align="right">
                    {/* Botón para ver el detalle y editar */}
                    <IconButton 
                      color="primary" 
                      size="small" 
                      title="Ver detalle / Editar"
                      onClick={() => navigate(`/parques/${parque.id}`)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton 
                      color="error" 
                      size="small" 
                      title="Eliminar"
                      onClick={(e) => handleEliminar(parque.id, e)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                  No se encontraron parques registrados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default Parques;