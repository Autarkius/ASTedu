"use client";

import { latinMcq, latinTf, latinTopics } from "../../lib/questions/latin";
import QuestionDrill from "./QuestionDrill";

export default function LatinQuestions() {
  return <QuestionDrill topics={latinTopics} mcq={latinMcq} tf={latinTf} />;
}
