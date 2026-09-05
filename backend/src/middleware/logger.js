export default (req, res, next) => {

    const ignored = [
        "/favicon.ico",
        "/.well-known"
    ];

    if (ignored.some(path => req.originalUrl.startsWith(path))) {
        return next();
    }

    console.log(
        `[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`
    );

    next();
};
