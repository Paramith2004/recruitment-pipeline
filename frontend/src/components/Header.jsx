import React from 'react';
import styles from '../styles/Header.module.css';

const Header = ({ onAddCandidate }) => {
    return (
        <header className={styles.header}>
            <div className={styles.header__logo}>
                <div className={styles['header__logo-icon']}>T</div>
                tiimi
            </div>
            <div className={styles.header__divider} />
            <span className={styles.header__title}>Recruitment</span>

            <nav className={styles.header__nav}>
                <button className={`${styles['header__nav-btn']} ${styles.active}`}>
                    Jobs <span className={styles.header__badge}>8</span>
                </button>
                <button className={styles['header__nav-btn']}>
                    Candidate <span className={`${styles.header__badge} ${styles.blue}`}>551</span>
                </button>
                <button className={styles['header__nav-btn']}>Career Site</button>
            </nav>

            <div className={styles.header__actions}>
                <button className={styles['header__add-btn']} onClick={onAddCandidate} title="Add candidate">
                    +
                </button>
                <button className={styles['header__icon-btn']} title="Search">🔍</button>
                <button className={styles['header__icon-btn']} title="Notifications">🔔</button>
                <div className={styles.header__avatar}>FK</div>
            </div>
        </header>
    );
};

export default Header;