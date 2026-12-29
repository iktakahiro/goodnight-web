import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { homeLayoutOptions } from './navigation';
import { sitePath } from './paths';
import { SkipLink } from './skip-link';

/** Bilingual static error page used by hosts and unknown client-side routes. */
export function NotFoundPage() {
  return (
    <>
      <SkipLink />
      <HomeLayout {...homeLayoutOptions('')}>
        <main id='main-content' className='not-found'>
          <p className='eyebrow'>404 / goodnight-web</p>
          <h1>Page not found</h1>
          <p>
            This page does not exist. Check the address or return to the
            documentation.
          </p>
          <a className='site-button' href={sitePath('docs/')}>
            Documentation →
          </a>
          <p lang='ja'>
            このページは存在しません。URL
            を確認するか、ドキュメントに戻ってください。
          </p>
          <a
            className='site-button secondary'
            lang='ja'
            href={sitePath('ja/docs/')}
          >
            ドキュメント →
          </a>
        </main>
      </HomeLayout>
    </>
  );
}
