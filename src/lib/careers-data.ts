export interface CareerRole {
  id: string;
  title: string;
  department: "Engineering" | "Research" | "Product" | "Design" | "Operations" | "Sales";
  location: "Remote" | "Hybrid" | "On-site";
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  summary: string;
}

export const DEPARTMENTS = [
  "All Departments",
  "Engineering",
  "Research",
  "Product",
  "Design",
  "Operations",
  "Sales",
] as const;

export const LOCATIONS = ["All Locations", "Remote", "Hybrid", "On-site"] as const;

export const JOB_TYPES = [
  "All Types",
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
] as const;

// Intentionally empty by default so no fake openings are published;
// add live roles here (or connect a CMS/API) to populate the board automatically.
export const OPEN_ROLES: CareerRole[] = [];
