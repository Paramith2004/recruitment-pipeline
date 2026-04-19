const { v4: uuidv4 } = require('uuid');
const { candidates, STAGES } = require('../data/store');

const getAllCandidates = (req, res) => {
    let result = [...candidates];

    if (req.query.stage) {
        result = result.filter(c => c.stage.toLowerCase() === req.query.stage.toLowerCase());
    }

    if (req.query.isReferred !== undefined) {
        result = result.filter(c => c.isReferred === (req.query.isReferred === 'true'));
    }

    if (req.query.sortBy) {
        const field = req.query.sortBy;
        const order = req.query.order === 'desc' ? -1 : 1;
        result.sort((a, b) => {
            if (a[field] < b[field]) return -1 * order;
            if (a[field] > b[field]) return 1 * order;
            return 0;
        });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || result.length;
    const startIndex = (page - 1) * limit;
    const total = result.length;
    const paginated = result.slice(startIndex, page * limit);

    res.json({ success: true, total, page, pages: Math.ceil(total / limit), data: paginated });
};

const getCandidateById = (req, res) => {
    const candidate = candidates.find(c => c.id === req.params.id);
    if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });
    res.json({ success: true, data: candidate });
};

const createCandidate = (req, res) => {
    const { name, stage, applicationDate, overallScore, isReferred, hasAssessment } = req.body;

    if (!name || !stage) {
        return res.status(400).json({ success: false, message: 'Name and stage are required' });
    }

    if (!STAGES.includes(stage)) {
        return res.status(400).json({ success: false, message: `Stage must be one of: ${STAGES.join(', ')}` });
    }

    const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const colors = ['#e8a87c','#f06292','#4caf50','#b39ddb','#80cbc4','#ffb74d','#64b5f6','#ef9a9a','#ce93d8'];
    const avatarColor = colors[Math.floor(Math.random() * colors.length)];

    const newCandidate = {
        id: uuidv4(),
        name,
        stage,
        applicationDate: applicationDate || new Date().toISOString().split('T')[0],
        overallScore: overallScore || null,
        isReferred: isReferred || false,
        hasAssessment: hasAssessment || false,
        avatarColor,
        initials,
    };

    candidates.push(newCandidate);
    res.status(201).json({ success: true, data: newCandidate });
};

const updateCandidate = (req, res) => {
    const index = candidates.findIndex(c => c.id === req.params.id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Candidate not found' });

    if (req.body.stage && !STAGES.includes(req.body.stage)) {
        return res.status(400).json({ success: false, message: `Stage must be one of: ${STAGES.join(', ')}` });
    }

    candidates[index] = { ...candidates[index], ...req.body, id: candidates[index].id };
    res.json({ success: true, data: candidates[index] });
};

const updateCandidateStage = (req, res) => {
    const index = candidates.findIndex(c => c.id === req.params.id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Candidate not found' });

    const { stage } = req.body;
    if (!stage || !STAGES.includes(stage)) {
        return res.status(400).json({ success: false, message: `Stage must be one of: ${STAGES.join(', ')}` });
    }

    candidates[index].stage = stage;
    res.json({ success: true, data: candidates[index] });
};

const deleteCandidate = (req, res) => {
    const index = candidates.findIndex(c => c.id === req.params.id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Candidate not found' });

    const deleted = candidates.splice(index, 1)[0];
    res.json({ success: true, message: 'Candidate deleted', data: deleted });
};

const getStages = (req, res) => {
    const summary = STAGES.map(stage => ({
        name: stage,
        count: candidates.filter(c => c.stage === stage).length,
    }));
    res.json({ success: true, data: summary });
};

module.exports = {
    getAllCandidates,
    getCandidateById,
    createCandidate,
    updateCandidate,
    updateCandidateStage,
    deleteCandidate,
    getStages,
};