// Mock data for the sales automation prototype.
// All user-facing content is Japanese; labels/keys are English.

export const stats = {
  leadsGenerated: { value: 1248, delta: '+18.2%', dir: 'up' },
  emailsSent: { value: 3420, delta: '+9.4%', dir: 'up' },
  openRate: { value: 42.8, unit: '%', delta: '+3.1 pt', dir: 'up' },
  replyRate: { value: 7.6, unit: '%', delta: '-0.4 pt', dir: 'down' },
}

// 14 days of mock series data for the main chart (sent / opened / replied)
export const series = [
  { d: '03-31', sent: 180, opened: 72, replied: 11 },
  { d: '04-01', sent: 210, opened: 88, replied: 14 },
  { d: '04-02', sent: 240, opened: 102, replied: 16 },
  { d: '04-03', sent: 260, opened: 119, replied: 22 },
  { d: '04-04', sent: 140, opened: 58, replied: 9 },
  { d: '04-05', sent: 90, opened: 34, replied: 5 },
  { d: '04-06', sent: 80, opened: 28, replied: 3 },
  { d: '04-07', sent: 300, opened: 128, replied: 24 },
  { d: '04-08', sent: 320, opened: 146, replied: 28 },
  { d: '04-09', sent: 290, opened: 130, replied: 21 },
  { d: '04-10', sent: 310, opened: 142, replied: 26 },
  { d: '04-11', sent: 220, opened: 92, replied: 16 },
  { d: '04-12', sent: 120, opened: 44, replied: 7 },
  { d: '04-13', sent: 260, opened: 118, replied: 19 },
]

export const funnel = [
  { label: 'Prospected', value: 4820, pct: 100 },
  { label: 'Enriched', value: 3120, pct: 65 },
  { label: 'Emailed', value: 2680, pct: 55 },
  { label: 'Opened', value: 1146, pct: 24 },
  { label: 'Replied', value: 208, pct: 4.3 },
  { label: 'Meetings', value: 46, pct: 0.95 },
]

export const recentActivity = [
  { time: '09:42', type: 'reply', text: '株式会社アクア：「来週の火曜に30分でお時間取れます」', tag: 'REPLY' },
  { time: '09:38', type: 'open', text: '富士テック工業が 3 通目のメールを開封', tag: 'OPEN' },
  { time: '09:30', type: 'sent', text: 'Agent が 48 件のコールドメールを自動送信', tag: 'SENT' },
  { time: '09:12', type: 'reply', text: 'ミライ商事：「資料を共有してもらえますか」', tag: 'REPLY' },
  { time: '08:56', type: 'open', text: 'BlueOcean Logistics が CTA をクリック', tag: 'CLICK' },
  { time: '08:41', type: 'sent', text: 'Agent が 12 社を新規に営業リストへ追加', tag: 'ENRICH' },
  { time: '08:20', type: 'bounce', text: 'シグマ電子：バウンス（メアド更新要）', tag: 'BOUNCE' },
  { time: '08:02', type: 'open', text: 'ネクストコア株式会社が初回メールを開封', tag: 'OPEN' },
]

export const leads = [
  {
    id: 'l-001',
    company: '株式会社アクアスケール',
    industry: 'SaaS / HR Tech',
    size: '120',
    contact: { name: '山本 美咲', title: '経営企画部 部長', email: 'misaki.y@aquascale.example.jp' },
    location: '東京都渋谷区',
    website: 'aquascale.example.jp',
    score: 92,
    status: 'hot',
    lastAction: '返信あり',
    lastActionAt: '2h ago',
    touches: 3,
    openRate: 100,
    summary:
      '従業員 120 名規模で急成長中の HR SaaS。公開情報によると直近 1 年で採用を倍増しており、オンボーディングの自動化ニーズが高いと推定。CEO は「属人化の排除」を繰り返し発信している。',
  },
  {
    id: 'l-002',
    company: '富士テック工業',
    industry: 'Manufacturing',
    size: '860',
    contact: { name: '大谷 敦志', title: 'DX 推進室 室長', email: 't.otani@fuji-tech.example.co.jp' },
    location: '静岡県沼津市',
    website: 'fuji-tech.example.co.jp',
    score: 81,
    status: 'warm',
    lastAction: 'メール開封',
    lastActionAt: '18m ago',
    touches: 3,
    openRate: 100,
    summary:
      '老舗の精密部品メーカー。最近 DX 推進室を新設し、生産計画と営業連携の統合を模索中。中期経営計画で「データドリブン経営」を掲げている。',
  },
  {
    id: 'l-003',
    company: 'ミライ商事株式会社',
    industry: 'Trading / Wholesale',
    size: '340',
    contact: { name: '佐藤 健', title: '情報システム部', email: 'ken.sato@mirai-sho.example.jp' },
    location: '大阪府大阪市',
    website: 'mirai-sho.example.jp',
    score: 76,
    status: 'warm',
    lastAction: '資料請求',
    lastActionAt: '3h ago',
    touches: 2,
    openRate: 100,
    summary:
      '総合商社の中堅。営業部門のレガシー基幹システムを刷新したい意向があり、SaaS 導入の前例が少ないものの、情シスは検討に前向き。',
  },
  {
    id: 'l-004',
    company: 'BlueOcean Logistics',
    industry: 'Logistics',
    size: '1,400',
    contact: { name: 'Takumi Inoue', title: 'Head of Ops', email: 'takumi@blueocean.example.com' },
    location: '横浜市西区',
    website: 'blueocean.example.com',
    score: 68,
    status: 'warm',
    lastAction: 'CTA クリック',
    lastActionAt: '4h ago',
    touches: 2,
    openRate: 50,
    summary:
      '物流・倉庫管理。配車計画の最適化に課題感。同業他社の導入事例に強い関心を示している。',
  },
  {
    id: 'l-005',
    company: 'ネクストコア株式会社',
    industry: 'IT Services',
    size: '60',
    contact: { name: '高橋 理子', title: 'COO', email: 'riko.t@nextcore.example.jp' },
    location: '福岡市博多区',
    website: 'nextcore.example.jp',
    score: 61,
    status: 'warm',
    lastAction: 'メール開封',
    lastActionAt: '6h ago',
    touches: 1,
    openRate: 100,
    summary:
      '受託開発からプロダクト開発へのピボットを進行中。少人数で高速に意思決定できるのが強み。',
  },
  {
    id: 'l-006',
    company: '株式会社みどり食品',
    industry: 'Food / CPG',
    size: '2,100',
    contact: { name: '川口 亮', title: 'マーケティング部', email: 'ryo.kawaguchi@midori-f.example.jp' },
    location: '北海道札幌市',
    website: 'midori-f.example.jp',
    score: 54,
    status: 'cold',
    lastAction: 'メール送信',
    lastActionAt: '1d ago',
    touches: 1,
    openRate: 0,
    summary:
      '大手加工食品メーカー。EC 比率が拡大しており、D2C 向けの顧客データ統合に関心。',
  },
  {
    id: 'l-007',
    company: 'シグマ電子株式会社',
    industry: 'Electronics',
    size: '540',
    contact: { name: '中村 隼', title: 'プロダクト企画', email: 'hayato.n@sigma-el.example.jp' },
    location: '愛知県名古屋市',
    website: 'sigma-el.example.jp',
    score: 49,
    status: 'cold',
    lastAction: 'バウンス',
    lastActionAt: '1d ago',
    touches: 1,
    openRate: 0,
    summary:
      '民生機器向けの電子部品。新規事業部の立ち上げ中だが、メールアドレスの更新が必要。',
  },
  {
    id: 'l-008',
    company: '株式会社ヒカリ不動産',
    industry: 'Real Estate',
    size: '210',
    contact: { name: '森田 奈緒', title: '経営企画', email: 'n.morita@hikari-re.example.jp' },
    location: '東京都港区',
    website: 'hikari-re.example.jp',
    score: 44,
    status: 'queued',
    lastAction: 'キュー投入',
    lastActionAt: '—',
    touches: 0,
    openRate: 0,
    summary:
      '都心の商業物件仲介。営業担当の個人スキル依存を脱却したいという発信あり。',
  },
  {
    id: 'l-009',
    company: 'ソーシャルラボ合同会社',
    industry: 'Marketing',
    size: '35',
    contact: { name: '矢島 麻衣', title: 'Founder', email: 'mai@sociallab.example.jp' },
    location: '京都市中京区',
    website: 'sociallab.example.jp',
    score: 38,
    status: 'queued',
    lastAction: 'キュー投入',
    lastActionAt: '—',
    touches: 0,
    openRate: 0,
    summary:
      'SNS マーケティングの少人数代理店。クライアント案件のレポート自動化を模索。',
  },
]

export const leadTimelines = {
  'l-001': [
    {
      type: 'reply',
      variant: 'pos',
      time: '今日 09:42',
      title: 'Reply received',
      body: '山本様より返信を受信しました。温度感: 高（ミーティング打診あり）。',
      email: {
        subject: 'Re: 属人化を 80% 減らす HR オペレーション事例のご共有',
        body:
          'ご連絡ありがとうございます。興味深く拝見しました。\n'
          + '来週の火曜（4/22）の 14:00-14:30 でお時間取れますか？\n'
          + '既に社内で似た検討を始めているので、事例ベースで具体的にお話できれば幸いです。\n\n'
          + '株式会社アクアスケール\n山本 美咲',
      },
    },
    {
      type: 'send',
      variant: 'accent',
      time: '昨日 09:02',
      title: 'Agent が 3 通目を送信（パーソナライズ v3）',
      body: '公開求人ページから推定した痛点（オンボーディングの属人化）に焦点を当てた内容。',
      email: {
        subject: '属人化を 80% 減らす HR オペレーション事例のご共有',
        body:
          '株式会社アクアスケール\n山本 美咲 様\n\n'
          + '突然のご連絡失礼いたします。\n'
          + '貴社の採用ページを拝見し、直近 1 年で 40 名超の増員を進めておられると理解しております。\n'
          + '規模拡大期に多くの HR チームが「オンボーディングの属人化」に直面しますが、\n'
          + '同規模の SaaS 企業では弊社の導入により平均 80% の削減が見られました。\n\n'
          + '具体事例を 15 分でご紹介できればと思いますが、来週いかがでしょうか。',
      },
    },
    {
      type: 'open',
      variant: '',
      time: '4 日前 11:18',
      title: '2 通目を開封（3 回）',
      body: '開封時刻から見る限り、朝の業務開始直後に確認されている可能性が高い。',
    },
    {
      type: 'send',
      variant: 'accent',
      time: '5 日前 09:00',
      title: 'Agent が 2 通目を送信（ブレイクアップ回避）',
      body: '初回メールから 3 日後、反応がなかったため送信。',
    },
    {
      type: 'enrich',
      variant: '',
      time: '7 日前 18:30',
      title: '公開情報からエンリッチ',
      body: '求人票、代表者の note、プレスリリース 2 件を解析。意思決定者として山本氏を特定。',
    },
    {
      type: 'add',
      variant: '',
      time: '8 日前 10:11',
      title: 'リードを生成',
      body: '「成長中 HR SaaS / 従業員 100〜200 / 日本」セグメントでヒット。',
    },
  ],
  'l-002': [
    {
      type: 'open',
      variant: 'accent',
      time: '今日 09:38',
      title: '3 通目を開封（複数回）',
      body: 'DX 推進室の大谷様。CTA リンクはまだクリックされていない。',
    },
    {
      type: 'send',
      variant: 'accent',
      time: '昨日 08:30',
      title: 'Agent が 3 通目を送信',
      body: '中期経営計画の引用をフックに、同業製造業での導入事例を差し込み。',
      email: {
        subject: '中期経営計画「データドリブン経営」の第一歩として',
        body:
          '富士テック工業\n大谷 様\n\n'
          + '貴社中期経営計画「FUJI 2030」における「データドリブン経営」の記述を拝読しました。\n'
          + '製造業の DX 推進の現場では、まず営業〜生産計画の分断が隠れたボトルネックになっています。\n'
          + '同業他社での改善事例（リードタイム 22% 短縮）を 15 分でご紹介できればと思います。',
      },
    },
    {
      type: 'send',
      variant: '',
      time: '3 日前 09:00',
      title: 'Agent が 2 通目を送信',
      body: '—',
    },
    {
      type: 'add',
      variant: '',
      time: '10 日前',
      title: 'リードを生成',
      body: 'セグメント: 製造業 / 従業員 500+ / DX 部署新設あり。',
    },
  ],
  'l-003': [
    {
      type: 'reply',
      variant: 'pos',
      time: '3h ago',
      title: '資料請求の返信',
      body: '情報システム部の佐藤様より、製品資料と料金表の共有希望。',
    },
    {
      type: 'send',
      variant: 'accent',
      time: '1 日前',
      title: 'Agent が 2 通目を送信',
      body: '—',
    },
    {
      type: 'add',
      variant: '',
      time: '6 日前',
      title: 'リードを生成',
      body: 'セグメント: 総合商社 / DX 初期フェーズ。',
    },
  ],
}

// Catch-all timeline for leads without an explicit one
export const defaultTimeline = [
  {
    type: 'send',
    variant: '',
    time: '1 日前',
    title: 'Agent が初回メールを送信',
    body: '公開情報から推定した文脈で、業界・規模に合わせた件名を自動生成。',
  },
  {
    type: 'enrich',
    variant: '',
    time: '2 日前',
    title: 'エンリッチメント完了',
    body: '意思決定者と直近のトピックを抽出。',
  },
  {
    type: 'add',
    variant: '',
    time: '3 日前',
    title: 'リードを生成',
    body: 'ICP との一致度が閾値を超過し、パイプラインに追加。',
  },
]
