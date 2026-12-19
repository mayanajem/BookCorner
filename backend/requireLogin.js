const jwt = require("jsonwebtoken");
const prisma = require("./database");

async function requireLogin(req, res, next) {
  const header = req.get("Authorization");
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Log in to open your library." });
  }

  let payload;
  try {
    payload = jwt.verify(header.slice(7), process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ error: "Please log in again." });
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: { id: true },
  });
  if (!user) return res.status(401).json({ error: "Please log in again." });
  req.userId = user.id;
  next();
}

module.exports = requireLogin;
