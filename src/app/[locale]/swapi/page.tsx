"use client";

import { useGetRootQuery } from '@redux/rtk-query/swapi-api';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const resourceTypes = [
  { key: 'people', label: 'People', icon: '👥' },
  { key: 'films', label: 'Films', icon: '🎬' },
  { key: 'planets', label: 'Planets', icon: '🪐' },
  { key: 'species', label: 'Species', icon: '👾' },
  { key: 'starships', label: 'Starships', icon: '🚀' },
  { key: 'vehicles', label: 'Vehicles', icon: '🚗' },
] as const;

export default function SwapiHomePage() {
  const params = useParams();
  const locale = params?.locale as string;
  const { data, isLoading, error } = useGetRootQuery();

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Star Wars API Explorer</h1>
          <p className="text-lg text-muted-foreground">
            Explore the Star Wars universe through the SWAPI (Star Wars API)
          </p>
        </div>

        {isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading resources...</p>
          </div>
        )}

        {error && (
          <div className="bg-destructive/10 border border-destructive rounded-lg p-4 mb-6">
            <p className="text-destructive">Error loading API resources</p>
          </div>
        )}

        {data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resourceTypes.map((resource) => (
              <Link
                key={resource.key}
                href={`/${locale}/swapi/${resource.key}`}
              >
                <div className="bg-card border border-border rounded-lg p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl">{resource.icon}</span>
                    <h2 className="text-2xl font-semibold text-foreground">
                      {resource.label}
                    </h2>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Explore {resource.label.toLowerCase()} from the Star Wars universe
                  </p>
                  <span className="text-xs text-primary font-medium">View All →</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12 bg-muted rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">About SWAPI</h3>
          <p className="text-muted-foreground text-sm">
            The Star Wars API (SWAPI) provides data about people, planets, films, species, starships, and vehicles from the Star Wars universe. 
            All data is open and free to use. No authentication required.
          </p>
        </div>
      </div>
    </div>
  );
}
