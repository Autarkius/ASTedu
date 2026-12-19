import type { Metadata } from "next";
import WhackFawzy from "../Components/WhackFawzy";

export const metadata: Metadata = {
  title: "فوزي في الحفر",
  description:
    "لعبة فوزي في الحفر: بيطلّع راسه من حفرة عشوائية، ودوس عليه قبل ما ينزل. كل نقطة بتخلّيه أسرع.",
};

export default function HolesPage() {
  return <WhackFawzy />;
}
