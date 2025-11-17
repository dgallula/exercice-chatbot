// UserProfile input validation
export function validateProfile(data, partial = false) {
  if (!partial) {
    if (!data.name || typeof data.name !== 'string') return { error: 'Name is required' };
    if (!data.email || typeof data.email !== 'string' || !data.email.includes('@')) return { error: 'Valid email is required' };
    if (typeof data.age !== 'number' || data.age < 0) return { error: 'Valid age is required' };
  } else {
    if (data.name && typeof data.name !== 'string') return { error: 'Name must be a string' };
    if (data.email && (typeof data.email !== 'string' || !data.email.includes('@'))) return { error: 'Email must be valid' };
    if (data.age && (typeof data.age !== 'number' || data.age < 0)) return { error: 'Age must be a positive number' };
  }
  return {};
}
