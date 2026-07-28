import PageHero from '@/components/PageHero';
import { skillGroups } from '@/data/profile';
export const metadata={title:'Skills'};
export default function Skills(){return <><PageHero eyebrow="Technical capabilities" title="Wide technical range. Strong architectural depth." copy="A practical toolkit for designing and delivering modern, secure, data-intensive products across the full stack."/><section className="section container"><div className="skills-grid">{skillGroups.map((g,i)=><article className="skill-card" key={g.title}><span>0{i+1}</span><h2>{g.title}</h2><div className="tags large">{g.skills.map(s=><b key={s}>{s}</b>)}</div></article>)}</div></section></>}
