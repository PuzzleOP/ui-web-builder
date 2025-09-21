import { NavLink } from 'react-router-dom';

import { NAV_ITEMS } from '../constants/navigation';

const baseLinkClasses =
  'flex flex-col rounded-md border border-transparent px-3 py-2 text-left transition-colors duration-200 ease-brand';

function Sidebar(): JSX.Element {
  return (
    <aside className="flex h-full w-64 min-w-[16rem] flex-col border-r border-border bg-surface-900/80 p-4 backdrop-blur">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-300">AI Web Builder</p>
        <h1 className="text-lg font-semibold text-neutral-100">Workspace</h1>
      </div>
      <nav className="flex flex-1 flex-col gap-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.key}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              [
                baseLinkClasses,
                isActive
                  ? 'border-brand-subtle bg-brand-subtle text-neutral-100 shadow-panel'
                  : 'text-neutral-300 hover:border-border hover:bg-surface-100/60 hover:text-neutral-50'
              ].join(' ')
            }
          >
            <span className="text-sm font-medium">{item.label}</span>
            <span className="text-xs text-neutral-400">{item.description}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
