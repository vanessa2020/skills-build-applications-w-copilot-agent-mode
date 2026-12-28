import { useEffect, useState, type ReactNode } from 'react';

type Props<Item> = {
  title: string;
  description: string;
  loadData: () => Promise<Record<string, Item[]>>;
  dataKey: string;
  emptyMessage: string;
  renderItem: (item: Item, index: number) => ReactNode;
};


export function CapabilityCard<Item>({
  title,
  description,
  loadData,
  dataKey,
  emptyMessage,
  renderItem,
}: Props<Item>) {
  const [items, setItems] = useState<Item[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    let active = true;
    loadData()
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
  }, [dataKey, loadData]);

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
