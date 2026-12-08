import "@typespec/http";
import "@typespec/openapi3";

using TypeSpec.Http;

@service(#{ title: "Calendar Booking API" })
namespace CalendarBooking;

@route("/health")
@get
op getHealth(): HealthResponse;

model HealthResponse {
  status: "ok";
}
