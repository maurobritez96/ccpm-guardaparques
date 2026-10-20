import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  Grid, 
  TextField, 
  MenuItem, 
  CircularProgress, 
  Alert 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import { useParams, useNavigate } from 'react-router-dom';
import { parqueService } from '../services/ParqueService';
import type { ParqueRequest } from '../types/ParquesTypes';
import type { AxiosError } from 'axios';
import type { BackendErrorResponse } from '../types/ErrorType';

// Opciones para el enum TipoParque
const TIPOS_PARQUE = [
  { value: 'PROVINCIAL', label: 'Provincial' },
  { value: 'NACIONAL', label: 'Nacional' },
  { value: 'PRIVADO', label: 'Privado' },
];

const initialFormData: ParqueRequest = {
    tipoParque: 'PROVINCIAL',
    nombre: '',
    fechaInauguracion: '',
    domicilio: '',
    latitud: 0,
    longitud: 0,
    cantidadEspecies: 0,
    propietario: '',
};

const ParqueForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<ParqueRequest>(initialFormData);

  useEffect(() => {
    if (isEditing && id) {
      const cargarDatosParque = async () => {
        try {
          setLoading(true);
          const data = await parqueService.buscarPorId(Number(id));
          setFormData(data);
        } catch (err: unknown) {
          console.error("Error al cargar parque para editar:", err);
          const axiosError = err as AxiosError<BackendErrorResponse>;
          const mensajeBackend = axiosError.response?.data?.mensaje || "No se pudieron cargar los datos del parque.";
          setError(mensajeBackend);
        } finally {
          setLoading(false);
        }
      };

      cargarDatosParque();
    }
  }, [isEditing, id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setError(null);
    try {
      setLoading(true);
      if (isEditing) {
        await parqueService.actualizarPorId(Number(id), formData);
        navigate(`/parques/${id}`);
      } else {
        await parqueService.registrar(formData);
        navigate('/parques');
      }
    } catch (err: unknown) {
      console.error("Error al guardar el parque:", err);
      const axiosError = err as AxiosError<BackendErrorResponse>;
      const dataError = axiosError.response?.data;
      
      if (dataError) {
        // Si el backend envía errores específicos por campo (Spring Validation)
        if (dataError.errores && typeof dataError.errores === 'object') {
          const mensajesCampos = Object.entries(dataError.errores)
            .map(([campo, mensaje]) => `• ${campo}: ${mensaje}`)
            .join('\n');
          setError(`${dataError.mensaje}:\n${mensajesCampos}`);
        } else {
          setError(dataError.mensaje || "Ocurrió un error al intentar guardar los datos.");
        }
      } else {
        setError("No se pudo conectar con el servidor.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditing) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', pb: 4, px: { xs: 2, md: 0 } }}>
      
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 3 }}>
        <Button 
            startIcon={<ArrowBackIcon />} 
            onClick={() => navigate(-1)}
            sx={{ color: 'var(--color-text-main)' }}
        >
            Volver
        </Button>
      </Box>

      <Card sx={{ boxShadow: 2, borderRadius: 2 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3, color: 'var(--color-text-main)' }}>
            {isEditing ? `Editar Parque` : 'Registrar Nuevo Parque'}
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3, whiteSpace: 'pre-line' }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Nombre */}
              <Grid size={{xs:12, sm:12}}>
                <TextField
                  fullWidth
                  label="Nombre del Parque"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Tipo de Parque */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  select
                  label="Tipo de Parque"
                  name="tipoParque"
                  value={formData.tipoParque}
                  onChange={handleChange}
                  required
                >
                  {TIPOS_PARQUE.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              {/* Domicilio */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  label="Ubicación"
                  name="domicilio"
                  value={formData.domicilio}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Fecha de Inauguración */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  type="date"
                  label="Fecha de Inauguración"
                  name="fechaInauguracion"
                  slotProps={{ inputLabel: { shrink: true } }}
                  value={formData.fechaInauguracion}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Latitud */}
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  type="number"
                  slotProps={{ htmlInput: { step: 'any' } }}
                  label="Latitud"
                  name="latitud"
                  value={formData.latitud}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Longitud */}
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  type="number"
                  slotProps={{ htmlInput: { step: 'any' } }}
                  label="Longitud"
                  name="longitud"
                  value={formData.longitud}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Cantidad de Especies */}
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  type="number"
                  label="Cantidad de Especies"
                  name="cantidadEspecies"
                  value={formData.cantidadEspecies}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Propietario */}
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  label="Propietario / Jurisdicción"
                  name="propietario"
                  value={formData.propietario}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Botones de Acción */}
              <Grid size={{xs:12}} sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
                <Button 
                  variant="outlined" 
                  color="inherit" 
                  onClick={() => navigate(-1)}
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  variant="contained" 
                  startIcon={<SaveIcon />}
                  sx={{ backgroundColor: 'var(--color-primary)', '&:hover': { backgroundColor: 'var(--color-primary-dark)' } }}
                  disabled={loading}
                >
                  {isEditing ? 'Guardar Cambios' : 'Registrar Parque'}
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}

export default ParqueForm;