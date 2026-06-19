import express from 'express';
import {
  getProperties,
  getPropertyById,
  getMyProperties,
  createProperty,
  updateProperty,
  deleteProperty
} from '../controllers/propertyController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Private/Protected feed
router.get('/my-listings', protect, getMyProperties);

// Public routes
router.get('/', getProperties);
router.get('/:id', getPropertyById);

// Protected mutations
router.post('/', protect, createProperty);
router.put('/:id', protect, updateProperty);
router.delete('/:id', protect, deleteProperty);

export default router;
