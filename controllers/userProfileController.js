// UserProfile controller
import {
  createProfile,
  getProfile,
  updateProfile,
  deleteProfile,
} from '../services/userProfileService.js';
import { validateProfile } from '../validation/userProfileValidation.js';

export async function createUserProfile(req, res) {
  const { error } = validateProfile(req.body);
  if (error) return res.status(400).json({ error });
  const profile = createProfile(req.body);
  res.status(201).json(profile);
}

export async function getUserProfile(req, res) {
  const profile = getProfile(req.params.id);
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.json(profile);
}

export async function updateUserProfile(req, res) {
  const { error } = validateProfile(req.body, true);
  if (error) return res.status(400).json({ error });
  const profile = updateProfile(req.params.id, req.body);
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.json(profile);
}

export async function deleteUserProfile(req, res) {
  const ok = deleteProfile(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Profile not found' });
  res.json({ success: true });
}
