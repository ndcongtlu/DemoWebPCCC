import React from 'react';
import {
  ShieldCheck,
  FileCheck2,
  Wrench,
  Clock,
  HardHat,
  Radio,
  GraduationCap,
  Truck,
  Award,
  Cpu,
  BadgeCheck,
  Headphones,
  Flame,
} from 'lucide-react';

const ICON_MAP = {
  ShieldCheck,
  FileCheck2,
  Wrench,
  Clock,
  HardHat,
  Radio,
  GraduationCap,
  Truck,
  Award,
  Cpu,
  BadgeCheck,
  Headphones,
  Flame,
};

export default function DynamicIcon({ name, size = 22, ...props }) {
  const IconComp = ICON_MAP[name] || ShieldCheck;
  return <IconComp size={size} {...props} />;
}
