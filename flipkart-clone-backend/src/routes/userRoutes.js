const express = require('express');
const userController = require('../controllers/userController');
const authController = require('../controllers/authController');

const router = express.Router();

// Protect all routes after this middleware
router.use(authController.protect);

router.get('/me', userController.getMe, userController.getUser);
router.patch('/updateMe', userController.updateMe);

router.get('/me/wishlist', userController.getWishlist);
router.route('/me/wishlist/:productId')
    .post(userController.addToWishlist)
    .delete(userController.removeFromWishlist);
// router.delete('/deleteMe', userController.deleteMe);

// Restrict to admin only
router.use(authController.restrictTo('admin'));

router.route('/')
    .get(userController.getAllUsers);

// router.route('/:id')
//    .get(userController.getUser)
//    .patch(userController.updateUser)
//    .delete(userController.deleteUser);

module.exports = router;
