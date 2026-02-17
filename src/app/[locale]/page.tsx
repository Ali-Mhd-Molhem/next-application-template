"use client";

import { useTranslations } from 'next-intl';
import { useGetExampleDataQuery } from '@redux/rtk-query/example-api';

export default function HomePage() {
  const t = useTranslations('Home');
  const { data, isLoading, error } = useGetExampleDataQuery();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">
          {t('title')}
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          {t('description')}
        </p>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Example API Call</h2>
          {isLoading && <p>Loading...</p>}
          {error && <p className="text-destructive">Error loading data</p>}
          {data && (
            <div>
              <p className="text-muted-foreground">Data loaded successfully!</p>
              <pre className="mt-4 p-4 bg-muted rounded overflow-auto">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Features</h3>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Next.js 15 with App Router</li>
              <li>TypeScript strict mode</li>
              <li>Redux Toolkit + RTK Query</li>
              <li>Internationalization (i18n)</li>
              <li>Dark mode support</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Getting Started</h3>
            <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
              <li>Update environment variables</li>
              <li>Configure your API endpoints</li>
              <li>Add your components</li>
              <li>Customize the theme</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
