import { FilterType } from '@/types';
import styles from './TodoFilter.module.css';
import clsx from 'clsx';

type TodoFilterProps = {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
};

export default function TodoFilter({ filter, onFilterChange }: TodoFilterProps) {
  const options: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className={styles.filter}>
      {options.map((opt) => (
        <button
          key={opt.value}
          className={clsx(styles.btn, { [styles.active]: filter === opt.value })}
          onClick={() => onFilterChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
