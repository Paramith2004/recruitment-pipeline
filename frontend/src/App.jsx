import React, { useState, useMemo } from 'react';
import './styles/global.css';
import Header from './components/Header';
import JobHeader from './components/JobHeader';
import Toolbar from './components/Toolbar';
import KanbanBoard from './components/KanbanBoard';
import CandidateModal from './components/CandidateModal';
import AddCandidateModal from './components/AddCandidateModal';
import { useCandidates } from './hooks/useCandidates';

function App() {
    const {
        candidates,
        loading,
        useLocalData,
        addCandidate,
        updateCandidate,
        moveCandidate,
        deleteCandidate,
    } = useCandidates();

    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [search, setSearch] = useState('');
    const [showReferred, setShowReferred] = useState(false);

    const filtered = useMemo(() => {
        let result = candidates;
        if (search.trim()) {
            const q = search.toLowerCase();
            result = result.filter(c => c.name.toLowerCase().includes(q));
        }
        if (showReferred) {
            result = result.filter(c => c.isReferred);
        }
        return result;
    }, [candidates, search, showReferred]);

    return (
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Header onAddCandidate={() => setShowAddModal(true)} />
            <JobHeader />
            <Toolbar
                search={search}
                onSearch={setSearch}
                showReferred={showReferred}
                onToggleReferred={() => setShowReferred(v => !v)}
                useLocalData={useLocalData}
                onAddCandidate={() => setShowAddModal(true)}
            />
            <KanbanBoard
                candidates={filtered}
                loading={loading}
                onView={setSelectedCandidate}
                onMove={moveCandidate}
                onDelete={deleteCandidate}
            />
            {selectedCandidate && (
                <CandidateModal
                    candidate={selectedCandidate}
                    onClose={() => setSelectedCandidate(null)}
                    onMove={moveCandidate}
                    onDelete={deleteCandidate}
                    onUpdate={updateCandidate}
                />
            )}
            {showAddModal && (
                <AddCandidateModal
                    onClose={() => setShowAddModal(false)}
                    onAdd={addCandidate}
                />
            )}
        </div>
    );
}

export default App;