import type { OwnerAvailability, ReplaceOwnerAvailabilityRequest } from "@/generated/api/types.gen";

const availabilityUrl = "/api/v1/owner/availability";

export async function fetchOwnerAvailability(): Promise<OwnerAvailability> {
  const response = await fetch(availabilityUrl);
  if (!response.ok) {
    throw new Error("Could not load owner availability");
  }
  return (await response.json()) as OwnerAvailability;
}

export async function saveOwnerAvailability(
  schedule: ReplaceOwnerAvailabilityRequest,
): Promise<OwnerAvailability> {
  const response = await fetch(availabilityUrl, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(schedule),
  });
  if (!response.ok) {
    throw new Error("Could not save owner availability");
  }
  return (await response.json()) as OwnerAvailability;
}
