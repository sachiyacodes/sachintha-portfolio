import type { ProjectBadge } from "@/data/projects";

/* One plain sentence and one colour per project, shared by every page that lists them */
export type ProjectLook = { line: string; background: string; dark: boolean };

const LOOKS: Record<string, ProjectLook> = {
  finguard: { line: "Catching card fraud with a simple model", background: "#141214", dark: true },
  dataflow: { line: "A monthly data pipeline that checks itself", background: "#F79A45", dark: false },
  touchline: { line: "Premier League match predictions", background: "#DCE9E1", dark: false },
  "94x": { line: "Website, enquiries and content for my agency", background: "#B93A0B", dark: true },
  retailpulse: { line: "Cleaning and forecasting a million retail sales", background: "#CFE3E0", dark: false },
  "ud-camera": { line: "Stock and billing for a camera shop", background: "#2A2422", dark: true },
  commercelab: { line: "Online shop analytics on simulated data", background: "#D5E0F5", dark: false },
  landrop: { line: "Sending files between nearby Windows PCs", background: "#FBC98B", dark: false },
  "kdu-academic-advisor": { line: "Course advice prototype, built as a group", background: "#1E2B45", dark: true },
};

export function projectLook(slug: string): ProjectLook {
  return LOOKS[slug] ?? { line: "", background: "#FBC98B", dark: false };
}

const STATUS: Partial<Record<ProjectBadge["label"], string>> = {
  "Real data": "Real data",
  "Synthetic data": "Simulated data",
  Private: "Private code",
  Prerelease: "Early release",
  "Group project": "Group project",
};

export function projectStatus(badges: ProjectBadge[]) {
  return badges.map((b) => STATUS[b.label]).filter(Boolean).join(", ");
}
