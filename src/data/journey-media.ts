import type { JourneyMediaItem } from "@/types/portfolio";

/**
 * Structured media archive for verified Journey certificates and recognition posters.
 * Ordered cleanly to match the Journey timeline progression for lightbox navigation.
 */
export const JOURNEY_MEDIA: JourneyMediaItem[] = [
  {
    id: "jm-witchhunt-2026",
    milestoneId: "journey-01",
    milestoneIndex: "01",
    milestoneTitle: "WITCHHUNT NATIONAL HACKATHON",
    title: "Certificate of Contribution",
    imagePath: "/media/journey/certificates/witchhunt-2026-top-40-certificate.png",
    imageAlt:
      "WitchHunt 2026 Certificate of Contribution awarded to Team Revive for Top 40 Finalist Team",
    mediaType: "Certificate",
    actionLabel: "View Certificate",
    caption:
      "WitchHunt 2026 — Team Revive — Top 40 Finalist Team — Certificate of Contribution",
    width: 1280,
    height: 905,
  },
  {
    id: "jm-hack-arena-2",
    milestoneId: "journey-02",
    milestoneIndex: "02",
    milestoneTitle: "HACK ARENA 2.0 — MOZILLA.AI TRACK",
    title: "Certificate of Appreciation",
    imagePath: "/media/journey/certificates/hack-arena-2-zonals-certificate.png",
    imageAlt:
      "Hack Arena 2.0 Zonals Round Certificate of Appreciation for Team 2AM Deployers",
    mediaType: "Certificate",
    actionLabel: "View Certificate",
    caption:
      "Hack Arena 2.0 — 2AM Deployers — Zonals Round — Certificate of Appreciation",
    width: 1280,
    height: 892,
  },
  {
    id: "jm-smart-horizon-2026",
    milestoneId: "journey-03",
    milestoneIndex: "03",
    milestoneTitle: "SMART HORIZON INTERNATIONAL HACKATHON",
    title: "Certificate of Participation",
    imagePath: "/media/journey/certificates/smart-horizon-2026-certificate.png",
    imageAlt:
      "Smart Horizon 2026 48-Hour International Hackathon Certificate of Participation",
    mediaType: "Certificate",
    actionLabel: "View Certificate",
    caption:
      "Smart Horizon 2026 — 48-Hour International Hackathon — Certificate of Participation",
    width: 1600,
    height: 1200,
  },
  {
    id: "jm-oneinbox-ai-2026",
    milestoneId: "journey-04",
    milestoneIndex: "04",
    milestoneTitle: "ONEINBOX AI INTERNSHIP HACKATHON",
    title: "Top 20 Recognition Poster",
    imagePath: "/media/journey/certificates/oneinbox-ai-hackathon-top-20.png",
    imageAlt:
      "OneInbox AI Internship Hackathon official recognition poster announcing Top 20 Shortlisted Teams",
    mediaType: "Recognition Poster",
    actionLabel: "View Poster",
    caption:
      "OneInbox AI Internship Hackathon — Top 20 Shortlisted Teams — Recognition poster",
    width: 800,
    height: 800,
  },
];

export function getJourneyMediaByMilestone(milestoneId: string): JourneyMediaItem[] {
  return JOURNEY_MEDIA.filter((item) => item.milestoneId === milestoneId);
}
