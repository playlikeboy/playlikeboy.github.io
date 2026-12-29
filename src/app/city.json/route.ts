import { city } from "@/lib/city";

export const dynamic = "force-static";

export function GET() {
  return Response.json(city);
}
