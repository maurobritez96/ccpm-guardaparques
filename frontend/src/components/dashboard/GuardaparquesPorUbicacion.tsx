import { 
  Card, 
  CardContent, 
  Typography,
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper 
} from '@mui/material';
import type { UbicacionConteoResponse } from '../../types/DashboardType';


interface UbicationTableProps {
  data?: UbicacionConteoResponse[];
}

  const GuardaparquesPorUbicacion = ({ data }: UbicationTableProps) => {
  return (
    <Card sx={{ boxShadow: 2, borderRadius: 2, height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'var(--color-text-main)' }}>
          Guardaparques por Ubicación
        </Typography>

        <TableContainer component={Paper} sx={{ maxHeight: 350, boxShadow: 'none', border: '1px solid var(--color-border)' }}>
          <Table stickyHeader aria-label="tabla ubicacion guardaparques">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', backgroundColor: 'var(--color-table-header)' }}>Departamento</TableCell>
                <TableCell sx={{ fontWeight: 'bold', backgroundColor: 'var(--color-table-header)' }}>Municipio</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold', backgroundColor: 'var(--color-table-header)' }}>Cantidad</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data && data.length > 0 ? (
                data.map((row, index) => (
                  <TableRow key={index} hover>
                    <TableCell>{row.departamento}</TableCell>
                    <TableCell>{row.municipio}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>{row.cantidad}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No hay registros de ubicación disponibles.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default GuardaparquesPorUbicacion