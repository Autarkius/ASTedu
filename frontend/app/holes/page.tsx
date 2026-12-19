import type { Metadata } from "next";
import WhackFawzy from "../Components/WhackFawzy";

export const metadata: Metadata = {
  title: "ادي فوزي على دماغه",
  description:
    "ادي فوزي على دماغه: لعبة بيطلّع فيها راسه من حفرة عشوائية، ودوس عليه قبل ما ينزل. كل نقطة بتخلّيه أسرع.",
};

export default function HolesPage() {
  return <WhackFawzy />;
}
