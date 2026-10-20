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
  CircularProgress,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Alert
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import ClearIcon from '@mui/icons-material/Clear';
import { useNavigate } from 'react-router-dom';
import { guardaparqueService } from '../services/GuardaparqueService';
import type { GuardaparqueResponse } from '../types/GuardaparquesTypes';
import type { AxiosError } from 'axios';
import type { BackendErrorResponse } from '../types/ErrorType';

const Guardaparques = () => {
  const navigate = useNavigate();
  const [guardaparques, setGuardaparques] = useState<GuardaparqueResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Estados para filtros combinados independientes
  const [filtroApellido, setFiltroApellido] = useState('');
  const [filtroNombre, setFiltroNombre] = useState('');
  const [filtroDepartamento, setFiltroDepartamento] = useState('');

  // Estados para el diálogo de eliminación y manejo de errores
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [guardaparqueIdAEliminar, setGuardaparqueIdAEliminar] = useState<number | null>(null);
  const [errorMensaje, setErrorMensaje] = useState<string | null>(null);

  useEffect(() => {
    const cargarInicial = async () => {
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
    cargarInicial();
  }, []);

  // Filtrar al buscar
  const handleSearchSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await guardaparqueService.listar(
        filtroApellido || undefined,
        filtroNombre || undefined,
        filtroDepartamento || undefined
      );
      setGuardaparques(data);
    } catch (err) {
      console.error("Error al filtrar guardaparques:", err);
    } finally {
      setLoading(false);
    }
  };

  const limpiarFiltros = async () => {
    setFiltroApellido('');
    setFiltroNombre('');
    setFiltroDepartamento('');
    try {
      setLoading(true);
      const data = await guardaparqueService.listar();
      setGuardaparques(data);
    } catch (err) {
      console.error("Error al limpiar filtros:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDeleteDialog = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setErrorMensaje(null);
    setGuardaparqueIdAEliminar(id);
    setOpenDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    if (guardaparqueIdAEliminar !== null) {
      try {
        await guardaparqueService.eliminarPorId(guardaparqueIdAEliminar);
        setOpenDeleteDialog(false);
        setGuardaparqueIdAEliminar(null);
        
        // Recargar la lista actual aplicando los filtros vigentes
        setLoading(true);
        const data = await guardaparqueService.listar(
          filtroApellido || undefined,
          filtroNombre || undefined,
          filtroDepartamento || undefined
        );
        setGuardaparques(data);
      } catch (err: unknown) {
        console.error("Error al eliminar guardaparque:", err);
        const axiosError = err as AxiosError<BackendErrorResponse>;
        const mensajeBackend = axiosError.response?.data?.mensaje || "No se pudo eliminar el registro.";
        setErrorMensaje(mensajeBackend);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Box >
      {/* Cabecera */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'var(--color-text-main)', fontSize: { xs: '1.5rem', md: '2.125rem' } }}>
          Gestión de Guardaparques
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          sx={{ backgroundColor: 'var(--color-primary-dark)', '&:hover': { backgroundColor: 'var(--color-primary-dark' } }}
          onClick={() => navigate('/guardaparques/nuevo')}
        >
          Nuevo Guardaparque
        </Button>
      </Box>

      {/* Panel de Filtros Combinados */}
      <Paper component="form" onSubmit={handleSearchSubmit} sx={{ p: 2, mb: 3, boxShadow: 1, borderRadius: 2 }}>
        <Grid container spacing={2} sx={{ alignItems: 'center' }}>
          <Grid size={{xs: 12, md: 3}}>
            <TextField
              fullWidth
              size="small"
              label="Filtrar por apellido"
              placeholder="Ej. Pérez..."
              value={filtroApellido}
              onChange={(e) => setFiltroApellido(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                }
              }}
            />
          </Grid>
          <Grid size={{xs: 12, md: 3}}>
            <TextField
              fullWidth
              size="small"
              label="Filtrar por nombre"
              placeholder="Ej. Carlos..."
              value={filtroNombre}
              onChange={(e) => setFiltroNombre(e.target.value)}
            />
          </Grid>
          <Grid size={{xs: 12, md: 3}}>
            <TextField
              fullWidth
              size="small"
              label="Filtrar por departamento"
              placeholder="Ej. Iguazú..."
              value={filtroDepartamento}
              onChange={(e) => setFiltroDepartamento(e.target.value)}
            />
          </Grid>
          <Grid size={{xs: 12, md: 3}} sx={{ display: 'flex', gap: 1 }}>
            <Button type="submit" variant="contained" size="medium" fullWidth sx={{ backgroundColor: 'var(--color-text-main)' }}>
              Buscar
            </Button>
            <Button type="button" variant="outlined" color="inherit" size="medium" onClick={limpiarFiltros} title="Limpiar filtros">
              <ClearIcon />
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Tabla Responsiva y Resumida */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ boxShadow: 2, borderRadius: 2, overflowX: 'auto' }}>
          <Table aria-label="tabla de guardaparques">
            <TableHead sx={{ backgroundColor: 'var(--color-table-header)' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Nombre y Apellido</TableCell>
                {/* Oculto en celulares para evitar scroll horizontal */}
                <TableCell sx={{ fontWeight: 'bold', display: { xs: 'none', sm: 'table-cell' } }}>DNI</TableCell>
                {/* Oculto en celulares y tablets chicas */}
                <TableCell sx={{ fontWeight: 'bold', display: { xs: 'none', md: 'table-cell' } }}>Departamento</TableCell>
                <TableCell sx={{ fontWeight: 'bold', display: { xs: 'none', sm: 'table-cell' } }}>Parque Asignado</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {guardaparques.length > 0 ? (
                guardaparques.map((g) => (
                  <TableRow key={g.id} hover>
                    <TableCell sx={{ fontWeight: '500' }}>{`${g.apellido}, ${g.nombre}`}</TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{g.dni}</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{g.departamento}</TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                      {g.parque ? g.parque.nombre : 'Sin asignar'}
                    </TableCell>
                    <TableCell align="right">
                      <IconButton 
                        sx={{color: 'var(--color-text-main)'}}
                        size="small" 
                        title="Ver detalle"
                        onClick={() => navigate(`/guardaparques/${g.id}`)}
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton 
                        sx={{color: 'var(--color-accent)'}}
                        size="small" 
                        title="Eliminar"
                        onClick={(e) => handleOpenDeleteDialog(g.id, e)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No se encontraron guardaparques registrados con los filtros seleccionados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Diálogo Elegante de Confirmación de Eliminación */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold', color: 'var(--color-text-main)' }}>Confirmar eliminación</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            ¿Estás seguro de que deseas eliminar este guardaparque?
          </DialogContentText>
          {errorMensaje && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {errorMensaje}
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDeleteDialog(false)} color="inherit" variant="outlined">
            Cancelar
          </Button>
          <Button onClick={handleConfirmDelete} sx={{backgroundColor: 'var(--color-accent)'}} variant="contained" autoFocus>
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Guardaparques;