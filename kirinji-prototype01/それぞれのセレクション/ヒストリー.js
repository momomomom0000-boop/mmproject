(() => {
  const historyData = [
    {
      num: "1",
      year: "1996",
      period: "1996-1998 / 結成・デビュー",
      desc: "兄弟2人でキリンジを結成。1年でインディーズからメジャーデビューを果たし、1998年には1stアルバム『ペイパードライヴァーズミュージック』をリリース。11月には初のツアーを行う。",
      noteLabel: "1997.05 / INDIES",
      noteText: "『キリンジ』インディーズデビュー。兄弟2人による緻密な宅録とバンドサウンドの幕開け。",
      img: "https://placehold.co/600x400/2b2b2b/ffffff?text=1996-1998",
      alt: "1996年 結成期のイメージ"
    },
    {
      num: "2",
      year: "2000",
      period: "1999-2003 / 初期〜中期",
      desc: "『47'45\"』『3』『Fine』『For Beautiful Human Life』など、初期〜中期の傑作群を次々と発表。2003年には初の日本武道館公演を成功におさめる。",
      noteLabel: "2000.11 / ALBUM \"3\"",
      noteText: "「エイリアンズ」「グッデイ・グッバイ」収録。名盤の誕生と初の武道館公演へ。",
      img: "https://placehold.co/600x400/3a4f7a/ffffff?text=1999-2003",
      alt: "初期〜中期のイメージ"
    },
    {
      num: "3",
      year: "2006",
      period: "2004-2012 / 音楽性の広がり",
      desc: "それぞれのソロ活動と並行し、音楽的アプローチがさらに多様化。デビュー10周年を経験しながら、後期の名盤『7 -seven-』や『BUOYANCY』を生み出す。",
      noteLabel: "10th ANNIVERSARY",
      noteText: "それぞれのソロ活動と並行し、より深く多彩なアレンジへと進化した円熟期。",
      img: "https://placehold.co/600x400/2c5e50/ffffff?text=2004-2012",
      alt: "音楽性の広がりのイメージ"
    },
    {
      num: "4",
      year: "2013",
      period: "2013 / 兄弟時代の終わり",
      desc: "4月の全国ツアー最終公演をもって弟の泰行が脱退。7月には新メンバーを迎え、バンド「KIRINJI」として再始動することが発表された。",
      noteLabel: "2013.04.12 / NHK HALL",
      noteText: "全国ツアー最終公演をもって弟・堀込泰行が脱退。17年間の兄弟時代が幕を下ろす。",
      img: "https://placehold.co/600x400/5c3d46/ffffff?text=2013",
      alt: "兄弟時代の終わりのイメージ"
    }
  ];

  const tabs = document.querySelectorAll(".mm-history-tab");
  const yearEl = document.getElementById("mmHistoryYear");
  const contentEl = document.getElementById("mmHistoryContent");
  const numEl = document.getElementById("mmHistoryNum");
  const periodEl = document.getElementById("mmHistoryPeriod");
  const descEl = document.getElementById("mmHistoryDesc");
  const imgEl = document.getElementById("mmHistoryImg");
  const noteLabelEl = document.getElementById("mmHistoryNoteLabel");
  const noteTextEl = document.getElementById("mmHistoryNoteText");

  if (!tabs.length || !yearEl || !contentEl) return;

  let isAnimating = false;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.index);
      const data = historyData[idx];
      if (!data || tab.classList.contains("is-active") || isAnimating) return;

      isAnimating = true;
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      yearEl.classList.add("is-fading");
      contentEl.classList.add("is-fading");

      setTimeout(() => {
        yearEl.textContent = data.year;
        numEl.textContent = data.num;
        periodEl.textContent = data.period;
        descEl.textContent = data.desc;
        imgEl.src = data.img;
        imgEl.alt = data.alt;
        noteLabelEl.textContent = data.noteLabel;
        noteTextEl.textContent = data.noteText;

        yearEl.classList.remove("is-fading");
        contentEl.classList.remove("is-fading");
        isAnimating = false;
      }, 280);
    });
  });
})();