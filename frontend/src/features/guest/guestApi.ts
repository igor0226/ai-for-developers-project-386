import { createClient } from "@/generated/api/client/client.gen";
import { getGuestAvailability, listGuestMeetingTypes } from "@/generated/api/sdk.gen";
import type { AvailabilityWindow, MeetingType } from "@/generated/api/types.gen";

const guestClient = createClient({ baseUrl: "" });

export async function fetchGuestMeetingTypes(): Promise<MeetingType[]> {
  const result = await listGuestMeetingTypes({ client: guestClient, throwOnError: true });
  return result.data;
}

export async function fetchGuestAvailability(meetingTypeId: string): Promise<AvailabilityWindow> {
  const result = await getGuestAvailability({
    client: guestClient,
    query: { meetingTypeId },
    throwOnError: true,
  });
  return result.data;
}
