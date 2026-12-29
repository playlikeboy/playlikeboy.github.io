import { caseStudyOg } from "../../og";

export const dynamic = "force-static";

// CampusLoop: a social app that knows who is really a student
export function GET() {
  return caseStudyOg("CampusLoop: a social app that knows who is really a student", "LIVE", "campusloop.space");
}
