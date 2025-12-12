const adminauth = (req, res, next) => {
  const token = "xyz";
  const isAdmin = token === "xyz";

  if (!isAdmin) {
    return res.status(401).send("you are not authorized to access this information");
  }

  next();
};

module.exports = { adminauth };
