const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const sendEMail = require('../utils/email.js');
const crypto = require('crypto');


const sginToken = id => {
  return jwt.sign({ id }, process.env.JWT_SECRET_Key, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });
}
// @desc    Signup
// @route   GET /api/auth/signup
// @access  Public
exports.signup = asyncHandler(async (req, res, next) => {
  //create user
  const user = await User.create({
    firstname: req.body.firstname,
    lastname: req.body.lastname,
    email: req.body.email,
    password: req.body.password,
  });

  // Send verification email
  // sendVerificationEmail(user);

  //generate token
  //.sgin for create token
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_Key, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });

  // send response to client side
  res.status(201).json({ data: user, token });
});

// @desc    Login
// @route   GET /api/auth/login
// @access  Public
exports.login = asyncHandler(async (req, res, next) => {
  // 1) check if password and email in the body (validation)
  // 2) check if user exist & check if password is correct
  const user = await User.findOne({ email: req.body.email });

  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return next(new ApiError('incorrect email or password', 401));
  }

  // 3) generate token
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_Key, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });

  // 4) send response to client side
  res.status(201).json({ data: user, token });
});

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({

  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});
// @desc    forgotPassword
// @route   GET /api/auth/forgotPassword
// @access  Public
exports.forgotPassword = asyncHandler(async (req, res, next) => {
  //1. get user based on posted email
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return next(new ApiError('We could not find the user with given email', 404));
  }

  //2. generate a random reset token
  const resetToken = user.createResetPasswordToken();
  await user.save();

  //3. return the token in the response
  // res.status(200).json({
  //   status: 'success',
  //   message: 'Token sent to client!',
  //   data: {
  //     resetToken,
  //   },
  // });

  //4. send the token back to the user email
  const resetUrl = `${req.protocol}://${req.get('host')}/api/auth/resetpasswordconfirm/${resetToken}`;
  const message = `we have a received a password reset request . Please use the below link to reset your password\n\n${resetUrl}\n\nThis reset password link will be valid only for 10 minutes.`;

  try {
    await transporter.sendMail({
      from: '"Password Reset" <password-reset@example.com>',
      to: user.email,
      subject: 'Password change request received',
      text: message,
      html: `<p>${message}</p>`,
    });

    // return the token in the response
    res.status(200).json({
      status: 'success',
      message: 'password reset link send to the user email!',
    });
  } catch (err) {
    user.passwordResetToken = undefined;
    user.passwordResetTokenExpires = undefined;
    user.save({ validateBeforeSave: false });
    return next(new ApiError('There was an error sending password reset email, please try again later', 500));
  }
});
// @desc    resetPassword
// @route   GET /api/auth/resetPassword
// @access  Public
exports.resetPassword = asyncHandler(async (req, res, next) => {
  //1. IF THE USER EXISTS WITH THE GIVEN TOKEN & TOKEN HAS NOT EXPIRED
  const token = req.body.token;
  const decodedToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');

  console.log('Token:', token);
  console.log('Decoded token:', decodedToken);

  const user = await User.findOne({
    passwordResetToken: decodedToken,
    passwordResetTokenExpires: { $gt: Date.now() },
  });
  console.log('user', user)
  if (!user) {
    console.log('User not found');
    return next(new ApiError('Token is invalid or has expired!', 400));
  }

  //2. RESETING THE USER PASSWORD
  user.password = req.body.password;
  user.confirmpassword = req.body.confirmpassword;
  user.passwordResetToken = undefined;
  user.passwordResetTokenExpires = undefined;
  user.passwordChangedAt = Date.now();

  try {
    await user.save();
    console.log('User password updated successfully');
  } catch (error) {
    console.log('Error updating user password:', error);
    return next(new ApiError('Error updating user password', error));
  }

  //3. LOGIN THE USER
  const loginToken = sginToken(user._id);
  res.status(200).json({
    status: 'success',
    token: loginToken,
  });
});
// @desc    signout
// @route   GET /api/auth/signout
// @access  Public
exports.signout = async (req, res, next) => {
  // Supprimer le cookie contenant le token
  res.clearCookie('token');

  // Envoyer une réponse de succès
  console.log('Déconnexion réussie')
  res.status(200).json({ message: 'Déconnexion réussie' });
};

module.exports = {
  signup: exports.signup,
  login: exports.login,
  forgotPassword: exports.forgotPassword,
  resetPassword: exports.resetPassword,
  signout: exports.signout,
};