import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  SwapiRoot,
  SwapiListResponse,
  Person,
  Film,
  Planet,
  Species,
  Starship,
  Vehicle,
  SwapiResourceType,
} from '@/types/swapi';

const SWAPI_BASE_URL = 'https://swapi.dev/api';

export const swapiApi = createApi({
  reducerPath: 'swapiApi',
  baseQuery: fetchBaseQuery({
    baseUrl: SWAPI_BASE_URL,
  }),
  tagTypes: ['People', 'Films', 'Planets', 'Species', 'Starships', 'Vehicles'],
  endpoints: (builder) => ({
    // Get root API endpoints
    getRoot: builder.query<SwapiRoot, void>({
      query: () => '/',
    }),

    // People endpoints
    getPeople: builder.query<SwapiListResponse<Person>, { page?: number; search?: string }>({
      query: ({ page = 1, search }) => {
        const params = new URLSearchParams();
        if (page) params.append('page', page.toString());
        if (search) params.append('search', search);
        return `/people/?${params.toString()}`;
      },
      providesTags: ['People'],
    }),
    getPerson: builder.query<Person, string>({
      query: (id) => `/people/${id}/`,
      providesTags: (result, error, id) => [{ type: 'People', id }],
    }),

    // Films endpoints
    getFilms: builder.query<SwapiListResponse<Film>, { page?: number; search?: string }>({
      query: ({ page = 1, search }) => {
        const params = new URLSearchParams();
        if (page) params.append('page', page.toString());
        if (search) params.append('search', search);
        return `/films/?${params.toString()}`;
      },
      providesTags: ['Films'],
    }),
    getFilm: builder.query<Film, string>({
      query: (id) => `/films/${id}/`,
      providesTags: (result, error, id) => [{ type: 'Films', id }],
    }),

    // Planets endpoints
    getPlanets: builder.query<SwapiListResponse<Planet>, { page?: number; search?: string }>({
      query: ({ page = 1, search }) => {
        const params = new URLSearchParams();
        if (page) params.append('page', page.toString());
        if (search) params.append('search', search);
        return `/planets/?${params.toString()}`;
      },
      providesTags: ['Planets'],
    }),
    getPlanet: builder.query<Planet, string>({
      query: (id) => `/planets/${id}/`,
      providesTags: (result, error, id) => [{ type: 'Planets', id }],
    }),

    // Species endpoints
    getSpecies: builder.query<SwapiListResponse<Species>, { page?: number; search?: string }>({
      query: ({ page = 1, search }) => {
        const params = new URLSearchParams();
        if (page) params.append('page', page.toString());
        if (search) params.append('search', search);
        return `/species/?${params.toString()}`;
      },
      providesTags: ['Species'],
    }),
    getSpeciesItem: builder.query<Species, string>({
      query: (id) => `/species/${id}/`,
      providesTags: (result, error, id) => [{ type: 'Species', id }],
    }),

    // Starships endpoints
    getStarships: builder.query<SwapiListResponse<Starship>, { page?: number; search?: string }>({
      query: ({ page = 1, search }) => {
        const params = new URLSearchParams();
        if (page) params.append('page', page.toString());
        if (search) params.append('search', search);
        return `/starships/?${params.toString()}`;
      },
      providesTags: ['Starships'],
    }),
    getStarship: builder.query<Starship, string>({
      query: (id) => `/starships/${id}/`,
      providesTags: (result, error, id) => [{ type: 'Starships', id }],
    }),

    // Vehicles endpoints
    getVehicles: builder.query<SwapiListResponse<Vehicle>, { page?: number; search?: string }>({
      query: ({ page = 1, search }) => {
        const params = new URLSearchParams();
        if (page) params.append('page', page.toString());
        if (search) params.append('search', search);
        return `/vehicles/?${params.toString()}`;
      },
      providesTags: ['Vehicles'],
    }),
    getVehicle: builder.query<Vehicle, string>({
      query: (id) => `/vehicles/${id}/`,
      providesTags: (result, error, id) => [{ type: 'Vehicles', id }],
    }),

    // Generic resource fetcher (for dynamic routes)
    getResource: builder.query<
      Person | Film | Planet | Species | Starship | Vehicle,
      { type: SwapiResourceType; id: string }
    >({
      query: ({ type, id }) => `/${type}/${id}/`,
    }),

    // Generic list fetcher (for dynamic routes)
    getResourceList: builder.query<
      SwapiListResponse<Person | Film | Planet | Species | Starship | Vehicle>,
      { type: SwapiResourceType; page?: number; search?: string }
    >({
      query: ({ type, page = 1, search }) => {
        const params = new URLSearchParams();
        if (page) params.append('page', page.toString());
        if (search) params.append('search', search);
        return `/${type}/?${params.toString()}`;
      },
    }),
  }),
});

export const {
  useGetRootQuery,
  useGetPeopleQuery,
  useGetPersonQuery,
  useGetFilmsQuery,
  useGetFilmQuery,
  useGetPlanetsQuery,
  useGetPlanetQuery,
  useGetSpeciesQuery,
  useGetSpeciesItemQuery,
  useGetStarshipsQuery,
  useGetStarshipQuery,
  useGetVehiclesQuery,
  useGetVehicleQuery,
  useGetResourceQuery,
  useGetResourceListQuery,
} = swapiApi;
