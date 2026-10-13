import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Label } from 'recharts';
import type { ConteoItemResponse } from '../../types/DashboardType';

interface ChartParquesProps {
  data?: ConteoItemResponse[];
}

// Función para abreviar los tipos de parques al inicio del texto
const abreviarNombreParque = (nombre: string): string => {
  if (!nombre) return '';
  return nombre
    .replace(/^Parque Nacional\b/i, 'P. N.')
    .replace(/^Parque Provincial\b/i, 'P. P.')
    .replace(/^Reserva Natural\b/i, 'R. N.')
    .replace(/^Reserva Privada\b/i, 'R. P.');
};

const ChartGuardaparquesPorParques = ({ data }: ChartParquesProps) => {
  // 1. Ordenamos los datos y agregamos la propiedad abreviada para mostrar en el eje Y
  const sortedData = [...(data || [])]
    .sort((a, b) => b.cantidad - a.cantidad)
    .map(item => ({
      ...item,
      etiquetaOriginal: item.etiqueta,
      etiquetaCorta: abreviarNombreParque(item.etiqueta)
    }));

  return (
    <Card sx={{ boxShadow: 2, borderRadius: 2, height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#333' }}>
          Guardaparques por Parque
        </Typography>
        
        {/* Aumentamos la altura a 520 para dar buen espacio vertical a los 10 elementos */}
        <Box sx={{ width: '100%', height: 520 }}>
          <ResponsiveContainer>
            <BarChart 
              data={sortedData} 
              layout="vertical"
              margin={{ top: 10, right: 30, left: 20, bottom: 40 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />

              <XAxis 
                type="number" 
                allowDecimals={false} 
              >
                <Label 
                  value="Cantidad de Guardaparques" 
                  position="bottom" 
                  offset={15} 
                  style={{ textAnchor: 'middle', fill: '#666', fontSize: 14, fontWeight: 500 }} 
                />
              </XAxis>

              {/* Usamos dataKey="etiquetaCorta" para mostrar las abreviaturas en el eje Y */}
              {/* Ampliamos el width a 160 para que no se encimen y se lean perfecto */}
              <YAxis 
                dataKey="etiquetaCorta" 
                type="category" 
                tick={{ fontSize: 13 }}
                width={80}
              />
              
              {/* Tooltip personalizado para mostrar el nombre completo original */}
              <Tooltip 
                formatter={(value) => [value, 'Cantidad de Guardaparques']}
                labelFormatter={(label, payload) => {
                  // Si encuentra el dato, muestra el nombre completo guardado originalmente
                  if (payload && payload.length > 0) {
                    return payload[0].payload.etiquetaOriginal;
                  }
                  return label;
                }}
              />

              <Bar 
                dataKey="cantidad" 
                name="Cantidad de Guardaparques"
                fill="#2e7d32" 
                radius={[0, 4, 4, 0]}
                barSize={25} // Barras más angostas y estilizadas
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