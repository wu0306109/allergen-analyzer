'use client';

import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  Paper,
} from '@mui/material';
import { motion } from 'framer-motion';
import { AnalysisResult } from '@/entities/allergen';
import { analyzeIngredients } from '@/features/allergen-analyzer';
import { IngredientInput, AnalysisResultComponent } from '@/shared/ui';

export default function HomePage() {
  const [ingredientText, setIngredientText] = useState('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!ingredientText.trim()) return;

    setIsAnalyzing(true);
    
    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      const result = analyzeIngredients(ingredientText);
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      // In a real app, we would show an error message to the user
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <>
      {/* App Bar */}
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            過敏原分析器
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              食品成分過敏原分析
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              貼上食品成分列表，快速識別可能的過敏原，保護您的健康安全
            </Typography>
          </Box>
        </motion.div>

        {/* Input Section */}
        <IngredientInput
          value={ingredientText}
          onChange={setIngredientText}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
        />

        {/* Results Section */}
        <AnalysisResultComponent result={analysisResult} />

        {/* Example Section */}
        {!analysisResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Paper elevation={1} sx={{ p: 3, mt: 4, bgcolor: 'grey.50' }}>
              <Typography variant="h6" gutterBottom>
                範例
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                試試貼上以下成分列表：
              </Typography>
              <Box
                component="code"
                sx={{
                  display: 'block',
                  p: 2,
                  bgcolor: 'background.paper',
                  borderRadius: 1,
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
                onClick={() => setIngredientText('麵粉、水、酵母、大豆油、花生粉、鹽、糖、明膠、胭脂紅、芝麻醬')}
              >
                麵粉、水、酵母、大豆油、花生粉、鹽、糖、明膠、胭脂紅、芝麻醬
              </Box>
            </Paper>
          </motion.div>
        )}

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 6, py: 2 }}>
          <Typography variant="body2" color="text.secondary">
            ⚠️ 本工具僅供參考，請以產品包裝標示為準。如有嚴重過敏症狀，請諮詢專業醫師。
          </Typography>
        </Box>
      </Container>
    </>
  );
}
