import * as service from '../services/userProfileService.js';
import * as controller from '../controllers/userProfileController.js';
import { validateProfile } from '../validation/userProfileValidation.js';

describe('userProfileController', () => {
  let req, res;

  beforeEach(() => {
    req = { body: {}, params: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    jest.clearAllMocks();
  });

  describe('createUserProfile', () => {
    it('should return 400 if validation fails', async () => {
      req.body = {};
      jest.spyOn(validateProfile, 'call').mockReturnValue({ error: 'Name is required' });
      await controller.createUserProfile(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: 'Name is required' });
    });
    it('should create and return profile', async () => {
      req.body = { name: 'Alice', email: 'alice@example.com', age: 30 };
      jest.spyOn(validateProfile, 'call').mockReturnValue({});
      jest.spyOn(service, 'createProfile').mockReturnValue({ id: '1', ...req.body });
      await controller.createUserProfile(req, res);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ id: '1', ...req.body });
    });
  });

  describe('getUserProfile', () => {
    it('should return 404 if not found', async () => {
      req.params.id = 'notfound';
      jest.spyOn(service, 'getProfile').mockReturnValue(null);
      await controller.getUserProfile(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'Profile not found' });
    });
    it('should return profile if found', async () => {
      req.params.id = '1';
      jest.spyOn(service, 'getProfile').mockReturnValue({ id: '1', name: 'Bob' });
      await controller.getUserProfile(req, res);
      expect(res.json).toHaveBeenCalledWith({ id: '1', name: 'Bob' });
    });
  });

  describe('updateUserProfile', () => {
    it('should return 400 if validation fails', async () => {
      req.body = {};
      const validateMock = jest.spyOn(require('../validation/userProfileValidation.js'), 'validateProfile').mockReturnValue({ error: 'Name is required' });
      await controller.updateUserProfile(req, res);
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({ error: 'Name is required' });
      validateMock.mockRestore();
    });
    it('should return 404 if not found', async () => {
      req.params.id = 'notfound';
      const validateMock = jest.spyOn(require('../validation/userProfileValidation.js'), 'validateProfile').mockReturnValue({});
      jest.spyOn(service, 'updateProfile').mockReturnValue(null);
      await controller.updateUserProfile(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'Profile not found' });
      validateMock.mockRestore();
    });
    it('should update and return profile', async () => {
      req.params.id = '1';
      req.body = { name: 'Bob', age: 31 };
      const validateMock = jest.spyOn(require('../validation/userProfileValidation.js'), 'validateProfile').mockReturnValue({});
      jest.spyOn(service, 'updateProfile').mockReturnValue({ id: '1', name: 'Bob', age: 31 });
      await controller.updateUserProfile(req, res);
      expect(res.json).toHaveBeenCalledWith({ id: '1', name: 'Bob', age: 31 });
      validateMock.mockRestore();
    });
  });

  describe('deleteUserProfile', () => {
    it('should return 404 if not found', async () => {
      req.params.id = 'notfound';
      jest.spyOn(service, 'deleteProfile').mockReturnValue(false);
      await controller.deleteUserProfile(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: 'Profile not found' });
    });
    it('should delete and return success', async () => {
      req.params.id = '1';
      jest.spyOn(service, 'deleteProfile').mockReturnValue(true);
      await controller.deleteUserProfile(req, res);
      expect(res.json).toHaveBeenCalledWith({ success: true });
    });
  });
});
