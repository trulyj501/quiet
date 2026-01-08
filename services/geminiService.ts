
import { VerseData } from "../types";

const VERSES: VerseData[] = [
  {
    text: "여호와는 나의 목자시니 내게 부족함이 없으리로다",
    reference: "시편 23:1"
  },
  {
    text: "수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라",
    reference: "마태복음 11:28"
  },
  {
    text: "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 내가 너희에게 주는 것은 세상이 주는 것과 같지 아니하니라",
    reference: "요한복음 14:27"
  },
  {
    text: "아무 것도 염려하지 말고 다만 모든 일에 기도와 간구로 너희 구할 것을 감사함으로 하나님께 아뢰라",
    reference: "빌립보서 4:6"
  },
  {
    text: "두려워하지 말라 내가 너와 함께 함이라 놀라지 말라 나는 네 하나님이 됨이라 내가 너를 굳세게 하리라 참으로 너를 도와 주리라",
    reference: "이사야 41:10"
  },
  {
    text: "너의 행사를 여호와께 맡기라 그리하면 네가 경영하는 것이 이루어지리라",
    reference: "잠언 16:3"
  },
  {
    text: "여호와께서 너를 실족하지 아니하게 하시며 너를 지키시는 이가 졸지 아니하시리로다",
    reference: "시편 121:3"
  },
  {
    text: "내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라",
    reference: "빌립보서 4:13"
  },
  {
    text: "하나님이 우리에게 주신 것은 두려워하는 마음이 아니요 오직 능력과 사랑과 절제하는 마음이니",
    reference: "디모데후서 1:7"
  },
  {
    text: "항상 기뻐하라 쉬지 말고 기도하라 범사에 감사하라 이것이 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라",
    reference: "데살로니가전서 5:16-18"
  }
];

export const fetchDailyVerse = async (): Promise<VerseData> => {
  // Simulate slight async behavior for consistency with original structure,
  // but selecting from local array instead of API.
  return new Promise((resolve) => {
    const randomIndex = Math.floor(Math.random() * VERSES.length);
    setTimeout(() => {
      resolve(VERSES[randomIndex]);
    }, 100);
  });
};
