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
import { guardaparqueService } from '../services/GuardaparqueService';
import { parqueService } from '../services/ParqueService';
import type { GuardaparqueRequest } from '../types/GuardaparquesTypes';
import type { ParqueResponse } from '../types/ParquesTypes';
import type { AxiosError } from 'axios';
import type { BackendErrorResponse } from '../types/ErrorType';

const initialFormData: GuardaparqueRequest = {
    apellido: '',
    nombre: '',
    dni: '',
    titulo: '',
    sexo: 'MASCULINO',
    telefono: '',
    email: '',
    fechaNacimiento: '',
    departamento: '',
    municipio: '',
    domicilio: '',
    parqueId: 0,
};

const GuardaparqueForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [parques, setParques] = useState<ParqueResponse[]>([]);

  const [formData, setFormData] = useState<GuardaparqueRequest>(initialFormData);

  useEffect(() => {
    const cargarDatosIniciales = async () => {
      try {
        setLoading(true);
        // Cargar lista de parques para el selector
        const listaParques = await parqueService.listar();
        setParques(listaParques);

        // Si estamos editando, cargamos los datos del guardaparque
        if (isEditing && id) {
          const data = await guardaparqueService.buscarPorId(Number(id));
          // Mapeamos la respuesta al request (extraemos el id del objeto parque si existe)
          setFormData({
            apellido: data.apellido,
            nombre: data.nombre,
            dni: data.dni,
            titulo: data.titulo,
            sexo: data.sexo,
            telefono: data.telefono,
            email: data.email,
            fechaNacimiento: data.fechaNacimiento,
            departamento: data.departamento,
            municipio: data.municipio,
            domicilio: data.domicilio,
            parqueId: data.parque ? data.parque.id : 0,
          });
        }
      } catch (err: unknown) {
        console.error("Error al cargar datos:", err);
        const axiosError = err as AxiosError<BackendErrorResponse>;
        const mensajeBackend = axiosError.response?.data?.mensaje || "No se pudieron cargar los datos necesarios para el formulario.";
        setError(mensajeBackend);
      } finally {
        setLoading(false);
      }
    };

    cargarDatosIniciales();
  }, [isEditing, id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      setLoading(true);
      if (isEditing) {
        await guardaparqueService.actualizarPorId(Number(id), formData);
        navigate(`/guardaparques/${id}`);
      } else {
        await guardaparqueService.registrar(formData);
        navigate('/guardaparques');
      }
    } catch (err: unknown) {
      console.error("Error al guardar el guardaparque:", err);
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
      {/* Botón Volver */}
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
            {isEditing ? `Editar Guardaparque` : 'Registrar Nuevo Guardaparque'}
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3, whiteSpace: 'pre-line' }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Nombre */}
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  label="Nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Apellido */}
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  label="Apellido"
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* DNI */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  label="DNI"
                  name="dni"
                  value={formData.dni}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Título */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  label="Título Profesional"
                  name="titulo"
                  value={formData.titulo}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Sexo */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  select
                  label="Sexo"
                  name="sexo"
                  value={formData.sexo}
                  onChange={handleChange}
                  required
                >
                  <MenuItem value="MASCULINO">Masculino</MenuItem>
                  <MenuItem value="FEMENINO">Femenino</MenuItem>
                  <MenuItem value="OTRO">Otro</MenuItem>
                </TextField>
              </Grid>

              {/* Fecha de Nacimiento */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  type="date"
                  label="Fecha de Nacimiento"
                  name="fechaNacimiento"
                  slotProps={{ inputLabel: { shrink: true } }}
                  value={formData.fechaNacimiento}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Teléfono */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  label="Teléfono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                />
              </Grid>

              {/* Email */}
              <Grid size={{xs:12, sm:4}}>
                <TextField
                  fullWidth
                  type="email"
                  label="Correo Electrónico"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </Grid>

              {/* Domicilio */}
              <Grid size={{xs:12, sm:6}}>
                <TextField
                  fullWidth
                  label="Domicilio"
                  name="domicilio"
                  value={formData.domicilio}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Municipio */}
              <Grid size={{xs:12, sm:3}}>
                <TextField
                  fullWidth
                  label="Municipio"
                  name="municipio"
                  value={formData.municipio}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Departamento */}
              <Grid size={{xs:12, sm:3}}>
                <TextField
                  fullWidth
                  label="Departamento"
                  name="departamento"
                  value={formData.departamento}
                  onChange={handleChange}
                  required
                />
              </Grid>

              {/* Parque Asignado (Select dinámico) */}
              <Grid size={{xs:12}}>
                <TextField
                  fullWidth
                  select
                  label="Parque Asignado"
                  name="parqueId"
                  value={formData.parqueId}
                  onChange={handleChange}
                  required
                >
                  <MenuItem value={0} disabled>
                    Seleccione un parque...
                  </MenuItem>
                  {parques.map((parque) => (
                    <MenuItem key={parque.id} value={parque.id}>
                      {parque.nombre} ({parque.tipoParque})
                    </MenuItem>
                  ))}
                </TextField>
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
                  {isEditing ? 'Guardar Cambios' : 'Registrar Guardaparque'}
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default GuardaparqueForm;