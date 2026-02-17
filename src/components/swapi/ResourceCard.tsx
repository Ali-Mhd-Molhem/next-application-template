"use client";

import Link from 'next/link';
import { SwapiResourceData, SwapiResourceType } from '@/types/swapi';

interface ResourceCardProps {
  resource: SwapiResourceData;
  resourceType: SwapiResourceType;
}

export function ResourceCard({ resource, resourceType }: ResourceCardProps) {
  // Extract ID from URL (e.g., "https://swapi.dev/api/people/1/" -> "1")
  const getIdFromUrl = (url: string): string => {
    const matches = url.match(/\/(\d+)\/$/);
    return matches ? matches[1] : '';
  };

  const id = getIdFromUrl(resource.url);
  const href = `/swapi/${resourceType}/${id}`;

  // Get display name based on resource type
  const getDisplayName = (): string => {
    if ('name' in resource) return resource.name;
    if ('title' in resource) return resource.title;
    return 'Unknown';
  };

  // Get key details based on resource type
  const getKeyDetails = (): string[] => {
    const details: string[] = [];
    
    if ('name' in resource) {
      if ('birth_year' in resource && resource.birth_year !== 'unknown') {
        details.push(`Born: ${resource.birth_year}`);
      }
      if ('height' in resource && resource.height !== 'unknown') {
        details.push(`Height: ${resource.height}cm`);
      }
      if ('population' in resource && resource.population !== 'unknown') {
        details.push(`Population: ${resource.population}`);
      }
      if ('classification' in resource) {
        details.push(`Classification: ${resource.classification}`);
      }
      if ('model' in resource) {
        details.push(`Model: ${resource.model}`);
      }
    }
    
    if ('title' in resource) {
      if (resource.episode_id) {
        details.push(`Episode ${resource.episode_id}`);
      }
      if (resource.release_date) {
        details.push(`Released: ${resource.release_date}`);
      }
    }

    return details.slice(0, 2); // Show max 2 details
  };

  return (
    <Link href={href}>
      <div className="bg-card border border-border rounded-lg p-6 hover:border-primary hover:shadow-lg transition-all cursor-pointer h-full">
        <h3 className="text-xl font-semibold mb-2 text-foreground">
          {getDisplayName()}
        </h3>
        <div className="space-y-1">
          {getKeyDetails().map((detail, index) => (
            <p key={index} className="text-sm text-muted-foreground">
              {detail}
            </p>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <span className="text-xs text-primary font-medium">View Details →</span>
        </div>
      </div>
    </Link>
  );
}
