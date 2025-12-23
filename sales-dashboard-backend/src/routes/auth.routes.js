const router = require('express').Router();
const { body } = require('express-validator');
const controller = require('../controllers/auth.controller');

router.post(
  '/login',
  [
    body('email')
      .isEmail()
      .withMessage('Valid email is required'),
    body('password')
      .notEmpty()
      .withMessage('Password is required')
  ],
  controller.login
);

module.exports = router;
