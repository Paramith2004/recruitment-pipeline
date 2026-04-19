import React, { useState } from 'react';
import styles from '../styles/CandidateModal.module.css';
import { STAGES } from '../data/candidates';

const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')} ${d.toLocaleString('en', { month: 'long' })}, ${d.getFullYear()}`;
};

const StarPicker = ({ value, onChange }) => {
    const [hovered, setHovered] = useState(null);
    const display = hovered ?? value ?? 0;
    return (
        <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
            {[1, 2, 3, 4, 5].map(n => (
                <span
                    key={n}
                    onMouseEnter={() => setHovered(n)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => onChange(n === value ? null : n)}
                    style={{ fontSize: 22, cursor: 'pointer', color: display >= n ? 'var(--accent-amber)' : 'var(--text-muted)', transition: 'all 0.1s' }}
                >
          ★
        </span>
            ))}
            {value && <span style={{ fontSize: 12, color: 'var(--text-muted)', alignSelf: 'center', marginLeft: 4 }}>{value} / 5</span>}
        </div>
    );
};

const CandidateModal = ({ candidate, onClose, onMove, onDelete, onUpdate }) => {
    const [editing, setEditing] = useState(false);
    const [stage, setStage] = useState(candidate.stage);
    const [score, setScore] = useState(candidate.overallScore);

    const handleSave = () => {
        if (stage !== candidate.stage) onMove(candidate.id, stage);
        if (score !== candidate.overallScore) onUpdate(candidate.id, { overallScore: score });
        setEditing(false);
        onClose();
    };

    const handleDelete = () => {
        if (window.confirm(`Remove ${candidate.name} from the pipeline?`)) {
            onDelete(candidate.id);
            onClose();
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <div className={styles.modal__header}>
                    <div className={styles.modal__avatar} style={{ backgroundColor: candidate.avatarColor }}>
                        {candidate.initials}
                    </div>
                    <div className={styles['modal__title-group']}>
                        <div className={styles.modal__name}>{candidate.name}</div>
                        <div className={styles.modal__stage}>
                            Current Stage: <strong style={{ color: 'var(--text-secondary)' }}>{candidate.stage}</strong>
                        </div>
                    </div>
                    <button className={styles.modal__close} onClick={onClose}>✕</button>
                </div>

                <div className={styles.modal__body}>
                    <div className={styles.modal__section}>
                        <div className={styles['modal__section-title']}>Application Info</div>
                        <div className={styles.modal__field}>
                            <span className={styles['modal__field-label']}>Applied On</span>
                            <span className={styles['modal__field-value']}>{formatDate(candidate.applicationDate)}</span>
                        </div>
                        <div className={styles.modal__field}>
                            <span className={styles['modal__field-label']}>Overall Score</span>
                            <span className={styles['modal__field-value']}>
                {candidate.overallScore ? `★ ${candidate.overallScore}` : '—'}
              </span>
                        </div>
                        <div className={styles.modal__field}>
                            <span className={styles['modal__field-label']}>Tags</span>
                            <div className={styles.modal__tags}>
                                {candidate.isReferred && (
                                    <span className={`${styles.modal__tag} ${styles.referred}`}>↪ Referred</span>
                                )}
                                {candidate.hasAssessment && (
                                    <span className={`${styles.modal__tag} ${styles.assessment}`}>⬜ Needs Assessment</span>
                                )}
                                {!candidate.isReferred && !candidate.hasAssessment && (
                                    <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>—</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {editing && (
                        <div className={styles.modal__section}>
                            <div className={styles['modal__section-title']}>Edit Details</div>
                            <div style={{ marginBottom: 12 }}>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Move to Stage</div>
                                <select
                                    className={styles['modal__stage-select']}
                                    value={stage}
                                    onChange={e => setStage(e.target.value)}
                                >
                                    {STAGES.map(s => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Overall Score</div>
                                <StarPicker value={score} onChange={setScore} />
                            </div>
                        </div>
                    )}
                </div>

                <div className={styles.modal__actions}>
                    {editing ? (
                        <>
                            <button className={`${styles.modal__btn} ${styles.secondary}`} onClick={() => setEditing(false)}>
                                Cancel
                            </button>
                            <button className={`${styles.modal__btn} ${styles.primary}`} onClick={handleSave}>
                                Save Changes
                            </button>
                        </>
                    ) : (
                        <>
                            <button className={`${styles.modal__btn} ${styles.danger}`} onClick={handleDelete}>
                                🗑 Delete
                            </button>
                            <button className={`${styles.modal__btn} ${styles.secondary}`} onClick={() => setEditing(true)}>
                                ✏️ Edit
                            </button>
                            <button className={`${styles.modal__btn} ${styles.primary}`} onClick={onClose}>
                                Close
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CandidateModal;