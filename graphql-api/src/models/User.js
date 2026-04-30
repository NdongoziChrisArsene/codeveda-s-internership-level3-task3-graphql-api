const { DataTypes } = require("sequelize");
const bcrypt        = require("bcryptjs");
const sequelize     = require("../config/database");

const User = sequelize.define("User", {
  id: {
    type:         DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey:   true,
  },
  username: {
    type:      DataTypes.STRING,
    allowNull: false,
    unique:    true,
  },
  email: {
    type:      DataTypes.STRING,
    allowNull: false,
    unique:    true,
    validate:  { isEmail: true },
  },
  password: {
    type:      DataTypes.STRING,
    allowNull: false,
  },
},
{ timestamps: true }
);

// Hash password before creating
User.beforeCreate(async (user) => {
  user.password = await bcrypt.hash(user.password, 12);
});

// Compare password on login
User.prototype.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = User;