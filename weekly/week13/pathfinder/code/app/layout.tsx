// 원문 L2
import { Noto_Sans_KR } from "next/font/google";

// 원문 L5–6
// 시안과 같은 Noto Sans KR 을 서버에서 한 번 불러온다
const noto = Noto_Sans_KR({ weight: ["400", "500", "700", "800"], subsets: ["latin"], display: "swap", variable: "--font-noto" });

// 원문 L11
  icons: { icon: "/pathfinder/robot-face.png" },

// 원문 L16
    <html lang="ko" className={noto.variable}>
