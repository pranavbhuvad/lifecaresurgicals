export const dynamic = "force-static";

export async function GET() {
  return Response.json({
    status: "ok",
    service: "lifecare-surgicals",
    timestamp: new Date().toISOString(),
  });
}
