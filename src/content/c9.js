/* ===== 既存単元の深掘り（u07〜u12） ===== */
ADD('u07',{moresecs:[
S('基金間の取引と公営企業基金の要件',
PR(`政府の基金同士の取引（interfund activity）は、性質によって4種類に分かれ、処理が違う。外部との取引と同じように扱うものと、資金の移し替えにすぎないものを見分けることが要点である。`),
FIG(cols([{h:'相互的（交換）',c:'a',items:['基金間の貸借\n（返済予定あり）\nDue to / Due from','サービスの提供と利用\n（市価相当で売買）\n収益・支出として計上']},{h:'非相互的（移し替え）',c:'b',items:['振替（transfers）\n返済なし\nOther financing\nsources / uses','費用の立替の返還\n（reimbursements）\n支出を付け替える']}],{fs:9.5,label:'基金間取引の4分類'}),'例: 一般基金が水道事業（公営企業基金）に水道料金を払うのは「サービスの提供と利用」である'),
TB(['取引','一般基金','相手の基金'],[['公営企業基金に水道料金を支払う','Expenditure','Revenue（公営企業基金）'],['債務返済基金に元利返済の資金を送る','Transfers out（OFU）','Transfers in（OFS）'],['特別収入基金に短期で資金を貸す','Due from（資産）','Due to（負債）'],['他の基金が立て替えた費用を返す','支出を計上','立替時の支出を取り消す']]),
H4('公営企業基金を使わなければならない場合'),
PR(`料金を取る事業でも、次のいずれかに当たれば公営企業基金（enterprise fund）で会計しなければならない。①事業の純収入（料金収入）だけを担保に借り入れた債務がある、②法令で料金により費用（資本費を含む）を回収することが求められている、③料金を費用の回収を目的に設定する方針がある。`),
TIP(`期末に残った予約（encumbrance）は負債ではない。基金残高の区分（restricted、committed、assigned）のいずれかで表示し、必要に応じて注記する。`))],
qs:[
{q:'A city\'s general fund pays its water utility enterprise fund for water used by city offices. How is the payment reported in the general fund?',ja:'市の一般基金が、市役所の水道使用料を水道事業の公営企業基金に支払った。一般基金ではどう報告するか。',c:['As an expenditure','As a transfer out','As a due to other funds','As a reduction of revenue'],a:0,ex:'市価相当で行う基金間のサービスの提供と利用は、外部との取引と同じく、一般基金は支出、公営企業基金は収益として報告する。'},
{q:'The general fund sends cash to the debt service fund to pay principal and interest on general obligation bonds. The general fund reports:',ja:'一般基金が、一般財源債の元利返済のために債務返済基金へ現金を送った。一般基金はどう報告するか。',c:['An expenditure for debt service','A transfer out (other financing use)','A loan receivable from the debt service fund','A reduction of fund balance with no entry'],a:1,ex:'返済予定のない資金の移し替えは振替（transfers）であり、送る側はOther financing uses、受ける側はOther financing sourcesとして報告する。'},
{q:'An activity must be reported as an enterprise fund if:',ja:'ある事業を公営企業基金で報告しなければならないのはどの場合か。',c:['It receives any user fees','It is financed with debt secured solely by a pledge of the net revenues from fees','It serves only other departments of the government','Its expenditures exceed $1 million'],a:1,ex:'料金収入だけを担保にした債務がある場合は、公営企業基金が必要である。政府内部の部署へのサービスは内部サービス基金になる。'},
{q:'In a governmental fund, encumbrances outstanding at year-end are reported as:',ja:'政府型基金で、期末に残っている予約（encumbrance）はどう報告するか。',c:['Liabilities','Expenditures of the current year','Part of restricted, committed, or assigned fund balance, as appropriate','Deferred inflows of resources'],a:2,ex:'予約は負債でも支出でもない。資源の性質に応じて、基金残高のrestricted、committed、assignedのいずれかに含めて表示する。'}]});

ADD('u08',{moresecs:[
S('受取手形の割引（discounting）',
PR(`受取手形を満期前に銀行に持ち込み、割り引いて現金化することがある。銀行は満期に受け取る金額（<b>満期価額</b> = 元本 + 満期までの利息）から、割引期間の割引料を差し引いて現金を支払う。2級の手形の割引と同じ考え方だが、利付手形では満期価額を基準に計算する点に注意する。`),
EX('利付手形の割引',
 `1月1日に受け取った6か月・年利10%の手形10,000ドルを、3月1日に年12%で銀行に割り引いた。`,
 FIG(tl([{a:'振出 1/1',b:'元本\n10,000'},{a:'割引 3/1',b:'受取\n10,080',c:'b'},{a:'満期 7/1',b:'満期価額\n10,500',c:'g'}],{bands:[{f:1,t:2,c:'r',l:'割引期間 4か月'}],fs:10,label:'手形の割引'}),'割引料は満期価額に銀行の割引率と割引期間を掛けて計算する'),
 CALC(`満期価額   = 10,000 + 10,000 × 10% × 6/12 = 10,500
割引料     = 10,500 × 12% × 4/12 = 420
受取額     = 10,500 − 420 = 10,080
割引時の簿価 = 10,000 + 経過利息 10,000 × 10% × 2/12 = 10,167
割引による損失 = 10,167 − 10,080 = 87`)),
TIP(`償還請求権付き（with recourse）の割引は、売却の要件（単元のファクタリングの節）を満たさなければ担保付借入れとして処理する。売却として処理しても、手形が不渡りになった場合の偶発債務を注記する。`))],
qs:[
{q:'A $10,000, 6-month, 10% note receivable dated January 1 is discounted at a bank on March 1 at 12%. What cash proceeds does the company receive?',ja:'1月1日付、6か月、年利10%の受取手形10,000を、3月1日に年12%で銀行に割り引いた。受け取る現金はいくらか。',c:['$10,000','$10,080','$10,500','$9,580'],a:1,ex:'満期価額 10,500。割引料 10,500 × 12% × 4/12 = 420。受取額 10,500 − 420 = 10,080。'},
{q:'A previously written-off account receivable is collected under the allowance method. The entries to reinstate and collect the account have what effect on credit loss expense?',ja:'引当金法で、以前に貸倒処理した売掛金を回収した。復活と回収の仕訳は貸倒引当金繰入（費用）にどう影響するか。',c:['Increase','Decrease','No effect','Increase by twice the amount'],a:2,ex:'売掛金を復活させ（Dr 売掛金 / Cr 貸倒引当金）、回収する（Dr 現金 / Cr 売掛金）。費用は動かず、引当金が増える。'},
{q:'A compensating balance that is legally restricted and relates to a long-term borrowing arrangement should be reported as:',ja:'法的に引出しが制限され、長期の借入契約に関連する拘束預金は、どう報告するか。',c:['Cash and cash equivalents','A noncurrent asset, separately from cash','A reduction of the long-term debt','A current liability'],a:1,ex:'長期の借入れに関連して引出しが制限された預金は、現金から区分し、非流動資産として表示する。'},
{q:'Which method of estimating credit losses focuses on the net realizable value of receivables on the balance sheet?',ja:'貸倒れの見積方法のうち、貸借対照表上の売掛金の回収可能額に焦点を当てるものはどれか。',c:['Percentage-of-sales method','Aging-of-receivables method','Direct write-off method','Cash basis method'],a:1,ex:'年齢調べ（aging）は、期末に必要な引当金残高を求める貸借対照表アプローチである。売上高基準は当期の費用を求める損益計算書アプローチである。'}]});

ADD('u09',{moresecs:[
S('ドルバリューLIFO',
PR(`個々の品目ごとにLIFOの層を管理するのは手間がかかる。<b>ドルバリューLIFO</b>は、在庫を金額（ドル）の塊として扱い、物価指数で物価の変動を取り除いてから、数量の増減（層の増減）を判定する方法である。`),
CALC(`① 期末在庫（当期の原価）÷ 当期の物価指数 = 基準年価格の期末在庫
② 基準年価格で前年と比べ、増えた分が新しい層
③ 新しい層 × 当期の物価指数 = その層のLIFO原価
④ 期末のドルバリューLIFO = 過去の層 + 新しい層`),
EX('2年目のドルバリューLIFO',
 `基準年（Year 1）の期末在庫は100,000ドル（物価指数1.00）。Year 2の期末在庫は当期の原価で132,000ドル、物価指数は1.10。`,
 CALC(`基準年価格の期末在庫 = 132,000 ÷ 1.10 = 120,000
新しい層（基準年価格）= 120,000 − 100,000 = 20,000
新しい層のLIFO原価   = 20,000 × 1.10 = 22,000
Year 2 のドルバリューLIFO = 100,000 + 22,000 = 122,000`),
 FIG(sbar([{t:'Year 2 の期末在庫（ドルバリューLIFO） 122,000',segs:[{v:100000,c:'n',i:'基準層 100,000（指数1.00）'},{v:22000,c:'a',l:'Year 2 の層\n22,000'}]}],{label:'ドルバリューLIFOの層'}),'当期の原価132,000との差10,000は、物価上昇の分であり、LIFOでは在庫に含めない')),
TIP(`基準年価格の在庫が前年より<b>減った</b>場合は、最も新しい層から取り崩す。取り崩した層は、その層ができた年の物価指数で評価されている。`))],
qs:[
{q:'Base-year dollar-value LIFO inventory is $100,000 (index 1.00). At the end of Year 2, inventory at current cost is $132,000 and the price index is 1.10. What is ending inventory under dollar-value LIFO?',ja:'ドルバリューLIFOの基準年の在庫は100,000（指数1.00）。Year 2末の在庫は当期の原価で132,000、物価指数は1.10。ドルバリューLIFOによる期末在庫はいくらか。',c:['$132,000','$120,000','$122,000','$110,000'],a:2,ex:'基準年価格 132,000 ÷ 1.10 = 120,000。新しい層 20,000 × 1.10 = 22,000。100,000 + 22,000 = 122,000。'},
{q:'Under the lower of cost or net realizable value rule, net realizable value is:',ja:'低価法（LCNRV）における正味実現可能価額（NRV）とは何か。',c:['Current replacement cost','Estimated selling price less reasonably predictable costs of completion, disposal, and transportation','Selling price less a normal profit margin','Original cost less depreciation'],a:1,ex:'NRVは、見積売価から完成・処分・輸送に要する合理的に予測できる費用を差し引いた額である。再調達原価はLCMのmarketの原則値である。'},
{q:'Goods shipped on consignment are held by the consignee at year-end. In whose inventory should the goods be included?',ja:'委託販売で出荷した商品が、期末に受託者のもとにある。誰の在庫に含めるか。',c:['The consignee\'s','The consignor\'s','Neither, until sold','Both, split equally'],a:1,ex:'委託品の所有権は販売されるまで委託者にあるため、委託者の在庫に含める。'},
{q:'Freight-in on purchases of merchandise and freight-out on deliveries to customers are reported, respectively, as:',ja:'商品の仕入運賃（freight-in）と顧客への発送運賃（freight-out）は、それぞれどう報告するか。',c:['Inventory cost; selling expense','Selling expense; inventory cost','Both as inventory cost','Both as selling expense'],a:0,ex:'仕入運賃は販売可能な状態にするための支出なので棚卸資産の原価に含め、発送運賃は販売費とする。'}]});

ADD('u10',{moresecs:[
S('天然資源の減耗償却と総合償却',
PR(`鉱山や油田などの天然資源は、採掘した量に応じて原価を配分する。これを<b>減耗償却（depletion）</b>という。減耗償却の基礎は「取得原価 + 開発費 + 採掘後の原状回復費（資産除去債務） − 残存価額」であり、推定埋蔵量で割って単位当たりの減耗率を求める。`),
EX('鉱山の減耗償却',
 `鉱山の取得原価5,000,000ドル、開発費1,000,000ドル、残存価額はゼロ。推定埋蔵量は2,000,000トンで、当期に300,000トンを採掘し、250,000トンを販売した。`,
 CALC(`減耗率 = (5,000,000 + 1,000,000) ÷ 2,000,000トン = 3.00 / トン
当期の減耗償却 = 300,000 × 3.00 = 900,000
売上原価に含める額 = 250,000 × 3.00 = 750,000
期末の棚卸資産に含める額 = 50,000 × 3.00 = 150,000`),
 FIG(sbar([{t:'当期の減耗償却 900,000 の行き先',segs:[{v:750000,c:'a',i:'売上原価 750,000'},{v:150000,c:'b',l:'在庫\n150,000'}]}],{label:'減耗償却の配分'}),'減耗償却はまず採掘した資源（棚卸資産）の原価になり、販売した分だけが費用になる')),
H4('総合償却（composite / group method）'),
PR(`似た資産をまとめて1つの平均耐用年数・平均償却率で償却する方法である。個々の資産を除却しても<b>損益を認識せず</b>、取得原価と受取額の差額は減価償却累計額で吸収する。`),
TIP(`埋蔵量の見積りを変更したときは、見積りの変更として将来に向けて処理する。残りの減耗償却の基礎を、見直した残りの埋蔵量で割って新しい減耗率を求める。`))],
qs:[
{q:'A mine cost $5,000,000 plus $1,000,000 of development costs, with no residual value. Estimated reserves are 2,000,000 tons, and 300,000 tons were extracted this year. What is depletion for the year?',ja:'鉱山の取得原価5,000,000と開発費1,000,000、残存価額なし。推定埋蔵量は2,000,000トンで、当期に300,000トンを採掘した。当期の減耗償却はいくらか。',c:['$750,000','$900,000','$600,000','$1,000,000'],a:1,ex:'減耗率 6,000,000 ÷ 2,000,000 = 3.00/トン。300,000 × 3.00 = 900,000。'},
{q:'Under the composite depreciation method, when an asset is retired before the end of its useful life:',ja:'総合償却で、資産を耐用年数の途中で除却した場合はどうするか。',c:['A gain or loss is recognized','No gain or loss is recognized; the difference is charged to accumulated depreciation','The composite rate is recalculated retrospectively','The asset is written up to fair value'],a:1,ex:'総合償却では個々の資産の除却で損益を認識せず、原価と受取額の差額を減価償却累計額で調整する。'},
{q:'Ordinary repairs and maintenance that keep an asset in normal operating condition should be:',ja:'資産を通常の稼働状態に保つための日常的な修繕・保守費はどう処理するか。',c:['Capitalized and depreciated','Expensed as incurred','Added to accumulated depreciation','Deferred and amortized over five years'],a:1,ex:'日常的な修繕は資産の効用を高めないので、発生時の費用とする（収益的支出）。'},
{q:'When an asset retirement obligation is initially recognized, the entity:',ja:'資産除去債務を当初認識するとき、企業はどう処理するか。',c:['Expenses the present value of the obligation','Increases the carrying amount of the related asset by the same amount as the liability','Records only a note disclosure','Records the undiscounted amount as a liability'],a:1,ex:'将来の除去費用の現在価値を負債に計上し、同額を関連する資産の原価に加える。資産側は減価償却し、負債側は時の経過で利息相当額（accretion expense）を計上する。'}]});

ADD('u11',{moresecs:[
S('投資の分類変更と売却',
PR(`債券投資の保有目的が変わった場合は、分類を変更する（transfer）。変更は<b>公正価値</b>で行い、その時点の未実現損益の扱いが、変更前と変更後の分類の組合せで決まる。売買目的（Trading）への・からの変更はまれとされる。`),
TB(['分類の変更','未実現損益の扱い'],[['HTM → AFS','変更日の未実現損益をOCIに計上'],['AFS → Trading','AOCIに累積した未実現損益を直ちに純利益に振り替える'],['Trading → AFS / HTM','既に純利益に計上済みなので振替なし（戻さない）'],['AFS → HTM','AOCIの残高は満期までの期間にわたり償却する']]),
FIG(flowV([{t:'AFS債券を売却する'},{t:'売却価額 − 償却原価 = 実現損益\n→ 純利益',c:'a'},{t:'AOCIに累積していた未実現損益を取り崩す\n（組替調整 → OCI）',c:'b'}],{fs:10,label:'AFS債券の売却'}),'実現損益は「公正価値の簿価」ではなく「償却原価」と比べて計算する'),
EX('AFS債券の売却',`償却原価98,000、前期末の公正価値（帳簿価額）101,000のAFS債券を102,000で売却した（AOCIには3,000の未実現益がある）。実現益は102,000 − 98,000 = 4,000で純利益に計上し、AOCIの3,000を組替調整でOCIから差し引く。`),
TIP(`持分法の投資先が損失を出し続け、投資勘定がゼロになった場合は、原則として持分法の適用を停止し、それ以上の損失は認識しない。ただし投資先の債務を保証しているなど追加の支援義務があれば、損失の認識を続ける。`))],
qs:[
{q:'An available-for-sale debt security with an accumulated unrealized holding gain of $8,000 in AOCI is transferred to the trading category. At the date of transfer, the $8,000 is:',ja:'AOCIに8,000の未実現保有利得が累積しているAFS債券を、売買目的に分類変更した。変更日にこの8,000はどう処理するか。',c:['Left in AOCI until the security is sold','Recognized immediately in net income','Amortized over the remaining life of the security','Reversed against the security\'s carrying amount'],a:1,ex:'AFSから売買目的への変更では、AOCIに累積した未実現損益を直ちに純利益に振り替える。'},
{q:'An AFS debt security with an amortized cost of $98,000 is sold for $102,000. What realized gain is reported in net income?',ja:'償却原価98,000のAFS債券を102,000で売却した。純利益に計上する実現益はいくらか。',c:['$1,000','$3,000','$4,000','$102,000'],a:2,ex:'実現益は売却価額と償却原価の差 102,000 − 98,000 = 4,000。AOCIに残っていた未実現益は組替調整でOCIから差し引く。'},
{q:'An equity-method investee incurs losses that reduce the investor\'s investment account to zero. The investor has no obligation to fund further losses. Additional losses are:',ja:'持分法の投資先の損失で、投資家の投資勘定がゼロになった。投資家に追加の支援義務はない。それ以上の損失はどう扱うか。',c:['Recognized as a liability','Not recognized; the equity method is suspended','Recognized in other comprehensive income','Recorded as a reduction of retained earnings'],a:1,ex:'追加の支援義務がなければ、投資勘定がゼロになった時点で持分法の適用を停止し、それ以上の損失は認識しない。投資先が利益に転じたら、未認識の損失を相殺した後で再開する。'},
{q:'Dividends received on equity securities measured at fair value through net income (no significant influence) are reported as:',ja:'公正価値で測定し変動を純利益に計上する持分証券（重要な影響力なし）から受け取った配当は、どう報告するか。',c:['A reduction of the investment','Dividend income in net income','Other comprehensive income','A direct credit to retained earnings'],a:1,ex:'重要な影響力がない株式の配当は受取配当金として純利益に計上する。投資勘定を減らすのは持分法の場合である。'}]});

ADD('u12',{moresecs:[
S('企業結合で認識する無形資産',
PR(`企業結合では、被取得企業の無形資産のうち、<b>識別可能</b>なものをのれんと区別して公正価値で計上する。識別可能とは、①契約その他の法的権利から生じる（contractual-legal）、または②企業から分離して売却・譲渡できる（separable）、のどちらかを満たすことである。`),
FIG(dchain([{q:'契約その他の法的権利から\n生じるか（特許、商標、ライセンス）',y:'のれんと区別\nして計上',yc:'g'},{q:'企業から分離して売却・\n譲渡できるか（顧客リストなど）',y:'のれんと区別\nして計上',yc:'g'}],{t:'のれんに含める\n（例: 熟練した従業員の集団）',c:'r'},{label:'無形資産の識別'}),'熟練した従業員の集団（assembled workforce）は、契約上の権利でも分離可能でもないため、のれんに含まれる'),
TB(['項目','企業結合での処理'],[['顧客リスト、受注残','識別可能（分離可能・契約）なので計上'],['商標（更新が容易）','計上し、耐用年数を確定できなければ償却しない'],['仕掛中の研究開発（IPR&amp;D）','耐用年数を確定できない無形資産として計上し、完成・中止まで償却しない'],['熟練した従業員の集団','のれんに含める']]),
TIP(`企業結合ではなく、個別に購入したIPR&amp;Dは、他の用途がなければ取得時に研究開発費として費用処理する。同じIPR&amp;Dでも、企業結合か個別の取得かで処理が異なる点が問われる。`))],
qs:[
{q:'In a business combination, the value of an acquiree\'s assembled workforce is:',ja:'企業結合において、被取得企業の熟練した従業員の集団の価値はどう扱うか。',c:['Recognized as a separate intangible asset','Included in goodwill','Expensed as compensation','Recognized as a prepaid asset'],a:1,ex:'熟練した従業員の集団は、契約上の権利でも分離可能でもないため識別可能ではなく、のれんに含める。'},
{q:'In-process research and development acquired in a business combination is initially:',ja:'企業結合で取得した仕掛中の研究開発（IPR&D）は、当初どう処理するか。',c:['Expensed immediately','Recognized as an indefinite-lived intangible asset until completion or abandonment','Recognized as goodwill','Amortized over five years'],a:1,ex:'企業結合で取得したIPR&Dは、耐用年数を確定できない無形資産として計上し、完成または中止まで償却しない。'},
{q:'A trademark acquired in a business combination can be renewed indefinitely at little cost and is expected to generate cash flows indefinitely. It should be:',ja:'企業結合で取得した商標は、わずかな費用で無期限に更新でき、無期限にキャッシュ・フローを生むと見込まれる。どう処理するか。',c:['Amortized over 40 years','Amortized over its legal life','Not amortized but tested for impairment at least annually','Expensed at acquisition'],a:2,ex:'耐用年数を確定できない無形資産は償却せず、少なくとも年1回減損テストを行う。'},
{q:'Legal and incorporation costs incurred to form a new corporation (organization costs) should be:',ja:'新会社の設立のための法務費用・登記費用（創立費）はどう処理するか。',c:['Capitalized and amortized over 15 years','Expensed as incurred','Deducted from common stock','Capitalized as goodwill'],a:1,ex:'創立費や開業費は、発生時に費用処理する。'}]});
