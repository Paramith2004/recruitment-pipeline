import React, { useState } from 'react';
import styles from '../styles/CandidateModal.module.css';
import { STAGES } from '../data/candidates';

const AddCandidateModal = ({ onClose, onAdd }) => {
    const [form, setForm] = useState({
        name: '',
        stage: 'Applying Period',
        applicationDate: new Date().toISOString().split('T')[0],
        overallScore: '',
        isReferred: false,
        hasAssessment: false,
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

    const handleSubmit = async () => {
        if (!form.name.trim()) { setError('Name is required'); return; }
        setError('');
        setLoading(true);
        try {
            await onAdd({
                ...form,
                overallScore: form.overallScore ? parseFloat(form.overallScore) : null,
            });
            onClose();
        } catch (e) {
            setError(e.message || 'Failed to add candidate');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        background: 'var(--bg-input)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        color: 'var(--text-primary)',
        fontSize: 13,
        padding: '8px 12px',
        width: '100%',
        outline: 'none',
        transition: 'all 0.18s',
        fontFamily: 'var(--font-body)',
    };

    const labelStyle = { fontSize: 12, color: 'var(--text-muted)', marginBottom: 4, display: 'block' };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
                <div className={styles.modal__header}>
                    <div className={styles['modal__avatar']} style={{ backgroundColor: '#6366f1', fontSize: 22 }}>+</div>
                    <div className={styles['modal__title-group']}>
                        <div className={styles.modal__name}>Add New Candidate</div>
                        <div className={styles.modal__stage}>Fill in the details below</div>
                    </div>
                    <button className={styles.modal__close} onClick={onClose}>✕</button>
                </div>

                <div className={styles.modal__body}>
                    {error && (
                        <div style={{ padding: '8px 12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 'var(--radius-md)', color: '#f87171', fontSize: 12, marginBottom: 16 }}>
                            {error}
                        </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div>
                            <label style={labelStyle}>Full Name *</label>
                            <input
                                style={inputStyle}
                                value={form.name}
                                onChange={e => set('name', e.target.value)}
                                placeholder="e.g. Jane Smith"
                                onFocus={e => e.target.style.borderColor = 'var(--accent-amber)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'}
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Stage</label>
                            <select
                                className={styles['modal__stage-select']}
                                value={form.stage}
                                onChange={e => set('stage', e.target.value)}
                            >
                                {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>

                        <div>
                            <label style={labelStyle}>Application Date</label>
                            <input
                                type="date"
                                style={{ ...inputStyle, colorScheme: 'dark' }}
                                value={form.applicationDate}
                                onChange={e => set('applicationDate', e.target.value)}
                                onFocus={e => e.target.style.borderColor = 'var(--accent-amber)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'}
                            />
                        </div>

                        <div>
                            <label style={labelStyle}>Overall Score (1–5)</label>
                            <input
                                type="number"
                                min="1" max="5" step="0.5"
                                style={inputStyle}
                                value={form.overallScore}
                                onChange={e => set('overallScore', e.target.value)}
                                placeholder="e.g. 3.5"
                                onFocus={e => e.target.style.borderColor = 'var(--accent-amber)'}
                                onBlur={e => e.target.style.borderColor = 'var(--border)'}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: 20 }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: 'var(--text-secondary)' }}>
                                <input
                                    type="checkbox"
                                    checked={form.isReferred}
                                    onChange={e => set('isReferred', e.target.checked)}
                                    style={{ accentColor: 'var(--accent-blue)', width: 15, height: 15 }}
                                />
                                Referred
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: 'var(--text-secondary)' }}>
                                <input
                                    type="checkbox"
                                    checked={form.hasAssessment}
                                    onChange={e => set('hasAssessment', e.target.checked)}
                                    style={{ accentColor: 'var(--accent-amber)', width: 15, height: 15 }}
                                />
                                Needs Assessment
                            </label>
                        </div>
                    </div>
                </div>

                <div className={styles.modal__actions}>
                    <button className={`${styles.modal__btn} ${styles.secondary}`} onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        className={`${styles.modal__btn} ${styles.primary}`}
                        onClick={handleSubmit}
                        disabled={loading}
                        style={{ opacity: loading ? 0.7 : 1 }}
                    >
                        {loading ? 'Adding...' : '+ Add Candidate'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddCandidateModal;