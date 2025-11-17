// UserProfile service
import UserProfile from '../models/UserProfile.js';

const profiles = new Map(); // In-memory store

export function createProfile(data) {
  const id = Date.now().toString();
  const profile = new UserProfile({ id, ...data });
  profiles.set(id, profile);
  return profile;
}

export function getProfile(id) {
  return profiles.get(id) || null;
}

export function updateProfile(id, data) {
  if (!profiles.has(id)) return null;
  const profile = profiles.get(id);
  Object.assign(profile, data);
  profiles.set(id, profile);
  return profile;
}

export function deleteProfile(id) {
  return profiles.delete(id);
}
