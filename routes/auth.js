import express from "express";
import axios from "axios";

const router = express.Router();

// 🔐 Token Exchange Route
router.post("/token", async (req, res) => {
  try {
    console.log("request came in the handler");
    const { code } = req.body;
    console.log("code in backend: ", code);

    if (!code) {
      return res.status(400).json({ error: "Authorization code missing" });
    }

    const tokenUrl = `${process.env.SF_LOGIN_URL}/services/oauth2/token`;
    console.log("token url: ", tokenUrl);

    const params = new URLSearchParams();
    params.append("grant_type", "authorization_code");
    params.append("code", code);
    params.append("client_id", process.env.CLIENT_ID);
    params.append("client_secret", process.env.CLIENT_SECRET);
    params.append("redirect_uri", process.env.REDIRECT_URI);

    const response = await axios.post(tokenUrl, params, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    let responseData = response.data;
    console.log("response data: ", responseData);
    return res.json(response.data);
  } catch (error) {
    console.error(
      "Token Exchange Error:",
      error.response?.data || error.message,
    );

    return res.status(500).json({
      error: "Token exchange failed",
      details: error.response?.data,
    });
  }
});

// 🔥 Example: Fetch Accounts
router.get("/accounts", async (req, res) => {
  try {
    const { access_token, instance_url } = req.headers;

    if (!access_token || !instance_url) {
      return res.status(400).json({ error: "Missing token or instance URL" });
    }

    const response = await axios.get(
      `${instance_url}/services/data/v59.0/sobjects/Account`,
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      },
    );

    res.json(response.data);
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);

    res.status(500).json({
      error: "Failed to fetch accounts",
      details: error.response?.data,
    });
  }
});

export default router;
