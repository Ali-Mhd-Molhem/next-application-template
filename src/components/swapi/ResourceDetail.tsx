"use client";

import { SwapiResourceData, SwapiResourceType } from '@/types/swapi';
import Link from 'next/link';

interface ResourceDetailProps {
  resource: SwapiResourceData;
  resourceType: SwapiResourceType;
}

export function ResourceDetail({ resource, resourceType }: ResourceDetailProps) {
  // Extract ID from URL
  const getIdFromUrl = (url: string): string => {
    const matches = url.match(/\/(\d+)\/$/);
    return matches ? matches[1] : '';
  };

  // Get resource type from URL
  const getResourceTypeFromUrl = (url: string): SwapiResourceType | null => {
    const match = url.match(/\/api\/(\w+)\//);
    if (match) {
      const type = match[1] as SwapiResourceType;
      return type;
    }
    return null;
  };

  // Render a link to a related resource
  const renderResourceLink = (url: string, label: string) => {
    const id = getIdFromUrl(url);
    const type = getResourceTypeFromUrl(url);
    if (!type) return <span className="text-muted-foreground">{label}</span>;
    
    return (
      <Link 
        href={`/swapi/${type}/${id}`}
        className="text-primary hover:underline"
      >
        {label}
      </Link>
    );
  };

  // Render array of related resources
  const renderResourceLinks = (urls: string[], label: string) => {
    if (!urls || urls.length === 0) {
      return <span className="text-muted-foreground">None</span>;
    }
    
    return (
      <div className="flex flex-wrap gap-2">
        {urls.map((url, index) => {
          const id = getIdFromUrl(url);
          const type = getResourceTypeFromUrl(url);
          if (!type) return null;
          
          return (
            <Link
              key={index}
              href={`/swapi/${type}/${id}`}
              className="text-primary hover:underline text-sm"
            >
              {type} #{id}
            </Link>
          );
        })}
      </div>
    );
  };

  // Render field based on resource type
  const renderField = (label: string, value: string | string[] | number | null | undefined) => {
    if (value === null || value === undefined || value === 'unknown' || value === 'n/a') {
      return null;
    }

    if (Array.isArray(value)) {
      return (
        <div className="mb-4">
          <dt className="text-sm font-medium text-muted-foreground mb-1">{label}</dt>
          <dd className="text-foreground">{renderResourceLinks(value, label)}</dd>
        </div>
      );
    }

    return (
      <div className="mb-4">
        <dt className="text-sm font-medium text-muted-foreground mb-1">{label}</dt>
        <dd className="text-foreground">{String(value)}</dd>
      </div>
    );
  };

  // Get display name
  const getDisplayName = (): string => {
    if ('name' in resource) return resource.name;
    if ('title' in resource) return resource.title;
    return 'Unknown';
  };

  // Render all fields based on resource type
  const renderFields = () => {
    const fields: JSX.Element[] = [];

    if ('name' in resource) {
      // Person
      if ('height' in resource) {
        fields.push(renderField('Height', resource.height));
        fields.push(renderField('Mass', resource.mass));
        fields.push(renderField('Hair Color', resource.hair_color));
        fields.push(renderField('Skin Color', resource.skin_color));
        fields.push(renderField('Eye Color', resource.eye_color));
        fields.push(renderField('Birth Year', resource.birth_year));
        fields.push(renderField('Gender', resource.gender));
        if (resource.homeworld) {
          fields.push(
            <div key="homeworld" className="mb-4">
              <dt className="text-sm font-medium text-muted-foreground mb-1">Homeworld</dt>
              <dd className="text-foreground">
                {renderResourceLink(resource.homeworld, 'View Homeworld')}
              </dd>
            </div>
          );
        }
        fields.push(renderField('Films', resource.films));
        fields.push(renderField('Species', resource.species));
        fields.push(renderField('Vehicles', resource.vehicles));
        fields.push(renderField('Starships', resource.starships));
      }
      // Planet
      else if ('rotation_period' in resource) {
        fields.push(renderField('Rotation Period', resource.rotation_period));
        fields.push(renderField('Orbital Period', resource.orbital_period));
        fields.push(renderField('Diameter', resource.diameter));
        fields.push(renderField('Climate', resource.climate));
        fields.push(renderField('Gravity', resource.gravity));
        fields.push(renderField('Terrain', resource.terrain));
        fields.push(renderField('Surface Water', resource.surface_water));
        fields.push(renderField('Population', resource.population));
        fields.push(renderField('Residents', resource.residents));
        fields.push(renderField('Films', resource.films));
      }
      // Species
      else if ('classification' in resource) {
        fields.push(renderField('Classification', resource.classification));
        fields.push(renderField('Designation', resource.designation));
        fields.push(renderField('Average Height', resource.average_height));
        fields.push(renderField('Skin Colors', resource.skin_colors));
        fields.push(renderField('Hair Colors', resource.hair_colors));
        fields.push(renderField('Eye Colors', resource.eye_colors));
        fields.push(renderField('Average Lifespan', resource.average_lifespan));
        if (resource.homeworld) {
          fields.push(
            <div key="homeworld" className="mb-4">
              <dt className="text-sm font-medium text-muted-foreground mb-1">Homeworld</dt>
              <dd className="text-foreground">
                {renderResourceLink(resource.homeworld, 'View Homeworld')}
              </dd>
            </div>
          );
        }
        fields.push(renderField('Language', resource.language));
        fields.push(renderField('People', resource.people));
        fields.push(renderField('Films', resource.films));
      }
      // Starship or Vehicle
      else if ('model' in resource) {
        fields.push(renderField('Model', resource.model));
        fields.push(renderField('Manufacturer', resource.manufacturer));
        fields.push(renderField('Cost in Credits', resource.cost_in_credits));
        fields.push(renderField('Length', resource.length));
        fields.push(renderField('Max Atmosphering Speed', resource.max_atmosphering_speed));
        fields.push(renderField('Crew', resource.crew));
        fields.push(renderField('Passengers', resource.passengers));
        fields.push(renderField('Cargo Capacity', resource.cargo_capacity));
        fields.push(renderField('Consumables', resource.consumables));
        
        if ('starship_class' in resource) {
          fields.push(renderField('Starship Class', resource.starship_class));
          fields.push(renderField('Hyperdrive Rating', resource.hyperdrive_rating));
          fields.push(renderField('MGLT', resource.MGLT));
        } else if ('vehicle_class' in resource) {
          fields.push(renderField('Vehicle Class', resource.vehicle_class));
        }
        
        fields.push(renderField('Pilots', resource.pilots));
        fields.push(renderField('Films', resource.films));
      }
    }
    // Film
    else if ('title' in resource) {
      fields.push(renderField('Episode', resource.episode_id));
      fields.push(renderField('Director', resource.director));
      fields.push(renderField('Producer', resource.producer));
      fields.push(renderField('Release Date', resource.release_date));
      fields.push(renderField('Opening Crawl', resource.opening_crawl));
      fields.push(renderField('Characters', resource.characters));
      fields.push(renderField('Planets', resource.planets));
      fields.push(renderField('Starships', resource.starships));
      fields.push(renderField('Vehicles', resource.vehicles));
      fields.push(renderField('Species', resource.species));
    }

    return fields.filter(Boolean);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h1 className="text-3xl font-bold mb-6 text-foreground">{getDisplayName()}</h1>
      
      <dl className="space-y-4">
        {renderFields()}
      </dl>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="text-sm text-muted-foreground">
          <p>Created: {new Date(resource.created).toLocaleDateString()}</p>
          <p>Edited: {new Date(resource.edited).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
}
