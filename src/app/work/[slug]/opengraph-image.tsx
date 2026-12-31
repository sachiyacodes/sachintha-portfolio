import { shareCard, shareSize } from "@/app/shareCard";
import { caseStudies, caseStudyBySlug } from "@/data/caseStudies";
import { projectLook } from "@/data/projectLook";

export const size = shareSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudyBySlug(slug) ?? caseStudies[0];
  const look = projectLook(study.slug);
  return shareCard({ title: study.fullTitle, line: look.line, background: look.background, dark: look.dark });
}
