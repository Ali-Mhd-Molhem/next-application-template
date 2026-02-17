"use client";

import { useGetResourceListQuery } from '@redux/rtk-query/swapi-api';
import { ResourceCard } from '@/components/swapi/ResourceCard';
import { SwapiResourceType, SwapiResourceData } from '@/types/swapi';
import { useParams, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

const resourceLabels: Record<SwapiResourceType, string> = {
  people: 'People',
  films: 'Films',
  planets: 'Planets',
  species: 'Species',
  starships: 'Starships',
  vehicles: 'Vehicles',
};

export default function ResourceListPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const locale = params?.locale as string;
  // Normalize resource to lowercase for case-insensitive routing
  const resourceParam = (params?.resource as string)?.toLowerCase();
  const resource = resourceParam as SwapiResourceType;
  const [searchTerm, setSearchTerm] = useState(searchParams?.get('search') || '');
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, error } = useGetResourceListQuery({
    type: resource,
    page: currentPage,
    search: searchTerm || undefined,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!resource || !Object.keys(resourceLabels).includes(resource)) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-4">Resource Not Found</h1>
          <p className="text-muted-foreground">The requested resource type does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link 
            href={`/${locale}/swapi`}
            className="text-primary hover:underline mb-4 inline-block"
          >
            ← Back to SWAPI Home
          </Link>
          <h1 className="text-4xl font-bold mb-4">{resourceLabels[resource]}</h1>
          <p className="text-lg text-muted-foreground">
            Browse all {resourceLabels[resource].toLowerCase()} from the Star Wars universe
          </p>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${resourceLabels[resource].toLowerCase()}...`}
              className="flex-1 px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Search
            </button>
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setCurrentPage(1);
                }}
                className="px-6 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading {resourceLabels[resource].toLowerCase()}...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-destructive/10 border border-destructive rounded-lg p-4 mb-6">
            <p className="text-destructive">Error loading {resourceLabels[resource].toLowerCase()}</p>
          </div>
        )}

        {/* Results */}
        {data && (
          <>
            <div className="mb-4 text-sm text-muted-foreground">
              Showing {data.results.length} of {data.count} {resourceLabels[resource].toLowerCase()}
            </div>

            {data.results.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No results found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {data.results.map((item: SwapiResourceData, index: number) => (
                  <ResourceCard
                    key={item.url || index}
                    resource={item}
                    resourceType={resource}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {(data.next || data.previous) && (
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={!data.previous}
                  className="px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <span className="text-muted-foreground">
                  Page {currentPage}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={!data.next}
                  className="px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
