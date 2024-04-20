// models/GroupPermission.js

const mongoose = require('mongoose');

const groupPermissionSchema = new mongoose.Schema({
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
  permissionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Permission', required: true }
});

const GroupPermission = mongoose.model('GroupPermission', groupPermissionSchema);

module.exports = GroupPermission;
