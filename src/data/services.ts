import { SERVICES_PART_1 } from "./services-part1";
import { SERVICES_PART_2 } from "./services-part2";
import { ServiceDetail } from "./service-types";

export * from "./service-types";

export const ALL_SERVICES: ServiceDetail[] = [
  ...SERVICES_PART_1,
  ...SERVICES_PART_2,
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

export function getServicesByDivision(divisionId: string): ServiceDetail[] {
  return ALL_SERVICES.filter((s) => s.divisionId === divisionId);
}
