import { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Divider,
  CircularProgress, 
  Alert, 
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Avatar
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
import type { AxiosError } from 'axios';
import type { BackendErrorResponse } from '../types/ErrorType';

const API_URL = import.meta.env.VITE_API_URL;

const GuardaparqueDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [guardaparque, setGuardaparque] = useState<GuardaparqueResponse | null>(null);

    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [errorMensaje, setErrorMensaje] = useState<string | null>(null);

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

    const handleOpenDeleteDialog = () => {
        setErrorMensaje(null);
        setOpenDeleteDialog(true);
    };

    const handleConfirmDelete = async () => {
        try {
            await guardaparqueService.eliminarPorId(Number(id));
            setOpenDeleteDialog(false);
            navigate("/guardaparques");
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

    if (error || !guardaparque) {
        return (
            <Box sx={{ mt: 4 }}>
                <Alert severity="error">{error || "No se encontró el guardaparque solicitado."}</Alert>
                <Button startIcon={<ArrowBackIcon />} sx={{ mt: 2 }} onClick={() => navigate(-1)}>
                    Volver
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
                        onClick={() => navigate(`/guardaparques/${guardaparque.id}/editar`)}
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

            {/* Tarjeta Principal de Detalle */}
            <Card sx={{ boxShadow: 2, borderRadius: 2, p: { xs: 2, md: 4 } }}>
                <CardContent>
                    {/* Cabecera */}
                    <Box sx={{ mb: 3, display: 'flex', alignItems: { xs: 'flex-start', sm: 'center' }, flexDirection: { xs: 'column', sm: 'row' }, gap: 3 }}>
                        <Avatar
                            src={guardaparque.fotoUrl ? `${API_URL}/uploads/${guardaparque.fotoUrl}` : undefined}
                            alt={`${guardaparque.nombre} ${guardaparque.apellido}`}
                            sx={{ width: 100, height: 100, boxShadow: 1, bgcolor: 'var(--color-text-main)' }}
                        >
                            {!guardaparque.fotoUrl && <PersonIcon sx={{ fontSize: 60 }} />}
                        </Avatar>

                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'var(--color-text-main)', mb: 1, textAlign: 'left' }}>
                                {`${guardaparque.apellido}, ${guardaparque.nombre}`}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                                <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                                    {guardaparque.titulo}
                                </Typography>
                                <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: '500' }}>
                                    DNI: {guardaparque.dni}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Grilla Principal */}
                    <Grid container spacing={3}>
                        {/* Fila 1: Sexo y Fecha de Nacimiento */}
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <PersonIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Sexo</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.sexo}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <CalendarTodayIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Fecha de Nacimiento</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.fechaNacimiento}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Fila 2: Teléfono y Correo Electrónico */}
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <PhoneIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Teléfono</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.telefono || 'No especificado'}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <EmailIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Correo Electrónico</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.email || 'No especificado'}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Fila 3: Domicilio y Municipio / Departamento */}
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <LocationOnIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Domicilio</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{guardaparque.domicilio}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                <BadgeIcon sx={{color: 'var(--color-text-main)', mt: 0.5 }} />
                                <Box>
                                    <Typography variant="subtitle2" color="text.secondary">Municipio / Departamento</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: '500' }}>{`${guardaparque.municipio}, ${guardaparque.departamento}`}</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        {/* Parque Asignado */}
                        <Grid size={{ xs: 12 }}>
                            <Box 
                                onClick={() => guardaparque.parque && navigate(`/parques/${guardaparque.parque.id}`)}
                                sx={{ 
                                    p: 2.5, 
                                    backgroundColor: 'var(--color-bg)', 
                                    borderRadius: 2, 
                                    border: '1px solid var(--color-border)',
                                    cursor: guardaparque.parque ? 'pointer' : 'default',
                                    transition: 'all 0.2s ease-in-out',
                                    '&:hover': guardaparque.parque ? {
                                        backgroundColor: 'var(--color-bg)',
                                        borderColor: 'var(--color-primary)',
                                        boxShadow: 1
                                    } : {}
                                }}
                                title={guardaparque.parque ? "Hacer clic para ver el detalle del parque" : ""}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                                    <ForestIcon color="success" />
                                    <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                                        Parque Asignado
                                    </Typography>
                                </Box>
                                <Typography 
                                    variant="body1" 
                                    sx={{ 
                                        fontWeight: 'bold', 
                                        color: guardaparque.parque ? 'var(--color-primary)' : 'text.disabled',
                                        textDecoration: guardaparque.parque ? 'underline' : 'none'
                                    }}
                                >
                                    {guardaparque.parque ? guardaparque.parque.nombre : 'Sin parque asignado'}
                                </Typography>
                                {guardaparque.parque && (
                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                                        Tipo: {guardaparque.parque.tipoParque} | Ubicación: {guardaparque.parque.domicilio}
                                    </Typography>
                                )}
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Diálogo de Confirmación de Eliminación */}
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
};

export default GuardaparqueDetail;