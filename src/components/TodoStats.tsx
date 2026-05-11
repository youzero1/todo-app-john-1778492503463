import styles from './TodoStats.module.css';

type TodoStatsProps = {
  activeCount: number;
  completedCount: number;
};

export default function TodoStats({ activeCount, completedCount }: TodoStatsProps) {
  const total = activeCount + completedCount;
  const progress = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className={styles.stats}>
      <div className={styles.counters}>
        <div className={styles.counter}>
          <span className={styles.value}>{activeCount}</span>
          <span className={styles.label}>Remaining</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.counter}>
          <span className={styles.value}>{completedCount}</span>
          <span className={styles.label}>Completed</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.counter}>
          <span className={styles.value}>{total}</span>
          <span className={styles.label}>Total</span>
        </div>
      </div>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className={styles.progressLabel}>{progress}% complete</div>
    </div>
  );
}
