import styles from './MegaMenu.module.css';

export default function MegaMenu({ groups, open }) {
  if (!open) return null;

  return (
    <div className={styles.panel} role="region">
      <div className={styles.grid}>
        {groups.map((group) => (
          <div key={group.title} className={styles.group}>
            <h4 className={styles.title}>{group.title}</h4>
            <ul>
              {group.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
