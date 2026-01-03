"use client";

import ModuleCard from "./ModuleCard";
import { Shield, Lock, Key, Cpu, Database } from "lucide-react";

const modules = [
  {
    id: 1,
    title: "THE DIGITAL BATTLEFIELD",
    description:
      "Understand the threat landscape before you step onto the field",
    icon: Shield,
    topics: [
      "Learn core pillars: Confidentiality, Integrity, Availability",
      "Understand how breaches happen",
      "Recognize the cost of cyber incidents",
    ],
    duration: "15 minutes",
    quiz: "5 questions",
    certificate: true,
    video: "Introduction to Security (3:45)",
    stats: '"70% incident reduction with awareness training"',
    details:
      "Cybersecurity definition, CIA triad, breach costs, real-world examples",
    alignment: "left" as const,
    color: "cyber-red",
  },
  {
    id: 2,
    title: "DON'T TAKE THE BAIT",
    description:
      "Master the art of spotting fakes, frauds, and social engineers",
    icon: Lock,
    topics: [
      "Anatomy of a phishing email",
      'The "Urgency" trap',
      "How to verify sender identity",
    ],
    duration: "20 minutes",
    quiz: "5 questions",
    certificate: true,
    video: "Recognizing Phishing Attacks (5:20)",
    stats: '"43% of social engineering attacks start with social media"',
    details: "Phishing, spear phishing, social engineering, deepfakes",
    alignment: "right" as const,
    color: "terminal-green",
  },
  {
    id: 3,
    title: "BEYOND 123456",
    description:
      "Secure authentication methods that protect against unauthorized access",
    icon: Key,
    topics: [
      "Password security best practices",
      "Multi-Factor Authentication (MFA)",
      "Password managers and secure storage",
    ],
    duration: "18 minutes",
    quiz: "5 questions",
    certificate: true,
    video: "Creating Strong Passwords (3:10)",
    stats: '"99.9% account compromise reduction with MFA"',
    details: "Password security, MFA, password managers, authentication",
    alignment: "left" as const,
    color: "warning-amber",
  },
  {
    id: 4,
    title: "THE SILENT INVADER",
    description:
      "Detect and defend against malware before it compromises your systems",
    icon: Cpu,
    topics: [
      "Types of malware and ransomware",
      "Endpoint protection strategies",
      "Early detection techniques",
    ],
    duration: "22 minutes",
    quiz: "5 questions",
    certificate: true,
    video: "Malware Detection Basics (4:00)",
    stats: '"48% year-over-year increase in endpoint attacks"',
    details: "Malware, ransomware, endpoints, detection",
    alignment: "right" as const,
    color: "cyber-red",
  },
  {
    id: 5,
    title: "DATA IS CURRENCY",
    description: "Protect your most valuable asset with proper data governance",
    icon: Database,
    topics: [
      "Data classification and sensitivity levels",
      "Encryption methods for data at rest and in transit",
      "GDPR/DPDP compliance requirements",
    ],
    duration: "20 minutes",
    quiz: "5 questions",
    certificate: true,
    video: "Data Protection Essentials (3:50)",
    stats: '"$4.45M average breach cost globally in 2023"',
    details: "Data classification, encryption, privacy, GDPR/DPDP compliance",
    alignment: "left" as const,
    color: "terminal-green",
  },
];

export default function ProgramModules() {
  return (
    <div className="container mx-auto px-6">
      <div className="space-y-16">
        {modules.map((module) => (
          <ModuleCard key={module.id} module={module} />
        ))}
      </div>
    </div>
  );
}
