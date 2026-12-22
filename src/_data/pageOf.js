// Each assignment's page by its id (pageOf['packet-01']), for the pages written by hand: they link one that is there.
module.exports = Object.fromEntries(require('../../lib/course.js').assignments.map(a => [a.id, a.page]));
