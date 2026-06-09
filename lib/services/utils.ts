import type { AdminService } from "@/lib/services/admin";
import { adminServices } from "@/lib/services/admin";
import type { CommercialService } from "@/lib/services/commercial";
import { commercialServices } from "@/lib/services/commercial";
import type { TourismService } from "@/lib/services/tourism";
import { tourismServices } from "@/lib/services/tourism";

export type ServiceNamespace = "tourism" | "admin" | "commercial";

export type ServiceRecord = TourismService | AdminService | CommercialService;

export function tourismServicePath(id: string) {
  return `/tourism/${id}` as const;
}

export function adminServicePath(id: string) {
  return `/admin-services/${id}` as const;
}

export function commercialServicePath(id: string) {
  return `/services/${id}` as const;
}

export function servicePath(namespace: ServiceNamespace, id: string) {
  if (namespace === "tourism") return tourismServicePath(id);
  if (namespace === "admin") return adminServicePath(id);
  return commercialServicePath(id);
}

export function getTourismService(slug: string): TourismService | undefined {
  return tourismServices.find((s) => s.id === slug);
}

export function getAdminService(slug: string): AdminService | undefined {
  return adminServices.find((s) => s.id === slug);
}

export function getCommercialService(slug: string): CommercialService | undefined {
  return commercialServices.find((s) => s.id === slug);
}

export function getService(
  namespace: ServiceNamespace,
  slug: string
): ServiceRecord | undefined {
  if (namespace === "tourism") return getTourismService(slug);
  if (namespace === "admin") return getAdminService(slug);
  return getCommercialService(slug);
}
