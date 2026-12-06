export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "easy-sharing-bills",
    title: "Easy sharing bills",
    description: "Ứng dụng chia hóa đơn và theo dõi chi tiêu chung.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "ecu-config-verification",
    title: "ECU Config Verification App",
    description: "Ứng dụng hỗ trợ kiểm tra và xác minh cấu hình ECU.",
    tags: ["Python"],
  },
  {
    slug: "portfolio",
    title: "Portfolio cá nhân",
    description: "Website giới thiệu bản thân và các dự án đã thực hiện.",
    tags: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    slug: "finance-planner",
    title: "Finance Planner",
    description: "Công cụ lập kế hoạch tài chính và quản lý ngân sách.",
    tags: ["TypeScript", "Next.js", "Tailwind CSS", "React"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}