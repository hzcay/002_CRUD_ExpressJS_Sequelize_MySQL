'use strict';

const express = require('express');
const homeController = require('../controllers/homeController');

const router = express.Router();

router.get('/', homeController.getHome);
router.get('/crud', homeController.getCRUD);
router.post('/post-crud', homeController.postCRUD);
router.get('/get-crud', homeController.displayGetCRUD);
router.get('/edit-crud', homeController.getEditCRUD);
router.post('/put-crud', homeController.putCRUD);
router.get('/delete-crud', homeController.deleteCRUD);

const initWebRoutes = (app) => {
  app.use('/', router);
};

module.exports = initWebRoutes;
