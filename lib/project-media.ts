import type { Project, ProjectImage } from "@/types/portfolio";

/**
 * Screenshots kept in /public, taken from each project's frontend repository.
 * For the projects listed here these images replace the cover and gallery
 * stored in Firebase, so the site always shows the current UI. Other projects
 * keep their Firebase images.
 *
 * - HireFlow: docs/assets/screenshots of github.com/akhoa6204/hireflow-frontend
 *   (production build, fictional fixture data).
 * - Hotel (Diamond Sea): images/client/desktop of
 *   github.com/akhoa6204/frontend-hotel-management (design exports, sample data).
 * Full-page exports are cropped to the first 1440x900 of the page.
 */
const hireflow = (file: string, alt: string): ProjectImage => ({
  url: `/images/projects/hireflow/${file}.jpg`,
  alt,
});

const hotel = (file: string, alt: string): ProjectImage => ({
  url: `/images/projects/hotel/${file}.jpg`,
  alt,
});

const localMedia: Record<string, { imageUrl: string; gallery: ProjectImage[] }> = {
  hireflow: {
    imageUrl: "/images/projects/hireflow/lead-dashboard.jpg",
    gallery: [
      hireflow("lead-dashboard", "HR lead dashboard with today's tasks, upcoming interviews and the hiring funnel"),
      hireflow("landing", "HireFlow landing page"),
      hireflow("admin-dashboard", "Admin dashboard"),
      hireflow("recruiter-dashboard", "Recruiter dashboard"),
      hireflow("pipeline", "Pipeline board with candidates grouped by recruitment stage"),
      hireflow("candidates", "Candidate list with stage and source filters"),
      hireflow("candidate-detail", "Candidate details"),
      hireflow("jobs", "Job list"),
      hireflow("interviews", "Interview week view synced with Google Calendar"),
      hireflow("inbox", "Intake inbox for applications not yet assigned to a position"),
      hireflow("talent", "Talent pool for future openings"),
      hireflow("reports", "Recruitment reports against team quotas"),
    ],
  },
  "booking-hotel": {
    imageUrl: "/images/projects/hotel/home.jpg",
    gallery: [
      hotel("home", "Diamond Sea homepage with room search by dates and guests"),
      hotel("rooms", "Room types with prices and capacity"),
      hotel("room-detail", "Room detail with photos, amenities and guest reviews"),
      hotel("booking", "Booking step with guest details and price summary"),
      hotel("payment", "Deposit payment step"),
      hotel("my-bookings", "My bookings"),
      hotel("booking-detail", "Booking detail with payment information"),
      hotel("my-reviews", "Reviews for completed stays"),
      hotel("login", "Sign in page"),
    ],
  },
};

export function withLocalMedia(project: Project): Project {
  const media = localMedia[project.id];
  if (!media) return project;

  return { ...project, imageUrl: media.imageUrl, gallery: media.gallery };
}
