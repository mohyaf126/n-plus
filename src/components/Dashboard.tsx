'use client';

import { useEffect, useState } from 'react';

type WidgetDetail = {
  id: number;
  name: string;
  description: string;
  price: string;
  stock: number;
};

export default function Dashboard() {
  const [widgets, setWidgets] = useState<WidgetDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchTime, setFetchTime] = useState<number | null>(null);

  useEffect(() => {
    async function fetchWidgets() {
      const startTime = performance.now();
      try {
        setLoading(true);
        
        // 1. Fetch the list of widget IDs
        const idsResponse = await fetch('/api/widgets');
        const ids: number[] = await idsResponse.json();

        // 2. The N+1 fetching problem
        // After getting the N IDs, we immediately fire off N individual requests
        const widgetPromises = ids.map((id) =>
          fetch(`/api/widgets/${id}`).then((res) => res.json())
        );

        // Wait for all 20 detailed requests to complete
        const widgetDetails = await Promise.all(widgetPromises);
        
        setWidgets(widgetDetails);
      } catch (error) {
        console.error('Error fetching widgets:', error);
      } finally {
        setFetchTime(performance.now() - startTime);
        setLoading(false);
      }
    }

    fetchWidgets();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">Widget Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Demonstrating the N+1 fetching problem. Notice the load time!
        </p>
        {!loading && fetchTime !== null && (
          <div className="mt-4 inline-block bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-4 py-2 rounded-lg text-sm font-semibold">
            Fetch completed in {(fetchTime / 1000).toFixed(2)} seconds
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-xl font-medium animate-pulse text-gray-600 dark:text-gray-300">
            Fetching 1 list + 20 individual items (N+1 in progress)...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {widgets.map((widget) => (
            <div 
              key={widget.id} 
              className="group relative bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-200 ease-in-out"
            >
              <div className="absolute top-4 right-4 bg-gray-100 dark:bg-gray-700 text-xs font-mono px-2 py-1 rounded">
                #{widget.id}
              </div>
              <h2 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                {widget.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">
                {widget.description}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-2xl font-black text-gray-900 dark:text-white">
                  ${widget.price}
                </span>
                <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
                  widget.stock > 10 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {widget.stock > 0 ? `${widget.stock} in stock` : 'Out of stock'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
