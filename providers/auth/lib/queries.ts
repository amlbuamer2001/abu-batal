"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";
import type { CountryCode, Country, City } from "./types";

// =============================================================================
// Query Keys
// =============================================================================

export const authQueryKeys = {
  countryCodes: ["country-codes"] as const,
  countries: ["countries"] as const,
  cities: (countryId: number) => ["cities", countryId] as const,
};

// =============================================================================
// Country Codes Query (for phone input with flags)
// =============================================================================

async function fetchCountryCodes(): Promise<CountryCode[]> {
  const { data } = await apiClient.get<ApiResponse<CountryCode[]>>(
    "/auth/countries-code"
  );
  return data.data;
}

export function useCountryCodes() {
  return useQuery({
    queryKey: authQueryKeys.countryCodes,
    queryFn: fetchCountryCodes,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours - countries rarely change
    gcTime: 1000 * 60 * 60 * 24 * 7, // 7 days
  });
}

// =============================================================================
// Countries Query (for registration)
// =============================================================================

async function fetchCountries(): Promise<Country[]> {
  const { data } = await apiClient.get<ApiResponse<Country[]>>("/countries");
  return data.data;
}

export function useCountries() {
  return useQuery({
    queryKey: authQueryKeys.countries,
    queryFn: fetchCountries,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    gcTime: 1000 * 60 * 60 * 24 * 7, // 7 days
  });
}

// =============================================================================
// Cities Query (for registration)
// =============================================================================

async function fetchCities(countryId: number): Promise<City[]> {
  const { data } = await apiClient.get<ApiResponse<City[]>>(
    `/cities?country_id=${countryId}`
  );
  return data.data;
}

export function useCities(countryId: number | undefined) {
  return useQuery({
    queryKey: authQueryKeys.cities(countryId!),
    queryFn: () => fetchCities(countryId!),
    enabled: !!countryId,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
