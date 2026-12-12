import { createClient } from "@/generated/api/client/client.gen";
import { listUpcomingOwnerBookings } from "@/generated/api/sdk.gen";
import type { Booking } from "@/generated/api/types.gen";

const ownerBookingsClient = createClient({ baseUrl: "" });

export async function fetchUpcomingOwnerBookings(): Promise<Booking[]> {
  const result = await listUpcomingOwnerBookings({
    client: ownerBookingsClient,
    throwOnError: true,
  });
  return result.data;
}
