import React from 'react';
import {
  Atom,
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Github,
  Globe,
  Layers,
  Palette,
  Route,
  Send,
  Server,
  Sparkles,
  Terminal,
  TestTube2,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, className = 'h-5 w-5' }) => {
  switch (iconKey) {
    case 'react':
      return <Atom className={className} />;
    case 'react-router':
      return <Route className={className} />;
    case 'html5':
      return <FileCode2 className={className} />;
    case 'css3':
      return <Palette className={className} />;
    case 'bootstrap':
    case 'mui':
      return <Layers className={className} />;
    case 'javascript':
      return <Code2 className={className} />;
    case 'nodejs':
    case 'express':
      return <Server className={className} />;
    case 'django':
    case 'php':
    case 'spring':
      return <Globe className={className} />;
    case 'java':
      return <Cpu className={className} />;
    case 'python':
      return <Terminal className={className} />;
    case 'sql':
    case 'mysql':
    case 'mongodb':
    case 'postgresql':
    case 'database':
      return <Database className={className} />;
    case 'pandas':
      return <BarChart3 className={className} />;
    case 'sklearn':
    case 'ml':
      return <Brain className={className} />;
    case 'streamlit':
      return <Sparkles className={className} />;
    case 'analytics':
      return <FlaskConical className={className} />;
    case 'git':
      return <GitBranch className={className} />;
    case 'github':
      return <Github className={className} />;
    case 'postman':
      return <Send className={className} />;
    case 'playwright':
      return <TestTube2 className={className} />;
    case 'vscode':
    case 'intellij':
    default:
      return <Terminal className={className} />;
  }
};
