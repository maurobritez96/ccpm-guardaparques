import { Card, CardContent, Typography, Box } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Label } from 'recharts';
import type { ConteoItemResponse } from '../../types/DashboardType';

interface ChartParquesProps {
  data?: ConteoItemResponse[];
}

// Función para abreviar dinámicamente el nombre del parque si supera los 13 caracteres
const abreviarNombreParque = (nombre: string): string => {
  if (!nombre) return '';
  
  // 1. Si contiene paréntesis, eliminamos el paréntesis y todo lo que esté después
  const indiceParentesis = nombre.indexOf('(');
  const nombreSinParentesis = indiceParentesis !== -1 
    ? nombre.substring(0, indiceParentesis).trim() 
    : nombre;

  // 2. Si el texto limpio ya tiene 14 caracteres o menos, se devuelve tal cual
  if (nombreSinParentesis.length <= 14) {
    return nombreSinParentesis;
  }

  const palabras = nombreSinParentesis.split(' ');
  const palabrasModificadas = [...palabras];

  for (let indice = 0; indice < palabrasModificadas.length; indice++) {
    // Si la longitud total actual ya es menor o igual a 14, dejamos de abreviar
    if (palabrasModificadas.join(' ').length <= 14) {
      break;
    }

    const palabraOriginal = palabras[indice];
    // Reemplazamos la palabra por su inicial con un punto
    if (palabraOriginal.length > 0) {
      palabrasModificadas[indice] = `${palabraOriginal[0]}.`;
    }
  }

  return palabrasModificadas.join(' ');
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
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'var(--color-text-main)' }}>
          Guardaparques por Parque
        </Typography>
        
        <Box sx={{ width: '100%', height: 520 }}>
          <ResponsiveContainer>
            <BarChart 
              data={sortedData} 
              layout="vertical"
              margin={{ top: 10, right: 30, left: 0, bottom: 40 }}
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
                  style={{ textAnchor: 'middle', fill: 'var(--color-text-muted)', fontSize: 14, fontWeight: 500 }} 
                />
              </XAxis>

              <YAxis 
                dataKey="etiquetaCorta" 
                type="category" 
                tick={{ fontSize: 13 }}
                width={90}
              />
              
              {/* Tooltip personalizado para mostrar el nombre completo original */}
              <Tooltip 
                formatter={(value) => [value, 'Cantidad de Guardaparques']}
                labelFormatter={(label, payload) => {
                  if (payload && payload.length > 0) {
                    return payload[0].payload.etiquetaOriginal;
                  }
                  return label;
                }}
              />

              <Bar 
                dataKey="cantidad" 
                name="Cantidad de Guardaparques"
                fill="var(--color-primary)" 
                radius={[0, 4, 4, 0]}
                barSize={25} // Barras más angostas y estilizadas
                label={{ position: 'right', fill: 'var(--color-text-muted)', fontSize: 14 }}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ChartGuardaparquesPorParques;