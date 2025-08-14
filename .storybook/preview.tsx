import type { Preview } from '@storybook/react';
import MuiThemeProvider from '@/ui/mui-theme-provider';

const preview: Preview = {
  decorators: [
    (Story) => (
      <MuiThemeProvider>
        <Story />
      </MuiThemeProvider>
    ),
  ],
};

export default preview;

import MuiThemeProvider from '@/ui/mui-theme-provider';
import type { Preview } from '@storybook/react';
import React from 'react';

const preview: Preview = {
  decorators: [
    (Story) => (
      <MuiThemeProvider>
        <div style={{ padding: 16 }}>
          <Story />
        </div>
      </MuiThemeProvider>
    ),
  ],
  parameters: {
    layout: 'centered',
    controls: { expanded: true },
  },
};

export default preview;
