/**
 * "Biz ne yaptık" sayfasının verileri.
 * Kaynak: DEÜ İİBF Gönüllülük Çalışmaları Dersi, "İzmarit Kirliliği" sunumu (17.12.2026).
 */

export const PARK_BUTTS_COLLECTED = 60_794; // 26 Kasım 2026, Buca Hasanağa Parkı
export const CAMPUS_BUTTS_COLLECTED = 36_105; // 11 Kasım 2025, İİBF Kampüsü

export const SURVEY = {
  participants: 240,
  smokers: 148,
  smokersWhoLitter: 66,
};

export interface SurveyBar {
  label: string;
  percent: number;
}

// Çoklu seçim, tüm katılımcılar
export const LITTER_REASONS: SurveyBar[] = [
  { label: 'Umursamadıkları için', percent: 57 },
  { label: 'Etrafta küllük veya çöp kutusu yok', percent: 46 },
  { label: 'Kutuya yürümek zor geliyor', percent: 38 },
  { label: 'Fırlatma hareketi hoşa gidiyor', percent: 22 },
  { label: 'Küçük olduğu için zararsız sanılıyor', percent: 18 },
];

// Çoklu seçim, tüm katılımcılar
export const WANTED_SOLUTIONS: SurveyBar[] = [
  { label: 'Ceza uygulanmalı', percent: 59 },
  { label: 'Küllük ve çöp kutusu artırılmalı', percent: 57 },
  { label: 'Farkındalık yaratılmalı', percent: 31 },
  { label: 'Sigara belirli alanlarla sınırlanmalı', percent: 31 },
];

export const REACTION_LABELS = [
  'Rahatsız oluyor, bazen uyarıyor',
  'Rahatsız oluyor, karışmıyor',
  'Rahatsız olmuyor',
] as const;

export interface ReactionRow {
  group: string;
  count: number;
  percents: [number, number, number]; // REACTION_LABELS sırasıyla
}

export const REACTIONS: ReactionRow[] = [
  { group: 'Tüm katılımcılar', count: 240, percents: [32, 50, 18] },
  { group: 'İzmaritini yere atanlar', count: 66, percents: [17, 41, 42] },
  { group: 'Sigara içip yere atmayanlar', count: 82, percents: [35, 55, 10] },
  { group: 'Sigara içmeyenler', count: 92, percents: [40, 52, 8] },
];

export const POSTERS = [
  {
    src: './assets/afis_patili_dostlar.jpg',
    alt: 'Afiş: İzmaritini yere atma, patili dostunu koru. Parktaki kediler ve izmarit dolu şişelerle yazılmış "ATMA!" yazısı.',
    title: 'Patili dostunu koru',
  },
  {
    src: './assets/afis_toprak.jpg',
    alt: 'Afiş: Doğayı koru, izmaritini toprağa atma. İzmaritlerin yonca gelişimine etkisini anlatıyor.',
    title: 'Toprağa atma',
  },
  {
    src: './assets/afis_su.jpg',
    alt: 'Afiş: Doğayı koru, izmaritini suya atma. Bir izmaritin 1.000 litre suyu kirletebileceğini anlatıyor.',
    title: 'Suya atma',
  },
];

export const RECOMMENDATIONS = [
  {
    title: 'İzmarite özel küllük koyalım',
    text: 'Oturma alanları ve yürüyüş yollarına. İzmaritini yere atanların %76’sı da bunu istiyor.',
  },
  {
    title: 'Ama yalnızca kutuya güvenmeyelim',
    text: 'Çöp kutularının hemen yanından yüzlerce izmarit topladık. Kutu tek başına yetmiyor.',
  },
  {
    title: 'Yanımızda kapaklı kutu taşıyalım',
    text: 'Çöp kutusu olmayan yerde izmarit kutuda bekler, ilk fırsatta çöpe gider.',
  },
  {
    title: 'Çocuklara anlatalım',
    text: 'Öğrendiklerini evde ebeveynlerine de anlatırlar.',
  },
  {
    title: 'Cezayı görünür kılalım',
    text: 'Tabelalarla duyurulan ve gerçekten uygulanan bir ceza.',
  },
  {
    title: 'Önce ve sonra sayalım',
    text: 'Aynı parkta izmaritleri yeniden sayarak neyin işe yaradığını görelim.',
  },
];
