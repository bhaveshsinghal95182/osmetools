/**
 * Central registry for all tools in the application
 * This file maintains metadata for different tools to ensure type-safety
 * and easy querying during development
 */

export interface ToolMetadata {
  /** Unique identifier for the tool */
  id: string;
  /** Display name of the tool */
  name: string;
  /** Brief description of what the tool does */
  description: string;
  /** Route path to access the tool (relative to /tools) */
  route: string;
  /** Category/niche the tool belongs to */
  category: string;
  /** Tags for searching and filtering */
  tags: string[];
  /** Whether the tool uses dynamic routes */
  isDynamic?: boolean;
  /** Example route if dynamic */
  exampleRoute?: string;
  /** Icon name or emoji */
  icon?: string;
  /** Whether the tool is currently active/published */
  isActive?: boolean;
  /** Release date or creation date */
  createdAt?: string;
}

export const TOOL_CATEGORIES = {
  PRODUCTIVITY: 'Productivity',
  TIME_MANAGEMENT: 'Time Management',
  UTILITIES: 'Utilities',
  CONVERTERS: 'Converters',
  CALCULATORS: 'Calculators',
  TEXT_TOOLS: 'Text Tools',
  IMAGE_TOOLS: 'Image Tools',
  DEVELOPER_TOOLS: 'Developer Tools',
  HEALTH_FITNESS: 'Health & Fitness',
  FINANCE: 'Finance',
} as const;

export const tools: ToolMetadata[] = [
  {
    id: 'timer',
    name: 'Countdown Timer',
    description: 'A simple countdown timer with customizable duration in days, hours, or minutes',
    route: '/timer',
    category: TOOL_CATEGORIES.TIME_MANAGEMENT,
    tags: ['timer', 'countdown', 'time', 'productivity'],
    isDynamic: true,
    exampleRoute: '/timer/5-minutes',
    icon: '⏱️',
    isActive: true,
    createdAt: '2025-12-03',
  },
  // Add more tools here as you create them
  // Example:
  // {
  //   id: 'word-counter',
  //   name: 'Word Counter',
  //   description: 'Count words, characters, and sentences in your text',
  //   route: '/word-counter',
  //   category: TOOL_CATEGORIES.TEXT_TOOLS,
  //   tags: ['text', 'word', 'counter', 'writing'],
  //   icon: '📝',
  //   isActive: true,
  //   createdAt: '2025-12-03',
  // },
];

/**
 * Get a tool by its ID
 */
export function getToolById(id: string): ToolMetadata | undefined {
  return tools.find(tool => tool.id === id);
}

/**
 * Get all tools in a specific category
 */
export function getToolsByCategory(category: string): ToolMetadata[] {
  return tools.filter(tool => tool.category === category);
}

/**
 * Get all active tools
 */
export function getActiveTools(): ToolMetadata[] {
  return tools.filter(tool => tool.isActive !== false);
}

/**
 * Search tools by name, description, or tags
 */
export function searchTools(query: string): ToolMetadata[] {
  const lowerQuery = query.toLowerCase();
  return tools.filter(tool => 
    tool.name.toLowerCase().includes(lowerQuery) ||
    tool.description.toLowerCase().includes(lowerQuery) ||
    tool.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  return Array.from(new Set(tools.map(tool => tool.category)));
}

/**
 * Get all unique tags
 */
export function getAllTags(): string[] {
  return Array.from(new Set(tools.flatMap(tool => tool.tags)));
}

/**
 * Get tool count by category
 */
export function getToolCountByCategory(): Record<string, number> {
  return tools.reduce((acc, tool) => {
    acc[tool.category] = (acc[tool.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}
