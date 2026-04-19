const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const handleResponse = async (res) => {
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'API error');
    return data;
};

export const api = {
    getCandidates: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return fetch(`${BASE_URL}/candidates${query ? `?${query}` : ''}`).then(handleResponse);
    },
    getCandidateById: (id) => fetch(`${BASE_URL}/candidates/${id}`).then(handleResponse),
    createCandidate: (data) => fetch(`${BASE_URL}/candidates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then(handleResponse),
    updateCandidate: (id, data) => fetch(`${BASE_URL}/candidates/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then(handleResponse),
    updateStage: (id, stage) => fetch(`${BASE_URL}/candidates/${id}/stage`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage }),
    }).then(handleResponse),
    deleteCandidate: (id) => fetch(`${BASE_URL}/candidates/${id}`, { method: 'DELETE' }).then(handleResponse),
    getStages: () => fetch(`${BASE_URL}/stages`).then(handleResponse),
};