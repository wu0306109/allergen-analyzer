'use client';

import React from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';
import { motion } from 'framer-motion';

export interface IngredientInputProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly onAnalyze: () => void;
  readonly isAnalyzing?: boolean;
  readonly placeholder?: string;
}

export function IngredientInput({
  value,
  onChange,
  onAnalyze,
  isAnalyzing = false,
  placeholder = '請輸入食品成分列表，例如：麵粉、水、酵母、大豆油、花生粉',
}: IngredientInputProps) {
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (value.trim() && !isAnalyzing) {
      onAnalyze();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          成分列表輸入
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            multiline
            rows={4}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={!value.trim() || isAnalyzing}
            sx={{
              minWidth: 120,
              height: 48,
            }}
          >
            {isAnalyzing ? '分析中...' : '分析成分'}
          </Button>
        </Box>
      </Paper>
    </motion.div>
  );
}
