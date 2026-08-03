import { Stack, H2, Text, Callout, Table, Link } from "../components/ui";
import { sources } from "../data";

export function Sources() {
  return (
    <Stack gap={16}>
      <H2>出典と検証可能性</H2>
      <Callout tone="neutral" title="優先順位">
        法令・行政資料・パピレスIR／公式ヘルプを優先。同時代報道はサービス画面や価格の補完に使用。ブログの推定料率は根拠に採用していない。
      </Callout>
      <Table
        headers={["ID", "種別", "資料", "日付", "主な用途"]}
        rows={sources.map((s) => [
          s.id,
          s.kind,
          <Link href={s.url}>{s.title}</Link>,
          s.date,
          s.use,
        ])}
        striped
        stickyHeader
      />

      <H2>断定を避けた未公開事項</H2>
      <Table
        headers={["未公開／未確認", "本レポートでの扱い"]}
        rows={[
          ["Renta!と各出版社の支払料率", "会社全体の仕入比率だけを算出。作品別料率とは明記しない。"],
          ["犬耳書店の売上・会員・継続率・採算", "統合の公式理由と市場構造を分離。採算不振を事実扱いしない。"],
          ["犬耳書店の全価格表", "最安10円、長さ基準、報道上の個別例のみ。一般式を創作しない。"],
          ["各作品の電子／部分利用許諾文言", "書協ひな型と法制度を一般論として説明。個別契約の存在を推定しない。"],
          ["「購入」のサービス終了時保証", "無期限閲覧案内と規約上のストリーミング性を併記し、永続所有と表現しない。"],
        ]}
        striped
      />
      <Text size="small" tone="tertiary">
        調査基準日：2026年8月3日。Web上の価格・冊数・規約は変更され得る。法的評価は一般的整理であり、個別案件への法律意見ではない。
      </Text>
    </Stack>
  );
}
