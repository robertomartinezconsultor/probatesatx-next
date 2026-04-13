import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { ServiceFrontmatter, BlogFrontmatter } from '@/types/content';

const contentDir = path.join(process.cwd(), 'content');

function readMdxFile(filePath: string) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return matter(raw);
}

function getMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.mdx'));
}

// ── Services ──

export function getServiceBySlug(slug: string) {
  const filePath = path.join(contentDir, 'services', `${slug}.mdx`);
  const { data, content } = readMdxFile(filePath);
  return { frontmatter: data as ServiceFrontmatter, content };
}

export function getAllServices(): ServiceFrontmatter[] {
  const dir = path.join(contentDir, 'services');
  return getMdxFiles(dir)
    .map((file) => {
      const { data } = readMdxFile(path.join(dir, file));
      return data as ServiceFrontmatter;
    })
    .sort((a, b) => a.silo.localeCompare(b.silo));
}

export function getServicesBySilo(silo: string): ServiceFrontmatter[] {
  return getAllServices().filter((s) => s.silo === silo);
}

// ── Blog ──

export function getBlogPostBySlug(slug: string) {
  const filePath = path.join(contentDir, 'blog', `${slug}.mdx`);
  const { data, content } = readMdxFile(filePath);
  return { frontmatter: data as BlogFrontmatter, content };
}

export function getAllBlogPosts(): BlogFrontmatter[] {
  const dir = path.join(contentDir, 'blog');
  return getMdxFiles(dir)
    .map((file) => {
      const { data } = readMdxFile(path.join(dir, file));
      return data as BlogFrontmatter;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPostsBySilo(silo: string): BlogFrontmatter[] {
  return getAllBlogPosts().filter((p) => p.silo === silo);
}
