'use strict';

// trash 8+ is ESM-only, so it can't be loaded with require()
module.exports = function (paths) {
    return import('trash').then(function (m) {
        return m.default(paths, { glob: false });
    });
};
