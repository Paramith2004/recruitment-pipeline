import React, { useState, useRef, useEffect } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import styles from '../styles/CandidateCard.module.css';
import { STAGES } from '../data/candidates';

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return `Applied at ${String(d.getDate()).padStart(2, '0')} ${d.toLocaleString('en', { month: 'short' })}, ${d.getFullYear()}`;
};

const StarRating = ({ score }) => {
    if (!score) return null;
    return (
        <div className={styles.card__score}>
            <span className={styles['card__score-star']}>★</span>
            <span>{score} Overall</span>
        </div>
    );
};

const CandidateCard = ({ candidate, index, onView, onMove, onDelete }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };
        if (menuOpen) document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [menuOpen]);

    const currentIndex = STAGES.indexOf(candidate.stage);

    return (
        <Draggable draggableId={candidate.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`${styles.card} ${snapshot.isDragging ? styles.dragging : ''}`}
                    onClick={() => !menuOpen && onView(candidate)}
                    style={{ ...provided.draggableProps.style, animationDelay: `${index * 0.04}s` }}
                >
                    <div className={styles.card__top}>
                        <div
                            className={styles.card__avatar}
                            style={{ backgroundColor: candidate.avatarColor }}
                        >
                            {candidate.initials}
                        </div>
                        <div className={styles.card__info}>
                            <div className={styles.card__name}>{candidate.name}</div>
                            <div className={styles.card__date}>{formatDate(candidate.applicationDate)}</div>
                        </div>
                        <button
                            className={styles['card__menu-btn']}
                            onClick={(e) => { e.stopPropagation(); setMenuOpen(v => !v); }}
                        >
                            ···
                        </button>
                    </div>

                    <div className={styles.card__footer}>
                        <StarRating score={candidate.overallScore} />
                        {candidate.isReferred && (
                            <span className={styles.card__referred}>↪ Referred</span>
                        )}
                    </div>

                    {candidate.hasAssessment && (
                        <div className={styles['card__assessment-btn']} onClick={(e) => e.stopPropagation()}>
                            + Add Assessment
                        </div>
                    )}

                    {menuOpen && (
                        <div className={styles['card__context-menu']} ref={menuRef} onClick={e => e.stopPropagation()}>
                            <button className={styles['card__menu-item']} onClick={() => { onView(candidate); setMenuOpen(false); }}>
                                👁 View Details
                            </button>
                            <div className={styles['card__menu-divider']} />
                            {STAGES.filter((_, i) => i !== currentIndex).map(stage => (
                                <button
                                    key={stage}
                                    className={styles['card__menu-item']}
                                    onClick={() => { onMove(candidate.id, stage); setMenuOpen(false); }}
                                >
                                    → Move to {stage}
                                </button>
                            ))}
                            <div className={styles['card__menu-divider']} />
                            <button
                                className={`${styles['card__menu-item']} ${styles.danger}`}
                                onClick={() => { onDelete(candidate.id); setMenuOpen(false); }}
                            >
                                🗑 Delete
                            </button>
                        </div>
                    )}
                </div>
            )}
        </Draggable>
    );
};

export default CandidateCard;