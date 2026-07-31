'use client';

import Link from 'next/link';
import {Theme} from '@astryxdesign/core/theme';
import {LinkProvider} from '@astryxdesign/core/Link';
// Pre-built rather than the defineTheme source: the runtime path injects the
// theme's styles from JS on every load. app/theme.ts stays the source of truth —
// re-run `npm run theme:build` after editing it.
import {ascensoTheme} from './theme-built/ascenso';

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <Theme theme={ascensoTheme} mode="dark">
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
