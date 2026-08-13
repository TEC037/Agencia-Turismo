import { describe, expect, it } from 'vitest';
import { COMPANY_INFO, IMAGES, PLANS_DATA, ROUTE_LOCATIONS } from './companyData';
import { isValidEmail, isValidPhone } from '../utils/validation';

const ALL_CATEGORIES = ['Cultura', 'Naturaleza', 'Esmeraldas', 'Gastronomía', 'Aventura', 'Navideño'];

describe('companyData', () => {
  it('expone la información legal de contacto', () => {
    expect(COMPANY_INFO.name).toBe('Boyacá in The World');
    expect(COMPANY_INFO.rnt).toBe('50249');
    expect(isValidEmail(COMPANY_INFO.email)).toBe(true);
    expect(isValidPhone(COMPANY_INFO.phone)).toBe(true);
    expect(COMPANY_INFO.flightBookingUrl).toMatch(/^https:\/\//);
  });

  it('todas las imágenes usan URL válidas (https)', () => {
    const allImages = [
      IMAGES.hero,
      ...PLANS_DATA.map((p) => p.image),
      ...ROUTE_LOCATIONS.map((r) => r.image),
    ];
    for (const url of allImages) {
      expect(url).toMatch(/^https:\/\/\S+/);
    }
  });

  it('los IDs de planes y rutas son únicos', () => {
    const planIds = PLANS_DATA.map((p) => p.id);
    const routeIds = ROUTE_LOCATIONS.map((r) => r.id);
    expect(new Set(planIds).size).toBe(planIds.length);
    expect(new Set(routeIds).size).toBe(routeIds.length);
  });

  it('cada plan tiene contenido completo', () => {
    for (const plan of PLANS_DATA) {
      expect(plan.title.length).toBeGreaterThan(0);
      expect(plan.subtitle.length).toBeGreaterThan(0);
      expect(plan.shortDescription.length).toBeGreaterThan(10);
      expect(plan.fullDescription.length).toBeGreaterThan(10);
      expect(plan.duration.length).toBeGreaterThan(0);
      expect(plan.priceEstimate).toMatch(/\$\d/);
      expect(ALL_CATEGORIES).toContain(plan.category);
      expect(plan.itinerary.length).toBeGreaterThan(0);
      expect(plan.highlights.length).toBeGreaterThan(0);
      expect(plan.inclusions.length).toBeGreaterThan(0);
      expect(plan.locationCoords).toHaveLength(2);
      expect(plan.locationCoords[0]).toBeGreaterThan(5.3);
      expect(plan.locationCoords[0]).toBeLessThan(6.2);
    }
  });

  it('cada ruta tiene contenido completo', () => {
    for (const route of ROUTE_LOCATIONS) {
      expect(route.name.length).toBeGreaterThan(0);
      expect(route.municipality.length).toBeGreaterThan(0);
      expect(ALL_CATEGORIES).toContain(route.category);
      expect(route.description.length).toBeGreaterThan(10);
      expect(route.keyAttractions.length).toBeGreaterThan(0);
      expect(route.coords).toHaveLength(2);
    }
  });

  it('las coordenadas apuntan a Boyacá (lat ~5.5, lng ~-73)', () => {
    for (const plan of PLANS_DATA) {
      expect(plan.locationCoords[1]).toBeLessThan(-72.5);
      expect(plan.locationCoords[1]).toBeGreaterThan(-74.5);
    }
    for (const route of ROUTE_LOCATIONS) {
      expect(route.coords[1]).toBeLessThan(-72.5);
      expect(route.coords[1]).toBeGreaterThan(-74.5);
    }
  });
});
