import { Box, Grid, Card, CardContent, Typography} from '@mui/material';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import ParkIcon from '@mui/icons-material/Park';
import AssessmentIcon from '@mui/icons-material/Assessment';
import type { EstadisticasGeneralesResponse } from '../../types/DashboardType';

interface kpisProps {
  dashboardData: EstadisticasGeneralesResponse
}

const Kpis = ({ dashboardData }: kpisProps) => {
    const kpis = [
    { 
      title: 'Total Guardaparques', 
      value: dashboardData?.totalGuardaparques ?? 0, 
      icon: <SupervisorAccountIcon sx={{ fontSize: 40, color: 'var(--color-text-main)' }} />,  
    },
    { 
      title: 'Parques Provinciales', 
      value: dashboardData?.totalParques ?? 0, 
      icon: <ParkIcon sx={{ fontSize: 40, color: 'var(--color-text-main)' }} />, 
    },
    { 
      title: 'Promedio por Parque', 
      value: dashboardData?.promedioGuardaparquesPorParque?.toFixed(1) ?? '0', 
      icon: <AssessmentIcon sx={{ fontSize: 40, color: 'var(--color-text-main)' }} />, 
    },
  ];


  return (
    <>
        {kpis.map((kpi, index) => (
            <Grid size={{ xs: 12, sm: 4 }} key={index}>
                <Card sx={{ boxShadow: 2, borderRadius: 2 }}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                    <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                        {kpi.title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                        {kpi.value}
                    </Typography>
                    </Box>
                    <Box>
                    {kpi.icon}
                    </Box>
                </CardContent>
                </Card>
            </Grid>
        ))}
    </>
  );
}

export default Kpis