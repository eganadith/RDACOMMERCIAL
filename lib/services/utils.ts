import type { CommercialService } from "@/lib/services/commercial";
import { commercialServices } from "@/lib/services/commercial";

export type ServiceNamespace = "commercial";

export function commercialServicePath(id: string) {
  return `/services/${id}` as const;
}

export function servicePath(namespace: ServiceNamespace, id: string) {
  return commercialServicePath(id);
}

export function getCommercialService(slug: string): CommercialService | undefined {
  return commercialServices.find((s) => s.id === slug);
}
