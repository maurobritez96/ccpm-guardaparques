import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { ConteoItemResponse } from '../../types/DashboardType';

interface ChartParquesProps {
  data?: ConteoItemResponse[];
}

const ChartGuardaparquesPorParques = ({ data }: ChartParquesProps) => {
  // Recharts necesita este tipo de ordenamiento a veces para barras horizontales
  const sortedData = [...(data || [])].sort((a, b) => b.cantidad - a.cantidad);

  return (
    <Card sx={{ boxShadow: 2, borderRadius: 2, height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#333' }}>
          Guardaparques por Parque
        </Typography>
        
        <Box sx={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <BarChart data={sortedData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />

              {/* cantidades */}
              <XAxis 
                type="number" 
                allowDecimals={false} 
                hide
              /> 

              {/* nombre de parques */}
              <YAxis 
                dataKey="etiqueta" 
                type="category" 
                tick={{ fontSize: 14 }}
                width={100}
              />
              
              <Tooltip />
            
              <Bar 
                dataKey="cantidad" 
                fill="#2e7d32" 
                radius={[0, 4, 4, 0]}
                label={{ position: 'right', fill: '#666', fontSize: 14 }}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ChartGuardaparquesPorParques;