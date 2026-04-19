export const STAGES = ['Applying Period', 'Screening', 'Interview', 'Test'];

export const seedCandidates = [
    { id: '1',  name: 'Marlon Reynolds',   stage: 'Applying Period', applicationDate: '2023-10-29', overallScore: 3.5, isReferred: true,  hasAssessment: false, avatarColor: '#e8a87c', initials: 'MR' },
    { id: '2',  name: 'Regina Hane',        stage: 'Applying Period', applicationDate: '2023-10-29', overallScore: 2,   isReferred: false, hasAssessment: false, avatarColor: '#f06292', initials: 'RH' },
    { id: '3',  name: 'Curtis Baumbach',    stage: 'Applying Period', applicationDate: '2023-10-29', overallScore: 3,   isReferred: true,  hasAssessment: false, avatarColor: '#4caf50', initials: 'CB' },
    { id: '4',  name: 'Jaime Anderson',     stage: 'Applying Period', applicationDate: '2023-10-29', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#9c7c6e', initials: 'JA' },
    { id: '5',  name: 'Kristi Sipes',       stage: 'Screening',       applicationDate: '2023-10-20', overallScore: 3.5, isReferred: false, hasAssessment: false, avatarColor: '#b39ddb', initials: 'KS' },
    { id: '6',  name: 'Randy Dibbert',      stage: 'Screening',       applicationDate: '2023-10-18', overallScore: 3.5, isReferred: false, hasAssessment: false, avatarColor: '#80cbc4', initials: 'RD' },
    { id: '7',  name: 'Jane Anderson',      stage: 'Screening',       applicationDate: '2023-10-18', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#ffb74d', initials: 'JA' },
    { id: '8',  name: 'Shelia Doyle',       stage: 'Screening',       applicationDate: '2023-10-13', overallScore: 4.5, isReferred: true,  hasAssessment: false, avatarColor: '#64b5f6', initials: 'SD' },
    { id: '9',  name: 'Cassandra Hartmann', stage: 'Screening',       applicationDate: '2023-10-18', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#a5d6a7', initials: 'CH' },
    { id: '10', name: 'Cameron Dickens',    stage: 'Interview',       applicationDate: '2023-09-03', overallScore: 4,   isReferred: false, hasAssessment: false, avatarColor: '#ef9a9a', initials: 'CD' },
    { id: '11', name: 'Merle Vandervort',   stage: 'Interview',       applicationDate: '2023-09-09', overallScore: 4,   isReferred: false, hasAssessment: false, avatarColor: '#b0bec5', initials: 'MV' },
    { id: '12', name: 'Jasmine Wiza',       stage: 'Interview',       applicationDate: '2023-09-10', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#ce93d8', initials: 'JW' },
    { id: '13', name: 'Lola Kirlin',        stage: 'Test',            applicationDate: '2023-09-03', overallScore: 4.5, isReferred: true,  hasAssessment: false, avatarColor: '#ffcc80', initials: 'LK' },
    { id: '14', name: 'Virgil Larkin',      stage: 'Test',            applicationDate: '2023-09-03', overallScore: null,isReferred: false, hasAssessment: true,  avatarColor: '#80deea', initials: 'VL' },
];