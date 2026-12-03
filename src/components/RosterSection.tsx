import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface RosterSectionProps {
  compactBorder?: boolean;
}

export function RosterSection({ compactBorder = false }: RosterSectionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      className="section-block"
      style={compactBorder ? { borderTop: '1px solid var(--border)', borderBottom: 0 } : undefined}
    >
      <div className="section-header">
        <div>
          <div className="section-kicker">
            88MilesWest Archive · 200+ Live Productions · 26,000+ Frames
          </div>
          <h2 className="section-title">Selected Artists &amp; Events Covered</h2>
        </div>
        <span className="media-badge">#2 Houston Concert Photographer · NNA Award</span>
      </div>

      <div className="roster-groups">
        {PROFILE.rosterCategories.map((group) => {
          const hasMore = group.more.length > 0;
          const visibleItems =
            hasMore && expanded ? [...group.headliners, ...group.more] : group.headliners;

          return (
            <div key={group.label} className="roster-group-card">
              <div className="roster-group-head">
                <div>
                  <h3 className="skill-group-title" style={{ marginBottom: '0.25rem' }}>
                    {group.label}
                  </h3>
                  <p className="roster-group-sub">{group.summary}</p>
                </div>
                {hasMore && (
                  <button
                    type="button"
                    className="roster-toggle-btn"
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                  >
                    {expanded ? (
                      <>
                        Show Headliners Only <ChevronUp size={14} />
                      </>
                    ) : (
                      <>
                        Show Full Roster (+{group.more.length} more) <ChevronDown size={14} />
                      </>
                    )}
                  </button>
                )}
              </div>

              <ul className="roster-wall">
                {visibleItems.map((artist) => (
                  <li key={artist} className="roster-item">
                    {artist}
                  </li>
                ))}
                {hasMore && !expanded && (
                  <li className="roster-item roster-more">+{group.more.length} More Touring Acts</li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
