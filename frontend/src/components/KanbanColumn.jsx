import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import CandidateCard from './CandidateCard';
import styles from '../styles/KanbanColumn.module.css';

const BADGE_CLASS = {
    'Applying Period': 'badge-applying',
    'Screening': 'badge-screening',
    'Interview': 'badge-interview',
    'Test': 'badge-test',
};

const KanbanColumn = ({ stage, candidates, onView, onMove, onDelete }) => {
    const badgeClass = BADGE_CLASS[stage] || 'badge-applying';

    return (
        <div className={styles.column}>
            <div className={styles.column__header}>
        <span className={`${styles.column__badge} ${styles[badgeClass]}`}>
          {stage}
        </span>
                <span className={styles.column__count}>{candidates.length}</span>
                <button className={styles.column__detail}>Detail ›</button>
            </div>

            <Droppable droppableId={stage}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`${styles.column__body} ${snapshot.isDraggingOver ? styles['dragging-over'] : ''}`}
                    >
                        {candidates.map((candidate, index) => (
                            <CandidateCard
                                key={candidate.id}
                                candidate={candidate}
                                index={index}
                                onView={onView}
                                onMove={onMove}
                                onDelete={onDelete}
                            />
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
};

export default KanbanColumn;