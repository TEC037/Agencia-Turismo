import { describe, expect, it } from 'vitest';
import { searchPlansAndRoutes } from './search';
import { PlanItem, RouteLocation } from '../types';
import { PLANS_DATA, ROUTE_LOCATIONS } from '../data/companyData';

const plan: PlanItem = {
  id: 'p1',
  title: 'Circuito Tejiendo Paz',
  subtitle: 'Artesanías de Ráquira',
  category: 'Cultura',
  duration: '3 días',
  priceEstimate: '$900.000',
  departure: 'Bogotá',
  image: '',
  shortDescription: 'Páramo, lana y telares en Ráquira.',
  fullDescription: '',
  itinerary: [
    {
      dayOrStep: 'Día 1',
      title: 'Ráquira artesanal',
      activities: ['Taller de cerámica'],
    },
  ],
  highlights: [],
  inclusions: [],
  locationCoords: [5.54, -73.64],
  locationName: 'Ráquira',
};

const route: RouteLocation = {
  id: 'r1',
  name: 'Ruta del Páramo de Ocetá',
  municipality: 'Monguí',
  category: 'Naturaleza',
  coords: [5.72, -72.85],
  description: 'Frailejones y lagunas sagradas.',
  image: '',
  keyAttractions: ['Laguna Negra', 'Frailejones'],
};

describe('searchPlansAndRoutes', () => {
  it('devuelve todo con consulta vacía y categoría Todos', () => {
    const result = searchPlansAndRoutes('', 'Todos', [plan], [route], () => 0);
    expect(result.plans).toHaveLength(1);
    expect(result.routes).toHaveLength(1);
    expect(result.stats.query).toBe('*');
  });

  it('es insensible a acentos: "paramo" encuentra "Páramo"', () => {
    const result = searchPlansAndRoutes('paramo', 'Todos', [plan], [route], () => 0);
    expect(result.plans.map((p) => p.id)).toContain('p1');
    expect(result.routes.map((r) => r.id)).toContain('r1');
  });

  it('filtra por categoría', () => {
    const result = searchPlansAndRoutes('', 'Cultura', [plan], [route], () => 0);
    expect(result.plans).toHaveLength(1);
    expect(result.routes).toHaveLength(0);
  });

  it('busca dentro de itinerary.activities', () => {
    const result = searchPlansAndRoutes('ceramica', 'Todos', [plan], [route], () => 0);
    expect(result.plans).toHaveLength(1);
  });

  it('busca dentro de keyAttractions', () => {
    const result = searchPlansAndRoutes('frailejones', 'Todos', [plan], [route], () => 0);
    expect(result.routes).toHaveLength(1);
  });

  it('no arroja resultados para consultas sin coincidencia', () => {
    const result = searchPlansAndRoutes('xyznoexiste', 'Todos', [plan], [route], () => 0);
    expect(result.plans).toHaveLength(0);
    expect(result.routes).toHaveLength(0);
    expect(result.stats.hitsCount).toBe(0);
  });

  it('calcula el tiempo de búsqueda', () => {
    const result = searchPlansAndRoutes('', 'Todos', [plan], [route], () => 42);
    expect(result.timeMs).toBeGreaterThan(0);
    expect(result.stats.processingTimeMs).toBeGreaterThan(0);
  });

  it('integración: busca en el dataset real de Boyacá', () => {
    const result = searchPlansAndRoutes('esmeralda', 'Todos', PLANS_DATA, ROUTE_LOCATIONS);
    expect(result.plans.length).toBeGreaterThan(0);
    expect(result.routes.length).toBeGreaterThan(0);
    expect(result.stats.hitsCount).toBe(result.plans.length + result.routes.length);
  });

  it('integración: busca por municipio real sin acentos', () => {
    const result = searchPlansAndRoutes('raquira', 'Todos', PLANS_DATA, ROUTE_LOCATIONS);
    expect(result.plans.length + result.routes.length).toBeGreaterThan(0);
  });
});
