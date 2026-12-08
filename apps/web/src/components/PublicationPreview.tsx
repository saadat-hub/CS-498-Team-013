import { useEffect, useRef, useState } from 'react';
import type { Publication, PublicationArticle } from '../../../../packages/shared/src/publications';
import { api } from '../api';

const articleDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' });

export function PublicationPreview({
  publication,
  onClose,
}: {
  publication: Publication;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [articles, setArticles] = useState<PublicationArticle[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    api<{ articles: PublicationArticle[] }>(`/publications/${publication.id}/articles`, {
      signal: controller.signal,
    })
      .then(({ articles }) => setArticles(articles))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [publication.id]);

  return (
    <dialog
      ref={dialog}
      className="card publication-preview"
      aria-labelledby="publication-preview-title"
      onClose={onClose}
    >
      <header className="publication-preview-header">
        <h2 id="publication-preview-title">{publication.title}</h2>
        <button className="btn" type="button" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </header>
      {failed && (
        <p role="status">Recent articles are unavailable. Visit the publication to read them.</p>
      )}
      {!failed && articles === null && <p role="status">Loading recent articles…</p>}
      {articles?.length === 0 && <p role="status">No recent articles are available.</p>}
      {articles && articles.length > 0 && (
        <ul className="publication-preview-list">
          {articles.map((article) => (
            <li key={article.url}>
              <h3>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  {article.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              {article.publishedAt && (
                <time dateTime={article.publishedAt}>
                  {articleDate.format(new Date(article.publishedAt))}
                </time>
              )}
              {article.summary && <p>{article.summary}</p>}
            </li>
          ))}
        </ul>
      )}
      <a className="learn-link" href={publication.url} target="_blank" rel="noopener noreferrer">
        Visit publication<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </dialog>
  );
}
