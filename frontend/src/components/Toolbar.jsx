import React from 'react';
import styles from '../styles/Toolbar.module.css';

const Toolbar = ({ search, onSearch, showReferred, onToggleReferred, useLocalData, onAddCandidate }) => {
    return (
        <div className={styles.toolbar}>
            <div className={styles.toolbar__search}>
                <span className={styles['toolbar__search-icon']}>🔍</span>
                <input
                    className={styles['toolbar__search-input']}
                    placeholder="Search candidates..."
                    value={search}
                    onChange={e => onSearch(e.target.value)}
                />
            </div>

            <button className={styles['toolbar__filter-btn']}>
                <span className={styles['toolbar__filter-icon']}>📅</span>
                Date Range
                <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>▾</span>
            </button>

            <button className={styles['toolbar__filter-btn']}>
                <span className={styles['toolbar__filter-icon']}>⭐</span>
                Score Range
                <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>▾</span>
            </button>

            <button
                className={`${styles['toolbar__filter-btn']} ${showReferred ? styles.active : ''}`}
                onClick={onToggleReferred}
            >
                <span className={styles['toolbar__filter-icon']}>🔽</span>
                {showReferred ? 'Referred Only' : 'Advance Filter'}
                <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>▾</span>
            </button>

            <div className={styles.toolbar__right}>
                <div className={styles['toolbar__api-status']}>
                    <span className={`${styles['toolbar__api-dot']} ${useLocalData ? styles.offline : styles.online}`} />
                    {useLocalData ? 'Local data' : 'API connected'}
                </div>

                <button className={styles['toolbar__icon-btn']} title="Refer People">
                    👥 Refer
                </button>

                <button className={styles['toolbar__icon-btn']} title="Settings">⚙️</button>

                <button className={styles['toolbar__view-btn']}>
                    ⊞ Kanban ▾
                </button>

                <button
                    onClick={onAddCandidate}
                    style={{
                        padding: '6px 14px',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--accent-amber)',
                        color: '#000',
                        fontSize: 12,
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        transition: 'var(--transition)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#d97706'}
                    onMouseLeave={e => e.currentTarget.style.background = 'var(--accent-amber)'}
                >
                    + Add Candidate
                </button>
            </div>
        </div>
    );
};

export default Toolbar;