import type { ResumeCategory } from "@/types/portfolio";

export const resumeCategories: ResumeCategory[] = [
  {
    id: "robotics",
    roleEn: "Robotics Engineer",
    roleJa: "ロボットエンジニア",
    focus: "Autonomous navigation, kinematics simulation, vision-guided actuation",
    variants: [
      {
        id: "robotics-en",
        language: "en",
        languageLabel: "English Resume",
        languageLabelJa: "英語版",
        filePath: "/resumes/robot-engineer-en.pdf",
        fileName: "robot-engineer-en.pdf",
        externalUrl:
          "https://drive.google.com/file/d/1GdcMePEtt1ggFXR_HgyiphRbJCrEKc5U/view?usp=drive_link",
        actionLabel: "View Resume",
      },
      {
        id: "robotics-ja",
        language: "ja",
        languageLabel: "Japanese Resume",
        languageLabelJa: "日本語履歴書・職務経歴書",
        filePath: "/resumes/robot-engineer-ja.pdf",
        fileName: "robot-engineer-ja.pdf",
        externalUrl:
          "https://drive.google.com/file/d/1mMhnBTZHeYGh7EYM7NxlTcCM0xBnAo5k/view?usp=sharing",
        actionLabel: "日本語履歴書を見る",
      },
    ],
  },
  {
    id: "aiml",
    roleEn: "AI/ML Engineer",
    roleJa: "AI・機械学習エンジニア",
    focus: "Computer vision, edge ONNX inference, clinical & signal ML systems",
    variants: [
      {
        id: "aiml-en",
        language: "en",
        languageLabel: "English Resume",
        languageLabelJa: "英語版",
        filePath: "/resumes/aiml-engineer-en.pdf",
        fileName: "aiml-engineer-en.pdf",
        externalUrl:
          "https://drive.google.com/file/d/1p_CJ35y3xbEDp-EeHLrWM7frXfHXBtr5/view?usp=drive_link",
        actionLabel: "View Resume",
      },
      {
        id: "aiml-ja",
        language: "ja",
        languageLabel: "Japanese Resume",
        languageLabelJa: "日本語履歴書・職務経歴書",
        filePath: "/resumes/aiml-engineer-ja.pdf",
        fileName: "aiml-engineer-ja.pdf",
        externalUrl:
          "https://drive.google.com/file/d/1Dnxm5fc-4XzCNQTzDfYgccFEQwTgMA-t/view?usp=drive_link",
        actionLabel: "日本語履歴書を見る",
      },
    ],
  },
  {
    id: "embedded",
    roleEn: "Embedded Systems Engineer",
    roleJa: "組み込みシステムエンジニア",
    focus: "ESP32 firmware, Embedded C++, PWM motor control, hardware telemetry",
    variants: [
      {
        id: "embedded-en",
        language: "en",
        languageLabel: "English Resume",
        languageLabelJa: "英語版",
        filePath: "/resumes/embedded-systems-en.pdf",
        fileName: "embedded-systems-en.pdf",
        externalUrl:
          "https://drive.google.com/file/d/1Q5W3l4BBDEFm6ktGE2xdEJQD828hrsu_/view?usp=drive_link",
        actionLabel: "View Resume",
      },
      {
        id: "embedded-ja",
        language: "ja",
        languageLabel: "Japanese Resume",
        languageLabelJa: "日本語履歴書・職務経歴書",
        filePath: "/resumes/embedded-systems-ja.pdf",
        fileName: "embedded-systems-ja.pdf",
        externalUrl:
          "https://drive.google.com/file/d/1Kvmwc8YFPrFjLhElIdxNiqXdsBChOGpY/view?usp=drive_link",
        actionLabel: "日本語履歴書を見る",
      },
    ],
  },
];
