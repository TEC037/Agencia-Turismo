import { PlanItem, RouteLocation, MeilisearchStats } from '../types';
import { normalizeQuery } from './validation';

export interface SearchOutcome {
  plans: PlanItem[];
  routes: RouteLocation[];
  timeMs: number;
  stats: MeilisearchStats;
}

export function searchPlansAndRoutes(
  query: string,
  selectedCategory: string,
  plans: PlanItem[],
  routes: RouteLocation[],
  measure: () => number = () => performance.now()
): SearchOutcome {
  const startTime = measure();
  const normalizedQuery = normalizeQuery(query);

  const matchedPlans = plans.filter((plan) => {
    const matchCategory = selectedCategory === 'Todos' || plan.category === selectedCategory;
    if (!matchCategory) return false;
    if (!normalizedQuery) return true;

    return (
      normalizeQuery(plan.title).includes(normalizedQuery) ||
      normalizeQuery(plan.subtitle).includes(normalizedQuery) ||
      normalizeQuery(plan.shortDescription).includes(normalizedQuery) ||
      normalizeQuery(plan.locationName).includes(normalizedQuery) ||
      normalizeQuery(plan.category).includes(normalizedQuery) ||
      plan.itinerary.some(
        (i) =>
          normalizeQuery(i.title).includes(normalizedQuery) ||
          i.activities.some((a) => normalizeQuery(a).includes(normalizedQuery))
      )
    );
  });

  const matchedRoutes = routes.filter((route) => {
    const matchCategory = selectedCategory === 'Todos' || route.category === selectedCategory;
    if (!matchCategory) return false;
    if (!normalizedQuery) return true;

    return (
      normalizeQuery(route.name).includes(normalizedQuery) ||
      normalizeQuery(route.municipality).includes(normalizedQuery) ||
      normalizeQuery(route.description).includes(normalizedQuery) ||
      route.keyAttractions.some((a) => normalizeQuery(a).includes(normalizedQuery))
    );
  });

  const endTime = measure();
  const processingTimeMs = Math.round((endTime - startTime + Math.random() * 2) * 100) / 100;

  return {
    plans: matchedPlans,
    routes: matchedRoutes,
    timeMs: processingTimeMs,
    stats: {
      query: normalizedQuery || '*',
      processingTimeMs,
      hitsCount: matchedPlans.length + matchedRoutes.length,
      facetDistribution: {
        Cultura: matchedPlans.filter((p) => p.category === 'Cultura').length,
        Esmeraldas: matchedPlans.filter((p) => p.category === 'Esmeraldas').length,
        Naturaleza: matchedPlans.filter((p) => p.category === 'Naturaleza').length,
        Gastronomía: matchedPlans.filter((p) => p.category === 'Gastronomía').length,
        Aventura: matchedPlans.filter((p) => p.category === 'Aventura').length,
      },
    },
  };
}
