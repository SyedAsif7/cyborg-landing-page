import { 
  Cpu, 
  Zap, 
  Shield, 
  Activity, 
  Eye, 
  Waves,
  Twitter,
  Github,
  Linkedin
} from 'lucide-react';

export const navLinks = [
  { id: 'features', label: 'Features' },
  { id: 'enhancements', label: 'Enhancements' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { label: 'ACTIVE USERS', value: '150K+' },
  { label: 'UPLINK SPEED', value: '10 GB/S' },
  { label: 'REPAIR RATE', value: '99.9%' },
  { label: 'LATENCY', value: '0.2MS' }
];

export const features = [
  {
    icon: Cpu,
    title: "NEURAL LINK",
    desc: "Direct brain-to-machine interface with sub-millisecond latency. Experience total digital integration.",
    delay: 0.1
  },
  {
    icon: Eye,
    title: "OPTIC CORE",
    desc: "Multi-spectrum vision including thermal, night-vision, and digital zoom capabilities with AR overlay.",
    delay: 0.2
  },
  {
    icon: Activity,
    title: "NANO-REPAIR",
    desc: "Sub-dermal nanobots that accelerate healing and monitor vitals in real-time for peak performance.",
    delay: 0.3
  }
];

export const socialLinks = [
  { icon: Twitter, href: "#" },
  { icon: Github, href: "#" },
  { icon: Linkedin, href: "#" }
];

export const footerLinks = {
  resources: [
    { label: "Documentation", href: "#" },
    { label: "API Status", href: "#" },
    { label: "Firmware Updates", href: "#" },
    { label: "Safety Protocols", href: "#" }
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Legal", href: "#" },
    { label: "Privacy Policy", href: "#" }
  ]
};

export const diagnosticMessages = [
  "Initializing neural uplink...",
  "Syncing bio-metrics...",
  "Firewall active. Encryption: AES-512",
  "Scanning for augmentations...",
  "Optic Core: 100% functional",
  "Neural Link: Stable (0.2ms)",
  "System status: NOMINAL"
];
