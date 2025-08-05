import React from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableRow, Typography, Paper } from '@mui/material';

type Props = {
  matrix: number[][];
  title: string;
};

const MatrixTable: React.FC<Props> = ({ matrix, title }) => {
  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <TableContainer component={Paper} sx={{ maxWidth: 'fit-content' }}>
        <Table size="small">
          <TableBody>
            {matrix.map((row, i) => (
              <TableRow key={i}>
                {row.map((val, j) => (
                  <TableCell key={j} align="center">
                    {val}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default MatrixTable;
