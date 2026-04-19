import React, { useState } from 'react';
import styles from '../styles/JobHeader.module.css';

const tabs = [
    { label: 'Candidates', icon: '👤' },
    { label: 'Job Info', icon: '📋' },
    { label: 'Calendar', icon: '📅' },
    { label: 'Score Card', icon: '⭐' },
    { label: 'Activity', icon: '📈' },
    { label: 'Application Form', icon: '📝' },
    { label: 'Automation', icon: '⚙️', badge: 5 },
];

const JobHeader = () => {
    const [activeTab, setActiveTab] = useState('Candidates');

    return (
        <div className={styles.jobHeader}>
            <div className={styles.jobHeader__top}>
                <button className={styles.jobHeader__back}>←</button>
                <h1 className={styles.jobHeader__title}>Research and Development Officer</h1>
                <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>⌄</span>

                <div className={styles.jobHeader__pagination}>
                    <button className={styles['jobHeader__page-btn']}>‹</button>
                    <span>1 of 8</span>
                    <button className={styles['jobHeader__page-btn']}>›</button>
                </div>

                <button style={{ padding: '7px 14px', borderRadius: 'var(--radius-md)', background: 'var(--accent-emerald)', color: '#fff', fontSize: '13px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                    ↗ Share &amp; Promote
                </button>
            </div>

            <div className={styles.jobHeader__meta}>
        <span className={styles.jobHeader__status}>
          <span className={styles['jobHeader__status-dot']} />
          Open
        </span>
                <span className={styles['jobHeader__dot']} />
                <span className={styles.jobHeader__meta_item}>🔬 <span>Researcher</span></span>
                <span className={styles['jobHeader__dot']} />
                <span className={styles.jobHeader__meta_item}>🏢 <span>Onsite</span></span>
                <span className={styles['jobHeader__dot']} />
                <span className={styles.jobHeader__meta_item}>Created by <span style={{ color: 'var(--accent-amber)' }}>Bagus Fikri</span></span>
            </div>

            <div className={styles.jobHeader__tabs}>
                {tabs.map(tab => (
                    <button
                        key={tab.label}
                        className={`${styles.jobHeader__tab} ${activeTab === tab.label ? styles.active : ''}`}
                        onClick={() => setActiveTab(tab.label)}
                    >
                        {tab.label}
                        {tab.badge && (
                            <span className={styles['jobHeader__tab-badge']}>{tab.badge}</span>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default JobHeader;