import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import KanbanColumn from './KanbanColumn';
import styles from '../styles/KanbanBoard.module.css';
import { STAGES } from '../data/candidates';

const KanbanBoard = ({ candidates, loading, onView, onMove, onDelete }) => {
    const handleDragEnd = (result) => {
        const { destination, source, draggableId } = result;
        if (!destination) return;
        if (destination.droppableId === source.droppableId && destination.index === source.index) return;
        if (destination.droppableId !== source.droppableId) {
            onMove(draggableId, destination.droppableId);
        }
    };

    if (loading) {
        return (
            <div className={styles.board}>
                <div className={styles.board__loading}>
                    <div className={styles.spinner} />
                    Loading candidates...
                </div>
            </div>
        );
    }

    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <div className={styles.board}>
                {STAGES.map(stage => {
                    const stageCandidates = candidates.filter(c => c.stage === stage);
                    return (
                        <KanbanColumn
                            key={stage}
                            stage={stage}
                            candidates={stageCandidates}
                            onView={onView}
                            onMove={onMove}
                            onDelete={onDelete}
                        />
                    );
                })}
            </div>
        </DragDropContext>
    );
};

export default KanbanBoard;