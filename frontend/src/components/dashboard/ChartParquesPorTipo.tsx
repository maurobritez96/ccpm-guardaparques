import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { ConteoItemResponse } from "../../types/DashboardType";


interface ChartParquesPorTipoProps {
  data?: ConteoItemResponse[];
}

const ChartParquesPorTipo = ({ data }: ChartParquesPorTipoProps) => {
  return (
    <Card sx={{ boxShadow: 2, borderRadius: 2, height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#333' }}>
          Distribución de Parques por Tipo
        </Typography>
        
        <Box sx={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              
              {/* Eje X con las etiquetas de los tipos de parques */}
              <XAxis 
                dataKey="etiqueta" 
                tick={{ fontSize: 14 }}
                interval={0}
                // angle={-15} // Una ligera inclinación por si el texto es un poco largo
                textAnchor="middle"
                height={50}
              />
              
              {/* Eje Y numérico para las cantidades */}
              <YAxis allowDecimals={false} />
              
              <Tooltip />
              
              {/* Barra vertical con bordes redondeados arriba y etiqueta de valor */}
              <Bar 
                dataKey="cantidad" 
                fill="#1976d2" 
                radius={[4, 4, 0, 0]} 
                label={{ position: 'top', fill: '#666', fontSize: 14 }}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ChartParquesPorTipo