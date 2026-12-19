import { Car, Cog, Code2, Cpu, Gauge, MessageCircle, Wrench, Zap, type LucideProps } from 'lucide-react';

const map = { Car, Cog, Code2, Cpu, Gauge, MessageCircle, Wrench, Zap };
export type IconName = keyof typeof map;

export default function Icon({ name, ...rest }: { name: string } & LucideProps) {
  const C = map[name as IconName] ?? Wrench;
  return <C aria-hidden {...rest} />;
}
