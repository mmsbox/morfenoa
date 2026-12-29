import { useId } from "react";
import type { ComponentType } from "react";
import JarArt from "./art/JarArt";
import HintArt from "./art/HintArt";
import BookArt from "./art/BookArt";
import HomeArt from "./art/HomeArt";
import FavoriteArt from "./art/FavoriteArt";
import ProfileArt from "./art/ProfileArt";
import DailyArt from "./art/DailyArt";
import RandomPickArt from "./art/RandomPickArt";
import AwardArt from "./art/AwardArt";
import BellArt from "./art/BellArt";
import ShareArt from "./art/ShareArt";
import SettingsArt from "./art/SettingsArt";
import AnswerArt from "./art/AnswerArt";
import SourceArt from "./art/SourceArt";
import NextQuizArt from "./art/NextQuizArt";
import EmptyArt from "./art/EmptyArt";
import MaterialsArt from "./art/MaterialsArt";
import WordArt from "./art/WordArt";
import CombineArt from "./art/CombineArt";
import ReunionArt from "./art/ReunionArt";
import "./WonderIcon.css";

type Icon = {
  title: string;
  Art: ComponentType<{ id: string }>;
  motion?: string; // アイコン全体が動くものだけに付ける
};

const icons = {
  jar: { title: "発見の瓶", Art: JarArt },
  hint: { title: "ヒント", Art: HintArt },
  book: { title: "発見図鑑", Art: BookArt },
  home: { title: "ホーム", Art: HomeArt },
  favorite: { title: "お気に入り", Art: FavoriteArt },
  profile: { title: "プロフィール", Art: ProfileArt },
  daily: { title: "今日の一問", Art: DailyArt },
  randomPick: {
    title: "ランダム",
    Art: RandomPickArt,
    motion: "wj-move wj-roll",
  },
  award: { title: "実績", Art: AwardArt },
  bell: { title: "お知らせ", Art: BellArt, motion: "wj-move wj-ring" },
  share: { title: "シェア", Art: ShareArt },
  settings: { title: "設定", Art: SettingsArt },
  answer: { title: "答え・解説", Art: AnswerArt },
  source: { title: "出典", Art: SourceArt },
  nextQuiz: { title: "次のクイズ", Art: NextQuizArt },
  empty: { title: "空っぽの図鑑", Art: EmptyArt },
  materials: { title: "素材箱", Art: MaterialsArt },
  word: { title: "ワード登録", Art: WordArt },
  combine: { title: "掛け合わせ", Art: CombineArt },
  reunion: { title: "再会", Art: ReunionArt, motion: "wj-move wj-flip" },
} satisfies Record<string, Icon>;

export type WonderIconName = keyof typeof icons;

type WonderIconProps = {
  name: WonderIconName;
  size?: number;
};

function WonderIcon({ name, size = 96 }: WonderIconProps) {
  // 同じアイコンを何個並べても、SVGの中のidが重ならないようにする
  const id = useId();
  const { title, Art, motion }: Icon = icons[name];

  return (
    <svg
      className={motion ? `wonder-icon ${motion}` : "wonder-icon"}
      width={size}
      height={size}
      viewBox="0 0 128 128"
      aria-hidden="true"
    >
      <title>{title}</title>
      <Art id={id} />
    </svg>
  );
}

export default WonderIcon;
