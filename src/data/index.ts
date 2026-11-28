import { StudyCard } from '../types';
import { CARDS_PART_1 } from './cardsPart1';
import { CARDS_PART_2 } from './cardsPart2';
import { CARDS_PART_3 } from './cardsPart3';
import { CARDS_PART_4 } from './cardsPart4';
import { CARDS_PART_5 } from './cardsPart5';

export const INITIAL_CARDS: StudyCard[] = [
  ...CARDS_PART_1,
  ...CARDS_PART_2,
  ...CARDS_PART_3,
  ...CARDS_PART_4,
  ...CARDS_PART_5,
];
