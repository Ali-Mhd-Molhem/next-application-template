"use client";

import { useGetResourceQuery } from '@redux/rtk-query/swapi-api';
import { ResourceDetail } from '@/components/swapi/ResourceDetail';
import { SwapiResourceType } from '@/types/swapi';
import { useParams } from 'next/navigation';
import Link from 'next/link';

const resourceLabels: Record<SwapiResourceType, string> = {
  people: 'People',
  films: 'Films',
  planets: 'Planets',
  species: 'Species',
  starships: 'Starships',
  vehicles: 'Vehicles',
};

export default function ResourceDetailPage() {
  const params = useParams();
  const locale = params?.locale as string;
  // Normalize resource to lowercase for case-insensitive routing
  const resourceParam = (params?.resource as string)?.toLowerCase();
  const resource = resourceParam as SwapiResourceType;
  const id = params?.id as string;

  const { data, isLoading, error } = useGetResourceQuery(
    { type: resource, id },
    { skip: !resource || !id }
  );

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
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link 
            href={`/${locale}/swapi/${resource}`}
            className="text-primary hover:underline mb-4 inline-block"
          >
            ← Back to {resourceLabels[resource]}
          </Link>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading resource details...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-destructive/10 border border-destructive rounded-lg p-4 mb-6">
            <p className="text-destructive">
              Error loading {resourceLabels[resource].toLowerCase()} details
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              The resource you're looking for might not exist.
            </p>
          </div>
        )}

        {/* Resource Details */}
        {data && (
          <ResourceDetail resource={data} resourceType={resource} />
        )}
      </div>
    </div>
  );
}
