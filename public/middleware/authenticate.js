export const isAuthenticated = (req, res, next) => {
    if (!req.user)
        return res.sendStatus(401);
    next();
};
//# sourceMappingURL=authenticate.js.map