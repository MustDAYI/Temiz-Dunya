import React from 'react';

export type PageTab = 'cevre' | 'para' | 'biz';

interface HeaderProps {
  activeTab: PageTab;
  onSelectTab: (tab: PageTab) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <button
            type="button"
            className="brand-title"
            onClick={() => onSelectTab('cevre')}
            aria-label="İzmarit Kirliliği, ana sayfa"
          >
            İzmarit Kirliliği
          </button>

          <nav className="header-nav" aria-label="Ana Menü">
            <button
              type="button"
              id="nav-tab-cevre"
              className={`nav-link-btn ${activeTab === 'cevre' ? 'is-active' : ''}`}
              onClick={() => onSelectTab('cevre')}
              aria-current={activeTab === 'cevre' ? 'page' : undefined}
            >
              <span>Çevre</span>
            </button>
            <button
              type="button"
              id="nav-tab-para"
              className={`nav-link-btn ${activeTab === 'para' ? 'is-active' : ''}`}
              onClick={() => onSelectTab('para')}
              aria-current={activeTab === 'para' ? 'page' : undefined}
            >
              <span>Para</span>
            </button>
            <button
              type="button"
              id="nav-tab-biz"
              className={`nav-link-btn ${activeTab === 'biz' ? 'is-active' : ''}`}
              onClick={() => onSelectTab('biz')}
              aria-current={activeTab === 'biz' ? 'page' : undefined}
            >
              <span>Biz ne yaptık</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
