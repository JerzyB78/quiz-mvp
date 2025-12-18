import { Question } from '../types';

export const questions: Question[] = [
  {
    id: '1',
    text: 'Jakie jest główne podejście w High-Ticket Consultative Selling?',
    answers: [
      { id: '1a', text: 'Szybka sprzedaż produktu po najniższej cenie', points: 1 },
      { id: '1b', text: 'Budowanie długotrwałych relacji i rozwiązywanie problemów klienta', points: 4 },
      { id: '1c', text: 'Agresywne techniki sprzedażowe i presja czasowa', points: 1 },
      { id: '1d', text: 'Sprzedaż masowa bez personalizacji', points: 1 },
    ],
  },
  {
    id: '2',
    text: 'Która umiejętność jest najważniejsza w consultative selling?',
    answers: [
      { id: '2a', text: 'Umiejętność szybkiego mówienia', points: 1 },
      { id: '2b', text: 'Aktywne słuchanie i zadawanie pytań odkrywczych', points: 4 },
      { id: '2c', text: 'Znajomość wszystkich produktów na pamięć', points: 2 },
      { id: '2d', text: 'Umiejętność negocjacji cen', points: 2 },
    ],
  },
  {
    id: '3',
    text: 'Jak powinieneś reagować na obiekcje klienta dotyczące wysokiej ceny?',
    answers: [
      { id: '3a', text: 'Natychmiast obniżyć cenę', points: 1 },
      { id: '3b', text: 'Zrozumieć przyczynę obiekcji i pokazać wartość oraz ROI', points: 4 },
      { id: '3c', text: 'Zignorować obiekcję i kontynuować prezentację', points: 1 },
      { id: '3d', text: 'Przeprosić i zakończyć rozmowę', points: 1 },
    ],
  },
  {
    id: '4',
    text: 'Idealny proces consultative selling składa się z:',
    answers: [
      { id: '4a', text: 'Prezentacja → Zamknięcie → Sprzedaż', points: 2 },
      { id: '4b', text: 'Odkrywanie potrzeb → Prezentacja wartości → Budowanie zaufania → Zamknięcie', points: 4 },
      { id: '4c', text: 'Sprzedaż → Negocjacja → Realizacja', points: 2 },
      { id: '4d', text: 'Kontakt → Sprzedaż', points: 1 },
    ],
  },
  {
    id: '5',
    text: 'Jak budujesz zaufanie z potencjalnym klientem high-ticket?',
    answers: [
      { id: '5a', text: 'Obiecując niemożliwe rezultaty', points: 1 },
      { id: '5b', text: 'Dzieląc się case studies, referencjami i pokazując autentyczność', points: 4 },
      { id: '5c', text: 'Unikając trudnych pytań', points: 1 },
      { id: '5d', text: 'Presją i ograniczoną ofertą czasową', points: 1 },
    ],
  },
  {
    id: '6',
    text: 'Kiedy powinieneś zamknąć sprzedaż w consultative selling?',
    answers: [
      { id: '6a', text: 'Jak najszybciej, zanim klient się rozmyśli', points: 1 },
      { id: '6b', text: 'Gdy klient wyraźnie zrozumiał wartość i jest gotowy na decyzję', points: 4 },
      { id: '6c', text: 'Po pierwszej rozmowie, niezależnie od sytuacji', points: 1 },
      { id: '6d', text: 'Tylko gdy klient nie zadaje pytań', points: 2 },
    ],
  },
  {
    id: '7',
    text: 'Jakie jest najlepsze podejście do follow-up po pierwszym kontakcie?',
    answers: [
      { id: '7a', text: 'Codzienne telefony i e-maile z presją', points: 1 },
      { id: '7b', text: 'Wartościowy follow-up z dodatkowymi informacjami i szacunkiem dla czasu klienta', points: 4 },
      { id: '7c', text: 'Kontakt tylko gdy klient się odezwie', points: 2 },
      { id: '7d', text: 'Automatyczne wiadomości marketingowe', points: 1 },
    ],
  },
];

export const getResultCategory = (totalPoints: number): { category: string; description: string } => {
  if (totalPoints >= 24) {
    return {
      category: 'Ekspert',
      description: 'Masz doskonałe zrozumienie High-Ticket Consultative Selling! Wiesz, jak budować relacje, odkrywać potrzeby i prezentować wartość. Jesteś gotowy na pracę z najbardziej wymagającymi klientami.',
    };
  } else if (totalPoints >= 18) {
    return {
      category: 'Zaawansowany',
      description: 'Masz solidne podstawy w consultative selling. Rozumiesz kluczowe koncepcje i praktykujesz dobre podejście. Kontynuuj rozwijanie umiejętności słuchania i budowania zaufania.',
    };
  } else if (totalPoints >= 12) {
    return {
      category: 'Średniozaawansowany',
      description: 'Znasz podstawy consultative selling, ale jest jeszcze miejsce na rozwój. Skup się na lepszym rozumieniu potrzeb klienta i prezentowaniu wartości zamiast tylko cech produktu.',
    };
  } else {
    return {
      category: 'Początkujący',
      description: 'Dopiero zaczynasz przygodę z High-Ticket Consultative Selling. To świetna okazja do nauki! Skup się na budowaniu relacji, aktywnym słuchaniu i zrozumieniu, że sprzedaż to proces pomagania klientom.',
    };
  }
};

