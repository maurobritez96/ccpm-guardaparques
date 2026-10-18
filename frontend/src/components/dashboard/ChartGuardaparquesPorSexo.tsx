import { Card, CardContent, Typography, Box } from '@mui/material';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { ConteoItemResponse } from '../../types/DashboardType';


interface ChartGuardaparquesPorSexoProps {
    data?: ConteoItemResponse[];
}

// Colores institucionales / agradables para la torta
const COLORS = ['var(--color-primary)', 'var(--color-accent)', 'var(--color-text-muted)'];

const ChartGuardaparquesPorSexo = ({ data }: ChartGuardaparquesPorSexoProps) => {

  return (
    <Card sx={{ boxShadow: 2, borderRadius: 2, height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'var(--color-text-main)' }}>
          Guardaparques por Sexo
        </Typography>
        
        <Box sx={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}  // Si le sacas esto, queda como un gráfico de torta sólido (Pie en vez de Donut)
                outerRadius={90}
                paddingAngle={4}
                dataKey="cantidad"
                nameKey="etiqueta"
                label
              >
                {data?.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend height={36} />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ChartGuardaparquesPorSexo