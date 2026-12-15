import { notFound } from "next/navigation";
import { editorialProjects } from "../../../infrastructure/portfolio/portfolioRepository";
import { ProjectDetailView } from "../../../components/editorial/organisms/ProjectDetailView";

export async function generateStaticParams() {
  return editorialProjects.id.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = editorialProjects.id.some((p) => p.slug === slug);

  if (!exists) {
    notFound();
  }

  return <ProjectDetailView slug={slug} />;
}
