import { body } from 'express-validator';
import { RoomUserRole } from '../models/RoomUser';

export const createRoomValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('description')
    .optional()
    .trim()
];

export const updateRoomValidator = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  body('description')
    .optional()
    .trim()
];

export const addUserToRoomValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Invalid email format')
    .normalizeEmail(),
  body('role')
    .notEmpty()
    .withMessage('Role is required')
    .isIn(Object.values(RoomUserRole))
    .withMessage('Invalid role')
];

export const updateUserRoleValidator = [
  body('role')
    .notEmpty()
    .withMessage('Role is required')
    .isIn(Object.values(RoomUserRole))
    .withMessage('Invalid role')
];
