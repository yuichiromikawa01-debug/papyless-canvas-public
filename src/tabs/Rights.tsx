import {
  Stack, Grid, H2, H3, Text, Callout, Card, CardHeader, CardBody,
  Table, ArrowFlow, FactBadge,
} from "../components/ui";
import { rightsRows } from "../data";

export function Rights() {
  return (
    <Stack gap={18}>
      <H2>権利の流れ</H2>
      <ArrowFlow />
      <Callout tone="warning" title="「出版社が本を出した」だけでは足りない場合がある">
        紙の出版契約が当然に電子配信、分割販売、検索DB、音声化、海外配信まで含むとは限らない。契約時期と文言を確認し、必要なら著者・写真家・翻訳者等から追加許諾を取る。
      </Callout>

      <H2>行為別の権利マトリクス</H2>
      <Table headers={["行為", "主な法的論点", "実務上の契約ポイント", "場面"]} rows={rightsRows.map((r) => [...r])} striped />

      <H2>部分販売の法的な核心</H2>
      <Grid columns={2} gap={18} className="grid-2">
        <Stack gap={8}>
          <H3>1. 「一部」の電子利用を許諾する</H3>
          <p>
            書協の契約ひな型や文化庁資料には、著作物の「全部または一部」を電子的に利用し、インターネット送信、DB格納・検索、必要な加工、自動音声読み上げを扱う条項例がある。
          </p>
          <p>
            章を原文のまま独立商品にするだけなら、常に翻案になるとは限らない。一方、見出しの付け替え、前後説明の削除、再構成、要約、図版切除が著作者の意に反すれば、同一性保持権や翻案権の問題が強くなる。
          </p>
        </Stack>
        <Stack gap={8}>
          <H3>2. 出版社から書店へ再許諾できるか</H3>
          <p>
            2015年施行の改正著作権法で電子配信にも出版権を設定可能になった。出版権者が第三者へ複製・公衆送信を許諾するには、複製権等保有者の承諾が必要（著作権法80条3項）。
          </p>
          <p>
            したがって実務は「著者→出版社」の電子出版契約と、「出版社→パピレス」の配信許諾契約の二層が典型。パピレス有報も、出版社等との著作権利用契約と料率支払を明記する。
          </p>
        </Stack>
      </Grid>

      <H2>「レンタル」の著作権的整理</H2>
      <Grid columns="0.8fr 1.2fr" gap={18} className="grid-asymmetric">
        <Card>
          <CardHeader>紙のレンタル</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text><Text weight="semibold">対象</Text>：有体物である複製物</Text>
              <Text><Text weight="semibold">中心権利</Text>：貸与権（26条の3）</Text>
              <Text><Text weight="semibold">図書館</Text>：非営利・無料貸与等の権利制限が問題になる</Text>
              <Text><Text weight="semibold">希少性</Text>：1冊は同時に1人しか持てない</Text>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing={<FactBadge active>Renta!はこちら</FactBadge>}>電子の「レンタル」</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text><Text weight="semibold">対象</Text>：無体のデータ／サーバー上の閲覧サービス</Text>
              <Text><Text weight="semibold">中心権利</Text>：公衆送信権（23条。送信可能化を含む）、方式により複製権</Text>
              <Text><Text weight="semibold">法的実体</Text>：48時間だけストリーミング配信を受ける契約上の利用権</Text>
              <Text><Text weight="semibold">希少性</Text>：DRMと契約で人工的に期間・端末・同時利用を制御</Text>
              <Text><Text weight="semibold">消尽</Text>：紙の中古販売のように「買った物を自由に再譲渡」という整理になりにくい</Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Callout tone="info" title="「購入」「無期限」の意味">
        Renta!は購入作品を「無期限でライブラリから閲覧」と案内する一方、規約上のサービスはデジタル書籍のストリーミング配信である。
        したがって一般論として、著作権やデータ所有権の取得ではなく、サービスとアカウントに結び付いた長期閲覧権と理解するのが正確。
        規約にはサービス・コンテンツの変更／中止や5年間無利用時の退会処分もあるため、「無期限」の表示と終了・停止条項の関係は契約解釈や消費者契約法上の検討対象になる。
        ただしサービス終了時に永久閲覧や全額返金を一律義務づける特別法があるわけではなく、表示、規約、予告、代替措置等による個別判断となる。
      </Callout>

      <H2>契約チェックリスト（実務）</H2>
      <Table
        headers={["層", "最低限確認する条項"]}
        rows={[
          ["著者↔出版社", "電子配信の全部／一部、独占性、地域・言語、期間、再許諾、加工・分割、検索、試読、音声化、人格権への配慮、報告・監査、対価"],
          ["出版社↔電子書店", "販売主体、価格決定、48時間／購入、料率の基礎額、値引き・ポイント原資、返品・取消、DRM、配信停止、メタデータ、第三者素材保証"],
          ["電子書店↔読者", "税込価格、ポイント換算・期限、閲覧期間、対応端末、差額購入条件、キャンセル不可、アカウント停止、サービス／作品終了時の扱い"],
          ["社内権利台帳", "著者、写真、図版、地図、翻訳、監修、引用、表紙、音声、版、地域、期間、分割可否、サンプル範囲、失効日"],
        ]}
        striped
      />
      <Text size="small" tone="tertiary">法的助言ではない。実案件では契約原本と利用態様を前提に専門家確認が必要。</Text>
    </Stack>
  );
}
