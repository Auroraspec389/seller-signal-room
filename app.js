"use strict";
/* Seller Signal Room — deterministic, local-first signal prioritization.
   Impact Score = (Signal Frequency x Severity Weight) + (Revenue Exposure / 25) */

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));


/* ---- i18n: UI language switcher (Seller Central language set) ---- */
const I18N = {
  en: { saveSnap:"Save snapshot", dismiss:"Not an issue", restore:"Restore dismissed", done:"Done", wFreq:"Frequency weight", wMoney:"Money weight", wNote:"Drag to re-rank live — the formula stays visible.", copyEvidence:"Copy evidence", lede:"Three consoles, three kinds of noise. Seller Signal Room joins them, clusters the real issues, scores impact with a formula you can inspect, and hands you this week's work in priority order.", fineprint:"Sample data is fictional. Your files are analyzed in your browser and never uploaded.", importNote:"Paste or upload CSV, XLSX, TXT/TSV (Amazon report), ODS or SpreadsheetML files — parsed locally, nothing uploaded. Headers may be in any order and in English, Chinese, Spanish, German, French, Italian, Portuguese or Japanese. Everything runs locally.", boardNote:"Every score shows its inputs. No black box: frequency × severity + revenue exposure ÷ 25. In FBA mode, delivery and packaging damage are Amazon-logistics issues: visible for claims, but they do not take Fix-now slots.", sprintNote:"Generated from the top clusters' playbook actions, sequenced Fix now → This week.", analyze:"Analyze my signals", fillSample:"Fill with sample data to test", chooseFile:"Choose file", reviewsFile:"Reviews file", returnsFile:"Return reasons file", termsFile:"Ad search terms file", navBoard:"Board", navSprint:"7-Day Sprint", navData:"Your Data", navMethod:"Method",
    eyebrow:"For solo sellers & small ops teams", h1:"Reviews, Returns, Ads — One Prioritized Board.",
    trySample:"Try the sample store", useOwn:"Use your own data", boardH:"Priority board",
    sprintH:"Your 7-day sprint", importH:"Bring your own signals", methodH:"Method, in the open",
    fixNow:"Fix now", thisWeek:"This week", monitor:"Monitor", adPlanH:"Ad action plan" },
  zh: { saveSnap:"保存快照", dismiss:"误报，忽略", restore:"恢复已忽略", done:"完成", wFreq:"频率权重", wMoney:"金额权重", wNote:"拖动实时重排——公式始终可见。", copyEvidence:"复制证据摘要", lede:"三个后台，三种噪音。Seller Signal Room 把它们合并、聚类真正的问题、用可查的公式打分，并按优先级排出你这周的工作。", fineprint:"示例数据为虚构。你的文件只在浏览器本地分析，绝不上传。", importNote:"粘贴或上传 CSV、XLSX、TXT/TSV（亚马逊报告）、ODS 或 SpreadsheetML 文件——本地解析，不上传。表头顺序任意，支持中英西德法意葡日等语言。全部在本地运行。", boardNote:"每个分数都展示输入，没有黑箱：频率 × 严重度 + 收入敞口 ÷ 25。FBA 模式下，配送与包装破损属于亚马逊物流问题：保留可见用于索赔，但不占立即修复名额。", sprintNote:"由排名靠前聚类的行动手册生成，按立即修复 → 本周处理排序。", analyze:"分析我的数据", fillSample:"用示例数据填充测试", chooseFile:"选择文件", reviewsFile:"评论文件", returnsFile:"退货原因文件", termsFile:"广告搜索词文件", navBoard:"看板", navSprint:"7天冲刺", navData:"你的数据", navMethod:"方法",
    eyebrow:"为个人卖家与小型运营团队而作", h1:"评论、退货、广告 — 一块优先级看板。",
    trySample:"试用示例店铺", useOwn:"使用我自己的数据", boardH:"优先级看板",
    sprintH:"你的7天冲刺计划", importH:"导入你的数据", methodH:"方法，完全公开",
    fixNow:"立即修复", thisWeek:"本周处理", monitor:"观察", adPlanH:"广告行动方案" },
  "zh-TW": { lede:"三個後台，三種噪音。Seller Signal Room 把它們合併、聚類真正的問題、用可查的公式打分，並按優先級排出你這週的工作。", fineprint:"範例資料為虛構。你的檔案只在瀏覽器本地分析，絕不上傳。", importNote:"貼上或上傳 CSV、XLSX、TXT/TSV（亞馬遜報告）、ODS 或 SpreadsheetML 檔案——本地解析，不上傳。表頭順序任意，支援多種語言。全部在本地運行。", analyze:"分析我的資料", fillSample:"用範例資料填充測試", chooseFile:"選擇檔案", reviewsFile:"評論檔案", returnsFile:"退貨原因檔案", termsFile:"廣告搜尋詞檔案", navBoard:"看板", navSprint:"7天衝刺", navData:"你的資料", navMethod:"方法",
    eyebrow:"為個人賣家與小型營運團隊而作", h1:"評論、退貨、廣告 — 一塊優先級看板。",
    trySample:"試用範例店鋪", useOwn:"使用我自己的資料", boardH:"優先級看板",
    sprintH:"你的7天衝刺計畫", importH:"匯入你的資料", methodH:"方法，完全公開",
    fixNow:"立即修復", thisWeek:"本週處理", monitor:"觀察", adPlanH:"廣告行動方案" },
  es: { saveSnap:"Guardar instantánea", dismiss:"No es un problema", restore:"Restaurar descartados", done:"Hecho", wFreq:"Peso de frecuencia", wMoney:"Peso monetario", wNote:"Arrastra para reordenar en vivo.", copyEvidence:"Copiar evidencia", lede:"Tres consolas, tres tipos de ruido. Seller Signal Room los une, agrupa los problemas reales, puntúa el impacto con una fórmula que puedes inspeccionar y te entrega el trabajo de la semana por prioridad.", fineprint:"Los datos de ejemplo son ficticios. Tus archivos se analizan en tu navegador y nunca se suben.", importNote:"Pega o sube archivos CSV, XLSX, TXT/TSV (informe de Amazon), ODS o SpreadsheetML: se procesan localmente, nada se sube. Los encabezados pueden estar en cualquier orden y en inglés, chino, español, alemán, francés, italiano, portugués o japonés. Todo funciona localmente.", boardNote:"Cada puntuación muestra sus entradas. Sin caja negra: frecuencia × severidad + exposición de ingresos ÷ 25. En modo FBA, la entrega y el daño de embalaje son de logística de Amazon: visibles para reclamaciones, sin ocupar «Corregir ya».", sprintNote:"Generado desde las acciones de los principales grupos, en orden Corregir ya → Esta semana.", analyze:"Analizar mis datos", fillSample:"Rellenar con datos de ejemplo", chooseFile:"Elegir archivo", reviewsFile:"Archivo de reseñas", returnsFile:"Archivo de devoluciones", termsFile:"Archivo de términos publicitarios", navBoard:"Tablero", navSprint:"Plan de 7 días", navData:"Tus datos", navMethod:"Método",
    eyebrow:"Para vendedores independientes y equipos pequeños", h1:"Reseñas, devoluciones, anuncios — un tablero priorizado.",
    trySample:"Probar la tienda de ejemplo", useOwn:"Usar mis datos", boardH:"Tablero de prioridades",
    sprintH:"Tu plan de 7 días", importH:"Importa tus datos", methodH:"Método, transparente",
    fixNow:"Corregir ya", thisWeek:"Esta semana", monitor:"Observar", adPlanH:"Plan de acción publicitaria" },
  de: { lede:"Drei Konsolen, drei Arten von Rauschen. Seller Signal Room verbindet sie, gruppiert die echten Probleme, bewertet die Auswirkung mit einer einsehbaren Formel und gibt Ihnen die Arbeit der Woche in Prioritätsreihenfolge.", fineprint:"Beispieldaten sind fiktiv. Ihre Dateien werden im Browser analysiert und nie hochgeladen.", importNote:"CSV-, XLSX-, TXT/TSV- (Amazon-Bericht), ODS- oder SpreadsheetML-Dateien einfügen oder hochladen — lokal verarbeitet, nichts wird hochgeladen. Kopfzeilen in beliebiger Reihenfolge und Sprache. Alles läuft lokal.", boardNote:"Jede Bewertung zeigt ihre Eingaben. Keine Blackbox: Häufigkeit × Schwere + Umsatzrisiko ÷ 25. Im FBA-Modus sind Lieferung und Verpackungsschäden Amazon-Logistik: sichtbar für Erstattungen, ohne Sofort-Plätze zu belegen.", sprintNote:"Aus den Maßnahmen der Top-Cluster erzeugt, Reihenfolge Sofort → Diese Woche.", analyze:"Meine Daten analysieren", fillSample:"Mit Beispieldaten füllen", chooseFile:"Datei wählen", reviewsFile:"Bewertungsdatei", returnsFile:"Retourendatei", termsFile:"Suchbegriffsdatei", navBoard:"Board", navSprint:"7-Tage-Plan", navData:"Ihre Daten", navMethod:"Methode",
    eyebrow:"Für Solo-Verkäufer & kleine Ops-Teams", h1:"Bewertungen, Retouren, Ads — ein priorisiertes Board.",
    trySample:"Beispiel-Shop testen", useOwn:"Eigene Daten nutzen", boardH:"Prioritäten-Board",
    sprintH:"Ihr 7-Tage-Plan", importH:"Eigene Daten importieren", methodH:"Methode, offen gelegt",
    fixNow:"Sofort beheben", thisWeek:"Diese Woche", monitor:"Beobachten", adPlanH:"Ads-Aktionsplan" },
  fr: { lede:"Trois consoles, trois types de bruit. Seller Signal Room les relie, regroupe les vrais problèmes, note l'impact avec une formule vérifiable et vous donne le travail de la semaine par priorité.", fineprint:"Les données d'exemple sont fictives. Vos fichiers sont analysés dans votre navigateur, jamais envoyés.", importNote:"Collez ou importez des fichiers CSV, XLSX, TXT/TSV (rapport Amazon), ODS ou SpreadsheetML — traités localement, rien n'est envoyé. En-têtes dans n'importe quel ordre et langue. Tout fonctionne en local.", boardNote:"Chaque score montre ses entrées. Pas de boîte noire : fréquence × gravité + exposition de revenus ÷ 25. En mode FBA, livraison et emballage relèvent de la logistique Amazon : visibles pour les réclamations, sans prendre les places urgentes.", sprintNote:"Généré depuis les actions des principaux groupes, ordre Corriger maintenant → Cette semaine.", analyze:"Analyser mes données", fillSample:"Remplir avec l'exemple", chooseFile:"Choisir un fichier", reviewsFile:"Fichier d'avis", returnsFile:"Fichier de retours", termsFile:"Fichier de termes publicitaires", navBoard:"Tableau", navSprint:"Plan 7 jours", navData:"Vos données", navMethod:"Méthode",
    eyebrow:"Pour vendeurs solo & petites équipes", h1:"Avis, retours, pubs — un tableau priorisé.",
    trySample:"Essayer la boutique démo", useOwn:"Utiliser mes données", boardH:"Tableau des priorités",
    sprintH:"Votre plan de 7 jours", importH:"Importez vos données", methodH:"Méthode, en toute transparence",
    fixNow:"Corriger maintenant", thisWeek:"Cette semaine", monitor:"Surveiller", adPlanH:"Plan d'action publicitaire" },
  it: { lede:"Tre console, tre tipi di rumore. Seller Signal Room le unisce, raggruppa i problemi reali, valuta l'impatto con una formula verificabile e ti consegna il lavoro della settimana in ordine di priorità.", fineprint:"I dati di esempio sono fittizi. I tuoi file sono analizzati nel browser e mai caricati.", importNote:"Incolla o carica file CSV, XLSX, TXT/TSV (report Amazon), ODS o SpreadsheetML — elaborati localmente, nulla viene caricato. Intestazioni in qualsiasi ordine e lingua. Tutto funziona in locale.", analyze:"Analizza i miei dati", fillSample:"Riempi con dati di esempio", chooseFile:"Scegli file", reviewsFile:"File recensioni", returnsFile:"File resi", termsFile:"File termini ads", navBoard:"Bacheca", navSprint:"Piano 7 giorni", navData:"I tuoi dati", navMethod:"Metodo",
    eyebrow:"Per venditori singoli e piccoli team", h1:"Recensioni, resi, ads — una bacheca prioritizzata.",
    trySample:"Prova il negozio demo", useOwn:"Usa i miei dati", boardH:"Bacheca delle priorità",
    sprintH:"Il tuo piano di 7 giorni", importH:"Importa i tuoi dati", methodH:"Metodo, trasparente",
    fixNow:"Correggi ora", thisWeek:"Questa settimana", monitor:"Monitora", adPlanH:"Piano d'azione ads" },
  pt: { lede:"Três consoles, três tipos de ruído. O Seller Signal Room os une, agrupa os problemas reais, pontua o impacto com uma fórmula verificável e entrega o trabalho da semana por prioridade.", fineprint:"Os dados de exemplo são fictícios. Seus arquivos são analisados no navegador e nunca enviados.", importNote:"Cole ou envie arquivos CSV, XLSX, TXT/TSV (relatório Amazon), ODS ou SpreadsheetML — processados localmente, nada é enviado. Cabeçalhos em qualquer ordem e idioma. Tudo funciona localmente.", analyze:"Analisar meus dados", fillSample:"Preencher com dados de exemplo", chooseFile:"Escolher arquivo", reviewsFile:"Arquivo de avaliações", returnsFile:"Arquivo de devoluções", termsFile:"Arquivo de termos de anúncios", navBoard:"Quadro", navSprint:"Plano de 7 dias", navData:"Seus dados", navMethod:"Método",
    eyebrow:"Para vendedores solo e equipes pequenas", h1:"Avaliações, devoluções, anúncios — um quadro priorizado.",
    trySample:"Testar a loja de exemplo", useOwn:"Usar meus dados", boardH:"Quadro de prioridades",
    sprintH:"Seu plano de 7 dias", importH:"Importe seus dados", methodH:"Método, transparente",
    fixNow:"Corrigir agora", thisWeek:"Esta semana", monitor:"Monitorar", adPlanH:"Plano de ação de anúncios" },
  ja: { lede:"3つの管理画面、3種類のノイズ。Seller Signal Room がそれらを統合し、本当の問題をクラスタリングし、確認できる式で影響度を採点し、今週の作業を優先順に提示します。", fineprint:"サンプルデータは架空です。ファイルはブラウザ内で分析され、アップロードされません。", importNote:"CSV、XLSX、TXT/TSV（Amazonレポート）、ODS、SpreadsheetML を貼り付けまたはアップロード——ローカル処理で、アップロードされません。ヘッダーは順序・言語を問いません。すべてローカルで動作します。", boardNote:"すべてのスコアに入力が表示されます。ブラックボックスなし：頻度 × 深刻度 + 売上リスク ÷ 25。FBAモードでは配送・梱包破損はAmazon物流の問題として表示のみで、緊急枠を占めません。", sprintNote:"上位クラスタのアクションから生成、今すぐ修正 → 今週の順。", analyze:"データを分析", fillSample:"サンプルで入力してテスト", chooseFile:"ファイルを選択", reviewsFile:"レビューファイル", returnsFile:"返品理由ファイル", termsFile:"広告検索語句ファイル", navBoard:"ボード", navSprint:"7日間プラン", navData:"あなたのデータ", navMethod:"手法",
    eyebrow:"個人セラーと小規模チームのために", h1:"レビュー、返品、広告 — 優先順位ボードひとつに。",
    trySample:"サンプルストアを試す", useOwn:"自分のデータを使う", boardH:"優先順位ボード",
    sprintH:"あなたの7日間プラン", importH:"データをインポート", methodH:"手法を公開",
    fixNow:"今すぐ修正", thisWeek:"今週", monitor:"様子見", adPlanH:"広告アクションプラン" },
  ko: { lede:"세 개의 콘솔, 세 종류의 노이즈. Seller Signal Room이 이를 합쳐 실제 문제를 클러스터링하고, 확인할 수 있는 공식으로 영향도를 채점해 이번 주 작업을 우선순위로 제공합니다.", fineprint:"샘플 데이터는 가상입니다. 파일은 브라우저에서 분석되며 업로드되지 않습니다.", importNote:"CSV, XLSX, TXT/TSV(아마존 보고서), ODS, SpreadsheetML 파일을 붙여넣거나 업로드하세요 — 로컬 처리되며 업로드되지 않습니다. 헤더 순서와 언어는 자유롭습니다.", analyze:"내 데이터 분석", fillSample:"샘플 데이터로 채워 테스트", chooseFile:"파일 선택", reviewsFile:"리뷰 파일", returnsFile:"반품 사유 파일", termsFile:"광고 검색어 파일", navBoard:"보드", navSprint:"7일 플랜", navData:"내 데이터", navMethod:"방법",
    eyebrow:"개인 셀러와 소규모 운영팀을 위해", h1:"리뷰, 반품, 광고 — 하나의 우선순위 보드.",
    trySample:"샘플 스토어 체험", useOwn:"내 데이터 사용", boardH:"우선순위 보드",
    sprintH:"7일 실행 플랜", importH:"데이터 가져오기", methodH:"방법 공개",
    fixNow:"즉시 수정", thisWeek:"이번 주", monitor:"모니터링", adPlanH:"광고 실행 계획" },
  vi: { lede:"Ba bảng điều khiển, ba loại nhiễu. Seller Signal Room kết nối chúng, gom các vấn đề thật, chấm điểm tác động bằng công thức minh bạch và đưa ra công việc tuần này theo ưu tiên.", fineprint:"Dữ liệu mẫu là hư cấu. Tệp của bạn được phân tích trong trình duyệt, không bao giờ tải lên.", importNote:"Dán hoặc tải lên CSV, XLSX, TXT/TSV (báo cáo Amazon), ODS hoặc SpreadsheetML — xử lý cục bộ, không tải lên. Tiêu đề theo thứ tự và ngôn ngữ bất kỳ.", analyze:"Phân tích dữ liệu của tôi", fillSample:"Điền dữ liệu mẫu để thử", chooseFile:"Chọn tệp", reviewsFile:"Tệp đánh giá", returnsFile:"Tệp lý do trả hàng", termsFile:"Tệp từ khóa quảng cáo", navBoard:"Bảng", navSprint:"Kế hoạch 7 ngày", navData:"Dữ liệu của bạn", navMethod:"Phương pháp",
    eyebrow:"Cho người bán cá nhân & đội nhỏ", h1:"Đánh giá, trả hàng, quảng cáo — một bảng ưu tiên.",
    trySample:"Thử cửa hàng mẫu", useOwn:"Dùng dữ liệu của tôi", boardH:"Bảng ưu tiên",
    sprintH:"Kế hoạch 7 ngày của bạn", importH:"Nhập dữ liệu của bạn", methodH:"Phương pháp minh bạch",
    fixNow:"Sửa ngay", thisWeek:"Tuần này", monitor:"Theo dõi", adPlanH:"Kế hoạch quảng cáo" },
  th: { lede:"สามคอนโซล สามเสียงรบกวน Seller Signal Room รวมเข้าด้วยกัน จัดกลุ่มปัญหาจริง ให้คะแนนผลกระทบด้วยสูตรที่ตรวจสอบได้ และจัดงานสัปดาห์นี้ตามลำดับความสำคัญ", fineprint:"ข้อมูลตัวอย่างเป็นข้อมูลสมมติ ไฟล์ของคุณวิเคราะห์ในเบราว์เซอร์ ไม่เคยอัปโหลด", importNote:"วางหรืออัปโหลด CSV, XLSX, TXT/TSV (รายงาน Amazon), ODS หรือ SpreadsheetML — ประมวลผลในเครื่อง ไม่มีการอัปโหลด หัวตารางลำดับและภาษาใดก็ได้", analyze:"วิเคราะห์ข้อมูลของฉัน", fillSample:"เติมข้อมูลตัวอย่างเพื่อทดสอบ", chooseFile:"เลือกไฟล์", reviewsFile:"ไฟล์รีวิว", returnsFile:"ไฟล์เหตุผลคืนสินค้า", termsFile:"ไฟล์คำค้นหาโฆษณา", navBoard:"บอร์ด", navSprint:"แผน 7 วัน", navData:"ข้อมูลของคุณ", navMethod:"วิธีการ",
    eyebrow:"สำหรับผู้ขายรายย่อยและทีมเล็ก", h1:"รีวิว คืนสินค้า โฆษณา — บอร์ดจัดลำดับเดียว",
    trySample:"ลองร้านตัวอย่าง", useOwn:"ใช้ข้อมูลของฉัน", boardH:"บอร์ดลำดับความสำคัญ",
    sprintH:"แผน 7 วันของคุณ", importH:"นำเข้าข้อมูลของคุณ", methodH:"วิธีการที่โปร่งใส",
    fixNow:"แก้ทันที", thisWeek:"สัปดาห์นี้", monitor:"ติดตาม", adPlanH:"แผนปฏิบัติการโฆษณา" },
  hi: { lede:"तीन कंसोल, तीन तरह का शोर। Seller Signal Room इन्हें जोड़ता है, असली समस्याओं को समूहित करता है, जाँच योग्य सूत्र से प्रभाव आँकता है और इस सप्ताह का काम प्राथमिकता से देता है।", fineprint:"नमूना डेटा काल्पनिक है। आपकी फ़ाइलें ब्राउज़र में विश्लेषित होती हैं, कभी अपलोड नहीं होतीं।", importNote:"CSV, XLSX, TXT/TSV (Amazon रिपोर्ट), ODS या SpreadsheetML फ़ाइलें चिपकाएँ या अपलोड करें — स्थानीय रूप से संसाधित, कुछ अपलोड नहीं होता। शीर्षक किसी भी क्रम और भाषा में हो सकते हैं।", analyze:"मेरा डेटा विश्लेषण करें", fillSample:"नमूना डेटा से भरकर परीक्षण करें", chooseFile:"फ़ाइल चुनें", reviewsFile:"समीक्षा फ़ाइल", returnsFile:"रिटर्न कारण फ़ाइल", termsFile:"विज्ञापन खोज शब्द फ़ाइल", navBoard:"बोर्ड", navSprint:"7-दिन योजना", navData:"आपका डेटा", navMethod:"विधि",
    eyebrow:"एकल विक्रेताओं और छोटी टीमों के लिए", h1:"समीक्षाएँ, रिटर्न, विज्ञापन — एक प्राथमिकता बोर्ड।",
    trySample:"नमूना स्टोर आज़माएँ", useOwn:"मेरा डेटा उपयोग करें", boardH:"प्राथमिकता बोर्ड",
    sprintH:"आपकी 7-दिन योजना", importH:"अपना डेटा आयात करें", methodH:"विधि, पारदर्शी",
    fixNow:"अभी ठीक करें", thisWeek:"इस सप्ताह", monitor:"निगरानी", adPlanH:"विज्ञापन कार्य योजना" },
  ta: { lede:"மூன்று கன்சோல்கள், மூன்று வகை இரைச்சல். Seller Signal Room அவற்றை இணைத்து, உண்மையான பிரச்சினைகளைக் குழுவாக்கி, சரிபார்க்கக்கூடிய சூத்திரத்தால் தாக்கத்தை மதிப்பிட்டு, இந்த வார வேலையை முன்னுரிமையில் தருகிறது.", fineprint:"மாதிரி தரவு கற்பனையானது. உங்கள் கோப்புகள் உலாவியில் பகுப்பாய்வு செய்யப்படும், ஒருபோதும் பதிவேற்றப்படாது.", importNote:"CSV, XLSX, TXT/TSV (Amazon அறிக்கை), ODS அல்லது SpreadsheetML கோப்புகளை ஒட்டவும் அல்லது பதிவேற்றவும் — உள்ளூரில் செயலாக்கப்படும், எதுவும் பதிவேற்றப்படாது. தலைப்புகள் எந்த வரிசையிலும் மொழியிலும் இருக்கலாம்.", analyze:"என் தரவைப் பகுப்பாய்வு செய்", fillSample:"மாதிரி தரவால் நிரப்பி சோதிக்கவும்", chooseFile:"கோப்பைத் தேர்வுசெய்", reviewsFile:"மதிப்புரை கோப்பு", returnsFile:"திருப்பக் காரண கோப்பு", termsFile:"விளம்பர தேடல் சொல் கோப்பு", navBoard:"பலகை", navSprint:"7 நாள் திட்டம்", navData:"உங்கள் தரவு", navMethod:"முறை",
    eyebrow:"தனி விற்பனையாளர்கள் மற்றும் சிறு குழுக்களுக்கு", h1:"மதிப்புரைகள், திருப்பங்கள், விளம்பரங்கள் — ஒரு முன்னுரிமை பலகை.",
    trySample:"மாதிரி கடையை முயற்சிக்கவும்", useOwn:"என் தரவைப் பயன்படுத்தவும்", boardH:"முன்னுரிமை பலகை",
    sprintH:"உங்கள் 7 நாள் திட்டம்", importH:"உங்கள் தரவை இறக்குமதி செய்யவும்", methodH:"முறை, வெளிப்படையாக",
    fixNow:"இப்போதே சரிசெய்", thisWeek:"இந்த வாரம்", monitor:"கண்காணி", adPlanH:"விளம்பர செயல் திட்டம்" },
};
let lang = localStorage.getItem("ssr-lang") || "en";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  const sel = $("#langSel"); if (sel) sel.value = lang;
}

const TAX = Object.fromEntries(window.SAMPLE_DATA.taxonomy.map((t) => [t.cluster_id, t]));
let current = null;
let lastAdPlan = null;
const weights = { freq: 1, money: 1 };
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("ssr-" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("ssr-" + k, JSON.stringify(v)); } catch {} },
};
let dismissed = new Set(store.get("dismissed", []));
let sprintDone = new Set(store.get("sprintDone", []));
let fulfillmentMode = "fba"; // {name, kind, reviews, returns, terms, board}

function analyze(product) {
  const clusters = {};
  const ensure = (cid) => (clusters[cid] ??= {
    id: cid, reviews: [], returnCount: 0, refunds: 0,
    problemClicks: 0, wastedSpend: 0, adSpend: 0, adOrders: 0, terms: [],
  });
  for (const r of product.reviews) if (TAX[r.cluster_id]) ensure(r.cluster_id).reviews.push(r);
  for (const r of product.returns) {
    if (!TAX[r.cluster_id]) continue;
    const c = ensure(r.cluster_id);
    c.returnCount += Number(r.count) || 0;
    c.refunds += Number(r.refund_total_usd) || 0;
  }
  for (const t of product.terms) {
    if (!TAX[t.cluster_id]) continue;
    const c = ensure(t.cluster_id);
    c.terms.push(t);
    c.adSpend += Number(t.spend_usd) || 0;
    c.adOrders += Number(t.orders) || 0;
    if ((Number(t.orders) || 0) === 0 && t.intent === "problem" && (Number(t.clicks) || 0) >= 10) {
      c.wastedSpend += Number(t.spend_usd) || 0;
      c.problemClicks += Number(t.clicks) || 0;
    }
  }
  const board = Object.values(clusters).map((c) => {
    const tax = TAX[c.id];
    const severity = Number(tax.severity_weight);
    const freq = c.reviews.length + c.returnCount + c.problemClicks / 20;
    const exposure = c.refunds + c.wastedSpend;
    const score = freq * severity * weights.freq + (exposure / 25) * weights.money;
    const fbaResponsible = fulfillmentMode === "fba" && (c.id === "CL03" || c.id === "CL08");
    const band = c.id === "CL10" ? "amplify" : fbaResponsible ? "monitor"
      : score >= 100 ? "fix" : score >= 40 ? "week" : "monitor";
    return { ...c, label: tax.label, description: tax.description, severity, freq, exposure, score, band, fbaResponsible,
             actions: [tax.action_1, tax.action_2, tax.action_3] };
  }).filter((c) => (c.band === "amplify" || c.score > 0) && !dismissed.has(c.id)).sort((a, b) => b.score - a.score);
  return board;
}

function sprintPlan(board) {
  const ranked = board.filter((c) => (c.band === "fix" || c.band === "week") && !c.fbaResponsible);
  const pool = ranked.length ? ranked : board.filter((c) => c.band === "monitor" && !c.fbaResponsible).slice(0, 2);
  const plan = [];
  // Round-robin: start every top workstream in week one instead of
  // finishing one cluster before touching the next.
  for (let i = 0; i < 3 && plan.length < 7; i++) {
    for (const c of pool) {
      if (plan.length >= 7) break;
      if (c.actions[i]) plan.push({ day: plan.length + 1, action: c.actions[i], cluster: c });
    }
  }
  const fba = board.filter((c) => c.fbaResponsible && c.returnCount > 0);
  if (fba.length && plan.length < 7) {
    const units = fba.reduce((s, c) => s + c.returnCount, 0);
    plan.push({ day: plan.length + 1,
      action: `File FBA reimbursement claims for the ${units} delivery/packaging-damage returns (Amazon logistics, not a listing fix) and log case IDs`,
      cluster: fba[0] });
  }
  while (plan.length < 7 && pool.length) {
    plan.push({ day: plan.length + 1, action: "Re-measure: pull fresh reviews, returns, and search terms; re-run the board and compare scores.", cluster: pool[0] });
  }
  return plan;
}

function snapshotDelta(c) {
  const snap = store.get("snapshot", null);
  if (!snap || !(c.id in snap.scores)) return "";
  const d = c.score - snap.scores[c.id];
  if (Math.abs(d) < 0.05) return "";
  return ` <small class="${d > 0 ? "up" : "down"}">${d > 0 ? "▲" : "▼"}${Math.abs(d).toFixed(1)}</small>`;
}
function card(c) {
  const worst = [...c.reviews].sort((a, b) => a.rating - b.rating)[0];
  return `<article class="card">
    <header><h4>${esc(c.label)}</h4><span class="score">${c.score.toFixed(1)}${snapshotDelta(c)}</span></header>
    <div class="evidence">
      <span class="chip"><b>${c.reviews.length}</b> reviews</span>
      <span class="chip"><b>${c.returnCount}</b> returns · ${money(c.refunds)}</span>
      <span class="chip"><b>${c.problemClicks}</b> problem clicks</span>
      <span class="chip">zero-order problem spend <b>${money(c.wastedSpend)}</b></span>
      ${c.fbaResponsible ? `<span class="chip fba">FBA · Amazon logistics — claim, don't fix</span>` : ""}
    </div>
    ${worst ? `<p class="quote">“${esc(worst.title)}” — ${esc(worst.body)}</p>` : ""}
    <details><summary>Why this score?</summary>
      <p>Frequency ${c.freq.toFixed(2)} (${c.reviews.length} reviews + ${c.returnCount} returns + ${c.problemClicks}÷20 problem clicks)
      × severity ${c.severity} = ${(c.freq * c.severity).toFixed(1)}<br>
      Revenue exposure ${money(c.exposure)} (${money(c.refunds)} refunds + ${money(c.wastedSpend)} zero-order problem-term spend) ÷ 25 = ${(c.exposure / 25).toFixed(1)}<br>
      <strong>Total ${c.score.toFixed(1)}</strong></p>
      <p>${esc(c.description)}</p>
      <ul>${c.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
      <button class="btn small copy-evidence" data-cluster="${c.id}">${t("copyEvidence")}</button>
      <button class="btn small dismiss-cluster" data-cluster="${c.id}">${t("dismiss")}</button>
    </details>
  </article>`;
}


/* ---- Ad action plan: negative-keyword tiers + scale-up terms ----
   Relevance = term shares a token with the product name/kind (or a taxonomy
   keyword). Price = product price, else the modal single-order price implied
   by the ads report. Thresholds are shown on the page so sellers can audit. */
function adPlan(product) {
  const terms = product.terms.map((x) => ({
    term: String(x.term || ""), clicks: Number(x.clicks) || 0,
    spend: Number(x.spend_usd) || 0, orders: Number(x.orders) || 0,
    sales: Number(x.revenue_usd) || 0,
  })).filter((x) => x.term && x.clicks > 0);
  if (!terms.length) return "";
  const totalSpend = terms.reduce((s, x) => s + x.spend, 0);
  const totalSales = terms.reduce((s, x) => s + x.sales, 0);
  const acctAcos = totalSales ? totalSpend / totalSales : 0;
  const single = terms.filter((x) => x.orders === 1 && x.sales > 0);
  let price = Number(product.price) || 0;
  if (!price && single.length >= 5) {
    const buckets = new Map();
    for (const x of single) { const p = Math.round(x.sales * 100) / 100; buckets.set(p, (buckets.get(p) || 0) + 1); }
    price = [...buckets.entries()].sort((a, b) => b[1] - a[1])[0][0];
  }
  if (!price) { const o = terms.reduce((s, x) => s + x.orders, 0); price = o ? totalSales / o : 20; }
  const stop = new Set("the and for with your our this that from pack set of a an in on to".split(" "));
  const prodTokens = new Set(`${product.name || ""} ${product.kind || ""} ${product.returns.map((r) => r.product_name || "").join(" ")}`
    .toLowerCase().match(/[a-z][a-z0-9]{2,}/g)?.filter((w) => !stop.has(w)) || []);
  const taxWords = new Set(window.SAMPLE_DATA.taxonomy.flatMap((c) => String(c.keywords || "").split(";")
    .flatMap((k) => k.trim().toLowerCase().split(/\s+/))).filter((w) => w.length >= 4));
  for (const x of terms) {
    const words = x.term.toLowerCase().match(/[a-z][a-z0-9]{2,}/g) || [];
    x.relevant = words.some((w) => prodTokens.has(w) || taxWords.has(w));
    x.acos = x.sales ? x.spend / x.sales : Infinity;
    x.share = totalSpend ? x.spend / totalSpend : 0;
    x.cvr = x.clicks ? x.orders / x.clicks : 0;
  }
  const bySpend = (a, b) => b.spend - a.spend;
  const tierA = terms.filter((x) => !x.relevant && !x.orders && x.spend > 0.5 * price).sort(bySpend);
  const tierB1 = terms.filter((x) => !x.relevant && x.orders > 0 && x.spend > 0.25 * price).sort(bySpend);
  const tierB2 = terms.filter((x) => x.relevant && !x.orders && x.clicks >= 10 && x.spend >= price).sort(bySpend);
  const tierC = terms.filter((x) => x.relevant && x.orders > 0 && x.spend >= 0.5 * price &&
    x.acos > Math.max(0.4, 1.5 * acctAcos)).sort(bySpend);
  const scale = terms.filter((x) => x.relevant && x.orders >= 1 && x.acos <= Math.min(0.3, acctAcos || 0.3))
    .sort((a, b) => b.orders - a.orders || b.sales - a.sales).slice(0, 8);
  const row = (x, tier, action) => `<tr><td class="tier-${tier.toLowerCase()}">${tier}</td>
    <td>${esc(x.term)}</td><td>${money(x.spend)} (${(100 * x.share).toFixed(1)}%)</td>
    <td>${x.clicks}</td><td>${x.orders}</td>
    <td>${x.sales ? (100 * x.acos).toFixed(0) + "%" : "—"}</td><td>${action}</td></tr>`;
  const negList = [...tierA, ...tierB2].map((x) => x.term).join("\n");
  lastAdPlan = { tierA, tierB1, tierB2, tierC, scale, price, acctAcos };
  const savedA = tierA.reduce((s, x) => s + x.spend, 0);
  return `<h2>${t("adPlanH")}</h2>
  <p class="section-note">Negative-keyword tiers use your product price (${money(price)}) as the yardstick:
  a term that burns more than half a unit's price with nothing back is urgent. Relevance = the term
  shares wording with your product name or a known problem keyword. Account ACOS here: ${acctAcos ? (100 * acctAcos).toFixed(1) + "%" : "—"}.</p>
  <table class="plan-table"><tr><th>Tier</th><th>Search term</th><th>Spend (share)</th><th>Clicks</th><th>Orders</th><th>ACOS</th><th>Action</th></tr>
  ${tierA.slice(0, 10).map((x) => row(x, "A", "Negative exact — now. Irrelevant, zero sales, spend &gt; 50% of price.")).join("")}
  ${tierB1.slice(0, 6).map((x) => row(x, "B", "Optimize/watch. Irrelevant but converting — cap bids; negative phrase if ACOS climbs above account average.")).join("")}
  ${tierB2.slice(0, 6).map((x) => row(x, "B", "Negative exact. Relevant but zero conversion after heavy spend — check listing match first.")).join("")}
  ${tierC.slice(0, 6).map((x) => row(x, "C", "Consider negative exact or bid −30–50%. Relevant, converting, but ACOS far above account.")).join("")}
  ${!tierA.length && !tierB1.length && !tierB2.length && !tierC.length ? `<tr><td colspan="7">No term crosses the negative thresholds in this data. Good hygiene.</td></tr>` : ""}
  </table>
  ${negList ? `<button class="btn small" id="copyNeg">Copy Tier A+B negative-exact list (${tierA.length + tierB2.length} terms)</button>
  <span class="fineprint"> Tier A alone frees ${money(savedA)} of spend in this period.</span>` : ""}
  <h3>Scale up: proven terms to fund</h3>
  <p class="section-note">Relevant terms converting at or below ${Math.min(30, Math.round(100 * (acctAcos || 0.3)))}% ACOS.
  Harvest them into an exact-match campaign, shift the freed Tier A budget here (+20–30% daily budget),
  raise bids 10–15% only if impression share is capped, and mirror their wording in your title,
  bullets, and Sponsored Brands headline.</p>
  <table class="plan-table"><tr><th>Search term</th><th>Orders</th><th>CVR</th><th>ACOS</th><th>Spend</th><th>Next move</th></tr>
  ${scale.map((x) => `<tr><td>${esc(x.term)}</td><td>${x.orders}</td><td>${(100 * x.cvr).toFixed(1)}%</td>
    <td>${(100 * x.acos).toFixed(0)}%</td><td>${money(x.spend)}</td>
    <td>Exact-match harvest + budget up</td></tr>`).join("") ||
    `<tr><td colspan="6">No term yet converts efficiently enough to scale. Fix the board first, then re-check.</td></tr>`}
  </table>`;
}

function render(product, scroll = true) {
  const board = analyze(product);
  current = { ...product, board };
  $("#app").hidden = false;

  const totalRefunds = board.reduce((s, c) => s + c.refunds, 0);
  const totalWasted = board.reduce((s, c) => s + c.wastedSpend, 0);
  const adSpend = product.terms.reduce((s, x) => s + (Number(x.spend_usd) || 0), 0);
  const adSales = product.terms.reduce((s, x) => s + (Number(x.revenue_usd) || 0), 0);
  const adOrders = product.terms.reduce((s, x) => s + (Number(x.orders) || 0), 0);
  const zeroOrderSpend = product.terms.filter((x) => !(Number(x.orders) > 0))
    .reduce((s, x) => s + (Number(x.spend_usd) || 0), 0);
  const returnUnits = product.returns.reduce((s, x) => s + (Number(x.count) || 0), 0);
  const refundNote = product.refundEstimated ? ` · refunds estimated from ${product.refundSource || "unit price"}`
    : returnUnits && !totalRefunds ? " · refund amount not in this export, so refunds count as $0 — add a unit price below to estimate" : "";
  const adsLine = product.terms.length
    ? `Ads: ${money(adSpend)} spend · ${money(adSales)} sales · ${adOrders} orders` +
      (adSales ? ` · ACOS ${(100 * adSpend / adSales).toFixed(1)}%` : "") +
      ` · zero-order spend ${money(zeroOrderSpend)} (exploration; only problem-keyword terms count as waste above)`
    : "";
  const returnsLine = returnUnits ? `Returns: ${returnUnits} units${refundNote}` : "";
  const top = board.find((c) => c.band === "fix") || board[0];
  $("#summary").innerHTML = `
    <div class="stat"><div class="num">${esc(product.name)}</div><div class="lbl">${esc(product.kind || "Your product")} · ${product.reviews.length} reviews · ${product.terms.length} search terms</div></div>
    <div class="stat"><div class="num">${money(totalRefunds + totalWasted)}</div><div class="lbl">revenue exposure (${money(totalRefunds)} refunds + ${money(totalWasted)} zero-order problem-term spend)</div></div>
    <div class="stat"><div class="num">${top ? esc(top.label) : "—"}</div><div class="lbl">top priority · impact ${top ? top.score.toFixed(1) : "0"}</div></div>
    ${adsLine || returnsLine ? `<div class="stat wide"><div class="lbl">${esc([adsLine, returnsLine].filter(Boolean).join("  ·  "))}</div></div>` : ""}`;

  const lanes = [["fix", t("fixNow"), "≥ 100"], ["week", t("thisWeek"), "40–99"], ["monitor", t("monitor"), "< 40"]];
  $("#lanes").innerHTML = lanes.map(([band, title, range]) => {
    const items = board.filter((c) => c.band === band);
    return `<div class="lane"><h3><span class="dot ${band}"></span>${title} <small style="color:var(--muted)">${range}</small></h3>
      ${items.length ? items.map(card).join("") : `<p class="empty">Nothing here. Good.</p>`}</div>`;
  }).join("");

  const amp = board.find((c) => c.band === "amplify");
  if (amp && amp.reviews.length) {
    // Experience vocabulary only: product nouns (bulb, light...) and generic
    // praise (great, good) tell a seller nothing. What matters is the effect
    // buyers describe: warmth, brightness, ambience, ease, savings...
    const EXPERIENCE = [
      "warm", "cozy", "cosy", "bright", "brightness", "glow", "glowing", "soft light",
      "natural light", "daylight", "warm white", "cool white", "color", "colour",
      "ambiance", "ambience", "atmosphere", "relaxing", "comfortable", "inviting",
      "dimmable", "dimmer", "flicker-free", "no flicker", "quiet", "no buzzing",
      "easy to install", "easy install", "screwed right in", "fits perfectly", "perfect fit",
      "long lasting", "lasts", "durable", "sturdy", "well made", "quality",
      "energy saving", "saves energy", "efficient", "low heat", "cool to the touch",
      "value", "worth it", "affordable", "bargain", "replaced", "upgrade",
      "reading", "bedroom", "kitchen", "living room", "bathroom", "porch", "lamp",
      "instant on", "turns on instantly", "even light", "no glare", "gentle",
      "beautiful", "lovely", "pleasant", "crisp", "clear", "vivid", "rich",
      "leakproof", "no leaks", "keeps cold", "keeps hot", "ice cold", "insulated",
      "lightweight", "portable", "easy to clean", "comfortable grip", "fits in",
      "gentle on skin", "no pulling", "easy to use", "works well", "effective",
    ];
    const freq = {};
    for (const r of amp.reviews) {
      const text = `${r.title || ""} ${r.body || ""}`.toLowerCase();
      for (const w of EXPERIENCE) if (text.includes(w)) freq[w] = (freq[w] || 0) + 1;
    }
    const phrases = Object.entries(freq).filter(([, n]) => n >= 2)
      .sort((a, b) => b[1] - a[1]).slice(0, 8);
    const negative = /\b(not|no|never|broke|broken|didn't|doesn't|don't|but|however|stopped|failed|dead)\b/i;
    const quotes = [...amp.reviews]
      .filter((r) => !negative.test(`${r.title || ""} ${r.body || ""}`))
      .sort((a, b) => (b.rating || 0) - (a.rating || 0) ||
        (`${b.title} ${b.body}`.length - `${a.title} ${a.body}`.length))
      .slice(0, 2);
    $("#amplify").innerHTML = `<div class="amplify">
      <h3 style="margin-top:0">✦ Amplify what buyers already love</h3>
      <p>Not every signal is a problem. <strong>${amp.reviews.length} positive reviews</strong> in this
      dataset praise the same things — that is free, credible ad copy your buyers wrote for you.
      It stays out of the fix queue on purpose: protect what works while you repair what doesn't.</p>
      ${phrases.length ? `<p class="fineprint">Experience words buyers repeat (product nouns and generic praise filtered out):</p>
      <div class="phrases">${phrases.map(([w, n]) => `<span class="phrase">${esc(w)} ×${n}</span>`).join("")}</div>` : ""}
      ${quotes.map((r) => `<p class="quote">“${esc(r.title)}” — ${esc(r.body)}</p>`).join("")}
      <p><strong>Put it to work this week:</strong></p>
      <ul>${amp.actions.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    </div>`;
  } else {
    $("#amplify").innerHTML = `<div class="amplify">
      <h3 style="margin-top:0">✦ Amplify what buyers already love</h3>
      <p>No positive-delight reviews in this dataset yet. When buyers start praising the same
      thing repeatedly, it will show up here as ready-to-use proof for your listing and ads —
      kept separate from the fix queue so strengths are never mistaken for problems.</p>
    </div>`;
  }

  $("#adPlan").innerHTML = adPlan(product);
  const copyBtn = $("#copyNeg");
  if (copyBtn) copyBtn.addEventListener("click", async () => {
    const rows = [...document.querySelectorAll("#adPlan .plan-table tr")].slice(1)
      .filter((tr) => /^[AB]$/.test(tr.cells[0]?.textContent.trim()) && /Negative exact/.test(tr.cells[6]?.textContent))
      .map((tr) => tr.cells[1].textContent.trim());
    try { await navigator.clipboard.writeText(rows.join("\n")); copyBtn.textContent = `Copied ${rows.length} terms`; }
    catch { copyBtn.textContent = "Copy failed — select the terms manually"; }
  });
  $("#sprintList").innerHTML = sprintPlan(board).map((p) => {
    const key = p.cluster.id + ":" + p.action.slice(0, 40);
    const done = sprintDone.has(key);
    return `<li class="${done ? "done" : ""}"><label class="check"><input type="checkbox" class="sprint-check" data-key="${esc(key)}" ${done ? "checked" : ""}></label><div>${esc(p.action)}<small>${esc(p.cluster.label)} · impact ${p.cluster.score.toFixed(1)} · ${p.cluster.reviews.length} reviews · ${p.cluster.returnCount} returns (${money(p.cluster.refunds)}) · ${p.cluster.problemClicks} problem clicks</small></div></li>`;
  }).join("");
  const snap = store.get("snapshot", null);
  $("#snapshotNote").textContent = snap
    ? `Snapshot ${snap.date} · ${snap.product} — card scores show ▲▼ vs snapshot. ${dismissed.size ? dismissed.size + " dismissed cluster(s)." : ""}`
    : "Save a snapshot, re-import next week, and card scores will show the change.";
  if (scroll) $("#board").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderTabs(activeId) {
  $("#productTabs").innerHTML = window.SAMPLE_DATA.products.map((p) =>
    `<button class="tab" role="tab" data-id="${p.id}" aria-selected="${p.id === activeId}">${esc(p.name)}</button>`).join("");
  document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
    renderTabs(b.dataset.id);
    render(window.SAMPLE_DATA.products.find((p) => p.id === b.dataset.id));
  }));
}

/* CSV parsing (quoted fields, commas, newlines) */
function parseCsv(text) {
  const firstLine = text.slice(0, text.indexOf("\n") + 1 || text.length);
  const delim = ["\t", ";", ","].sort((a, b) =>
    firstLine.split(b).length - firstLine.split(a).length)[0];
  const rows = []; let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (quoted) {
      if (ch === '"' && next === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === delim) { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && next === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f.trim() !== "")) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((f) => f.trim() !== "")) rows.push(row);
  if (!rows.length) return [];
  const head = rows[0].map((h) => h.trim());
  return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? "").trim()])));
}

function clusterByKeywords(text, fallback = "CL10") {
  return clusterMatch(text, fallback).id;
}

const EXTRA_KEYWORDS = {
  CL01: "too small;too big;wrong size;size;dimension;length;width;height;inch;pack of;count",
  CL02: "broke;broken;defective;defect;stopped working;not working;flicker;flickering;buzzing;humming;overheating;melted;burned out;died;lifespan;quality",
  CL03: "damaged;crushed;packaging;arrived broken;missing parts;missing piece",
  CL04: "manual;instructions;install;installation;how to;setup;set up;reset;confusing",
  CL05: "dim;not bright;brightness;lumen;lumens;watt equivalent;battery;charge;runtime;weak;dark;glow",
  CL06: "smell;odor;plastic;material;cheap;flimsy;color;colour;yellow;warm white;cool white;daylight;kelvin",
  CL07: "compatible;compatibility;socket;base;e26;e12;gu10;voltage;dimmer;fixture;fitting;adapter;plug;thread;doesn't fit;not fit",
  CL08: "delivery;shipping;arrived late;never arrived;lost package;late",
  CL09: "expensive;overpriced;price;cheaper;value for money;discount",
  CL10: "love;great;perfect;excellent;best;recommend;amazing;wonderful",
};

function clusterMatch(text, fallback = "CL10") {
  const hay = ` ${text.toLowerCase()} `;
  const hit = (k) => {
    k = k.trim().toLowerCase();
    if (!k) return false;
    // short words need boundaries so "dim" does not match "dimmer"
    return k.length <= 4 ? new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(hay)
      : hay.includes(k);
  };
  let best = fallback, bestHits = 0;
  for (const t of window.SAMPLE_DATA.taxonomy) {
    const words = `${t.keywords};${EXTRA_KEYWORDS[t.cluster_id] || ""}`.split(";");
    const hits = words.filter(hit).length;
    if (hits > bestHits) { bestHits = hits; best = t.cluster_id; }
  }
  return { id: best, hits: bestHits };
}

function download(name, content, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name; a.click();
  URL.revokeObjectURL(a.href);
}

$("#fulfillment").addEventListener("change", (e) => {
  fulfillmentMode = e.target.value;
  if (current) render(current);
});

$("#trySample").addEventListener("click", () => {
  const first = window.SAMPLE_DATA.products[0];
  renderTabs(first.id);
  render(first);
});

/* --- Import: CSV paste/upload + XLSX upload, all parsed locally --- */
const ALIASES = {
  rating: ["valoración", "calificación", "bewertung", "sterne", "note", "valutazione", "avaliação", "評価", "星","rating","star","stars","star rating","review rating","评分","星级","星级评分"],
  title: ["título", "titel", "titre", "titolo", "タイトル","title","review title","headline","标题","评论标题"],
  body: ["contenido de la reseña", "reseña", "contenido", "rezension", "bewertungstext", "contenu", "avis", "recensione", "conteúdo", "レビュー内容", "本文","body","review","review text","review body","content","comment","评论","评论内容","内容","评价"],
  reason_text: ["motivo de devolución", "motivo", "rückgabegrund", "grund", "motif de retour", "motivo del reso", "motivo da devolução", "返品理由","reason_text","reason","return reason","return reasons","reason text","退货原因","原因","退款原因"],
  count: ["cantidad", "menge", "quantité", "quantità", "quantidade", "個数","count","quantity","qty","units","return count","数量","退货数量","件数"],
  refund_total_usd: ["reembolso", "importe del reembolso", "erstattung", "remboursement", "rimborso", "返金額","refund_total_usd","refund","refund amount","refund total","refunds","退款","退款金额","退款总额"],
  term: ["término de búsqueda", "término", "suchbegriff", "terme de recherche", "termine di ricerca", "termo de pesquisa", "検索語句", "検索キーワード","term","search term","customer search term","keyword","query","搜索词","客户搜索词","关键词"],
  clicks: ["clics", "klicks", "clic", "cliques", "クリック数","clicks","click","点击","点击量","点击次数"],
  spend_usd: ["gasto", "kosten", "dépenses", "spesa", "gastos", "費用", "広告費","spend_usd","spend","cost","ad spend","花费","支出","广告花费","费用"],
  orders: ["pedidos", "bestellungen", "commandes", "ordini", "注文数","orders","order","purchases","conversions","7天总订单数","总订单数","订单","订单量","购买量","转化"],
  revenue_usd: ["ventas", "umsatz", "ventes", "vendite", "vendas", "売上","revenue_usd","revenue","sales","7天总销售额","总销售额","销售额","收入"],
  cluster_id: ["cluster_id","cluster","分类"],
  intent: ["intent","意图"],
  note: ["note","buyer note","buyer comment","customer-comments","customer comments","买家退货备注","买家备注","备注"],
  asin: ["asin","ASIN"],
  product_name: ["product_name","product name","商品名称","产品名称","品名","title"],
};
const normKey = (k) => String(k).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]/gu, "");
function pickKey(row, field) {
  const wanted = ALIASES[field].map(normKey);
  return Object.keys(row).find((k) => wanted.includes(normKey(k))) || null;
}
function pick(row, field) {
  const wanted = ALIASES[field].map(normKey);
  for (const [k, v] of Object.entries(row)) if (wanted.includes(normKey(k)) && String(v).trim() !== "") return v;
  return "";
}
const num = (v) => {
  let s = String(v ?? "").replace(/[$€¥%\s]/g, "");
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d+,\d+$/.test(s)) s = s.replace(",", ".");
  return Number(s.replace(/,/g, "")) || 0;
};
const looksBinary = (text) => text.startsWith("PK") || (text.match(/�/g) || []).length > 20;

/* Fallback for headers in a language we do not know: guess columns by content
   (longest text = review body, 1-5 numeric = rating, integer = count...). */
function guessColumns(rows) {
  if (!rows.length) return {};
  const keys = Object.keys(rows[0]);
  const stats = keys.map((k) => {
    const vals = rows.map((r) => String(r[k] ?? "")).filter((v) => v.trim());
    const nums = vals.map(num);
    return { k, avgLen: vals.reduce((s, v) => s + v.length, 0) / (vals.length || 1),
      numRatio: vals.length ? nums.filter((n, i) => vals[i] !== "" && !Number.isNaN(Number(vals[i].replace(/[$€¥,%\s]/g, "")))).length / vals.length : 0,
      inRange15: vals.length ? nums.filter((n) => n >= 1 && n <= 5).length / vals.length : 0 };
  });
  const textCols = stats.filter((s) => s.numRatio < 0.5).sort((a, b) => b.avgLen - a.avgLen);
  const ratingCol = stats.filter((s) => s.numRatio > 0.8 && s.inRange15 > 0.8)[0];
  const intCol = stats.filter((s) => s.numRatio > 0.8 && s !== ratingCol)[0];
  return { body: textCols[0]?.k, title: textCols[1]?.k, text: textCols[0]?.k,
    rating: ratingCol?.k, count: intCol?.k };
}

function normalize(kind, rows) {
  const guess = guessColumns(rows);
  const out = [];
  for (const r of rows) {
    if (kind === "reviews") {
      const title = pick(r, "title") || r[guess.title] || "";
      const body = pick(r, "body") || r[guess.body] || "";
      if (!title && !body) continue;
      out.push({ title, body, rating: num(pick(r, "rating") || r[guess.rating]), cluster_id: pick(r, "cluster_id") });
    } else if (kind === "returns") {
      const reason = [pick(r, "reason_text") || r[guess.text] || "", pick(r, "note")].filter(Boolean).join(" — ");
      if (!reason) continue;
      out.push({ reason_text: reason, asin: pick(r, "asin"), product_name: pick(r, "product_name"), count: num(pick(r, "count")) || 1,
        refund_total_usd: num(pick(r, "refund_total_usd")), cluster_id: pick(r, "cluster_id") });
    } else {
      const term = pick(r, "term") || r[guess.text] || "";
      if (!term) continue;
      out.push({ term, clicks: num(pick(r, "clicks")), spend_usd: num(pick(r, "spend_usd")),
        orders: num(pick(r, "orders")), revenue_usd: num(pick(r, "revenue_usd")),
        intent: pick(r, "intent"), cluster_id: pick(r, "cluster_id") });
    }
  }
  return out;
}

/* Search-term reports repeat the same term per date/campaign: aggregate first,
   otherwise per-row clicks are too small to judge zero-order waste. */
function aggregateTerms(terms) {
  const by = new Map();
  for (const t of terms) {
    const key = t.term.toLowerCase().trim();
    const cur = by.get(key);
    if (!cur) { by.set(key, { ...t }); continue; }
    cur.clicks += t.clicks; cur.spend_usd += t.spend_usd;
    cur.orders += t.orders; cur.revenue_usd += t.revenue_usd;
    if (!cur.cluster_id) cur.cluster_id = t.cluster_id;
    if (!cur.intent) cur.intent = t.intent;
  }
  return [...by.values()];
}

/* Minimal XLSX reader: unzip (native DecompressionStream) + sheet XML.
   No third-party library, no network: the file never leaves the browser. */
async function unzipEntry(buf, entries, name) {
  const e = entries[name];
  if (!e) return null;
  const dv = new DataView(buf);
  const start = e.localOffset + 30 + dv.getUint16(e.localOffset + 26, true) + dv.getUint16(e.localOffset + 28, true);
  const comp = buf.slice(start, start + e.compSize);
  if (e.method === 0) return comp;
  const stream = new Blob([comp]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return await new Response(stream).arrayBuffer();
}

async function parseXlsxToCsv(buf) {
  const dv = new DataView(buf);
  let eocd = -1;
  for (let i = buf.byteLength - 22; i >= 0; i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error("not an xlsx file");
  const count = dv.getUint16(eocd + 10, true);
  let p = dv.getUint32(eocd + 16, true);
  const entries = {};
  const dec = new TextDecoder();
  for (let n = 0; n < count; n++) {
    const nameLen = dv.getUint16(p + 28, true), extraLen = dv.getUint16(p + 30, true), commentLen = dv.getUint16(p + 32, true);
    const name = dec.decode(new Uint8Array(buf, p + 46, nameLen));
    entries[name] = { method: dv.getUint16(p + 10, true), compSize: dv.getUint32(p + 20, true), localOffset: dv.getUint32(p + 42, true) };
    p += 46 + nameLen + extraLen + commentLen;
  }
  const xml = async (name) => {
    const data = await unzipEntry(buf, entries, name);
    return data ? new DOMParser().parseFromString(dec.decode(data), "application/xml") : null;
  };
  const sharedDoc = await xml("xl/sharedStrings.xml");
  const shared = sharedDoc ? [...sharedDoc.getElementsByTagName("si")].map((si) =>
    [...si.getElementsByTagName("t")].map((t) => t.textContent).join("")) : [];
  if (entries["content.xml"]) { // ODS (OpenDocument spreadsheet)
    const doc = await xml("content.xml");
    const byLocal = (root, name) => [...root.getElementsByTagName("*")].filter((e) => e.localName === name);
    const table = byLocal(doc, "table")[0];
    const rows = byLocal(table, "table-row").map((rowEl) => {
      const cells = [];
      for (const c of byLocal(rowEl, "table-cell")) {
        const text = byLocal(c, "p").map((p) => p.textContent).join(" ");
        const repeat = Math.min(Number(c.getAttribute("table:number-columns-repeated")) || 1, 50);
        for (let i = 0; i < repeat; i++) cells.push(text);
      }
      return cells;
    });
    return rowsToCsv(rows);
  }
  const sheetName = entries["xl/worksheets/sheet1.xml"] ? "xl/worksheets/sheet1.xml"
    : Object.keys(entries).find((k) => k.startsWith("xl/worksheets/") && k.endsWith(".xml"));
  const sheet = await xml(sheetName);
  if (!sheet) throw new Error("no worksheet found");
  const colIndex = (ref) => { let n = 0; for (const ch of ref.replace(/\d/g, "")) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  const rows = [];
  for (const rowEl of sheet.getElementsByTagName("row")) {
    const cells = [];
    for (const c of rowEl.getElementsByTagName("c")) {
      const idx = colIndex(c.getAttribute("r") || "A1");
      const type = c.getAttribute("t");
      const v = c.getElementsByTagName("v")[0]?.textContent ?? "";
      cells[idx] = type === "s" ? (shared[Number(v)] ?? "")
        : type === "inlineStr" ? [...c.getElementsByTagName("t")].map((t) => t.textContent).join("") : v;
    }
    rows.push(cells.map((x) => x ?? ""));
  }
  return rowsToCsv(rows);
}

function rowsToCsv(rows) {
  const headerAt = rows.findIndex((r) => r.filter((x) => String(x).trim()).length >= 2);
  const table = rows.slice(Math.max(headerAt, 0)).filter((r) => r.some((x) => String(x).trim()));
  const q = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  return table.map((r) => r.map(q).join(",")).join("\n");
}

/* SpreadsheetML (.xml saved by Excel) */
function parseSpreadsheetMlToCsv(text) {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  const byLocal = (root, name) => [...root.getElementsByTagName("*")].filter((e) => e.localName === name);
  const rows = byLocal(doc, "Row").map((rowEl) =>
    byLocal(rowEl, "Cell").map((c) => byLocal(c, "Data")[0]?.textContent ?? ""));
  if (!rows.length) throw new Error("no rows in XML");
  return rowsToCsv(rows);
}

for (const [fileId, areaId] of [["#fileReviews", "#inReviews"], ["#fileReturns", "#inReturns"], ["#fileTerms", "#inTerms"]]) {
  $(fileId).addEventListener("click", (e) => { e.target.value = ""; });
  $(fileId).addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const nameEl = document.getElementById(e.target.id + "Name");
    if (nameEl) nameEl.textContent = f.name;
    $("#importMsg").textContent = `Parsing ${f.name} locally...`;
    try {
      if (/\.xlsx$|\.xlsm$|\.ods$/i.test(f.name)) {
        $(areaId).value = await parseXlsxToCsv(await f.arrayBuffer());
        $("#importMsg").textContent = `${f.name} parsed locally into the box above. Repeat for the other files, then click Analyze my signals.`;
      } else if (/\.xls$/i.test(f.name)) {
        $("#importMsg").textContent = `${f.name} is the old binary .xls format, which browsers cannot read locally. Please save it as .xlsx or CSV (UTF-8) in Excel and upload again.`;
      } else if (/\.xml$/i.test(f.name)) {
        $(areaId).value = parseSpreadsheetMlToCsv(await f.text());
        $("#importMsg").textContent = `${f.name} parsed locally into the box above.`;
      } else {
        $(areaId).value = await f.text();
      }
    } catch (err) {
      $("#importMsg").textContent = `Could not read ${f.name} (${err.message}). Try saving it as CSV (UTF-8) in Excel and upload that instead.`;
    }
  });
}

$("#runImport").addEventListener("click", () => {
  runImport().catch((err) => {
    $("#importMsg").textContent = `Analyze failed: ${err.message}. Please screenshot this message.`;
    $("#importMsg").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
async function runImport() {
  $("#importMsg").textContent = "Analyzing locally...";
  // If a file was chosen but its box is still empty (parse raced the click),
  // read the file now instead of analyzing nothing.
  for (const [fileId, areaId] of [["#fileReviews", "#inReviews"], ["#fileReturns", "#inReturns"], ["#fileTerms", "#inTerms"]]) {
    const f = $(fileId).files[0];
    if (f && !$(areaId).value.trim()) {
      try {
        $(areaId).value = /\.xlsx$|\.xlsm$|\.ods$/i.test(f.name)
          ? await parseXlsxToCsv(await f.arrayBuffer()) : await f.text();
      } catch (err) {
        $("#importMsg").textContent = `Could not read ${f.name} (${err.message}). Try saving it as CSV (UTF-8) in Excel and upload that instead.`;
        $("#importMsg").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
    }
  }
  const raw = [$("#inReviews").value, $("#inReturns").value, $("#inTerms").value];
  if (raw.some((x) => x.trim() && looksBinary(x))) {
    $("#importMsg").textContent = "One box contains binary data (an .xlsx read as text). Please re-upload the .xlsx file with the file picker, or paste CSV text instead.";
    return;
  }
  $("#importMsg").textContent = "Parsing tables locally...";
  const parsed = raw.map((x) => parseCsv(x));
  const reviews = normalize("reviews", parsed[0]);
  const returns = normalize("returns", parsed[1]);
  const rawTerms = normalize("terms", parsed[2]);
  const terms = aggregateTerms(rawTerms);
  if (!reviews.length && !returns.length && !terms.length) {
    $("#importMsg").scrollIntoView({ behavior: "smooth", block: "center" });
    $("#importMsg").textContent = "No usable rows found. Check the header row (e.g. rating/title/body, reason/count/refund, search term/clicks/spend/orders) — or click Fill with sample CSVs to test.";
    return;
  }
  const RETURN_CODES = {
    DEFECTIVE: "CL02", QUALITY_UNACCEPTABLE: "CL02", CUSTOMER_DAMAGED: "CL02",
    DAMAGED_BY_CARRIER: "CL03", DAMAGED_BY_FC: "CL03", MISSING_PARTS: "CL03",
    ORDERED_WRONG_ITEM: "CL01", APPAREL_TOO_LARGE: "CL01", APPAREL_TOO_SMALL: "CL01",
    NOT_AS_DESCRIBED: "CL07", UNWANTED_ITEM: "CL07",
    UNDELIVERABLE_UNKNOWN: "CL08", UNDELIVERABLE_REFUSED: "CL08",
    MISSED_ESTIMATED_DELIVERY: "CL08", NEVER_ARRIVED: "CL08",
    FOUND_BETTER_PRICE: "CL09",
  };
  for (const r of reviews) if (!TAX[r.cluster_id])
    r.cluster_id = clusterByKeywords(`${r.title || ""} ${r.body || ""}`, r.rating >= 4 ? "CL10" : "CL02");
  for (const r of returns) if (!TAX[r.cluster_id]) {
    const code = (r.reason_text || "").split(" ")[0].toUpperCase();
    r.cluster_id = RETURN_CODES[code] || clusterByKeywords(r.reason_text || "", "CL08");
  }
  for (const t of terms) {
    if (!TAX[t.cluster_id]) {
      const m = clusterMatch(t.term || "", t.orders > 0 ? "CL10" : "CL07");
      t.cluster_id = m.id;
      // Only keyword-matched problem terms count as problem spend.
      // Unmatched zero-order terms are exploration, not waste.
      if (!t.intent) t.intent = m.hits > 0 && m.id !== "CL10" ? "problem" : "buy";
    } else if (!t.intent) {
      t.intent = t.cluster_id === "CL10" ? "buy" : "problem";
    }
  }
  const unitPrice = num($("#refundPerUnit").value);
  const asinPrices = {};
  for (const line of $("#asinPrices").value.split("\n")) {
    const m = line.match(/([A-Za-z0-9]{10})\s*[=,\t ]\s*([\d.]+)/);
    if (m) asinPrices[m[1].toUpperCase()] = Number(m[2]);
  }
  // Auto-estimate the unit price from the ads search-term report.
  // Average order value is inflated by multi-unit orders, so use the most
  // common revenue among single-order rows: that is the everyday selling
  // price most buyers actually paid. Fall back to AOV if there are none.
  const single = rawTerms.filter((x) => x.orders === 1 && x.revenue_usd > 0);
  let autoPrice = 0, autoNote = "";
  if (single.length >= 20) {
    const buckets = new Map();
    for (const x of single) {
      const p = Math.round(x.revenue_usd * 100) / 100;
      buckets.set(p, (buckets.get(p) || 0) + 1);
    }
    const [price, hits] = [...buckets.entries()].sort((a, b) => b[1] - a[1])[0];
    autoPrice = price;
    autoNote = `most common single-order price ${money(price)} (${hits} of ${single.length} single orders)`;
  } else {
    const adSales = terms.reduce((s, x) => s + x.revenue_usd, 0);
    const adOrders = terms.reduce((s, x) => s + x.orders, 0);
    autoPrice = adOrders > 0 ? adSales / adOrders : 0;
    autoNote = `ads average order value ${money(autoPrice)} (sales ÷ orders)`;
  }
  let refundEstimated = false, refundSource = "";
  for (const r of returns) {
    if (!r.refund_total_usd) {
      const asinPrice = asinPrices[String(r.asin || "").toUpperCase()];
      const price = asinPrice || unitPrice || autoPrice;
      if (price) {
        r.refund_total_usd = price * r.count;
        refundEstimated = true;
        refundSource = asinPrice ? "ASIN price list" : unitPrice ? "your unit price"
          : autoNote;
      }
    }
  }
  $("#importMsg").textContent = `Analyzed locally: ${reviews.length} reviews, ${returns.length} return rows, ${terms.length} search terms (aggregated). Nothing was uploaded.`;
  const mapRow = (label, rows, fields) => {
    if (!rows.length) return `<tr><th>${label}</th><td>no rows</td></tr>`;
    const parts = fields.map((f) => {
      const k = pickKey(rows[0], f);
      return k ? `${f} \u2190 \u201c${esc(k)}\u201d` : `${f} \u2190 <em>not found</em>`;
    });
    return `<tr><th>${label}<br><span class="fineprint">${rows.length} rows</span></th><td>${parts.join("<br>")}</td></tr>`;
  };
  $("#importStats").innerHTML = `<p class="fineprint">Field mapping detected \u2014 check before trusting the board:</p>
    <table>${mapRow("Reviews", parsed[0], ["title", "body", "rating"])}
    ${mapRow("Returns", parsed[1], ["reason_text", "count", "refund_total_usd"])}
    ${mapRow("Search terms", parsed[2], ["term", "clicks", "spend_usd", "orders", "revenue_usd"])}</table>`;
  $("#importMsg").textContent = "Building board...";
  renderTabs("");
  render({ name: "Your product", kind: "Imported data", reviews, returns, terms, refundEstimated, refundSource });
}

$("#exportMd").addEventListener("click", () => {
  if (!current) return;
  const lines = [`# 7-Day Ops Sprint — ${current.name}`, ""];
  for (const p of sprintPlan(current.board))
    lines.push(`- **Day ${p.day}:** ${p.action} _(${p.cluster.label}, impact ${p.cluster.score.toFixed(1)})_`);
  if (lastAdPlan) {
    lines.push("", "## Ad action plan", "");
    for (const [tier, list, action] of [["A", lastAdPlan.tierA, "negative exact now"],
      ["B", lastAdPlan.tierB1, "optimize/watch"], ["B", lastAdPlan.tierB2, "negative exact"],
      ["C", lastAdPlan.tierC, "consider negative or bid down"]])
      for (const x of list.slice(0, 10))
        lines.push(`- **[${tier}] ${x.term}** — ${money(x.spend)} (${(100 * x.share).toFixed(1)}%), ${x.clicks} clicks, ${x.orders} orders — ${action}`);
    lines.push("", "### Scale up", "");
    for (const x of lastAdPlan.scale)
      lines.push(`- **${x.term}** — ${x.orders} orders, CVR ${(100 * x.cvr).toFixed(1)}%, ACOS ${(100 * x.acos).toFixed(0)}% — exact harvest + budget up`);
  }
  lines.push("", "Generated by Seller Signal Room. Impact = frequency × severity + revenue exposure ÷ 25.");
  download("seller-signal-room-sprint.md", lines.join("\n"), "text/markdown");
});

$("#exportCsv").addEventListener("click", () => {
  if (!current) return;
  const totalReturns = current.board.reduce((s, c) => s + c.returnCount, 0) || 1;
  const head = "rank,cluster_id,label,band,responsibility,impact_score,reviews,returns,return_share_pct,refunds_usd,problem_clicks,zero_order_problem_spend_usd,first_action";
  const q = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const rows = current.board.map((c, i) => [i + 1, c.id, q(c.label), c.band,
    c.fbaResponsible ? "Amazon logistics (FBA)" : "Seller", c.score.toFixed(2),
    c.reviews.length, c.returnCount, (100 * c.returnCount / totalReturns).toFixed(1),
    c.refunds.toFixed(2), c.problemClicks, c.wastedSpend.toFixed(2), q(c.actions[0])].join(","));
  const ad = lastAdPlan ? ["", "ad_action_plan_tier,term,spend_usd,spend_share_pct,clicks,orders,acos_pct,action",
    ...lastAdPlan.tierA.map((x) => ["A", q(x.term), x.spend.toFixed(2), (100 * x.share).toFixed(1), x.clicks, x.orders, "", "negative exact now"].join(",")),
    ...lastAdPlan.tierB1.map((x) => ["B", q(x.term), x.spend.toFixed(2), (100 * x.share).toFixed(1), x.clicks, x.orders, (100 * x.acos).toFixed(0), "optimize/watch"].join(",")),
    ...lastAdPlan.tierB2.map((x) => ["B", q(x.term), x.spend.toFixed(2), (100 * x.share).toFixed(1), x.clicks, x.orders, "", "negative exact"].join(",")),
    ...lastAdPlan.tierC.map((x) => ["C", q(x.term), x.spend.toFixed(2), (100 * x.share).toFixed(1), x.clicks, x.orders, (100 * x.acos).toFixed(0), "consider negative or bid down"].join(",")),
    "", "scale_up_term,orders,cvr_pct,acos_pct,spend_usd,action",
    ...lastAdPlan.scale.map((x) => [q(x.term), x.orders, (100 * x.cvr).toFixed(1), (100 * x.acos).toFixed(0), x.spend.toFixed(2), "exact harvest + budget up"].join(",")),
  ] : [];
  download("seller-signal-room-board.csv", "\ufeff" + [head, ...rows, ...ad].join("\n"), "text/csv;charset=utf-8");
});

/* PDF report: print-ready window (Save as PDF), no library needed */

function adPlanHtml() {
  if (!lastAdPlan) return "";
  const { tierA, tierB1, tierB2, tierC, scale, price, acctAcos } = lastAdPlan;
  const row = (x, tier, action) => `<tr><td>${tier}</td><td>${esc(x.term)}</td>
    <td>${money(x.spend)} (${(100 * x.share).toFixed(1)}%)</td><td>${x.clicks}</td><td>${x.orders}</td>
    <td>${x.sales ? (100 * x.acos).toFixed(0) + "%" : "—"}</td><td>${action}</td></tr>`;
  return `<h2>Ad action plan</h2>
  <p>Product price yardstick ${money(price)} · account ACOS ${acctAcos ? (100 * acctAcos).toFixed(1) + "%" : "—"}</p>
  <table><tr><th>Tier</th><th>Search term</th><th>Spend (share)</th><th>Clicks</th><th>Orders</th><th>ACOS</th><th>Action</th></tr>
  ${tierA.slice(0, 10).map((x) => row(x, "A", "Negative exact — now")).join("")}
  ${tierB1.slice(0, 6).map((x) => row(x, "B", "Optimize/watch, cap bids")).join("")}
  ${tierB2.slice(0, 6).map((x) => row(x, "B", "Negative exact")).join("")}
  ${tierC.slice(0, 6).map((x) => row(x, "C", "Consider negative exact or bid -30-50%")).join("")}
  </table>
  <h3>Scale up: proven terms to fund</h3>
  <table><tr><th>Search term</th><th>Orders</th><th>CVR</th><th>ACOS</th><th>Spend</th><th>Next move</th></tr>
  ${scale.map((x) => `<tr><td>${esc(x.term)}</td><td>${x.orders}</td><td>${(100 * x.cvr).toFixed(1)}%</td>
    <td>${(100 * x.acos).toFixed(0)}%</td><td>${money(x.spend)}</td><td>Exact-match harvest + budget up</td></tr>`).join("")}
  </table>`;
}
function adPlanLines() {
  if (!lastAdPlan) return [];
  const { tierA, tierB1, tierB2, tierC, scale } = lastAdPlan;
  const L = (x, tier, action) => [`[${tier}] ${x.term} — ${money(x.spend)} (${(100 * x.share).toFixed(1)}%), ${x.clicks} clicks, ${x.orders} orders — ${action}`, 18, "#eef1ff"];
  return [["", 12, "#fff"], ["Ad action plan — negative tiers", 24, "#eef1ff"],
    ...tierA.slice(0, 10).map((x) => L(x, "A", "negative exact now")),
    ...tierB1.slice(0, 6).map((x) => L(x, "B", "optimize/watch")),
    ...tierB2.slice(0, 6).map((x) => L(x, "B", "negative exact")),
    ...tierC.slice(0, 6).map((x) => L(x, "C", "consider negative / bid down")),
    ["Scale up: proven terms to fund", 24, "#eef1ff"],
    ...scale.map((x) => [`${x.term} — ${x.orders} orders, CVR ${(100 * x.cvr).toFixed(1)}%, ACOS ${(100 * x.acos).toFixed(0)}% — exact harvest + budget up`, 18, "#eef1ff"])];
}

$("#exportPdf").addEventListener("click", () => {
  if (!current) return;
  const plan = sprintPlan(current.board);
  const rows = current.board.map((c) => `<tr><td>${esc(c.label)}</td><td>${c.band}${c.fbaResponsible ? " (FBA)" : ""}</td>
    <td>${c.score.toFixed(1)}</td><td>${c.reviews.length}</td><td>${c.returnCount}</td>
    <td>${money(c.refunds)}</td><td>${c.problemClicks}</td><td>${money(c.wastedSpend)}</td></tr>`).join("");
  const days = plan.map((p) => `<li><b>Day ${p.day}:</b> ${esc(p.action)}
    <span style="color:#555">(${esc(p.cluster.label)}, impact ${p.cluster.score.toFixed(1)})</span></li>`).join("");
  const w = window.open("", "_blank");
  w.document.write(`<!DOCTYPE html><html><head><title>Seller Signal Room report</title>
    <style>body{font-family:system-ui,sans-serif;margin:40px;color:#111}table{border-collapse:collapse;width:100%}
    td,th{border:1px solid #ccc;padding:6px 8px;text-align:left;font-size:14px}h1{font-size:22px}</style></head>
    <body><h1>Seller Signal Room — ${esc(current.name)}</h1>
    <p>${esc(current.kind || "")} · ${current.reviews.length} reviews · ${current.terms.length} search terms ·
    Fulfillment: ${fulfillmentMode.toUpperCase()}</p>
    <h2>Priority board</h2><table><tr><th>Cluster</th><th>Band</th><th>Impact</th><th>Reviews</th>
    <th>Returns</th><th>Refunds</th><th>Problem clicks</th><th>Zero-order problem spend</th></tr>${rows}</table>
    ${adPlanHtml()}
    <h2>7-day sprint</h2><ol>${days}</ol>
    <p style="color:#555">Impact = frequency × severity + revenue exposure ÷ 25. Generated locally by Seller Signal Room.</p>
    <script>window.onload=()=>window.print()<\/script></body></html>`);
  w.document.close();
});

/* PNG report: drawn on canvas locally, no library needed */
$("#exportPng").addEventListener("click", () => {
  if (!current) return;
  const plan = sprintPlan(current.board);
  const lines = [
    [`Seller Signal Room — ${current.name}`, 30, "#ffb454"],
    [`${current.reviews.length} reviews · ${current.terms.length} search terms · Fulfillment ${fulfillmentMode.toUpperCase()}`, 18, "#a7b0d4"],
    ["", 12, "#fff"],
    ["Priority board", 24, "#eef1ff"],
    ...current.board.map((c) => [`${c.label}  [${c.band}${c.fbaResponsible ? " · FBA" : ""}]  impact ${c.score.toFixed(1)}  ·  ${c.reviews.length} reviews  ·  ${c.returnCount} returns (${money(c.refunds)})`, 18, "#eef1ff"]),
    ...adPlanLines(),
    ["", 12, "#fff"],
    ["7-day sprint", 24, "#eef1ff"],
    ...plan.map((p) => [`Day ${p.day}: ${p.action}`, 18, "#eef1ff"]),
  ];
  const W = 1240, lineH = 34, H = lines.length * lineH + 70;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, W, H);
  let y = 56;
  for (const [text, size, color] of lines) {
    ctx.font = `700 ${size}px system-ui, sans-serif`;
    ctx.fillStyle = color;
    let line = text;
    while (ctx.measureText(line).width > W - 80 && line.length > 10) line = line.slice(0, -2);
    if (line !== text) line = line.slice(0, -1) + "…";
    ctx.fillText(line, 40, y);
    y += lineH;
  }
  canvas.toBlob((blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "seller-signal-room-report.png";
    a.click();
    URL.revokeObjectURL(a.href);
  });
});

/* One-click test: fill the import boxes with the sample store's CSVs */
function toCsv(rows, cols) {
  const q = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  return [cols.join(","), ...rows.map((r) => cols.map((c) => q(r[c])).join(","))].join("\n");
}

$("#fillSample").addEventListener("click", () => {
  const p = window.SAMPLE_DATA.products[0];
  $("#inReviews").value = toCsv(p.reviews, ["product_id","review_id","date","rating","title","body","cluster_id"]);
  $("#inReturns").value = toCsv(p.returns, ["product_id","reason_id","reason_text","count","refund_total_usd","cluster_id"]);
  $("#inTerms").value = toCsv(p.terms, ["product_id","term_id","term","clicks","spend_usd","orders","revenue_usd","intent","cluster_id"]);
  $("#importMsg").textContent = "Sample CSVs loaded (NorthLoop TrailFlask 750). Now click Analyze my signals — you should get the same board as the sample store.";
});

$("#langSel").addEventListener("change", (e) => {
  lang = e.target.value;
  localStorage.setItem("ssr-lang", lang);
  applyLang();
  if (current) render(current);
});
applyLang();

for (const [id, key] of [["#wFreq", "freq"], ["#wMoney", "money"]]) {
  $(id).addEventListener("input", (e) => {
    weights[key] = Number(e.target.value);
    $(id + "Val").textContent = weights[key].toFixed(1) + "×";
    if (current) { render(current, false); }
  });
}
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".copy-evidence");
  if (!btn || !current) return;
  const c = current.board.find((x) => x.id === btn.dataset.cluster);
  if (!c) return;
  const worst = [...c.reviews].sort((x, y) => x.rating - y.rating)[0];
  const text = [
    `${c.label} — impact ${c.score.toFixed(1)} (${c.band})`,
    `Evidence: ${c.reviews.length} reviews, ${c.returnCount} returns (${money(c.refunds)} refunds), ${c.problemClicks} problem clicks, ${money(c.wastedSpend)} zero-order problem spend.`,
    `Score: frequency ${c.freq.toFixed(2)} x severity ${c.severity} x ${weights.freq} + exposure ${money(c.exposure)} / 25 x ${weights.money} = ${c.score.toFixed(1)}.`,
    worst ? `Worst review: "${worst.title}" — ${worst.body}` : "",
    `Actions: ${c.actions.join(" | ")}`,
  ].filter(Boolean).join("\n");
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = "Copied ✓";
    setTimeout(() => { btn.textContent = t("copyEvidence"); }, 1600);
  });
});

document.addEventListener("change", (e) => {
  if (!e.target.classList.contains("sprint-check")) return;
  const key = e.target.dataset.key;
  e.target.checked ? sprintDone.add(key) : sprintDone.delete(key);
  store.set("sprintDone", [...sprintDone]);
  e.target.closest("li").classList.toggle("done", e.target.checked);
});
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".dismiss-cluster");
  if (btn && current) {
    dismissed.add(btn.dataset.cluster);
    store.set("dismissed", [...dismissed]);
    render(current, false);
  }
});
$("#saveSnapshot").addEventListener("click", () => {
  if (!current) return;
  const scores = {};
  for (const c of current.board) scores[c.id] = c.score;
  store.set("snapshot", { date: new Date().toISOString().slice(0, 10), product: current.name, scores });
  render(current, false);
});

$("#restoreDismissed").addEventListener("click", () => {
  dismissed.clear(); store.set("dismissed", []);
  if (current) render(current, false);
});
