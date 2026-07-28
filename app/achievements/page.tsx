import PageHero from '@/components/PageHero';
import { achievements } from '@/data/profile';
import { Trophy } from 'lucide-react';
export const metadata={title:'Achievements'};
export default function Achievements(){return <><PageHero eyebrow="Recognition" title="Impact recognized across every career stage." copy="Awards spanning architecture quality, mentoring, engineering innovation, coding ability and academic system design."/><section className="section container"><div className="awards-grid">{achievements.map(([name,year,copy],i)=><article key={name}><div className="award-number"><Trophy size={20}/><span>{year}</span></div><h2>{name}</h2><p>{copy}</p><b>0{i+1}</b></article>)}</div></section></>}
