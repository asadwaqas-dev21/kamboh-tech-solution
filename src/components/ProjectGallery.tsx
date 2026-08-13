'use client';

import { useState } from 'react';
import { ProjectCard } from '@/components/ui/ProjectCard';

const projects = [
  {
    title: 'FieldFlow',
    category: 'Management Systems',
    summary: 'A cross-platform system designed to organize employee records, customer information, and operational workflows through connected mobile and backend services.',
    technologies: ['Flutter', 'Python', 'Django REST', 'REST APIs'],
    href: '/work/fieldflow',
    filters: ['Mobile Apps', 'Management Systems', 'API Integrations']
  },
  {
    title: 'GloryGlobal',
    category: 'Logistics',
    summary: 'A role-based fleet management application with separate experiences for drivers and administrators and GPS-related functionality.',
    technologies: ['Flutter', 'Dart', 'GPS Integration'],
    href: '/work/gloryglobal',
    filters: ['Mobile Apps', 'Logistics']
  },
  {
    title: 'Tailor Management System',
    category: 'Management Systems',
    summary: 'A bilingual English and Urdu management application with offline data storage and synchronization for low-connectivity environments.',
    technologies: ['Flutter', 'SQLite', 'Localization'],
    href: '/work/tailor-management',
    filters: ['Mobile Apps', 'Management Systems']
  },
  {
    title: 'Aspire',
    category: 'Education / Finance',
    summary: 'A Flutter application for finance tracking, ledger management, SQL data, and cloud synchronization for college records.',
    technologies: ['Flutter', 'SQL', 'Cloud Sync'],
    href: '/work/aspire',
    filters: ['Mobile Apps', 'Education', 'Productivity']
  },
  {
    title: 'My Life',
    category: 'Productivity',
    summary: 'A single Flutter application combining journaling, expense tracking, and project management.',
    technologies: ['Flutter', 'Firebase', 'CRUD'],
    href: '/work/my-life',
    filters: ['Mobile Apps', 'Productivity']
  },
  {
    title: 'CropCare',
    category: 'Agriculture',
    summary: 'A mobile application that connects users with image-processing functionality to support crop-disease identification.',
    technologies: ['Flutter', 'Image Processing'],
    href: '/work/cropcare',
    filters: ['Mobile Apps', 'Agriculture', 'API Integrations']
  },
  {
    title: 'Whisper Guard',
    category: 'AI / Communication',
    summary: 'A real-time communication application with a focus on user safety, connected with machine-learning functionality.',
    technologies: ['Flutter', 'Python', 'Machine Learning'],
    href: '/work/whisper-guard',
    filters: ['Mobile Apps', 'API Integrations']
  }
];

const allFilters = [
  'All',
  'Mobile Apps',
  'Web Applications',
  'Management Systems',
  'API Integrations',
  'Education',
  'Logistics',
  'Agriculture',
  'Productivity'
];

export function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.filters.includes(activeFilter));

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-3 mb-12 justify-center">
        {allFilters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              activeFilter === filter 
                ? 'bg-[var(--primary)] border-[var(--primary)] text-white shadow-lg shadow-blue-500/20' 
                : 'bg-[var(--bg-secondary)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--primary)]/50 hover:text-[var(--text-primary)]'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => (
          <ProjectCard
            key={idx}
            title={project.title}
            category={project.category}
            summary={project.summary}
            technologies={project.technologies}
            href={project.href}
          />
        ))}
      </div>
      
      {filteredProjects.length === 0 && (
        <div className="text-center py-24 text-[var(--text-muted)]">
          No projects found for this category yet.
        </div>
      )}
    </div>
  );
}
