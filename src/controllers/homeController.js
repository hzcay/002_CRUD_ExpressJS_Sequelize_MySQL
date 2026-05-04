'use strict';

const CRUDService = require('../services/CRUDService');

const getHome = (req, res) => {
  return res.redirect('/crud');
};

const getCRUD = (req, res) => {
  return res.render('crud');
};

const postCRUD = async (req, res) => {
  await CRUDService.createNewUser(req.body);
  return res.redirect('/get-crud');
};

const displayGetCRUD = async (req, res) => {
  const data = await CRUDService.getAllUser();
  return res.render('users/findAllUser', { dataTable: data });
};

const getEditCRUD = async (req, res) => {
  const userId = req.query.id;
  if (!userId) {
    return res.redirect('/get-crud');
  }
  const user = await CRUDService.getUserInfoById(userId);
  if (!user) {
    return res.redirect('/get-crud');
  }
  return res.render('users/updateUser', { user });
};

const putCRUD = async (req, res) => {
  await CRUDService.updateUserData(req.body);
  return res.redirect('/get-crud');
};

const deleteCRUD = async (req, res) => {
  const id = req.query.id;
  if (id) {
    await CRUDService.deleteUserById(id);
  }
  return res.redirect('/get-crud');
};

module.exports = {
  getHome,
  getCRUD,
  postCRUD,
  displayGetCRUD,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};
