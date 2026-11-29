export const getIndexPage = (req, res) => {
    //TODO Remove this at some point
    if (req.user)
        res.locals.user = req.user;
    res.render('indexPage');
};
//# sourceMappingURL=home.controller.js.map