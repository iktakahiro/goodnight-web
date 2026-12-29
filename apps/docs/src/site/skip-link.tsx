import { useRouterState } from '@tanstack/react-router';
import { localeFromPath } from './i18n';

/** Localized keyboard shortcut for pages without the Fumadocs skip link. */
export function SkipLink() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  return (
    <a href='#main-content' className='skip-link'>
      {localeFromPath(pathname) === 'ja' ? '本文へスキップ' : 'Skip to content'}
    </a>
  );
}
