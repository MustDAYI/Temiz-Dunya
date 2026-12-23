import React from 'react';
import { PageTab } from './Header.tsx';
import { PersonalCalculator } from './PersonalCalculator.tsx';
import { ProjectCard } from './ProjectCard.tsx';
import {
  CalculationPeriod,
  formatCurrencyFull,
  getNationalRevenueForPeriod,
} from '../lib/calculations.ts';
import { PARK_BUTTS_COLLECTED } from '../data/fieldwork.ts';
import { PROJECTS_DATA } from '../data/projects.ts';

interface MoneyPageProps {
  selectedPeriod: CalculationPeriod;
  onPeriodChange: (period: CalculationPeriod) => void;
  onSelectTab: (tab: PageTab) => void;
}

const PERIODS: { id: CalculationPeriod; label: string; adjective: string }[] = [
  { id: '1day', label: '1 gün', adjective: 'günlük' },
  { id: '7days', label: '1 hafta', adjective: 'haftalık' },
  { id: '30days', label: '30 gün', adjective: '30 günlük' },
];

export const MoneyPage: React.FC<MoneyPageProps> = ({ selectedPeriod, onPeriodChange, onSelectTab }) => {
  const revenue = getNationalRevenueForPeriod(selectedPeriod);
  const adjective = PERIODS.find((period) => period.id === selectedPeriod)?.adjective;

  return (
    <div id="para-sayfasi">
      <section className="page-hero">
        <div className="container mosaic">
          <div className="tile tile-dark tile-lead span-7">
            <h1 className="page-title">
              Bir paket sigaranın <em>görünmeyen</em> maliyeti
            </h1>
            <p className="page-lead">
              Dumana giden para temiz suya, enerjiye ve sağlığa dönüşebilirdi. Karşılığını burada gör.
            </p>
            <div className="button-row">
              <a className="btn btn-primary" href="#hesap">
                Kendi hesabını yap
              </a>
              <button type="button" className="btn btn-outline" onClick={() => onSelectTab('biz')}>
                Biz ne yaptık
              </button>
            </div>
          </div>
          <figure className="photo photo-tile photo-bottles span-5">
            <img
              src="./assets/saha_siseler.jpg"
              width={614}
              height={690}
              alt="Hasanağa Parkı’nda bir bankın üzerinde izmarit dolu üç şişe, arkada yere dizilmiş diğer şişeler"
            />
            <figcaption>Hasanağa Parkı’nda doldurduğumuz şişeler.</figcaption>
          </figure>
          <div className="tile tile-lime span-8">
            <div className="segmented" role="group" aria-label="Zaman dilimi">
              {PERIODS.map((period) => (
                <button
                  key={period.id}
                  type="button"
                  id={`tab-${period.id}`}
                  aria-pressed={selectedPeriod === period.id}
                  onClick={() => onPeriodChange(period.id)}
                >
                  {period.label}
                </button>
              ))}
            </div>
            <div>
              <strong className="amount num-tabular">{formatCurrencyFull(revenue)}</strong>
              <p>Sigara iç satış hasılatından hesaplanan {adjective} ortalama.</p>
            </div>
          </div>
          <button type="button" className="tile tile-amber tile-button span-4" onClick={() => onSelectTab('biz')}>
            <strong className="tile-number">{PARK_BUTTS_COLLECTED.toLocaleString('tr-TR')}</strong>
            <span>
              izmariti bu yıl Hasanağa Parkı’ndan bir günde topladık. <u>Ne yaptığımızı gör</u>
            </span>
          </button>
        </div>
      </section>

      <section className="band" aria-labelledby="projects-heading">
        <div className="container">
          <h2 id="projects-heading" className="section-title">
            Aynı para, başka karşılıklar
          </h2>
          <p className="section-sub">
            Seçtiğin süredeki hasılatın, açıklanmış kamu yatırımlarıyla karşılaştırması. Bir ölçek
            kıyaslamasıdır, yatırım önerisi değildir.
          </p>
          <div className="projects-grid">
            {PROJECTS_DATA.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                nationalRevenue={revenue}
                selectedPeriod={selectedPeriod}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="hesap">
        <div className="container">
          <PersonalCalculator />
        </div>
      </section>

      <section className="band">
        <div className="container panel panel-dark panel-cta">
          <h2 className="section-title">
            İzmarit yere düşünce <em>ne oluyor?</em>
          </h2>
          <button type="button" id="btn-goto-environment" className="btn btn-primary" onClick={() => onSelectTab('cevre')}>
            Çevredeki izi gör
          </button>
        </div>
      </section>
    </div>
  );
};
