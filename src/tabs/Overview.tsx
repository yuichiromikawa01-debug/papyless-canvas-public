import {
  Stack, Grid, H2, H3, Text, Callout, Card, CardHeader, CardBody,
  Stat, Divider, FactBadge,
} from "../components/ui";
import { BarChartView } from "../components/charts";

export function Overview() {
  return (
    <Stack gap={22}>
      <Grid columns="1.35fr 0.65fr" gap={18} className="grid-asymmetric">
        <Stack gap={10}>
          <H2>結論</H2>
          <p>
            パピレスの一貫した発明は、紙の「冊」をそのまま売るのではなく、デジタルで
            <Text weight="semibold"> 利用時間（Renta!）</Text> と
            <Text weight="semibold"> 情報単位（パピレスプラス／犬耳書店）</Text>を切り分け、
            入口価格を下げることだった。
          </p>
          <p>
            ただし成功したのは時間分割のRenta!。情報分割の犬耳書店は、全文検索・分割編集・版元許諾・細粒度課金という
            重い運用を必要とし、2020年にRenta!へ統合された。会社は統合理由を「品揃え拡充・本棚と決済の一元化」と説明しており、
            採算不振を明示してはいない。
          </p>
          <Callout tone="info" title="最重要の法的整理">
            電子書籍の「レンタル」は、紙の本を貸す行為をネットへ移したものではない。通常は、権利者の許諾を得た
            公衆送信を48時間だけ受けられる契約上の閲覧ライセンスである。
          </Callout>
        </Stack>
        <Card size="lg">
          <CardHeader trailing={<FactBadge active>2026-08-03時点</FactBadge>}>調査の読み方</CardHeader>
          <CardBody>
            <Stack gap={10}>
              <Text size="small"><Text weight="semibold">確認済</Text>：一次資料または同時代報道で確認</Text>
              <Text size="small"><Text weight="semibold">制度説明</Text>：法令・行政資料から一般化</Text>
              <Text size="small"><Text weight="semibold">分析</Text>：公開事実からの推論。会社の公式説明ではない</Text>
              <Divider />
              <Text size="small" tone="secondary">
                個別作品の契約、Renta!と各出版社の料率、犬耳書店の採算・KPIは非公開。非公開値を断定していない。
              </Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Grid columns={4} gap={14} className="grid-4">
        <Stat value="1995" label="電子書店パピレス開始" />
        <Stat value="2007" label="Renta!開始" />
        <Stat value="1,100万" label="Renta!現行サイト表示（到達日は未確認）" tone="info" />
        <Stat value="47.7%" label="売上に対する著作権料仕入の比率（単純除算）" />
      </Grid>

      <H2>2つの「アンバンドリング」</H2>
      <Grid columns={2} gap={16} className="grid-2">
        <Card>
          <CardHeader trailing={<FactBadge active>定着</FactBadge>}>Renta!：時間を分ける</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text><Text weight="semibold">商品単位</Text>：巻・話など、出版社が供給しやすい既存単位</Text>
              <Text><Text weight="semibold">制約</Text>：48時間後に閲覧不能</Text>
              <Text><Text weight="semibold">価値</Text>：所有しない代わりに入口価格を下げ、気に入れば差額購入</Text>
              <Text><Text weight="semibold">権利処理</Text>：期間限定の公衆送信許諾として契約設計</Text>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing={<FactBadge>2020年統合</FactBadge>}>犬耳書店：内容を分ける</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text><Text weight="semibold">商品単位</Text>：章・節・記事</Text>
              <Text><Text weight="semibold">制約</Text>：購入した部分だけ閲覧、オフライン不可</Text>
              <Text><Text weight="semibold">価値</Text>：本を横断して「答え」を検索し、必要箇所だけ買う</Text>
              <Text><Text weight="semibold">権利処理</Text>：分割、検索DB、サンプル、価格、第三者素材まで細かく許諾</Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <H2>公開数値で見る現在地</H2>
      <Grid columns="1.2fr 0.8fr" gap={18} className="grid-asymmetric">
        <Stack gap={6}>
          <H3>パピレス連結売上高の推移</H3>
          <Text size="small" tone="secondary">縦軸：売上高（億円）／横軸：3月期</Text>
          <BarChartView
            categories={["2022", "2023", "2024", "2025", "2026"]}
            series={[{ name: "連結売上高", data: [207.0, 186.26, 171.75, 157.68, 147.40], tone: "info" }]}
            height={250}
            valueSuffix="億円"
            showValues
          />
          <p className="chart-caption">出典：パピレス2026年3月期有価証券報告書。名目額、各年度の3月期。</p>
        </Stack>
        <Stack gap={12}>
          <Stat value="147.4億円" label="2026年3月期 連結売上高（前年比−6.5%）" />
          <Stat value="1.27億円" label="営業利益（前期−3.09億円から黒字転換）" tone="success" />
          <Stat value="70.33億円" label="著作権料に当たる仕入実績" />
          <Callout tone="warning" title="会員増＝売上増ではない">
            会員は累計指標。売上は2022年3月期207.0億円から2026年3月期147.4億円へ減少。競争、広告効率、仕入・販促コストが収益を左右する。
          </Callout>
        </Stack>
      </Grid>

      <H2>業界の大きさと偏り</H2>
      <p>
        インプレス推計では2025年度の国内電子書籍市場は6,846億円。うちコミック6,010億円（87.8%）、
        文字もの等615億円、雑誌221億円。Renta!がコミック中心に伸び、実用書専業の犬耳書店が単独ブランドで残らなかった背景を考える際の重要な市場構造である。
      </p>
    </Stack>
  );
}
