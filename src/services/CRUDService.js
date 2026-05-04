'use strict';

const db = require('../models');

const createNewUser = async (data) => {
  return await db.User.create({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    address: data.address,
    phonenumber: data.phonenumber,
    gender: data.gender === '1' || data.gender === true || data.gender === 'true',
    roleId: data.roleId,
  });
};

const getAllUser = async () => {
  return await db.User.findAll({
    raw: true,
    order: [['id', 'DESC']],
  });
};

const getUserInfoById = async (userId) => {
  const user = await db.User.findOne({
    where: { id: userId },
    raw: true,
  });
  return user;
};

const updateUserData = async (data) => {
  await db.User.update(
    {
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
      phonenumber: data.phonenumber,
      gender: data.gender === '1' || data.gender === true,
      roleId: data.roleId,
    },
    { where: { id: data.id } },
  );
};

const deleteUserById = async (userId) => {
  await db.User.destroy({
    where: { id: userId },
  });
};

module.exports = {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUserData,
  deleteUserById,
};
