'use client';

import { ingredientFlags } from '@/data/ingredient-flags';
import {
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useMemo, useState } from 'react';

import { defaultAllergens } from '@/features/analyzer/constants/allergens';
import { highlightAllergens } from '@/features/analyzer/lib/highlight-allergens';
import { parseIngredients } from '@/features/analyzer/lib/parse-ingredients';

export interface Props {
  readonly allergens?: ReadonlyArray<string>;
}

export default function AllergenAnalyzer({
  allergens = defaultAllergens,
}: Readonly<Props>) {
  const [input, setInput] = useState(
    '水、砂糖、小麥粉、花生粉、大豆卵磷脂、麩質、鹽',
  );
  const [tokens, setTokens] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedJurisdictions, setSelectedJurisdictions] = useState<string[]>(
    [],
  );

  const onAnalyze = useCallback(() => {
    setAnalyzing(true);
    const result = parseIngredients(input);
    setTokens(result);
    setTimeout(() => setAnalyzing(false), 280);
  }, [input]);

  const onKeyDown = useCallback<React.KeyboardEventHandler<HTMLDivElement>>(
    (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        onAnalyze();
      }
    },
    [onAnalyze],
  );

  const nodes = useMemo(
    () => highlightAllergens(tokens, allergens),
    [tokens, allergens],
  );

  const matchedFlags = useMemo(() => {
    if (tokens.length === 0)
      return [] as ReadonlyArray<(typeof ingredientFlags)[number]>;
    const lowerTokens = tokens.map((t) => t.toLowerCase());
    return ingredientFlags.filter((f) => {
      const candidates = [f.nameZh, f.nameEn, ...f.aliases].map((s) =>
        s.toLowerCase(),
      );
      return candidates.some((c) => lowerTokens.some((t) => t.includes(c)));
    });
  }, [tokens]);

  const filteredFlags = useMemo(() => {
    if (selectedJurisdictions.length === 0) return matchedFlags;
    const set = new Set(selectedJurisdictions);
    return matchedFlags.filter((f) => f.jurisdictions.some((j) => set.has(j)));
  }, [matchedFlags, selectedJurisdictions]);

  const insights = useMemo(() => {
    const allergenFlags = filteredFlags.filter((f) =>
      f.category.startsWith('過敏原'),
    );
    const dietFlags = filteredFlags.filter((f) =>
      f.category.includes('非素食'),
    );
    const chemFlags = filteredFlags.filter((f) =>
      f.category.includes('化學物質'),
    );
    const jurisdictions = Array.from(
      new Set(filteredFlags.flatMap((f) => f.jurisdictions)),
    );

    const normalizedAllergens = allergens.map((a) => a.toLowerCase());
    const candidateStrings = new Set(
      filteredFlags
        .flatMap((f) => [f.nameZh, f.nameEn, ...f.aliases])
        .map((s) => s.toLowerCase()),
    );
    const lowerTokens = tokens.map((t) => t.toLowerCase());
    const recognizedCount = lowerTokens.filter((t) => {
      const byAllergen = normalizedAllergens.some((a) => t.includes(a));
      if (byAllergen) return true;
      for (const c of candidateStrings) {
        if (t.includes(c)) return true;
      }
      return false;
    }).length;
    const unknownCount = Math.max(tokens.length - recognizedCount, 0);

    return {
      allergenCount: allergenFlags.length,
      hasNonVegetarian: dietFlags.length > 0,
      chemCount: chemFlags.length,
      jurisdictions,
      dietFlags,
      chemFlags,
      unknownCount,
    } as const;
  }, [filteredFlags, tokens, allergens]);

  return (
    <Stack
      spacing={2}
      sx={{ width: '100%', maxWidth: 900, mx: 'auto', p: { xs: 2, md: 3 } }}
    >
      <Stack direction="row" alignItems="center" spacing={1}>
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            過敏原分析器
          </Typography>
        </motion.div>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 340,
            damping: 18,
            delay: 0.05,
          }}
        >
          <Chip color="primary" label="MVP" size="small" />
        </motion.div>
      </Stack>
      <TextField
        label="成分"
        placeholder="請貼上成分，使用逗號、頓號、分號或空白分隔"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        multiline
        minRows={4}
        fullWidth
      />
      <Stack direction="row" spacing={1}>
        <motion.div whileTap={{ scale: 0.98 }}>
          <Button
            variant="contained"
            onClick={onAnalyze}
            aria-label="分析成分"
            disabled={analyzing}
          >
            {analyzing ? '分析中…' : '分析'}
          </Button>
        </motion.div>
      </Stack>
      <AnimatePresence>
        {tokens.length > 0 && (
          <motion.div
            key="filters"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="subtitle2" color="text.secondary">
                法規區域篩選：
              </Typography>
              <ToggleButtonGroup
                size="small"
                value={selectedJurisdictions}
                onChange={(_, v) => setSelectedJurisdictions(v)}
                aria-label="jurisdictions-filter"
              >
                <ToggleButton value="TW">TW</ToggleButton>
                <ToggleButton value="EU">EU</ToggleButton>
                <ToggleButton value="US">US</ToggleButton>
              </ToggleButtonGroup>
            </Stack>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {tokens.length > 0 && (
          <motion.div
            key="insights"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
          >
            <Typography variant="subtitle1" gutterBottom>
              營養與風險摘要
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {insights.allergenCount > 0 && (
                <Chip
                  color="error"
                  label={`過敏原命中 ${insights.allergenCount}`}
                  size="small"
                />
              )}
              {insights.hasNonVegetarian && (
                <Chip color="warning" label="含非素食成分" size="small" />
              )}
              {insights.chemCount > 0 && (
                <Chip
                  color="warning"
                  label={`化學物質提醒 ${insights.chemCount}`}
                  size="small"
                />
              )}
              {insights.jurisdictions.length > 0 && (
                <Chip
                  color="default"
                  label={`法規區域：${insights.jurisdictions.join(', ')}`}
                  size="small"
                />
              )}
              {insights.unknownCount > 0 && (
                <Chip
                  color="default"
                  label={`未識別成分 ${insights.unknownCount}`}
                  size="small"
                />
              )}
            </Stack>
          </motion.div>
        )}
      </AnimatePresence>
      <Typography variant="subtitle1">分析結果</Typography>
      <Box
        role="region"
        aria-live="polite"
        id="result"
        sx={{ '& .allergen': { color: 'error.main', fontWeight: 600 } }}
      >
        <AnimatePresence mode="popLayout">
          {tokens.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.7, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
            >
              <Typography color="text.secondary">請輸入成分以分析</Typography>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            >
              <Box component="span">
                {nodes.map((node, idx) => (
                  <motion.span
                    key={idx}
                    style={{ display: 'inline-block' }}
                    initial={{ y: 6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 22,
                      delay: idx * 0.02,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{ mr: idx < nodes.length - 1 ? 1 : 0 }}
                    >
                      {node}
                      {idx < nodes.length - 1 ? (
                        <Box component="span"> · </Box>
                      ) : null}
                    </Box>
                  </motion.span>
                ))}
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>
      <AnimatePresence>
        {tokens.length > 0 && (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
          >
            <Divider sx={{ my: 1.5 }} />
            <Typography variant="subtitle1" gutterBottom>
              可能命中的過敏原與注意成分
            </Typography>
            {matchedFlags.length === 0 ? (
              <Typography color="text.secondary">
                未比對到資料庫條目。
              </Typography>
            ) : (
              <Stack spacing={1.5}>
                {matchedFlags.slice(0, 8).map((flag) => (
                  <motion.div
                    key={flag.id}
                    initial={{ x: -6, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  >
                    <Stack spacing={0.5}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chip
                          size="small"
                          color="warning"
                          label={flag.category}
                        />
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {flag.nameZh}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {flag.nameEn}
                        </Typography>
                      </Stack>
                      {flag.aliases.length > 0 && (
                        <Typography variant="body2" color="text.secondary">
                          別名：{flag.aliases.join('、')}
                        </Typography>
                      )}
                      {flag.examples.length > 0 && (
                        <Typography variant="body2" color="text.secondary">
                          常見範例：{flag.examples.join('、')}
                        </Typography>
                      )}
                      {flag.jurisdictions.length > 0 && (
                        <Typography variant="body2" color="text.secondary">
                          規範地區：{flag.jurisdictions.join('、')}
                        </Typography>
                      )}
                      {flag.notes && (
                        <Typography variant="body2" color="text.secondary">
                          備註：{flag.notes}
                        </Typography>
                      )}
                    </Stack>
                  </motion.div>
                ))}
              </Stack>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Stack>
  );
}
