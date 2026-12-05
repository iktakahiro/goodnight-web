import { markdownFile } from '../src/site/paths';

const htmlPage = (slug: string) => (slug ? `${slug}/` : '');

/**
 * Makes documentation links on one prose line absolute. Whole-page links use
 * the Markdown copy; section links use HTML, where Fumadocs renders the IDs.
 * Local fragments are relative to the source page, not the assembled text.
 *
 * @param site - The origin and deployment base, ending with a slash.
 * @param slugs - The published page slugs, including the empty root slug.
 */
export function rewriteMarkdownLinks(
  line: string,
  sourceSlug: string,
  site: string,
  slugs: ReadonlySet<string>,
): string {
  return line.replace(
    /(\]\(|href=["'])(\/(?!\/)[^)"'\s]*|#[^)"'\s]+)/gu,
    (_, opening: string, destination: string) => {
      if (destination.startsWith('#'))
        return `${opening}${site}${htmlPage(sourceSlug)}${destination}`;
      const [pathname = ''] = destination.split(/[?#]/u, 1);
      const suffix = destination.slice(pathname.length);
      const path = pathname.slice(1);
      const slug = path.replace(/\/$/u, '');
      const target = !slugs.has(slug)
        ? path
        : suffix.includes('#')
          ? htmlPage(slug)
          : markdownFile(slug);
      return `${opening}${site}${target}${suffix}`;
    },
  );
}
