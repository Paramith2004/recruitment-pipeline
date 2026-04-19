import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { seedCandidates } from '../data/candidates';

export const useCandidates = () => {
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [useLocalData, setUseLocalData] = useState(false);

    const fetchCandidates = useCallback(async () => {
        try {
            setLoading(true);
            const res = await api.getCandidates();
            setCandidates(res.data);
            setUseLocalData(false);
        } catch {
            setCandidates(seedCandidates);
            setUseLocalData(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchCandidates(); }, [fetchCandidates]);

    const addCandidate = useCallback(async (candidateData) => {
        if (useLocalData) {
            const newCand = {
                ...candidateData,
                id: String(Date.now()),
                initials: candidateData.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
                avatarColor: '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
                applicationDate: candidateData.applicationDate || new Date().toISOString().split('T')[0],
            };
            setCandidates(prev => [...prev, newCand]);
            return newCand;
        }
        const res = await api.createCandidate(candidateData);
        setCandidates(prev => [...prev, res.data]);
        return res.data;
    }, [useLocalData]);

    const updateCandidate = useCallback(async (id, data) => {
        if (useLocalData) {
            setCandidates(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
            return;
        }
        const res = await api.updateCandidate(id, data);
        setCandidates(prev => prev.map(c => c.id === id ? res.data : c));
    }, [useLocalData]);

    const moveCandidate = useCallback(async (id, newStage) => {
        setCandidates(prev => prev.map(c => c.id === id ? { ...c, stage: newStage } : c));
        if (!useLocalData) {
            try { await api.updateStage(id, newStage); }
            catch { fetchCandidates(); }
        }
    }, [useLocalData, fetchCandidates]);

    const deleteCandidate = useCallback(async (id) => {
        setCandidates(prev => prev.filter(c => c.id !== id));
        if (!useLocalData) {
            try { await api.deleteCandidate(id); }
            catch { fetchCandidates(); }
        }
    }, [useLocalData, fetchCandidates]);

    return { candidates, loading, useLocalData, addCandidate, updateCandidate, moveCandidate, deleteCandidate, refetch: fetchCandidates };
};