// src/services/keycloak.service.js
const axios = require("axios");
const qs = require("qs");
const config = require("../config");

// 🔹 1. LOGIN (password grant)
async function login(username, password) {
  const url = `${config.KEYCLOAK_URL}/realms/${config.REALM}/protocol/openid-connect/token`;

  const res = await axios.post(
    url,
    qs.stringify({
      client_id: config.CLIENT_ID,
      client_secret: config.CLIENT_SECRET,
      grant_type: "password",
      username,
      password,
    }),
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );

  return res.data;
}

// 🔹 2. REFRESH TOKEN
async function refresh(refreshToken) {
  const url = `${config.KEYCLOAK_URL}/realms/${config.REALM}/protocol/openid-connect/token`;

  const res = await axios.post(
    url,
    qs.stringify({
      client_id: config.CLIENT_ID,
      client_secret: config.CLIENT_SECRET,
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );

  return res.data;
}

// 🔹 3. GET ADMIN TOKEN (needed for signup)
async function getAdminToken() {
  const url = `${config.KEYCLOAK_URL}/realms/master/protocol/openid-connect/token`;

  const res = await axios.post(
    url,
    qs.stringify({
      client_id: "admin-cli",
      username: "admin",
      password: "admin",
      grant_type: "password",
    }),
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );

  return res.data.access_token;
}

// 🔹 4. CREATE USER (signup)
async function createUser({ username, email, password }) {
  const adminToken = await getAdminToken();

  const url = `${config.KEYCLOAK_URL}/admin/realms/${config.REALM}/users`;

  await axios.post(
    url,
    {
      username,
      email,
      enabled: true,
      emailVerified: true,
      credentials: [
        {
          type: "password",
          value: password,
          temporary: false,
        },
      ],
    },
    {
      headers: {
        Authorization: `Bearer ${adminToken}`,
        "Content-Type": "application/json",
      },
    }
  );

  return { message: "User created successfully" };
}

module.exports = {
  login,
  refresh,
  createUser,
};