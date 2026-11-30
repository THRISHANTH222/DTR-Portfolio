import type { JourneyMilestone, JourneySectionMeta } from "@/types/portfolio";

export const JOURNEY_META: JourneySectionMeta = {
  sectionLabel: "SECTION 04 — MY JOURNEY",
  eyebrow: "THE JOURNEY / 02",
  backdropWord: "THE JOURNEY",
  title: "Hackathons, Recognitions & Builder Milestones.",
  subtitle:
    "Verified competition outcomes, finalist selections, and community leadership across national and international AI builder events.",
};

/**
 * Editable achievement-focused journey milestones.
 * Add `eventLogoPath`, `eventPhotoPath`, or `certificateUrl` once verified assets are placed in /public or hosted.
 */
export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "journey-01",
    index: "01",
    eventTitle: "WITCHHUNT NATIONAL HACKATHON",
    recognition: "TOP 40",
    monogram: "WH",
    description:
      "Selected among the Top 40 teams out of 373 participating teams in a competitive national-level hackathon.",
    assetStatusNote: "Event logo, photo & certificate awaiting asset upload",
  },
  {
    id: "journey-02",
    index: "02",
    eventTitle: "HACK ARENA 2.0 — MOZILLA.AI TRACK",
    recognition: "3RD PLACE",
    monogram: "HA",
    organizer: "Ignite Room",
    associatedProject: {
      name: "StudyMate-X",
      imagePath: "/projects/StudyMate-X.png",
      href: "#projects",
    },
    description:
      "Secured 3rd Place in the Mozilla.ai Track at Hack Arena 2.0 organized by Ignite Room, recognizing an innovative AI-driven application.",
    assetStatusNote: "Event logo, photo & certificate awaiting asset upload",
  },
  {
    id: "journey-03",
    index: "03",
    eventTitle: "SMART HORIZON INTERNATIONAL HACKATHON",
    recognition: "GRAND FINALE",
    monogram: "SH",
    associatedTeam: "JNTUA CEA",
    description:
      "Selected for the Grand Finale of the Smart Horizon 48-Hour International Hackathon 2026 at New Horizon College of Engineering, Bengaluru, representing JNTUA CEA.",
    assetStatusNote: "Event logo, photo & certificate awaiting asset upload",
  },
  {
    id: "journey-04",
    index: "04",
    eventTitle: "ONEINBOX AI INTERNSHIP HACKATHON",
    recognition: "TOP 20",
    monogram: "OI",
    description:
      "Officially shortlisted among the Top 20 builders in the AI-focused OneInbox AI Internship Hackathon 2026.",
    assetStatusNote: "Event logo, photo & certificate awaiting asset upload",
  },
  {
    id: "journey-05",
    index: "05",
    eventTitle: "HIDEVS × AI HOUSE",
    recognition: "TOP 25 VOLUNTEERS",
    monogram: "HD",
    eventSubtitle: "AI Agent Builder Series 2026",
    description:
      "Recognized among the Top 25 Volunteers for contributions during the HiDevs × AI House AI Agent Builder Series 2026.",
    assetStatusNote: "Event logo, photo & certificate awaiting asset upload",
  },
  {
    id: "journey-06",
    index: "06",
    eventTitle: "OTHER AI EVENTS AND HACKATHONS",
    recognition: "PARTICIPATION",
    monogram: "AI",
    description:
      "Ongoing participation across additional AI hackathons, builder sprints, and developer initiatives focused on practical applied AI systems.",
    assetStatusNote: "Additional event assets pending",
  },
];
