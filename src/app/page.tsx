import { Container, Stack, Typography } from '@mui/material';

import AllergenAnalyzer from '@/features/analyzer/components/allergen-analyzer';

export default function Home() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={2} sx={{ mb: 2 }}>
        <Typography variant="h3" sx={{ fontWeight: 700 }}>
          Allergen Analyzer
        </Typography>
        <Typography color="text.secondary">
          貼上成分表，按 Enter
          或點選分析，即可自動標記疑似過敏原；下方同步提供命中的資料庫條目與範例，協助快速判讀。
        </Typography>
      </Stack>
      <AllergenAnalyzer />
    </Container>
  );
}
