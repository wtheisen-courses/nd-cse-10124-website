// A page for each lab (lab-NN).
const { assignments } = require('../../lib/course.js');
const { coursework } = require('../../lib/coursework.js');

module.exports = coursework(assignments, 'lab', 'labs', 'lab');
