import { projects, site, typeById, topTypes, weeksOfType } from '../content';
import { formatWeek } from '../format';
import { Link } from '../router';
import { ProjectTag } from '../components/tags';
import { WeekCard } from '../components/WeekCard';

/** Level 1: choose a type, then that type’s weeks in chronological order. */
export function ArchivePage({ typeId }: { typeId: string }) {
  const type = typeById(typeId)!;
  const twins = typeId === 'computational-design' ? import.meta.env.BASE_URL + 'digital-twins/' : null;
  const list = weeksOfType(typeId);
  const weekNumbers = [...new Set(list.map(w => w.week))];
  const visibleProjects = projects.filter(p => list.some(w => w.projects?.includes(p.id)));

  return (
    <div className="page">
      <header className="masthead">
        <div className="masthead-id">
          <span className="mono muted">
            {site.course} · {site.term}
          </span>
          <Link to="/" className="masthead-title">
            {site.title}
          </Link>
          <span className="mono muted">{site.author}</span>
        </div>
        <h1 className="display masthead-word">Design Journal</h1>
      </header>

      <section className="type-picker" aria-label="Journal categories">
        <nav className="type-tiles" aria-label="Types">
          {topTypes.map((t) =>
            t.reserved ? (
              <div key={t.id} className="type-tile is-reserved" aria-disabled="true">
                <span className="type-tile-name">{t.name}</span>
                <span className="mono muted type-tile-blurb">{t.blurb}</span>
              </div>
            ) : (
              <Link
                key={t.id}
                to={`/${t.id}`}
                className="type-tile"
                aria-current={t.id === typeId ? 'page' : undefined}
                style={t.id === typeId ? { background: t.tint } : undefined}
              >
                <span className="type-tile-name">{t.name}</span>
                <span className="mono muted type-tile-blurb">{t.blurb}</span>
              </Link>
            ),
          )}
        </nav>
      </section>

      <div className="archive-body">
        <aside className="archive-side">
          <nav aria-label={`${type.name} weeks`} className="side-weeks">
            <h2 className="side-head">{type.name}</h2>
            {weekNumbers.map(number => (
              <a key={number} href={`#week-${number}`} className="week-row">
                <span className="mono muted">{formatWeek(number)}</span>
              </a>
            ))}
            {twins && <a href={twins} className="week-row"><span className="mono muted">Digital Twins</span></a>}
          </nav>
          {visibleProjects.length > 0 && (
            <section className="side-projects">
              <h2 className="side-head">Project</h2>
              <div className="card-tags">
                {visibleProjects.map((p) => (
                  <ProjectTag key={p.id} id={p.id} />
                ))}
              </div>
            </section>
          )}
        </aside>

        <main>
          <div className="section-head">
            <span className="mono muted">Chronological order</span>
          </div>
          <nav className="week-chips" aria-label="Jump to week">
            {weekNumbers.map(number => (
              <a key={number} href={`#week-${number}`} className="week-chip">{formatWeek(number)}</a>
            ))}
          </nav>
          {list.length === 0 ? (
            <p className="empty">No {type.name} weeks published yet.</p>
          ) : (
            <div className="card-grid">
              {list.map((w) => (
                <WeekCard key={w.path} week={w} id={list.find(x => x.week === w.week) === w ? `week-${w.week}` : undefined} />
              ))}
              {twins && (
                <article className="card">
                  <div className="card-top"><span className="mono muted">Digital Twins · CoLex</span></div>
                  <img className="card-cover" src={twins + 'media/unity-hud-approved.png'} alt="Mammoth on the mountain trail" loading="lazy" />
                  <h3 className="card-title"><a href={twins}>Journals 07–14 · The Last Bag of Acorns</a></h3>
                  <p className="card-summary">Three players control a mammoth in Unity using body movements tracked with MediaPipe.</p>
                  <a className="card-open" href={twins}>Read journals →</a>
                </article>
              )}
            </div>
          )}
          {list.length > 0 && (
            <div className="archive-foot mono muted">
              <span>{list.length + (twins ? 8 : 0)} journal records</span>
              <Link to={`/${type.id}/print`}>{twins ? 'Print journals 01–06' : 'Print all ' + type.short + ' records'} →</Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
