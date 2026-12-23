import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ButtField } from './ButtField.tsx';
import { calculateWaterPotential } from '../lib/calculations.ts';
import {
  CAMPUS_BUTTS_COLLECTED,
  LITTER_REASONS,
  PARK_BUTTS_COLLECTED,
  POSTERS,
  REACTIONS,
  REACTION_LABELS,
  RECOMMENDATIONS,
  SURVEY,
  SurveyBar,
  WANTED_SOLUTIONS,
} from '../data/fieldwork.ts';

interface FieldWorkPageProps {
  onGoToEnvironment: () => void;
}

const formatCount = (value: number) => value.toLocaleString('tr-TR');

const SurveyBars: React.FC<{ title: string; bars: SurveyBar[] }> = ({ title, bars }) => (
  <figure className="survey-figure">
    <figcaption className="survey-question">{title}</figcaption>
    <ul className="survey-bars">
      {bars.map((bar) => (
        <li key={bar.label}>
          <span className="survey-bar-label">{bar.label}</span>
          <span className="survey-bar-row">
            <span className="survey-bar" style={{ width: `${bar.percent}%` }} aria-hidden="true" />
            <span className="survey-bar-value num-tabular">%{bar.percent}</span>
          </span>
        </li>
      ))}
    </ul>
  </figure>
);

export const FieldWorkPage: React.FC<FieldWorkPageProps> = ({ onGoToEnvironment }) => {
  const water = calculateWaterPotential(PARK_BUTTS_COLLECTED);
  const millionLitres = (water.litres / 1_000_000).toLocaleString('tr-TR', {
    maximumFractionDigits: 1,
  });

  return (
    <div className="fieldwork-page" id="biz-ne-yaptik-sayfasi">
      <section className="fw-section fw-intro">
        <div className="container fw-intro-grid">
          <div>
            <h1 className="fw-title">Bir günde {formatCount(PARK_BUTTS_COLLECTED)} izmarit topladık</h1>
            <p className="fw-lead">
              Dokuz Eylül Üniversitesi İİBF Gönüllülük Çalışmaları Dersi öğrencileri olarak 26 Kasım
              2026’da Buca Hasanağa Parkı’ndaydık. İzmaritleri tek tek topladık, saydık ve şişelere
              doldurduk.
            </p>
          </div>
          <figure className="fw-photo fw-photo-main">
            <img
              src="./assets/saha_atma_yazisi.jpg"
              width={1033}
              height={574}
              alt="Hasanağa Parkı’nda izmarit dolu pet şişelerle yere yazılmış ATMA! yazısı"
            />
            <figcaption>O şişelerle parkın zeminine yazdığımız yazı.</figcaption>
          </figure>
        </div>
      </section>

      <section className="fw-dark" aria-labelledby="fw-dots-title">
        <div className="container">
          <h2 id="fw-dots-title" className="fw-heading">
            Her nokta bir izmarit
          </h2>
          <p className="fw-text">
            Aşağıda tam {formatCount(PARK_BUTTS_COLLECTED)} nokta var. Hepsi tek bir parktan, tek bir
            günde çıktı.
          </p>
          <ButtField count={PARK_BUTTS_COLLECTED} />
          <p className="fw-water">
            Bu kadar izmarit, yaklaşık {millionLitres} milyon litre suyu kirletebilir. Bu, yaklaşık{' '}
            {Math.round(water.olympicPools)} olimpik yüzme havuzu demek.
          </p>
          <p className="fw-note">
            Ölçülmüş bir kirlilik değil, ölçek hesabıdır. Bir izmaritten çıkan nikotinin 1.000 litre
            suyu zararsız kabul edilen düzeyin üzerine çıkarabildiğini gösteren laboratuvar
            çalışmasına dayanır (Green ve ark., 2014). Havuz 50 × 25 × 2 m, yani 2,5 milyon litre
            alınmıştır.
          </p>
        </div>
      </section>

      <section className="fw-section" aria-labelledby="fw-campus-title">
        <div className="container fw-campus-grid">
          <div>
            <h2 id="fw-campus-title" className="fw-heading">
              Geçen yıl kampüsten {formatCount(CAMPUS_BUTTS_COLLECTED)} izmarit çıktı
            </h2>
            <p className="fw-text">
              11 Kasım 2025’te dersi alan arkadaşlarımız aynı çalışmayı İİBF Kampüsü’nde yaptı. Zeytin
              ağaçlarının altından, derslik önlerinden ve oturma alanlarından topladılar.
            </p>
            <p className="fw-text">
              İki günde iki alandan toplam{' '}
              <strong>{formatCount(PARK_BUTTS_COLLECTED + CAMPUS_BUTTS_COLLECTED)}</strong> izmarit
              doğadan alındı.
            </p>
          </div>
          <figure className="fw-photo">
            <img
              src="./assets/kampus_zeytin_alti.jpg"
              width={610}
              height={568}
              loading="lazy"
              alt="Kampüste zeytin ağacının altındaki toprağa saçılmış izmaritler"
            />
            <figcaption>Kampüste bir zeytin ağacının altı.</figcaption>
          </figure>
          <figure className="fw-photo">
            <img
              src="./assets/kampus_siseler.jpg"
              width={634}
              height={912}
              loading="lazy"
              alt="Kaldırıma üç sıra halinde dizilmiş, izmarit dolu onlarca pet şişe"
            />
            <figcaption>Kampüsten toplananlar.</figcaption>
          </figure>
        </div>
      </section>

      <section className="fw-section fw-survey" aria-labelledby="fw-survey-title">
        <div className="container">
          <h2 id="fw-survey-title" className="fw-heading">
            {SURVEY.participants} kişiye sorduk: yarısı rahatsız ama karışmıyor
          </h2>
          <p className="fw-text">
            Sigara içen {SURVEY.smokers} katılımcının {SURVEY.smokersWhoLitter}’sı izmaritini yere
            attığını söyledi. Yere atılmasından rahatsız olanlar ise çoğunlukta: her on kişiden sekizi.
          </p>

          <figure className="survey-figure">
            <figcaption className="survey-question">
              Yere izmarit atan birini görünce rahatsız oluyor musunuz?
            </figcaption>
            <ul className="survey-legend" aria-hidden="true">
              {REACTION_LABELS.map((label, i) => (
                <li key={label}>
                  <span className={`survey-swatch reaction-${i}`} />
                  {label}
                </li>
              ))}
            </ul>
            <ul className="survey-stacks">
              {REACTIONS.map((row) => (
                <li key={row.group}>
                  <span className="survey-bar-label">
                    {row.group} ({row.count} kişi)
                  </span>
                  <span className="survey-stack">
                    {row.percents.map((percent, i) => (
                      <span
                        key={REACTION_LABELS[i]}
                        className="survey-segment"
                        style={{ flexGrow: percent }}
                        title={`${REACTION_LABELS[i]}: %${percent}`}
                      >
                        <span className={`survey-segment-fill reaction-${i}`} aria-hidden="true" />
                        <span className="sr-only">{REACTION_LABELS[i]}: </span>
                        <span className="num-tabular">%{percent}</span>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </figure>

          <div className="survey-pair">
            <div>
              <SurveyBars title="İnsanlar izmaritleri neden yere atıyor?" bars={LITTER_REASONS} />
              <p className="survey-insight">
                İzmaritini yere atanların %74’ü küllük olmadığını söylüyor. Sigara içmeyenlerin %70’i
                ise bunu umursamazlığa bağlıyor.
              </p>
            </div>
            <div>
              <SurveyBars title="Önlemek için ne yapılmalı?" bars={WANTED_SOLUTIONS} />
              <p className="survey-insight">
                Katılımcıların %42,5’i izmaritin doğada 5 yıl veya daha kısa sürede yok olduğunu
                sanıyor.
              </p>
            </div>
          </div>

          <p className="fw-note">
            Çevrimiçi anket, 1–10 Aralık 2026, gönüllü katılım. Bu yüzden sonuçlar parkı kullanan
            herkesi temsil etmeyebilir. “Neden” ve “ne yapılmalı” sorularında birden fazla seçenek
            işaretlenebildi. “Neden” sorusunun en sık beş yanıtı gösteriliyor.
          </p>
        </div>
      </section>

      <section className="fw-section" aria-labelledby="fw-posters-title">
        <div className="container">
          <h2 id="fw-posters-title" className="fw-heading">
            Afiş hazırladık ve sergiledik
          </h2>
          <ul className="poster-row">
            {POSTERS.map((poster) => (
              <li key={poster.src}>
                <a href={poster.src} target="_blank" rel="noopener noreferrer">
                  <img src={poster.src} alt={poster.alt} loading="lazy" />
                  <span>{poster.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fw-section fw-advice" aria-labelledby="fw-advice-title">
        <div className="container fw-advice-grid">
          <figure className="fw-photo">
            <img
              src="./assets/saha_siseler.jpg"
              width={614}
              height={690}
              loading="lazy"
              alt="Parkta bir bankın üzerinde izmarit dolu üç şişe, arkada yere dizilmiş diğer şişeler"
            />
          </figure>
          <div>
            <h2 id="fw-advice-title" className="fw-heading">
              Sahada gördüklerimizden önerilerimiz
            </h2>
            <ul className="advice-list">
              {RECOMMENDATIONS.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
            <button type="button" className="btn-secondary-action" onClick={onGoToEnvironment}>
              <ArrowLeft size={18} aria-hidden="true" />
              <span>İzmaritin çevredeki izini gör</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
