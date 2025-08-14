'use client';

import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { AnalysisResult, AllergenSeverity } from '@/entities/allergen';

export interface AnalysisResultProps {
  readonly result: AnalysisResult | null;
}

export function AnalysisResultComponent({ result }: AnalysisResultProps) {
  if (!result) {
    return null;
  }

  const getSeverityColor = (severity: AllergenSeverity) => {
    switch (severity) {
      case AllergenSeverity.HIGH:
        return 'error';
      case AllergenSeverity.MEDIUM:
        return 'warning';
      case AllergenSeverity.LOW:
        return 'info';
      default:
        return 'default';
    }
  };

  const getCategoryDisplayName = (category: string) => {
    switch (category) {
      case 'allergen':
        return '主要過敏原';
      case 'allergen_eu':
        return '歐盟過敏原';
      case 'non_vegetarian':
        return '非素食成分';
      case 'chemical_concern':
        return '需注意化學物質';
      default:
        return category;
    }
  };

  const getSeverityIcon = (severity: AllergenSeverity) => {
    switch (severity) {
      case AllergenSeverity.HIGH:
        return <ErrorIcon />;
      case AllergenSeverity.MEDIUM:
        return <WarningIcon />;
      case AllergenSeverity.LOW:
        return <CheckCircleIcon />;
      default:
        return <CheckCircleIcon />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Paper elevation={2} sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            分析結果
          </Typography>

          {/* Summary */}
          <Box sx={{ mb: 3 }}>
            {result.allergenCount > 0 ? (
              <Alert severity="warning" sx={{ mb: 2 }}>
                檢測到 {result.allergenCount} 種可能的過敏原，請仔細檢查！
              </Alert>
            ) : (
              <Alert severity="success" sx={{ mb: 2 }}>
                未檢測到已知的過敏原，但請仍需注意個人過敏反應。
              </Alert>
            )}
            
            <Typography variant="body2" color="text.secondary">
              總共分析了 {result.totalIngredients} 種成分
            </Typography>
          </Box>

          {/* Detected Allergens */}
          {result.detectedAllergens.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" gutterBottom>
                檢測到的過敏原
              </Typography>
              <List dense>
                {result.detectedAllergens.map((allergen) => (
                  <motion.div
                    key={allergen.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ListItem>
                      <ListItemIcon>
                        {getSeverityIcon(allergen.severity)}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body1" component="span">
                              {allergen.name}
                            </Typography>
                            {allergen.nameEn && (
                              <Typography variant="body2" color="text.secondary" component="span">
                                ({allergen.nameEn})
                              </Typography>
                            )}
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {allergen.description}
                            </Typography>
                            {allergen.jurisdictions && allergen.jurisdictions.length > 0 && (
                              <Typography variant="caption" color="text.secondary">
                                管轄地區: {allergen.jurisdictions.join(', ')}
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, alignItems: 'flex-end' }}>
                        <Chip
                          label={getCategoryDisplayName(allergen.category)}
                          color={getSeverityColor(allergen.severity) as any}
                          size="small"
                          variant="outlined"
                        />
                        <Typography variant="caption" color="text.secondary">
                          {allergen.severity === 'high' ? '高風險' : 
                           allergen.severity === 'medium' ? '中風險' : '低風險'}
                        </Typography>
                      </Box>
                    </ListItem>
                  </motion.div>
                ))}
              </List>
            </Box>
          )}

          <Divider sx={{ my: 2 }} />

          {/* Ingredient List */}
          <Typography variant="subtitle1" gutterBottom>
            成分詳細分析
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {result.ingredients.map((ingredient, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Chip
                  label={ingredient.name}
                  color={ingredient.isAllergen ? 'error' : 'default'}
                  variant={ingredient.isAllergen ? 'filled' : 'outlined'}
                  sx={{
                    fontWeight: ingredient.isAllergen ? 'bold' : 'normal',
                    ...(ingredient.isAllergen && {
                      backgroundColor: 'error.main',
                      color: 'error.contrastText',
                      '&:hover': {
                        backgroundColor: 'error.dark',
                      },
                    }),
                  }}
                />
              </motion.div>
            ))}
          </Box>
        </Paper>
      </motion.div>
    </AnimatePresence>
  );
}
