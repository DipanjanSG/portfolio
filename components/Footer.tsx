import Link from 'next/link';
import { profile } from '@/data/profile';
export default function Footer(){return <footer><div className="footer-inner"><div><strong>{profile.name}</strong><p>Desktop Apps · Mobile Apps · Full-Stack · DevOps · Staff Architect · Engineering Lead</p></div><div className="footer-links"><Link href="/contact">Contact</Link><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a></div></div></footer>}
