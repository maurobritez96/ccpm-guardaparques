import { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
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
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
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
import type { ParqueResponse, TipoParque } from '../types/ParquesTypes';
import { parqueService } from '../services/ParqueService';
import type { BackendErrorResponse } from '../types/ErrorType';

const Parques = () => {
  const navigate = useNavigate();
  const [parques, setParques] = useState<ParqueResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Estados para los filtros combinados
  const [filtroNombre, setFiltroNombre] = useState('');
  const [filtroTipo, setFiltroTipo] = useState<TipoParque | ''>('');
  const [filtroPropietario, setFiltroPropietario] = useState('');

  // Estados para el diálogo elegante de eliminación y manejo de errores del backend
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [parqueIdAEliminar, setParqueIdAEliminar] = useState<number | null>(null);
  const [errorMensaje, setErrorMensaje] = useState<string | null>(null);

  useEffect(() => {
    const cargarInicial = async () => {
      try {
        setLoading(true);
        const data = await parqueService.listar();
        setParques(data);
      } catch (err) {
        console.error("Error al listar parques:", err);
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
      const data = await parqueService.listar(
        filtroNombre || undefined, 
        filtroTipo || undefined, 
        filtroPropietario || undefined
      );
      setParques(data);
    } catch (err) {
      console.error("Error al filtrar parques:", err);
    } finally {
      setLoading(false);
    }
  };

  const limpiarFiltros = async () => {
    setFiltroNombre('');
    setFiltroTipo('');
    setFiltroPropietario('');
    try {
      setLoading(true);
      const data = await parqueService.listar();
      setParques(data);
    } catch (err) {
      console.error("Error al limpiar filtros:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDeleteDialog = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setErrorMensaje(null);
    setParqueIdAEliminar(id);
    setOpenDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    if (parqueIdAEliminar !== null) {
      try {
        await parqueService.eliminarPorId(parqueIdAEliminar);
        setOpenDeleteDialog(false);
        setParqueIdAEliminar(null);
        
        // Recargar aplicando filtros actuales
        setLoading(true);
        const data = await parqueService.listar(
          filtroNombre || undefined, 
          filtroTipo || undefined, 
          filtroPropietario || undefined
        );
        setParques(data);
      } catch (err: unknown) {
        console.error("Error al eliminar parque:", err);
        const axiosError = err as AxiosError<BackendErrorResponse>;
        const mensajeBackend = axiosError.response?.data?.mensaje || "Ocurrió un error al intentar eliminar el registro.";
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
          Gestión de Parques
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          sx={{ backgroundColor: 'var(--color-primary-dark)', '&:hover': { backgroundColor: 'var(--color-primary-dark)' } }}
          onClick={() => navigate('/parques/nuevo')}
        >
          Nuevo Parque
        </Button>
      </Box>

      {/* Panel de Filtros Combinados */}
      <Paper component="form" onSubmit={handleSearchSubmit} sx={{ p: 2, mb: 3, boxShadow: 1, borderRadius: 2 }}>
        <Grid container spacing={2} sx={{ alignItems: 'center' }}>
          <Grid size={{xs:12, md:4}}>
            <TextField
              fullWidth
              size="small"
              label="Filtrar por nombre"
              placeholder="Ej. Iguazú..."
              value={filtroNombre}
              onChange={(e) => setFiltroNombre(e.target.value)}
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
          <Grid size={{xs:12, md:2}}>
            <FormControl fullWidth size="small">
              <InputLabel>Tipo</InputLabel>
              <Select
                value={filtroTipo}
                label="Tipo"
                onChange={(e) => setFiltroTipo(e.target.value as TipoParque | '')}
              >
                <MenuItem value=""><em>Todos</em></MenuItem>
                <MenuItem value="NACIONAL">Nacional</MenuItem>
                <MenuItem value="PROVINCIAL">Provincial</MenuItem>
                <MenuItem value="PRIVADO">Privado</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{xs:12, md:3}}>
            <TextField
              fullWidth
              size="small"
              label="Filtrar por propietario"
              placeholder="Ej. APN..."
              value={filtroPropietario}
              onChange={(e) => setFiltroPropietario(e.target.value)}
            />
          </Grid>
          <Grid size={{xs:12, md:3}} sx={{ display: 'flex', gap: 1 }}>
            <Button type="submit" variant="contained" size="medium" fullWidth sx={{ backgroundColor: 'var(--color-text-main)' }}>
              Buscar
            </Button>
            <Button type="button" variant="outlined" color="inherit" size="medium" onClick={limpiarFiltros} title="Limpiar filtros">
              <ClearIcon />
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Tabla Responsiva y Resumida con indicador de carga */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ boxShadow: 2, borderRadius: 2, overflowX: 'auto' }}>
          <Table aria-label="tabla de parques">
            <TableHead sx={{ backgroundColor: 'var(--color-table-header)' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Nombre</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Tipo</TableCell>
                {/* Oculto en celulares para evitar scroll horizontal */}
                <TableCell sx={{ fontWeight: 'bold', display: { xs: 'none', sm: 'table-cell' } }}>Domicilio</TableCell>
                <TableCell sx={{ fontWeight: 'bold', display: { xs: 'none', md: 'table-cell' } }}>Propietario</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {parques.length > 0 ? (
                parques.map((parque) => (
                  <TableRow key={parque.id} hover>
                    <TableCell sx={{ fontWeight: '500' }}>{parque.nombre}</TableCell>
                    <TableCell>
                      <Chip 
                        label={parque.tipoParque} 
                        size="small" 
                        sx={{color: 'var(--color-text-main)', borderColor: 'var(--color-text-main)'}} 
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{parque.domicilio}</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{parque.propietario}</TableCell>
                    <TableCell align="right">
                      <IconButton 
                        sx={{color: 'var(--color-text-main)'}}
                        size="small" 
                        title="Ver detalle / Editar"
                        onClick={() => navigate(`/parques/${parque.id}`)}
                      >
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton 
                        sx={{color: 'var(--color-accent)'}}
                        size="small" 
                        title="Eliminar"
                        onClick={(e) => handleOpenDeleteDialog(parque.id, e)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No se encontraron parques registrados con los filtros seleccionados.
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
            ¿Estás seguro de que deseas eliminar este parque?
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

export default Parques;