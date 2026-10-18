import { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Divider, 
  Chip, 
  CircularProgress, 
  Alert, 
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ForestIcon from '@mui/icons-material/Forest';
import PersonIcon from '@mui/icons-material/Person';
import { useParams, useNavigate } from 'react-router-dom';
import type { ParqueResponse } from '../types/ParquesTypes';
import { parqueService } from '../services/ParqueService';
import type { AxiosError } from 'axios';
import type { BackendErrorResponse } from '../types/ErrorType';

const ParqueDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [parque, setParque] = useState<ParqueResponse | null>(null);

    // Estados para el diálogo elegante de eliminación y manejo de errores del backend
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [errorMensaje, setErrorMensaje] = useState<string | null>(null);

    useEffect(() => {
        const cargarParque = async () => {
            try {
                setLoading(true);
                const data = await parqueService.buscarPorId(Number(id));
                setParque(data);
            } catch (err) {
                console.error("Error al cargar el parque:", err);
                setError("No se pudo obtener la información detallada del parque.");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            cargarParque();
        }
        
    }, [id]);

    const handleOpenDeleteDialog = () => {
        setErrorMensaje(null);
        setOpenDeleteDialog(true);
    };

    const handleConfirmDelete = async () => {
        try {
            await parqueService.eliminarPorId(Number(id));
            setOpenDeleteDialog(false);
            navigate("/parques");
        } catch (err: unknown) {
            console.error("Error al eliminar:", err);
            const axiosError = err as AxiosError<BackendErrorResponse>;
            const mensajeBackend = axiosError.response?.data?.mensaje || "Ocurrió un error al intentar eliminar el registro.";
            setErrorMensaje(mensajeBackend);
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error || !parque) {
        return (
            <Box sx={{ mt: 4 }}>
                <Alert severity="error">{error || "No se encontró el parque solicitado."}</Alert>
                <Button startIcon={<ArrowBackIcon />} sx={{ mt: 2 }} onClick={() => navigate(-1)}>
                Volver
                </Button>
            </Box>
        );
    }

  return (
    <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Button 
                startIcon={<ArrowBackIcon />} 
                onClick={() => navigate(-1)}
                sx={{ color: 'var(--color-text-main)' }}
            >
                Volver
            </Button>
            
            <Box sx={{ display: 'flex', gap: 1 }}>
                <Button 
                    variant="contained" 
                    startIcon={<EditIcon />}
                    sx={{ backgroundColor: 'var(--color-text-main)', '&:hover': { backgroundColor: 'var(--color-text-main)' } }}
                    onClick={() => navigate(`/parques/${parque.id}/editar`)}
                >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Editar</Box>
                </Button>
                <Button 
                    variant="outlined" 
                    sx={{color: 'var(--color-accent)', borderColor: 'var(--color-accent)'}}
                    startIcon={<DeleteIcon />}
                    onClick={handleOpenDeleteDialog}
                >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Eliminar</Box>
                </Button>
            </Box>
        </Box>

        <Card sx={{ boxShadow: 2, borderRadius: 2, p: { xs: 2, md: 4 } }}>
            <CardContent>
            {/* Título y Tipo de Parque */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 3 }}>
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'var(--color-text-main)' }}>
                            {parque.nombre}
                        </Typography>
                    </Box>
                    <Chip 
                        variant="outlined"
                        label={parque.tipoParque} 
                        sx={{color: 'var(--color-text-main)', borderColor: 'var(--color-text-main)', fontWeight: 'bold', px: 1, py: 2, fontSize: '0.9rem' }}
                    />
                </Box>

                <Divider sx={{ my: 3 }} />

                <Grid container spacing={4}>
                    {/* Sección Superior: Las 4 propiedades distribuidas en ancho completo */}
                    <Grid size={{ xs: 12 }}>
                        <Grid container spacing={3}>
                            {/* Domicilio */}
                            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                    <LocationOnIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">Ubicación</Typography>
                                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{parque.domicilio}</Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            {/* Fecha de Inauguración */}
                            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                    <CalendarTodayIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">Fecha de Inauguración</Typography>
                                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{parque.fechaInauguracion}</Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            {/* Cantidad de Especies */}
                            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                    <ForestIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">Cantidad de Especies</Typography>
                                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{parque.cantidadEspecies} especies</Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            {/* Propietario */}
                            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                    <PersonIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">Propietario / Jurisdicción</Typography>
                                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{parque.propietario}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Grid>

                    {/* Sección Inferior: Mapa embebido a ancho completo con mayor altura */}
                    <Grid size={{ xs: 12 }}>
                        <Box sx={{ p: 2.5, backgroundColor: 'var(--color-bg)', borderRadius: 2, border: '1px solid var(--color-border)' }}>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom sx={{ fontWeight: 'bold' }}>
                                Ubicación
                            </Typography>
                            <Box sx={{ width: '100%', height: { xs: '250px', md: '350px' }, borderRadius: 2, overflow: 'hidden', mt: 1 }}>
                                <iframe
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    title="Ubicación"
                                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${parque.longitud - 0.01},${parque.latitud - 0.01},${parque.longitud + 0.01},${parque.latitud + 0.01}&layer=mapnik&marker=${parque.latitud},${parque.longitud}`}
                                />
                            </Box>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
                                Lat: {parque.latitud} | Long: {parque.longitud}
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>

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
  )
}

export default ParqueDetail;