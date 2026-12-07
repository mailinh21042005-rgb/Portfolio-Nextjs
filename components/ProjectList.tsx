import { projects } from '@/lib/projects';
import ProjectListClient from '@/components/ProjectListClient';

export default function ProjectList() {
  return <ProjectListClient projects={projects} />;
}