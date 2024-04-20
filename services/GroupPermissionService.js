// services/groupPermissionService.js

const GroupPermission = require('../models/GroupPermission');

async function assignPermissionToGroup(groupId, permissionId) {
  try {
    const groupPermission = new GroupPermission({ groupId, permissionId });
    await groupPermission.save();
    return groupPermission;
  } catch (error) {
    throw new Error('Failed to assign permission to group');
  }
}

module.exports = {
  assignPermissionToGroup
};
