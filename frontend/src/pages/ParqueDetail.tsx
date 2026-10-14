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
  Grid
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

const ParqueDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [parque, setParque] = useState<ParqueResponse | null>(null);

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


    const handleDelete = async () => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este parque?')) {
            try {
                await parqueService.eliminarPorId(Number(id));
                navigate('/parques');
            } catch (err) {
                console.error("Error al eliminar:", err);
                alert("Ocurrió un error al intentar eliminar el registro.");
            }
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
                <Button startIcon={<ArrowBackIcon />} sx={{ mt: 2 }} onClick={() => navigate('/parques')}>
                Volver al listado
                </Button>
            </Box>
        );
    }

  return (
    <Box>
        {/* Cabecera con Botón de Retorno y Acciones Responsiva */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Button 
                startIcon={<ArrowBackIcon />} 
                onClick={() => navigate('/parques')}
                sx={{ color: '#555' }}
            >
                Volver
            </Button>
            
            <Box sx={{ display: 'flex', gap: 1 }}>
                <Button 
                    variant="contained" 
                    startIcon={<EditIcon />}
                    sx={{ backgroundColor: '#1976d2', '&:hover': { backgroundColor: '#115293' } }}
                    onClick={() => navigate(`/parques/${parque.id}/editar`)}
                >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Editar</Box>
                </Button>
                <Button 
                    variant="outlined" 
                    color="error" 
                    startIcon={<DeleteIcon />}
                    onClick={handleDelete}
                >
                    <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Eliminar</Box>
                </Button>
            </Box>
        </Box>

        {/* Tarjeta Principal de Detalle */}
        <Card sx={{ boxShadow: 2, borderRadius: 2, p: { xs: 2, md: 4 } }}>
            <CardContent>
            {/* Título y Tipo de Parque */}
                <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 3 }}>
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#333' }}>
                            {parque.nombre}
                        </Typography>
                    </Box>
                    <Chip 
                        label={parque.tipoParque} 
                        color={parque.tipoParque === 'NACIONAL' ? 'primary' : 'success'} 
                        sx={{ fontWeight: 'bold', px: 1, py: 2, fontSize: '0.9rem' }}
                    />
                </Box>

                <Divider sx={{ my: 3 }} />

                {/* Grilla Principal: Izquierda (Propiedades) y Derecha (Mapa) */}
                <Grid container spacing={4}>
                    {/* Columna Izquierda: Información detallada */}
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Grid container spacing={3}>
                            {/* Domicilio */}
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                    <LocationOnIcon color="action" sx={{ mt: 0.5 }} />
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">Ubicación</Typography>
                                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{parque.domicilio}</Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            {/* Fecha de Inauguración */}
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                    <CalendarTodayIcon color="action" sx={{ mt: 0.5 }} />
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">Fecha de Inauguración</Typography>
                                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{parque.fechaInauguracion}</Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            {/* Cantidad de Especies */}
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                    <ForestIcon color="action" sx={{ mt: 0.5 }} />
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">Cantidad de Especies</Typography>
                                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{parque.cantidadEspecies} especies</Typography>
                                    </Box>
                                </Box>
                            </Grid>

                            {/* Propietario */}
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                    <PersonIcon color="action" sx={{ mt: 0.5 }} />
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">Propietario / Jurisdicción</Typography>
                                        <Typography variant="body1" sx={{ fontWeight: '500' }}>{parque.propietario}</Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Grid>

                    {/* Columna Derecha: Mapa embebido */}
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Box sx={{ p: 2, backgroundColor: '#f9f9f9', borderRadius: 2, border: '1px solid #eee', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                                Mapa de Ubicación
                            </Typography>
                            <Box sx={{ width: '100%', height: { xs: '220px', md: '100%' }, minHeight: '220px', borderRadius: 2, overflow: 'hidden', mt: 1 }}>
                                <iframe
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${parque.longitud - 0.01},${parque.latitud - 0.01},${parque.longitud + 0.01},${parque.latitud + 0.01}&layer=mapnik&marker=${parque.latitud},${parque.longitud}`}
                                />
                            </Box>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                                Lat: {parque.latitud} | Long: {parque.longitud}
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    </Box>
  )
}

export default ParqueDetail;