import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { ClientThemeProvider } from '@/shared/ui';

export const metadata: Metadata = {
  title: '過敏原分析器 - Allergen Analyzer',
  description: '快速分析食品成分中的過敏原，幫助過敏體質的消費者做出安全的選擇',
  keywords: ['過敏原', '食品安全', '成分分析', 'allergen', 'food safety'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body>
        <AppRouterCacheProvider>
          <ClientThemeProvider>
            {children}
          </ClientThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
