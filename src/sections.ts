import { getCollection } from 'astro:content'
import { visible } from './lib/display'

// Маршруты и меню получают один и тот же список непустых разделов.
export async function sections() {
  const [projects, grants, conferences, publications, materials] = await Promise.all([
    getCollection('projects'),
    getCollection('grants'),
    getCollection('conferences'),
    getCollection('publications'),
    getCollection('materials'),
  ])
  const research = {
    projects: projects.map((e) => e.data).filter(visible),
    grants: grants.map((e) => e.data).filter(visible),
    conferences: conferences.map((e) => e.data).filter(visible),
  }
  const pages = [
    {
      id: 'research',
      items: research,
      show: Object.values(research).some((group) => group.length),
    } as const,
    { id: 'publications', items: publications.map((e) => e.data).filter(visible) } as const,
    { id: 'materials', items: materials.map((e) => e.data).filter(visible) } as const,
  ]
  return pages.filter((p) => (p.id === 'research' ? p.show : p.items.length))
}
