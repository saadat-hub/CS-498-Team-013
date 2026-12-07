export function challengeCategory(tags: string[]) {
  if (tags.includes('ai-literacy')) return { group: 'AI literacy', badge: 'AI literacy' };
  if (tags.includes('general-agents'))
    return { group: 'AI agents', badge: 'General-purpose agents' };
  if (tags.includes('coding-agents')) return { group: 'AI agents', badge: 'Coding agents' };
  return {
    group: 'Original challenges',
    badge: tags.includes('machine-learning') ? 'Machine learning' : 'Foundations',
  };
}
