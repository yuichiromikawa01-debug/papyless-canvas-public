import { useState } from "react";
import {
  Stack, Row, H1, Text, Pill, Divider, CollapsibleSection, FactBadge,
} from "./components/ui";
import { Overview } from "./tabs/Overview";
import { History } from "./tabs/History";
import { Rights } from "./tabs/Rights";
import { Economics } from "./tabs/Economics";
import { DeepDive } from "./tabs/DeepDive";
import { FoundingPrimarySource } from "./tabs/FoundingPrimarySource";
import { Sources } from "./tabs/Sources";

const tabs = [
  ["overview", "全体像"],
  ["history", "沿革・犬耳"],
  ["rights", "権利・レンタル"],
  ["economics", "価格・収益"],
  ["deepdive", "追加深掘り"],
  ["founding-source", "創業原典"],
  ["sources", "出典"],
] as const;

type TabId = (typeof tabs)[number][0];

export default function App() {
  const [tab, setTab] = useState<TabId>("overview");

  return (
    <div className="app-container">
      <Stack gap={20}>
        <Stack gap={8}>
          <Row gap={8} align="center" wrap>
            <FactBadge active>徹底調査</FactBadge>
            <FactBadge>出版産業</FactBadge>
            <FactBadge>著作権</FactBadge>
            <FactBadge>価格設計</FactBadge>
          </Row>
          <H1>パピレス、犬耳書店、Renta! —「本を分けて売る」産業構造</H1>
          <Text tone="secondary">
            部分販売と時間制レンタルを、サービス史・著作権・契約・価格・収益の5方向から整理
          </Text>
        </Stack>

        <Row gap={8} wrap>
          {tabs.map(([id, label]) => (
            <Pill key={id} active={tab === id} onClick={() => setTab(id)}>
              {label}
            </Pill>
          ))}
        </Row>
        <Divider />

        {tab === "overview" && <Overview />}
        {tab === "history" && <History />}
        {tab === "rights" && <Rights />}
        {tab === "economics" && <Economics />}
        {tab === "deepdive" && <DeepDive />}
        {tab === "founding-source" && <FoundingPrimarySource />}
        {tab === "sources" && <Sources />}

        <Divider />
        <CollapsibleSection title="この調査の一文要約" defaultOpen={false}>
          <p>
            Renta!は「読む時間」を、犬耳書店は「読む範囲」を商品化した。前者は公衆送信の期間制ライセンスとして既存出版単位と両立しやすく、
            後者は検索・分割・価格・権利台帳を再設計する必要がある。パピレスは最終的に両者をRenta!の顧客基盤・決済・本棚へ統合し、
            現在はコミック中心のプラットフォームと自社IPへ重心を置いている。
          </p>
        </CollapsibleSection>
      </Stack>
    </div>
  );
}
