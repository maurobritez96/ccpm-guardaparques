import { useEffect, useState } from 'react';
import { Box, Grid, Typography, CircularProgress, Alert } from '@mui/material';

import { reporteService } from '../services/ReporteService';
import type { EstadisticasGeneralesResponse } from '../types/DashboardType';

import Kpis from '../components/dashboard/Kpis';
import ChartGuardaparquesPorParque from '../components/dashboard/ChartGuardaparquesPorParques';
import ChartGuardaparquesPorSexo from '../components/dashboard/ChartGuardaparquesPorSexo';
import ChartParquesPorTipo from '../components/dashboard/ChartParquesPorTipo';
import GuardaparquesPorUbicacion from '../components/dashboard/GuardaparquesPorUbicacion';


const Dashboard = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [dashboardData, setDashboardData] = useState<EstadisticasGeneralesResponse | null>(null);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);
        const data = await reporteService.obtenerEstadisticasGenerales();
        setDashboardData(data);
      } catch (err) {
        console.error("Error al conectar con el backend:", err);
        setError("No se pudo conectar con el servidor backend de Spring Boot.");
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;
  if (error) return <Box sx={{ mt: 4 }}><Alert severity="error">{error}</Alert></Box>;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: 'var(--color-text-main)' }}>
        Panel de estadísticas
      </Typography>

      {/* Fila de Tarjetas KPI */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Kpis dashboardData={dashboardData!} />

      </Grid>
        {/* Sección de Gráficos y Reportes */}
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {/* Gráfico de Barras (Guardaparques por Parque) */}
          <Grid size={{ xs: 12, md: 8 }}>
            <ChartGuardaparquesPorParque data={dashboardData?.guardaparquesPorParque} />
          </Grid>

          {/* Gráfico de Torta (Distribución por Sexo) */}
          <Grid size={{ xs: 12, md: 4 }}>
            <ChartGuardaparquesPorSexo data={dashboardData?.guardaparquesPorSexo} />
          </Grid>

          {/* Gráfico de Barras Horizontales (Parques por Tipo) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <ChartParquesPorTipo data={dashboardData?.parquesPorTipo} />
          </Grid>

          {/* Tabla de Ubicación (Guardaparques por Departamento y Municipio) */}
          <Grid size={{ xs: 12, md: 6 }}>
            <GuardaparquesPorUbicacion data={dashboardData?.guardaparquesPorUbicacion} />
          </Grid>
        </Grid>
    </Box>
  );
}

export default Dashboard;