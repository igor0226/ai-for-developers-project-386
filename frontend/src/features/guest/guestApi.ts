import { createClient } from "@/generated/api/client/client.gen";
import {
  createGuestBooking,
  getGuestAvailability,
  listGuestMeetingTypes,
} from "@/generated/api/sdk.gen";
import type {
  AvailabilityWindow,
  Booking,
  CreateBookingRequest,
  MeetingType,
} from "@/generated/api/types.gen";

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

export class SlotUnavailableError extends Error {
  constructor() {
    super("The selected booking slot is no longer available.");
    this.name = "SlotUnavailableError";
  }
}

export async function createGuestBookingRequest(request: CreateBookingRequest): Promise<Booking> {
  const result = await createGuestBooking({
    client: guestClient,
    body: request,
  });
  if (result.error) {
    if (result.response?.status === 409) {
      throw new SlotUnavailableError();
    }
    throw new Error("Unable to create the booking.");
  }
  if (!result.data) {
    throw new Error("The booking response was empty.");
  }
  return result.data;
}
