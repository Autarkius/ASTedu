import type { Metadata } from "next";
import YoutubeSummary from "./YoutubeSummary";

export const metadata: Metadata = {
  title: "لخّص فيديو",
  description:
    "حط لينك فيديو من يوتيوب، وارجعلك شرح دراسي بالعربي: نقط أساسية، تعريفات، أمثلة، وأسئلة مراجعة.",
};

export default function Page() {
  return <YoutubeSummary />;
}
