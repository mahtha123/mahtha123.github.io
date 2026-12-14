import { BookOpen, CodeXml, Server, ShieldCheck } from 'lucide-react'
import type { SkillCategory } from '../content/portfolio'
import { Tags } from './Tags'

const icons = { core: Server, tools: ShieldCheck, additional: CodeXml, exploring: BookOpen }

export function SkillGroup({ group }: { group: SkillCategory }) {
  const Icon = icons[group.kind]

  return (
    <div className={`panel skill-card skill-card--${group.kind}`}>
      <h3><Icon size={21} aria-hidden="true" />{group.category}</h3>
      <Tags items={group.items} />
    </div>
  )
}
