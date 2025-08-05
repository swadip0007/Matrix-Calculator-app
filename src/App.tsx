import React, { useState } from 'react';
import MatrixInput from './components/MatrixInput';
import MatrixTable from './components/MatrixTable';
import { Container, Typography, Button, Stack } from '@mui/material';

const App: React.FC = () => {
  const [rows, setRows] = useState(0);
  const [columns, setColumns] = useState(0);
  const [sumMatrix, setSumMatrix] = useState<number[][] | null>(null);
  const [addMatrixVisible, setAddMatrixVisible] = useState(false);

  const generateMatrices = (r: number, c: number) => {
    setRows(r);
    setColumns(c);
    setAddMatrixVisible(false);
    setSumMatrix(null);
  };

  const createAddMatrix = () => {
    const sum: number[][] = [];

    for (let i = 0; i < rows; i++) {
      const row: number[] = [];
      for (let j = 0; j < columns; j++) {
        const addVal = i + j;
        const mulVal = i * j;
        row.push(addVal + mulVal);
      }
      sum.push(row);
    }

    setSumMatrix(sum);
    setAddMatrixVisible(true);
  };

  const additionMatrix = sumMatrix;

  const sumMatrixData = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: columns }, (_, j) => i + j)
  );

  const mulMatrixData = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: columns }, (_, j) => i * j)
  );

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Matrix Calculator
      </Typography>

      <MatrixInput onGenerate={generateMatrices} />

      {rows > 0 && columns > 0 && (
        <Stack spacing={3} mt={4}>
          <MatrixTable matrix={sumMatrixData} title="Addition Index Matrix (i + j)" />
          <MatrixTable matrix={mulMatrixData} title="Multiplication Index Matrix (i × j)" />

          <Button variant="contained" onClick={createAddMatrix}>
            Add Matrix
          </Button>

          {addMatrixVisible && additionMatrix && (
            <MatrixTable matrix={additionMatrix} title="Added Matrix" />
          )}
        </Stack>
      )}
    </Container>
  );
};

export default App;
