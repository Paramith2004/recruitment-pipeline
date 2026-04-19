const { v4: uuidv4 } = require('uuid');

const STAGES = ['Applying Period', 'Screening', 'Interview', 'Test'];

let candidates = [
    { id: uuidv4(), name: 'Marlon Reynolds',    stage: 'Applying Period', applicationDate: '2023-10-29', overallScore: 3.5, isReferred: true,  hasAssessment: false, avatarColor: '#e8a87c', initials: 'MR' },
    { id: uuidv4(), name: 'Regina Hane',         stage: 'Applying Period', applicationDate: '2023-10-29', overallScore: 2,   isReferred: false, hasAssessment: false, avatarColor: '#f06292', initials: 'RH' },
    { id: uuidv4(), name: 'Curtis Baumbach',     stage: 'Applying Period', applicationDate: '2023-10-29', overallScore: 3,   isReferred: true,  hasAssessment: false, avatarColor: '#4caf50', initials: 'CB' },
    { id: uuidv4(), name: 'Jaime Anderson',      stage: 'Applying Period', applicationDate: '2023-10-29', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#9c7c6e', initials: 'JA' },
    { id: uuidv4(), name: 'Kristi Sipes',        stage: 'Screening',       applicationDate: '2023-10-20', overallScore: 3.5, isReferred: false, hasAssessment: false, avatarColor: '#b39ddb', initials: 'KS' },
    { id: uuidv4(), name: 'Randy Dibbert',       stage: 'Screening',       applicationDate: '2023-10-18', overallScore: 3.5, isReferred: false, hasAssessment: false, avatarColor: '#80cbc4', initials: 'RD' },
    { id: uuidv4(), name: 'Jane Anderson',       stage: 'Screening',       applicationDate: '2023-10-18', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#ffb74d', initials: 'JA' },
    { id: uuidv4(), name: 'Shelia Doyle',        stage: 'Screening',       applicationDate: '2023-10-13', overallScore: 4.5, isReferred: true,  hasAssessment: false, avatarColor: '#64b5f6', initials: 'SD' },
    { id: uuidv4(), name: 'Cassandra Hartmann',  stage: 'Screening',       applicationDate: '2023-10-18', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#a5d6a7', initials: 'CH' },
    { id: uuidv4(), name: 'Cameron Dickens',     stage: 'Interview',       applicationDate: '2023-09-03', overallScore: 4,   isReferred: false, hasAssessment: false, avatarColor: '#ef9a9a', initials: 'CD' },
    { id: uuidv4(), name: 'Merle Vandervort',    stage: 'Interview',       applicationDate: '2023-09-09', overallScore: 4,   isReferred: false, hasAssessment: false, avatarColor: '#b0bec5', initials: 'MV' },
    { id: uuidv4(), name: 'Jasmine Wiza',        stage: 'Interview',       applicationDate: '2023-09-10', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#ce93d8', initials: 'JW' },
    { id: uuidv4(), name: 'Lola Kirlin',         stage: 'Test',            applicationDate: '2023-09-03', overallScore: 4.5, isReferred: true,  hasAssessment: false, avatarColor: '#ffcc80', initials: 'LK' },
    { id: uuidv4(), name: 'Virgil Larkin',       stage: 'Test',            applicationDate: '2023-09-03', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#80deea', initials: 'VL' },
];

module.exports = { candidates, STAGES };