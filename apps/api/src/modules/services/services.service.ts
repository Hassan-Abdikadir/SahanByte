import { Injectable } from "@nestjs/common";
import type { ServiceItem } from "@sahanbyte/shared";

const CORE_SERVICES: ServiceItem[] = [
  {
    id: "custom-software",
    slug: "custom-software-development",
    title: "Custom Software Development",
    description:
      "We build custom software designed to meet your business needs, simplify daily tasks, improve efficiency, and help your business grow.",
    content: "ERP · POS · CRM · HRM · Business Management Systems",
    icon: "Code2",
    sortOrder: 1,
  },
  {
    id: "web-mobile",
    slug: "web-mobile-applications",
    title: "Web & Mobile Applications",
    description:
      "We design and develop modern websites and mobile apps that provide great user experiences, connect people, and help businesses grow online.",
    content: "Corporate Websites · Web Apps · Android · iOS",
    icon: "Smartphone",
    sortOrder: 2,
  },
  {
    id: "data-analytics",
    slug: "data-analytics",
    title: "Data Analytics",
    description:
      "We turn raw data into useful insights that help businesses understand their performance, make smarter decisions, and grow with confidence.",
    content: "Data Analysis · BI · Reporting · Visualization",
    icon: "BarChart3",
    sortOrder: 3,
  },
  {
    id: "ai-solutions",
    slug: "ai-solutions",
    title: "AI Solutions",
    description:
      "We build smart AI solutions that automate tasks, solve problems, save time, and help businesses work faster and smarter.",
    content: "AI Assistants · Automation · Machine Learning · AI Integration",
    icon: "Sparkles",
    sortOrder: 4,
  },
  {
    id: "digital-transformation",
    slug: "digital-transformation",
    title: "Digital Transformation",
    description:
      "We help businesses use modern technology to improve their operations, simplify processes, and grow in the digital world.",
    content: "Digital Strategy · Process Automation · Cloud Solutions",
    icon: "Layers",
    sortOrder: 5,
  },
];

@Injectable()
export class ServicesService {
  findAllPublished(): ServiceItem[] {
    return CORE_SERVICES;
  }

  findBySlug(slug: string): ServiceItem | undefined {
    return CORE_SERVICES.find((s) => s.slug === slug);
  }
}
