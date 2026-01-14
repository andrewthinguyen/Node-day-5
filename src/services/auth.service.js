const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

class AuthService {
  async register(email, password) {
    const insertId = await userModel.create(email, password);
    const newUser = {
      id: insertId,
      email,
    };
    return newUser;
  }

  async login(email, password) {
    const user = await userModel.findByEmailAndPassword(email, password);
    if (!user) {
      return res.error(401, "Unauthorized");
    }
    const payload = {
      sub: user.id,
      exp: Date.now() + 60 * 60 * 1000,
    };
    const { secret } = require("../config/jwt");
    const token = jwt.sign(payload, secret);

    return {
      user,
      access_token: token,
      access_token_ttl: 3600,
    };
  }
}

const getCurrentUser = async (req, res) => {
  res.success(req.user);
};

module.exports = new AuthService();
