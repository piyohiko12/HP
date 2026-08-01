# 情報源・画像利用台帳

最終全体確認日: **2026-08-01**

このファイルは、サイト内の事実と画像を追跡するための編集者向け台帳です。実際の画面で使用する構造化データは `src/data/site.ts` にあり、自動検証の対象です。ここでは、更新時の判断根拠と画像の許可状態を人が確認できる形で残します。

## 情報源台帳

原則として学校公式サイトと大阪府公式サイトを一次情報として使います。第三者サイトの偏差値、口コミ点数、「全国唯一」など、公式に確認できない表現は掲載しません。

| 用途 | 一次情報 | サイト内での扱い | 確認日 |
| --- | --- | --- | --- |
| 学校概要・公式窓口 | <https://osaka-nougei.ed.jp/> | 所在地、電話、公式サイトへの案内 | 2026-08-01 |
| 学校の特色 | <https://osaka-nougei.ed.jp/educational/feature2025/> | 施設、実習、資格、地域連携の概要 | 2026-08-01 |
| ハイテク農芸科 | <https://osaka-nougei.ed.jp/educational/high-tech/> | 専攻、実習、学びの説明 | 2026-08-01 |
| 食品加工科 | <https://osaka-nougei.ed.jp/educational/food/> | 専攻、実習、学びの説明 | 2026-08-01 |
| 資源動物科 | <https://osaka-nougei.ed.jp/educational/zoology/> | 専攻、実習、学びの説明 | 2026-08-01 |
| 商品開発 | <https://osaka-nougei.ed.jp/educational/product/> | 生産・加工・販売をつなぐ学び | 2026-08-01 |
| 農業クラブ | <https://osaka-nougei.ed.jp/educational/agriculture-club/> | 課題研究、校外活動の説明 | 2026-08-01 |
| 進路実績 | <https://osaka-nougei.ed.jp/academic/achievement/> | 普通・専門科目比率、進学・就職、国公立大学進学者数 | 2026-08-01 |
| 農芸祭 | <https://osaka-nougei.ed.jp/life/festival/> | 学校行事の説明。開催条件は公式へ誘導 | 2026-08-01 |
| 制服 | <https://osaka-nougei.ed.jp/life/uniform/> | 制服の概要 | 2026-08-01 |
| 体験入学・説明会 | <https://osaka-nougei.ed.jp/openschool/> | 2026年度日程。受付状況は固定せず公式へ誘導 | 2026-08-01 |
| N-E.X.T.ハイスクール | <https://www.pref.osaka.lg.jp/o180030/koto_kaikaku/kokokaikaku.html> | 採択後、整備・プログラム開発を進める計画として表現 | 2026-08-01 |
| 令和9年度一般選抜 | <https://www.pref.osaka.lg.jp/o180040/kotogakko/gakuji-g3/r09_senbatsu.html> | 要項・日程の公式確認先。募集人数は固定表示しない | 2026-08-01 |

## 数値・時限情報の更新ルール

- 数値は、値だけでなく年度・集計範囲・概数か確定値かを併記します。
- `2025年度国公立大学進学11名` のような実績は、翌年度の情報が公開されても自動で置き換えず、公式ページの集計条件を確認して更新します。
- 行事は日付、名称、対象、公式URL、確認日を1組として管理します。中止、変更、満席などの状態はサイト内で断定しません。
- N-E.X.T.は計画段階と実施済みの内容を混同しません。公式発表にない設備・学科改編・開始時期は記載しません。
- 出典ページが消えた場合は、第三者サイトで補完せず、表現を取り下げるか公式窓口への案内に変更します。

## 画像利用台帳

画像ファイルを追加する前に、次の表へ1ファイル1行で登録します。`許可状態` が「確認済み」でない画像、人物の掲載同意が確認できない画像、公式校章・公式ロゴを主表示する画像は公開しません。写真はローカル保存して AVIF／WebP に最適化し、元サイトへの直リンクを禁止します。

| ローカルファイル | 元画像・出典ページ | 許可状態 | 人物・個人情報 | 代替テキスト | 加工・備考 |
| --- | --- | --- | --- | --- | --- |
| `public/media/hero-plant.webp` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2020/06/１-巨峰の収穫-2048x1152.jpg)／[ハイテク農芸科](https://osaka-nougei.ed.jp/educational/high-tech/) | 今回の媒体で再利用許可済み | 農産物・作業を中心にし、人物が識別しにくい切り抜き | ブドウを収穫する実習の様子 | WebP再圧縮、EXIFを含むメタデータ除去済み |
| `public/media/hero-plant.avif` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2020/06/１-巨峰の収穫-2048x1152.jpg)／[ハイテク農芸科](https://osaka-nougei.ed.jp/educational/high-tech/) | 今回の媒体で再利用許可済み | 農産物・作業を中心にし、人物が識別しにくい切り抜き | ブドウを収穫する実習の様子 | AVIF再圧縮、EXIFを含むメタデータ除去済み |
| `public/media/departments/high-tech.webp` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2020/06/１-巨峰の収穫-2048x1152.jpg)／[ハイテク農芸科](https://osaka-nougei.ed.jp/educational/high-tech/) | 今回の媒体で再利用許可済み | 人物を含まないブドウの切り抜き | 農場で実ったぶどうの房 | WebP再圧縮、EXIFを含むメタデータ除去済み。学科カード用に再切り抜き |
| `public/media/departments/high-tech.avif` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2020/06/１-巨峰の収穫-2048x1152.jpg)／[ハイテク農芸科](https://osaka-nougei.ed.jp/educational/high-tech/) | 今回の媒体で再利用許可済み | 人物を含まないブドウの切り抜き | 農場で実ったぶどうの房 | AVIF再圧縮、EXIFを含むメタデータ除去済み。学科カード用に再切り抜き |
| `public/media/hero-food.webp` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2016/07/ryutu-1.jpg)／[食品加工科](https://osaka-nougei.ed.jp/educational/food/) | 今回の媒体で再利用許可済み | 人物を含まないパンの切り抜き | 学校で焼き上げたパン | WebP再圧縮、EXIFを含むメタデータ除去済み |
| `public/media/hero-food.avif` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2016/07/ryutu-1.jpg)／[食品加工科](https://osaka-nougei.ed.jp/educational/food/) | 今回の媒体で再利用許可済み | 人物を含まないパンの切り抜き | 学校で焼き上げたパン | AVIF再圧縮、EXIFを含むメタデータ除去済み |
| `public/media/departments/food.webp` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2016/07/enge-1.jpg)／[食品加工科](https://osaka-nougei.ed.jp/educational/food/) | 今回の媒体で再利用許可済み | 人物を含まない加工品の切り抜き | 学校で製造された瓶詰めや缶詰などの加工品 | WebP再圧縮、EXIFを含むメタデータ除去済み。学科カード用に再切り抜き |
| `public/media/departments/food.avif` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2016/07/enge-1.jpg)／[食品加工科](https://osaka-nougei.ed.jp/educational/food/) | 今回の媒体で再利用許可済み | 人物を含まない加工品の切り抜き | 学校で製造された瓶詰めや缶詰などの加工品 | AVIF再圧縮、EXIFを含むメタデータ除去済み。学科カード用に再切り抜き |
| `public/media/hero-animal.webp` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2016/07/kankyou.jpg)／[資源動物科](https://osaka-nougei.ed.jp/educational/zoology/) | 今回の媒体で再利用許可済み | 動物・飼育環境を中心にし、人物が識別しにくい切り抜き | 動物と向き合う飼育実習の様子 | WebP再圧縮、EXIFを含むメタデータ除去済み |
| `public/media/hero-animal.avif` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2016/07/kankyou.jpg)／[資源動物科](https://osaka-nougei.ed.jp/educational/zoology/) | 今回の媒体で再利用許可済み | 動物・飼育環境を中心にし、人物が識別しにくい切り抜き | 動物と向き合う飼育実習の様子 | AVIF再圧縮、EXIFを含むメタデータ除去済み |
| `public/media/departments/zoology.webp` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2016/07/kankyou.jpg)／[資源動物科](https://osaka-nougei.ed.jp/educational/zoology/) | 今回の媒体で再利用許可済み | 動物・飼育環境を中心にし、人物が識別しにくい切り抜き | 動物の健康状態を観察する飼育実習 | WebP再圧縮、EXIFを含むメタデータ除去済み。学科カード用に再切り抜き |
| `public/media/departments/zoology.avif` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2016/07/kankyou.jpg)／[資源動物科](https://osaka-nougei.ed.jp/educational/zoology/) | 今回の媒体で再利用許可済み | 動物・飼育環境を中心にし、人物が識別しにくい切り抜き | 動物の健康状態を観察する飼育実習 | AVIF再圧縮、EXIFを含むメタデータ除去済み。学科カード用に再切り抜き |
| `public/media/school-life.webp` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2019/07/IMG_3965-768x576.jpg)／[「百年の丘」動物園活動](https://osaka-nougei.ed.jp/introduction/animal-assisted-education/) | 今回の媒体で再利用許可済み | 後ろ姿・遠景を使い、人物が識別しにくい切り抜き | 百年の丘で動物とふれあう活動の様子 | WebP再圧縮、EXIFを含むメタデータ除去済み |
| `public/media/school-life.avif` | [元画像](https://osaka-nougei.ed.jp/wp/wp-content/uploads/2019/07/IMG_3965-768x576.jpg)／[「百年の丘」動物園活動](https://osaka-nougei.ed.jp/introduction/animal-assisted-education/) | 今回の媒体で再利用許可済み | 後ろ姿・遠景を使い、人物が識別しにくい切り抜き | 百年の丘で動物とふれあう活動の様子 | AVIF再圧縮、EXIFを含むメタデータ除去済み |
| `public/media/social-card.jpg` | AI生成（2026-08-01、本サイト専用） | 本サイト用に生成。外部画像の直接転載なし | 校章・文字・識別できる人物なし（手の描写のみ） | ぶどう、パンとジャム、手のひらの雛を描いたイラスト | OGP用JPEG。個人情報を含まないことを確認済み |
| `public/media/social-card.webp` | AI生成（2026-08-01、本サイト専用） | 本サイト用に生成。外部画像の直接転載なし | 校章・文字・識別できる人物なし（手の描写のみ） | ぶどう、パンとジャム、手のひらの雛を描いたイラスト | OGP用WebP。個人情報を含まないことを確認済み |

### 画像追加時の確認項目

1. 今回の非公式PRサイトでの再利用許可がある。
2. 生徒・教職員など、識別できる人物の掲載同意が確認できる。確認できない場合は、顔が写らない施設・手元・動植物の写真を選ぶ。
3. EXIFの位置情報・撮影者情報など、不要なメタデータを削除する。
4. 内容を説明する代替テキストを付ける。装飾だけの画像は空の代替テキストにし、その理由を備考へ記録する。
5. 色だけに意味を持たせず、トリミングで安全表示・教材名・個人名などを誤って切り取らない。
6. 差し替え・削除時にも履歴が分かるよう、行を消さず状態と日付を備考へ追記する。

## 更新レビュー

更新担当者とは別の人が、表示内容、出典、確認日、画像許可、モバイル表示、キーボード操作を確認するのが理想です。1人で更新する場合も、`npm test` の結果と外部リンク警告をPull Requestへ残してください。
