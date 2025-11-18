import {
  createProfile,
  getProfile,
  updateProfile,
  deleteProfile
} from '../services/userProfileService.js';
import UserProfile from '../models/UserProfile.js';

describe('userProfileService', () => {
  it('should create a profile', () => {
    const data = { name: 'Alice', email: 'alice@example.com', age: 30 };
    const profile = createProfile(data);
    expect(profile).toBeInstanceOf(UserProfile);
    expect(profile.name).toBe('Alice');
    expect(profile.email).toBe('alice@example.com');
    expect(profile.age).toBe(30);
    expect(profile.id).toBeDefined();
  });

  it('should get a profile by id', () => {
    const data = { name: 'Bob', email: 'bob@example.com', age: 25 };
    const profile = createProfile(data);
    const found = getProfile(profile.id);
    expect(found).toEqual(profile);
  });

  it('should update a profile', () => {
    const data = { name: 'Charlie', email: 'charlie@example.com', age: 40 };
    const profile = createProfile(data);
    const updated = updateProfile(profile.id, { age: 41 });
    expect(updated.age).toBe(41);
    expect(updated.name).toBe('Charlie');
  });

  it('should return null when updating non-existent profile', () => {
    const updated = updateProfile('nonexistent', { age: 50 });
    expect(updated).toBeNull();
  });

  it('should delete a profile', () => {
    const data = { name: 'Dave', email: 'dave@example.com', age: 22 };
    const profile = createProfile(data);
    const ok = deleteProfile(profile.id);
    expect(ok).toBe(true);
    expect(getProfile(profile.id)).toBeNull();
  });

  it('should return false when deleting non-existent profile', () => {
    const ok = deleteProfile('nonexistent');
    expect(ok).toBe(false);
  });
});
