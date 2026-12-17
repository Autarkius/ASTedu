import type { Metadata } from "next";
import YoutubeSummary from "./YoutubeSummary";

export const metadata: Metadata = {
  title: "لخّص لي",
  description:
    "حط لينك فيديو من يوتيوب أو ارفع ملف محاضرة PDF أو Word أو PowerPoint، وارجعلك شرح دراسي شامل بالعربي: نقط أساسية، تعريفات، أمثلة، وأسئلة تختبر بيها نفسك.",
};

export default function Page() {
  return <YoutubeSummary />;
}
