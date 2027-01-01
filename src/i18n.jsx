import { createContext, useContext } from 'react'
import { activeSchools, schoolMap } from './data.js'

// Every piece of on-screen text, in English and Japanese. Results sent to the Google Sheet stay
// in English so the ranking doesn't split by language.
const strings = {
  en: {
    brand: 'Prince of Tennis best face',
    allTeams: 'All teams',
    sortByTeam: 'Sort by team',
    chooseTeam: 'Choose a team',
    title: (n) => [null, `Top ${n}`, ' Faces'],
    sub: 'Pick the face you like better.',
    count: (n, total, team) => `Your Top ${n} from ${total} characters${team ? ` in ${team}` : ''}.`,
    start: 'Start →',
    resume: (team) => `Resume where I left off (${team})`,
    home: '⌂ Home',
    question: 'Which face do you like best?',
    back: '← Back',
    neitherHint: 'Like neither?',
    neither: 'Skip both ✕',
    skipOff: (n) => `Skipping is off now so your Top ${n} can be filled. Pick the face you like more.`,
    skipsLeft: (n) => `Skips left: ${n}`,
    skipWarnTitle: (n) => (n ? `Only ${n} skip${n === 1 ? '' : 's'} left` : 'No skips left'),
    skipWarnText: (n) => (n
      ? 'When your skips run out, you’ll have to choose from the faces that are left, even ones you aren’t interested in. You can also finish with a shorter list of only the ones you like.'
      : 'To fill a Top 9, you’d have to choose from the faces that are left, even ones you aren’t interested in. Or make a shorter list with only the ones you like.'),
    skipWarnOk: 'Got it',
    keepOpen: 'Only rank the ones I like',
    keepGoing: 'Keep going with everyone left',
    keepTitle: 'Who do you like?',
    keepText: 'Tap the faces you want in your ranking. The rest are left out, so your list can be shorter than 9.',
    keepConfirm: (n) => (n ? `Make my Top ${n} →` : 'Tap at least one face'),
    keepRanking: 'Ranking only the faces you chose.',
    smallPoolTitle: 'You selected fewer than 9 characters',
    smallPoolText: (n) => `Your selection only has ${n} characters, so your result will show ${n} faces instead of 9 and the grid will look uneven.`,
    smallPoolStart: 'Start anyway',
    smallPoolBack: 'Pick more teams',
    keys: 'Keyboard: ← left · → right · ↓ neither',
    yourResult: 'Your result',
    resultTitle: (n) => ['My ', `Top ${n}`, ' Faces'],
    imageTitle: (n) => `My Top ${n} Faces`,
    rank: (n) => `#${n}`,
    save: 'Save image',
    preparing: 'Preparing image…',
    startOver: 'Start over',
    downloadStarted: 'Download started. Check your Downloads folder.',
    imageFailed: 'Could not create the image',
    saveDialog: 'Save your image',
    pressHold: <>Press and hold the image, then choose <b>Save to Photos</b> or <b>Download image</b>.</>,
    inAppTip: <>Not working? Open this page in Chrome or Safari: tap <b>⋯</b> and choose <b>Open in browser</b>.</>,
    close: 'Close',
    noFaces: 'No faces picked',
    noFacesSub: 'You chose "Neither" for everyone, so there\'s no top list this time.',
    undo: '← Undo last choice',
    footer: <>For any bugs or errors, please leave a message on my wavebox.<br />Support &amp; thanks also appreciated!</>,
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
    otherLanguage: '日本語',
    otherLanguageLabel: 'Switch to Japanese',
    teamsCount: (n) => `${n} teams`,
    clearSelection: 'Clear selection',
    pickTeam: 'Pick at least one team to start.',
    about: 'About',
    updates: 'Updates',
    updatesTitle: 'Updates',
    // Newest first. Dates are YYYY-MM-DD and shown in the page language.
    updatesList: [
      {
        date: '2027-01-02',
        items: [
          'New: when your skips run out, you can make a shorter list with only the faces you like, instead of filling all 9 spots',
          'New photos for Antonio da Medanore, Julio Roman, Mars de Colon, Romeo Fernandez and Sedah (Spain)',
        ],
      },
      {
        date: '2026-11-19',
        items: ['New: a “Skips left” counter under the Skip button, and a heads-up when only a few skips remain'],
      },
      {
        date: '2026-11-05',
        items: ['New characters: Tetsuya Hara and Yoshiyuki Taira (U-17)'],
      },
      {
        date: '2026-11-01',
        items: ['New: the Global Ranking page, with the overall Top 20 as of November 1'],
      },
      {
        date: '2026-10-29',
        items: [
          'Your result now always has a full Top 9: “Skip both” turns off when skipping again would leave too few faces',
          'A heads-up now appears if the teams you pick have fewer than 9 characters',
        ],
      },
      {
        date: '2026-10-28',
        items: [
          'New team: Spain (all 8 players)',
          'New characters: Futa Kaji (U-17), Leon Wakefield (England)',
          'New photos for Atsushi Kisarazu, Shinya Yanagisawa, Kojiro Saeki, Silva Serra Banbieri, Prince Ludwig Chardard, Kiko Balentien and Kouichi Aragaki',
          'The total number of plays now shows at the bottom of the page',
          'New: this Updates page, and a tip on the start page for choosing teams',
        ],
      },
      {
        date: '2026-10-27',
        items: [
          'New team: England',
          'New characters: Liliadent Krauser (U-17), Ryo Kisarazu (Rokkaku)',
          'New birthday artwork photos for many characters',
          'Fixed: a quick double tap could pick a face you hadn’t seen yet',
          'Fixed: on iPhone, photos briefly showed as colored letters before loading',
          'Fixed: the saved-image preview looked squashed on iPads',
        ],
      },
      {
        date: '2026-10-26',
        items: [
          'If you skip a lot and end with fewer than 9, skipped characters now fill the empty spots',
          'The Start button is now above the photo grid',
        ],
      },
    ],
    teamTip: 'Tip: tick or untick the boxes to choose which teams are in your ranking.',
    teamTipClose: 'Got it',
    playCount: (n) => <>🎾 Played <b>{n.toLocaleString('en-US')}</b> times so far</>,
    contact: 'Contact',
    rankingNav: 'Global Ranking',
    rankingTitle: ['Global ', 'Ranking', null],
    rankingAsOf: (date, plays, n) => `Top ${n} as of ${date}, from ${plays.toLocaleString('en-US')} plays`,
    rankingPoints: 'Each #1 earns 9 points, #2 earns 8, down to 1 point for #9.',
    rankingScore: (points) => `${points.toLocaleString('en-US')} pts`,
    rankingNewsTitle: 'The Global Ranking is up!',
    rankingNewsText: (date, n) => `See the overall Top ${n} as of ${date}.`,
    rankingNewsOpen: 'See the ranking →',
    aboutTitle: 'About',
    madeBy: 'made by',
    imageCredit: 'sorter made by ube',
    imageScan: 'Scan to make your own Top 9',
    previewTitle: 'Preview',
    share: 'Save / Share',
    download: 'Download image',
    pressHoldShort: 'If nothing was saved, press and hold the image above.',
    filledNote: (picked, total) => `Your top ${picked} selection is less than ${total} so we have brought some characters back to fill in the empty spots.`,
    welcomeTitle: 'Before you start',
    welcomeText: (wavebox) => <>Some characters are still not available in this ranking.<br />We are collecting pictures for characters who are not present in <span className="nowrap">Rising Beat</span>. Please feel free to submit via {wavebox} (upload it first).</>,
    welcomeContinue: 'Continue →',
  },
  ja: {
    brand: 'テニプリ 好き顔ランキング',
    allTeams: '全チーム',
    sortByTeam: 'チームで選ぶ',
    chooseTeam: 'チームを選ぶ',
    title: (n) => ['好き顔', `TOP${n}`, null],
    sub: '好きな顔を選んでください。',
    count: (n, total, team) => `${team ? `${team}の` : ''}${total}人から、あなたのTOP${n}を。`,
    start: 'スタート →',
    resume: (team) => `続きから再開（${team}）`,
    home: '⌂ ホーム',
    question: 'どっちの顔が好き？',
    back: '← 戻る',
    neitherHint: 'どちらも違う？',
    neither: '両方スキップ ✕',
    skipOff: (n) => `TOP${n}を埋めるため、今はスキップできません。好きな方を選んでください。`,
    skipsLeft: (n) => `あと${n}回スキップできます`,
    skipWarnTitle: (n) => (n ? `残りのスキップは${n}回です` : 'スキップを使い切りました'),
    skipWarnText: (n) => (n
      ? 'スキップを使い切ると、残った人の中から選ぶことになります。その時は、好きな子だけの短いランキングにすることもできます。'
      : 'TOP9を埋めるには、興味のない子も含めて残った人の中から選ぶことになります。好きな子だけの短いランキングにすることもできます。'),
    skipWarnOk: 'OK',
    keepOpen: '好きな子だけでランキングを作る',
    keepGoing: '残り全員から選び続ける',
    keepTitle: '好きな子を選んでください',
    keepText: 'ランキングに入れたい子をタップしてください。選ばなかった子は入らないので、9人より少なくなることもあります。',
    keepConfirm: (n) => (n ? `TOP${n}を作る →` : '1人以上選んでください'),
    keepRanking: '選んだ子だけでランキング中です。',
    smallPoolTitle: '選んだのが9人未満です',
    smallPoolText: (n) => `選んだチームには${n}人しかいないため、結果は9人ではなく${n}人になり、グリッドが不揃いになります。`,
    smallPoolStart: 'このまま始める',
    smallPoolBack: 'チームを追加する',
    keys: 'キーボード：← 左 · → 右 · ↓ どちらも',
    yourResult: 'あなたの結果',
    resultTitle: (n) => ['私の好き顔', `TOP${n}`, null],
    imageTitle: (n) => `私の好き顔TOP${n}`,
    rank: (n) => `${n}位`,
    save: '画像を保存',
    preparing: '画像を準備中…',
    startOver: 'もう一度',
    downloadStarted: 'ダウンロードを開始しました。ダウンロードフォルダを確認してください。',
    imageFailed: '画像を作成できませんでした',
    saveDialog: '画像を保存',
    pressHold: <>画像を長押しして、<b>「写真に保存」</b>または<b>「画像をダウンロード」</b>を選んでください。</>,
    inAppTip: <>うまくいかない場合は、<b>⋯</b>から<b>「ブラウザで開く」</b>を選び、ChromeやSafariで開いてください。</>,
    close: '閉じる',
    noFaces: '選ばれた顔がありません',
    noFacesSub: '全員「両方スキップ」を選んだため、今回はランキングがありません。',
    undo: '← 最後の選択を取り消す',
    footer: <>不具合やエラーはwaveboxへメッセージをお願いします。<br />応援や感謝のメッセージも嬉しいです！</>,
    darkMode: 'ダークモード',
    lightMode: 'ライトモード',
    otherLanguage: 'English',
    otherLanguageLabel: '英語に切り替える',
    teamsCount: (n) => `${n}チーム`,
    clearSelection: '選択をクリア',
    pickTeam: 'チームを1つ以上選んでください。',
    about: 'About',
    updates: 'Updates',
    updatesTitle: '更新情報',
    updatesList: [
      {
        date: '2027-01-02',
        items: [
          'スキップを使い切った時、9人を埋めずに好きな子だけでランキングを作れるように',
          'スペインの写真を更新：アントニオ・ダ・メダノレ、フリオ・ロマン、マルス・デ・コロン、ロミオ・フェルナンデス、セダ',
        ],
      },
      {
        date: '2026-11-19',
        items: ['スキップボタンの下に残りのスキップ回数を表示し、残りわずかになるとお知らせを表示するように'],
      },
      {
        date: '2026-11-05',
        items: ['新キャラクター：原哲也、平善之（U-17）'],
      },
      {
        date: '2026-11-01',
        items: ['新ページ：11月1日時点の総合ランキングTOP20を公開'],
      },
      {
        date: '2026-10-29',
        items: [
          '結果が必ずTOP9になるように：スキップしすぎて人数が足りなくなる場合は「両方スキップ」が使えなくなります',
          '選んだチームが9人未満のときにお知らせを表示',
        ],
      },
      {
        date: '2026-10-28',
        items: [
          '新チーム：スペイン代表（全8人）',
          '新キャラクター：加治 風多（U-17）、レオン・ウェイクフィールド（イギリス）',
          '木更津 淳、柳沢慎也、佐伯虎次郎、シルバ・セラ・バンビエーリ、プランス・ルドヴィック・シャルダール、キコ・バレンティン、新垣浩一の写真を更新',
          'ページ下部にこれまでのプレイ回数を表示',
          'この更新情報ページと、スタート画面のチーム選択ヒントを追加',
        ],
      },
      {
        date: '2026-10-27',
        items: [
          '新チーム：イギリス代表',
          '新キャラクター：リリアデント・クラウザー（U-17）、木更津 亮（六角）',
          '多くのキャラクターに誕生日イラストの写真を追加',
          '修正：素早く2回タップすると、まだ見ていない顔が選ばれることがある問題',
          '修正：iPhoneで写真の読み込み前に色付きの文字が一瞬表示される問題',
          '修正：iPadで保存画像のプレビューがつぶれて見える問題',
        ],
      },
      {
        date: '2026-10-26',
        items: [
          'スキップが多くTOP9に満たない場合、スキップしたキャラクターで空いた枠を埋めるように',
          'スタートボタンを写真の上に移動',
        ],
      },
    ],
    teamTip: 'ヒント：チェックを付けたり外したりして、ランキングに入れるチームを選べます。',
    teamTipClose: 'OK',
    playCount: (n) => <>🎾 これまでのプレイ回数：<b>{n.toLocaleString('ja-JP')}</b>回</>,
    contact: 'Contact',
    rankingNav: '総合ランキング',
    rankingTitle: ['総合', 'ランキング', null],
    rankingAsOf: (date, plays, n) => `${date}時点のTOP${n}・${plays.toLocaleString('ja-JP')}回のプレイより`,
    rankingPoints: '1位は9点、2位は8点、9位は1点として集計しています。',
    rankingScore: (points) => `${points.toLocaleString('ja-JP')}点`,
    rankingNewsTitle: '総合ランキングを公開しました！',
    rankingNewsText: (date, n) => `${date}時点の総合ランキングTOP${n}をご覧いただけます。`,
    rankingNewsOpen: 'ランキングを見る →',
    aboutTitle: 'このサイトについて',
    madeBy: '制作',
    imageCredit: 'sorter made by ube',
    imageScan: 'QRコードからあなたのTOP9も作れます',
    previewTitle: 'プレビュー',
    share: '保存・共有',
    download: '画像をダウンロード',
    pressHoldShort: '保存されない場合は、上の画像を長押ししてください。',
    filledNote: (picked, total) => `選ばれたのが${picked}人で${total}人に満たなかったため、空いた枠にスキップしたキャラクターを戻しています。`,
    welcomeTitle: 'はじめに',
    welcomeText: (wavebox) => <>このランキングには、まだ登場していないキャラクターがいます。<span className="nowrap">Rising Beat（テニラビ）</span>に登場しないキャラクターの写真を<span className="nowrap">募集しています。</span><br />{wavebox}からお気軽にお送りください（画像のURLでお願いします）。</>,
    welcomeContinue: '次へ →',
  },
}

export const LangContext = createContext('en')

// Text plus name helpers for the current language.
export const useT = () => {
  const lang = useContext(LangContext)
  return { lang, ...textFor(lang) }
}

export const textFor = (lang) => {
  const t = strings[lang] || strings.en
  const ja = lang === 'ja'
  return {
    t,
    // Main name and the smaller name under it: Japanese first in Japanese mode.
    nameOf: (player) => (ja && player.nameJa ? player.nameJa : player.name),
    altNameOf: (player) => (ja ? player.name : player.nameJa),
    teamName,
    // A mix of teams: "All teams", one name, up to three joined with +, or a count.
    teamsLabel: (teams = []) => {
      if (teams.length === activeSchools.length) return t.allTeams
      if (teams.length <= 3) return teams.map(teamName).join(' + ')
      return t.teamsCount(teams.length)
    },
  }
  function teamName(team) {
    return team === 'all' ? t.allTeams : (ja && schoolMap[team].nameJa) || schoolMap[team].name
  }
}

// Renders [before, accent, after] with the middle part in the gradient accent style.
export const Accented = ({ parts }) => (
  <>
    {parts[0]}
    <span className="accent">{parts[1]}</span>
    {parts[2]}
  </>
)
