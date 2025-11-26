import { body } from 'express-validator';

export const registerValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Ім\'я обов\'язкове')
    .isLength({ min: 2, max: 100 })
    .withMessage('Ім\'я має бути від 2 до 100 символів'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email обов\'язковий')
    .isEmail()
    .withMessage('Невірний формат email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Пароль обов\'язковий')
    .isLength({ min: 6 })
    .withMessage('Пароль має бути не менше 6 символів')
];

export const loginValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email обов\'язковий')
    .isEmail()
    .withMessage('Невірний формат email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Пароль обов\'язковий')
];
