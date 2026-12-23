import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ENVIRONMENTAL_FACTS } from '../data/environmental.ts';
import { PARK_BUTTS_COLLECTED } from '../data/fieldwork.ts';
import { FootballPitchGraphic } from './FootballPitchGraphic.tsx';
import { calculateFootballPitchEquivalence } from '../lib/calculations.ts';

interface EnvironmentalPageProps {
  onBackToMoney: () => void;
  onGoToFieldWork: () => void;
}

export const EnvironmentalPage: React.FC<EnvironmentalPageProps> = ({ onBackToMoney, onGoToFieldWork }) => {
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const pitchCalc = calculateFootballPitchEquivalence();

  return (
    <div id="cevre-sayfasi">
      <section className="page-hero">
        <div className="container mosaic">
          <div className="tile tile-dark tile-lead span-7">
            <h1 className="page-title">
              Sigara bitiyor. Çevredeki izi <em>kalıyor.</em>
            </h1>
            <p className="page-lead">
              Duman dağılınca bitmiyor. İzmarit toprakta, suda ve canlıların yaşadığı yerde yıllarca kalıyor.
            </p>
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
        </div>
      </section>

      <section className="band" aria-labelledby="scale-title">
        <div className="container">
          <h2 id="scale-title" className="section-title">
            Bir yılda ne kadar izmarit atılıyor?
          </h2>
          <div className="mosaic">
            <div className="tile tile-amber span-5">
              <strong className="tile-number tile-number-large">4,5 trilyon</strong>
              <p>Dünyada her yıl çevreye atılan izmaritin yaklaşık sayısı (DSÖ küresel tahmini, 2022).</p>
            </div>
            <div className="tile tile-lime span-7">
              <strong className="tile-number tile-number-large">101 bin</strong>
              <p>
                Bu izmaritler yan yana dizilse yaklaşık bu kadar futbol sahasını kaplardı. Ölçülmüş alan
                değil, ölçek hesabıdır.
              </p>
            </div>
            <div className="tile span-12">
              <FootballPitchGraphic />
              <div className="disclosure">
                <button
                  type="button"
                  id="pitch-calc-toggle"
                  onClick={() => setIsCalcOpen(!isCalcOpen)}
                  aria-expanded={isCalcOpen}
                  aria-controls="pitch-calc-details"
                >
                  <span>Hesabı gör</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </button>
                {isCalcOpen && (
                  <ol id="pitch-calc-details" className="calc-steps">
                    <li>Bir izmaritin kapladığı alan: 0,02 m × 0,008 m = 0,00016 m².</li>
                    <li>
                      4,5 trilyon izmaritin alanı: 4,5 × 10¹² × 0,00016 m² ={' '}
                      {pitchCalc.totalButtAreaM2.toLocaleString('tr-TR')} m² (720 km²).
                    </li>
                    <li>
                      Standart futbol sahası: 105 m × 68 m = {pitchCalc.pitchAreaM2.toLocaleString('tr-TR')} m².
                    </li>
                    <li>
                      720.000.000 / 7.140 ≈ 100.840, yani yaklaşık <strong>101 bin futbol sahası</strong>.
                    </li>
                  </ol>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="facts-title">
        <div className="container panel panel-dark">
          <h2 id="facts-title" className="section-title">
            Küçük bir atık, <em>uzun süren</em> bir iz
          </h2>
          <div className="facts-grid">
            <figure className="facts-photo">
              <img
                src="./assets/cigarette_butt_macro.jpg"
                alt="Kumun üzerinde duran, filtre lifleri dağılmış bir izmarit"
                loading="lazy"
              />
            </figure>
            {ENVIRONMENTAL_FACTS.map((fact) => (
              <article key={fact.id} className="fact">
                <p className="fact-topic">{fact.badge}</p>
                <h3 className="num-tabular">{fact.title}</h3>
                <p>{fact.description}</p>
                <p className="fact-detail">{fact.detail}</p>
                <p className="fact-source">Kaynak: {fact.sourceNote}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container panel panel-amber panel-cta">
          <h2 className="section-title">
            Biz de {PARK_BUTTS_COLLECTED.toLocaleString('tr-TR')} izmarit topladık
          </h2>
          <div className="button-row">
            <button type="button" id="btn-goto-fieldwork" className="btn btn-dark" onClick={onGoToFieldWork}>
              Biz ne yaptık, gör
            </button>
            <button type="button" id="btn-return-money" className="btn btn-outline" onClick={onBackToMoney}>
              Para karşılıklarına dön
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
