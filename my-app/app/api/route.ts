import { NextResponse } from "next/server";

export type Blog = {
  id: number;
  slug: string;
  title: string;
  description: string;
  content: string;
  category: string;
  createdAt: string;
};


 const blogs: Blog[] = [
  {
    id: 1,
    slug: "nextjs-basics",
    title: "Next.js Basics",
    description: "Learn fundamentals of Next.js",
    content: "Full content of Next.js...",
    category: "Next.js",
    createdAt: "2024-01-01"
  },

  {
    id: 2,
    slug: "nextjs-basics-dynamic-routes",
    title: "Dyamcic Routing Next.js Basics",
    description: "Dyamcic Routing of Next.js",
    content: "Full content of Dyamcic Routing Next.js...",
    category: "Next.js",
    createdAt: "2024-01-01"
  },

  {
    id: 3,
    slug: "nextjs-basics-searchparams",
    title: "Search Params Next.js Basics",
    description: "Search Params of Next.js",
    content: "Full content of Search Params Next.js...",
    category: "Next.js",
    createdAt: "2024-01-01"
  },

  {
    id: 4,
    slug: "nextjs-query-filter",
    title: "Query, Filter, Pagination and Serarch in Next.js Basics",
    description: "Query, Filter, Pagination and Serarch Next.js",
    content: "Full content of Query Routing Next.js...",
    category: "Next.js",
    createdAt: "2024-01-01"
  },


  {
    id: 5,
    slug: "wordpress-theme-devlopment",
    title: "WordPress Theme Development",
    description: "WordPress Theme Dev Consists of combination of",
    content: "WordPress Theme Dev Consists of combination of",
    category: "WordPress",
    createdAt: "2024-01-01"
  },

  {
    id: 5,
    slug: "wordpress-setup",
    title: "WordPress Set Up",
    description: "WordPress Theme Set Up requires installation and  set up of local",
    content: "WordPress Theme Dev Consists of combination of",
    category: "WordPress",
    createdAt: "2024-01-01"
  },

  {
    id: 6,
    slug: "advanced-typescript",
    title: "Advanced TypeScript",
    description: "Deep dive into TS",
    content: "Full content of TypeScript...",
    category: "TypeScript",
    createdAt: "2024-02-01"
  },
  {
    id: 7,
    slug: "react-performance",
    title: "React Performance",
    description: "Optimize React apps",
    content: "Full content of React...",
    category: "React",
    createdAt: "2024-03-01"
  },
  // 👉 Add more for pagination testing
];


export async function GET() {
    return NextResponse.json(blogs)
}