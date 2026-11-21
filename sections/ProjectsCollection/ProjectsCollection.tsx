'use client';

import React, { useState, useMemo } from 'react';
import { ProjectItem, getProjectCategories } from '@/data';
import { FilterBar } from '@/components/FilterBar';
import { ProjectCard } from '@/components/ProjectCard';
import { Button } from '@/components/ui';
import { RotateCcw } from 'lucide-react';

export interface ProjectsCollectionProps {
  projects: ProjectItem[];
}

export function ProjectsCollection({ projects }: ProjectsCollectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Compute categories including 'All'
  const categories = useMemo(() => {
    try {
      const cats = getProjectCategories();
      return cats.includes('All') ? cats : ['All', ...cats];
    } catch {
      const set = new Set<string>();
      projects.forEach((p) => {
        if (p.category) set.add(p.category);
      });
      return ['All', ...Array.from(set)];
    }
  }, [projects]);

  // Dynamic filtering by category & case-insensitive search
  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' ||
        project.category?.toLowerCase() === activeCategory.toLowerCase();

      if (!matchesCategory) return false;
      if (!q) return true;

      const titleMatch = project.title.toLowerCase().includes(q);
      const descMatch = project.description?.toLowerCase().includes(q) ?? false;
      const categoryMatch = project.category?.toLowerCase().includes(q) ?? false;
      const tagsMatch = project.tags?.some((t) => t.toLowerCase().includes(q)) ?? false;

      return titleMatch || descMatch || categoryMatch || tagsMatch;
    });
  }, [projects, activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="space-y-8">
      <FilterBar
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={projects.length}
        filteredCount={filteredProjects.length}
        itemLabel="projects"
        searchPlaceholder="Search systems, cloud, WebGL..."
      />

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} variant="default" />
          ))}
        </div>
      ) : (
        <div className="py-16 px-6 text-center rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 space-y-4">
          <p className="text-base text-[var(--text-secondary)]">
            No projects found matching &ldquo;{searchQuery}&rdquo; in category &ldquo;{activeCategory}&rdquo;.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={handleResetFilters}
            className="gap-2 border-[var(--border)]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset filters</span>
          </Button>
        </div>
      )}
    </div>
  );
}
