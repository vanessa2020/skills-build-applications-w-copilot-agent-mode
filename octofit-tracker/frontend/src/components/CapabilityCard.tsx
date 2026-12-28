import { useEffect, useState, type ReactNode } from 'react';
import { getJson } from '../api/client.js';

type Props<Item> = {
  title: string;
  description: string;
  endpoint: string;
  dataKey: string;
  emptyMessage: string;
  renderItem: (item: Item, index: number) => ReactNode;
};


export function CapabilityCard<Item>({
  title,
  description,
  endpoint,
  dataKey,
  emptyMessage,
  renderItem,
}: Props<Item>) {
  const [items, setItems] = useState<Item[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    let active = true;
    getJson<Record<string, Item[]>>(endpoint)
      .then((response) => {
        const results = response[dataKey];
        if (!Array.isArray(results)) throw new Error('Unexpected API response');
        if (active) setItems(results);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Unexpected error');
      });

    return () => {
      active = false;
    };
  }, [dataKey, endpoint]);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {error ? (
          <p role="alert">Unable to load {title.toLowerCase()}: {error}</p>
        ) : items === undefined ? (
          <p role="status">Loading {title.toLowerCase()}...</p>
        ) : items.length === 0 ? (
          <p>{emptyMessage}</p>
        ) : (
          <ul className="list-group list-group-flush">
            {items.map(renderItem)}
          </ul>
        )}
      </div>
    </section>
  );
}
