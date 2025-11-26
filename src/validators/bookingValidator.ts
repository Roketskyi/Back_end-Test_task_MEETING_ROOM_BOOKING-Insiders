import { body } from 'express-validator';

export const createBookingValidator = [
  body('roomId')
    .notEmpty()
    .withMessage('Room ID is required')
    .isInt({ min: 1 })
    .withMessage('Invalid room ID'),
  body('startTime')
    .notEmpty()
    .withMessage('Start time is required')
    .isISO8601()
    .withMessage('Invalid start time format'),
  body('endTime')
    .notEmpty()
    .withMessage('End time is required')
    .isISO8601()
    .withMessage('Invalid end time format'),
  body('description')
    .optional()
    .trim()
];

export const updateBookingValidator = [
  body('startTime')
    .optional()
    .isISO8601()
    .withMessage('Invalid start time format'),
  body('endTime')
    .optional()
    .isISO8601()
    .withMessage('Invalid end time format'),
  body('description')
    .optional()
    .trim()
];
