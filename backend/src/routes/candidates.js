const express = require('express');
const router = express.Router();
const {
    getAllCandidates,
    getCandidateById,
    createCandidate,
    updateCandidate,
    updateCandidateStage,
    deleteCandidate,
    getStages,
} = require('../controllers/candidateController');

router.get('/stages', getStages);
router.get('/candidates', getAllCandidates);
router.get('/candidates/:id', getCandidateById);
router.post('/candidates', createCandidate);
router.put('/candidates/:id', updateCandidate);
router.patch('/candidates/:id/stage', updateCandidateStage);
router.delete('/candidates/:id', deleteCandidate);

module.exports = router;