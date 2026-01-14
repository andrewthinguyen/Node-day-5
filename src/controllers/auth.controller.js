const authService = require("../services/auth.service");

const register = async (req, res) => {
  const { email, password } = req.body;
  const newUser = await authService.register(email, password);

  res.success(newUser, 201);
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const result = await authService.login(email, password);

  res.success(result.user, 200, {
    access_token: result.access_token,
    access_token_ttl: result.access_token_ttl,
  });
};

const getCurrentUser = async (req, res) => {
  res.success(req.user);
};

module.exports = {
  register,
  login,
  getCurrentUser,
};
