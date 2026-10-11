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
import PersonIcon from '@mui/icons-material/Person';
import BadgeIcon from '@mui/icons-material/Badge';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ForestIcon from '@mui/icons-material/Forest';
import { useParams, useNavigate } from 'react-router-dom';
import type { GuardaparqueResponse } from '../types/GuardaparquesTypes';
import { guardaparqueService } from '../services/GuardaparqueService';

const GuardaparqueDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [guardaparque, setGuardaparque] = useState<GuardaparqueResponse | null>(null);

    useEffect(() => {
        const cargarGuardaparque = async () => {
            try {
                setLoading(true);
                const data = await guardaparqueService.buscarPorId(Number(id));
                setGuardaparque(data);
            } catch (err) {
                console.error("Error al cargar el guardaparque:", err);
                setError("No se pudo obtener la información detallada del guardaparque.");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            cargarGuardaparque();
        }
    }, [id]);

    const handleDelete = async () => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este guardaparque?')) {
            try {
                await guardaparqueService.eliminarPorId(Number(id));
                navigate('/guardaparques');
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

    if (error || !guardaparque) {
        return (
            <Box sx={{ mt: 4 }}>
                <Alert severity="error">{error || "No se encontró el guardaparque solicitado."}</Alert>
                <Button startIcon={<ArrowBackIcon />} sx={{ mt: 2 }} onClick={() => navigate('/guardaparques')}>
                    Volver al listado
                </Button>
            </Box>
        );
    }

    return (
        <Box>
            {/* Cabecera con Botón de Retorno y Acciones */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Button 
                    startIcon={<ArrowBackIcon />} 
                    onClick={() => navigate('/guardaparques')}
                    sx={{ color: '#555' }}
                >
                    Volver a Guardaparques
                </Button>
                
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button 
                        variant="contained" 
                        startIcon={<EditIcon />}
                        sx={{ backgroundColor: '#1976d2', '&:hover': { backgroundColor: '#115293' } }}
                        onClick={() => navigate(`/guardaparques/${guardaparque.id}/editar`)}
                    >
                        Editar
                    </Button>
                    <Button 
                        variant="outlined" 
                        color="error" 
                        startIcon={<DeleteIcon />}
                        onClick={handleDelete}
                    >
                        Eliminar
                    </Button>
                </Box>
            </Box>

            {/* Tarjeta Principal de Detalle */}
            <Card sx={{ boxShadow: 2, borderRadius: 2, p: { xs: 2, md: 4 } }}>
                <CardContent>
                    {/* Título, Nombre y Título Profesional */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 3 }}>
                        <Box>
                            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                                ID de Registro: #{guardaparque.id} | DNI: {guardaparque.dni}
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#333' }}>
                                {`${guardaparque.apellido}, ${guardaparque.nombre}`}
                            </Typography>
                        </Box>
                        <Chip 
                            label={guardaparque.titulo} 
                            color="primary" 
                            variant="outlined"
                            sx={{ fontWeight: 'bold', px: 1, py: 2, fontSize: '0.9rem' }}
                        />
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Grilla con todas las propiedades organizadas */}
                    <Grid container spacing={4}>
                        {/* Sexo */}
                        <Grid item xs={12} sm={6} md={3}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <PersonIcon color="action" sx={{ mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Sexo</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.sexo}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Fecha de Nacimiento */}
                        <Grid item xs={12} sm={6} md={3}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <CalendarTodayIcon color="action" sx={{ mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Fecha de Nacimiento</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.fechaNacimiento}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Teléfono */}
                        <Grid item xs={12} sm={6} md={3}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <PhoneIcon color="action" sx={{ mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Teléfono</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.telefono || 'No especificado'}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Email */}
                        <Grid item xs={12} sm={6} md={3}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <EmailIcon color="action" sx={{ mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Correo Electrónico</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.email || 'No especificado'}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Domicilio */}
                        <Grid item xs={12} sm={6} md={4}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <LocationOnIcon color="action" sx={{ mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Domicilio</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.domicilio}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Municipio y Departamento */}
                        <Grid item xs={12} sm={6} md={4}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <BadgeIcon color="action" sx={{ mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Municipio / Departamento</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{`${guardaparque.municipio}, ${guardaparque.departamento}`}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Parque Asignado */}
                        <Grid item xs={12} sm={12} md={4}>
                            <Box sx={{ p: 2, backgroundColor: '#f9f9f9', borderRadius: 2, border: '1px solid #eee' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                                    <ForestIcon color="success" />
                                    <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                                        Parque Asignado
                                    </Typography>
                                </Box>
                                <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                                    {guardaparque.parque ? guardaparque.parque.nombre : 'Sin parque asignado'}
                                </Typography>
                                {guardaparque.parque && (
                                    <Typography variant="caption" color="text.secondary">
                                        Tipo: {guardaparque.parque.tipoParque} | Ubicación: {guardaparque.parque.domicilio}
                                    </Typography>
                                )}
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    );
};

export default GuardaparqueDetail;