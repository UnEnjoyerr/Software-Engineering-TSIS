import type { InterestItem } from '../content/translations/types';

interface InterestCardProps {
  item: InterestItem;
  isActive: boolean;
  expandLabel: string;
  onSelect: (id: string) => void;
}

export function InterestCard({
  item,
  isActive,
  expandLabel,
  onSelect,
}: InterestCardProps) {
  return (
    <div className="card interest-card clover-leaf">
      <div>
        <h3 className="interest-title">{item.title}</h3>
        <p className="interest-desc">{item.description}</p>
      </div>

      <div className="interest-card-footer">
        {item.linkAction ? (
          <a href={item.linkAction.href} className="interest-toggle">
            {expandLabel}
          </a>
        ) : (
          <button
            type="button"
            className="interest-toggle"
            aria-expanded={isActive}
            aria-controls="interest-overlay-panel"
            onClick={() => onSelect(item.id)}
          >
            {expandLabel}
          </button>
        )}
      </div>
    </div>
  );
}
