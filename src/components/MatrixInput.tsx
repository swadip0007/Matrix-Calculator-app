import React, { useState } from 'react';
import { Box, TextField, Button, Stack } from '@mui/material';

type Props = {
  onGenerate: (rows: number, columns: number) => void;
};

const MatrixInput: React.FC<Props> = ({ onGenerate }) => {
  const [rows, setRows] = useState(2);
  const [columns, setColumns] = useState(2);

  const handleClick = () => {
    if (rows > 0 && columns > 0) {
      onGenerate(rows, columns);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <TextField
          label="Rows"
          type="number"
          value={rows}
          onChange={(e) => setRows(+e.target.value)}
          size="small"
        />
        <TextField
          label="Columns"
          type="number"
          value={columns}
          onChange={(e) => setColumns(+e.target.value)}
          size="small"
        />
        <Button variant="contained" onClick={handleClick}>
          Generate
        </Button>
      </Stack>
    </Box>
  );
};

export default MatrixInput;
