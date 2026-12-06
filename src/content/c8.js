/* ===== 既存単元の深掘り（u01〜u06） ===== */
ADD('u01',{moresecs:[
S('非公開企業向けの代替処理（PCC）',
PR(`USGAAPは公開企業も非公開企業も同じ基準が原則だが、非公開企業の負担を軽くするため、FASBの<b>非公開会社評議会（PCC: Private Company Council）</b>が提案した代替処理が認められている。非公開企業はこれらを選択できる。公開企業やSECに登録する企業は選択できない。`),
FIG(cols([{h:'公開企業',c:'b',items:['のれんは償却せず\n減損テストのみ','企業結合の無形資産を\n細かく識別','セグメント情報・\nEPSの開示が必要']},{h:'非公開企業（選択可）',c:'a',items:['のれんを10年以内で\n償却できる','一部の無形資産を\nのれんに含められる','EPS・セグメント\n情報は不要']}],{fs:9.5,label:'公開企業と非公開企業'}),'FARの問題文に特に記載がなければ、公開企業の処理を前提にする'),
TB(['主な代替処理','内容'],[['のれんの償却','10年以内（通常は10年）で定額償却し、減損は兆候があるときに判定する'],['企業結合の無形資産','顧客関連の無形資産（単独で売却できないもの）や競業避止契約を、のれんに含められる'],['金利スワップの簡便なヘッジ会計','一定の要件を満たす変動金利借入のヘッジを簡便に処理できる'],['共通支配下の賃貸取引','一定の要件で、賃貸人の事業体をVIEとして連結しなくてよい']]),
TIP(`EPS（単元「EPSとSEC」）とセグメント情報は、そもそも公開企業にだけ求められる開示である。非公開企業がこれらを開示しないのは、代替処理ではなく適用範囲の違いである。`))],
qs:[
{q:'Which of the following is an accounting alternative available to private companies under U.S. GAAP?',ja:'USGAAPで非公開企業が選択できる代替処理はどれか。',c:['Amortizing goodwill on a straight-line basis over 10 years or less','Using LIFO for financial reporting but not for tax','Omitting the statement of cash flows','Reporting all investments at cost'],a:0,ex:'PCCの代替処理により、非公開企業はのれんを10年以内（通常は10年）で償却できる。キャッシュ・フロー計算書の省略などは認められない。'},
{q:'Under the FASB\'s conceptual framework as amended in 2021, an asset is defined as:',ja:'2021年に改訂されたFASBの概念フレームワークでは、資産をどう定義しているか。',c:['A probable future economic benefit obtained as a result of past transactions','A present right of an entity to an economic benefit','Any item with a measurable fair value','Resources owned by the entity and recorded at cost'],a:1,ex:'改訂後の概念フレームワーク（Concepts Statement No. 8 第4章）は、資産を「経済的便益に対する企業の現在の権利」と定義している。選択肢Aは旧定義の表現である。'},
{q:'A manufacturer sells an unused warehouse for more than its carrying amount. The excess is reported as a:',ja:'製造業者が使っていない倉庫を帳簿価額より高く売却した。超過額はどう報告するか。',c:['Revenue','Gain','Component of other comprehensive income','Contribution from owners'],a:1,ex:'製造業者にとって倉庫の売却は中心的な営業活動ではないので、収益ではなく利得（gain）になる。'},
{q:'Which statement about materiality under the FASB conceptual framework is correct?',ja:'FASBの概念フレームワークにおける重要性の記述として正しいものはどれか。',c:['Materiality is a uniform quantitative threshold of 5% of net income','Materiality is an entity-specific aspect of relevance','Materiality is an enhancing qualitative characteristic','Materiality applies only to audited financial statements'],a:1,ex:'重要性は目的適合性の構成要素であり、企業ごとに判断する（entity-specific）。一律の数値基準はない。'}]});

ADD('u02',{moresecs:[
S('注記（Notes to financial statements）',
PR(`注記は財務諸表の一部であり、本体の数字だけでは分からない情報を補う。BlueprintのArea Iにも独立した項目として挙げられている。最初の注記は<b>重要な会計方針の要約</b>であることが多い。`),
FIG(flowV([{t:'重要な会計方針の要約\n（棚卸資産の評価方法、減価償却方法、収益認識など）',c:'a'},{t:'個別項目の明細\n（有形固定資産、借入金の満期、税効果など）'},{t:'関連当事者、コミットメント、偶発事象',c:'b'},{t:'リスクと不確実性、後発事象',c:'r'}],{fs:10,label:'注記の構成例'}),'会計方針の注記は「どの方法を選んだか」を示し、具体的な金額の明細は別の注記で示す'),
TB(['主な注記','内容'],[['重要な会計方針の要約','方法の選択（棚卸資産の評価、減価償却、連結の方針、現金同等物の範囲など）。金額の明細は含めない'],['関連当事者（related parties）','関係の性質、取引の内容と金額、期末残高。独立第三者間と同等の条件だったという記述は、それを裏付けられる場合に限る'],['リスクと不確実性','事業の内容、見積りの使用、重要な見積り、集中（特定の顧客・仕入先・地域への依存）'],['借入金の満期','今後5年間の各年の返済予定額']]),
TIP(`「集中」の開示は、①特定の集中が期末に存在し、②その集中によって企業が近い将来（通常1年以内）に深刻な影響を受ける合理的な可能性がある場合に求められる。`))],
qs:[
{q:'Which of the following is generally disclosed in the summary of significant accounting policies?',ja:'重要な会計方針の要約で一般に開示されるものはどれか。',c:['The method used to price inventory','The maturities of long-term debt for the next five years','The composition of plant assets by class','The number of shares authorized'],a:0,ex:'会計方針の要約には、棚卸資産の評価方法など方法の選択を記載する。借入金の満期や固定資産の内訳は別の注記で示す。'},
{q:'A statement that related party transactions were conducted on terms equivalent to arm\'s-length transactions should be made only if:',ja:'関連当事者との取引が独立第三者間と同等の条件だったという記述は、どの場合に限り行えるか。',c:['The transactions are immaterial','Such representations can be substantiated','The related party is a subsidiary','Management believes it to be true'],a:1,ex:'独立第三者間と同等の条件だったと記述できるのは、それを裏付けられる場合に限られる。'},
{q:'Disclosure of a concentration (for example, reliance on a single supplier) is required when it is at least reasonably possible that the concentration could cause a severe impact:',ja:'集中（例: 単一の仕入先への依存）の開示が求められるのは、集中が深刻な影響をもたらす合理的な可能性がいつまでにある場合か。',c:['At any time in the future','In the near term (generally within one year)','Within five years','Only if the impact has already occurred'],a:1,ex:'集中の開示は、近い将来（通常は財務諸表の日付から1年以内）に深刻な影響をもたらす合理的な可能性がある場合に求められる。'},
{q:'A distillery ages its whisky for three years, which is its normal operating cycle. How should the aging whisky inventory be classified?',ja:'蒸留所はウイスキーを3年間熟成させ、これが通常の営業循環である。熟成中のウイスキーの在庫はどう分類するか。',c:['Noncurrent asset, because it will not be sold within one year','Current asset, because the operating cycle is longer than one year','Long-term investment','Other assets'],a:1,ex:'流動資産の判定は「1年」と「営業循環」の長い方による。営業循環が3年なので、3年以内に販売される在庫は流動資産である。'}]});

ADD('u03',{moresecs:[
S('総合問題: 比較貸借対照表から作る',
PR(`TBSでは、2期分の貸借対照表と損益計算書、追加情報から、キャッシュ・フロー計算書の各区分を作る問題が出る。手順は、①貸借対照表の各科目の増減を出す、②営業・投資・財務のどれに属するかを決める、③追加情報で一つの増減を複数の取引に分解する、の順である。`),
EX('比較貸借対照表からの作成（単位: 千ドル）',
 TB(['科目','期首','期末','増減','区分'],[['現金','40','91','+51','（説明される側）'],['売掛金','80','95','+15','営業（減算）'],['棚卸資産','70','62','−8','営業（加算）'],['設備（原価）','300','350','+50','投資（取得80、売却原価30）'],['減価償却累計額','(120)','(140)','+20','営業（償却費35）、売却分15'],['買掛金','50','58','+8','営業（加算）'],['社債','100','150','+50','財務（発行）'],['資本金・APIC','100','100','0','—'],['利益剰余金','120','150','+30','純利益70 − 配当40']],[1,2,3]),
 CALC(`追加情報: 純利益 70、原価 30・累計額 15（簿価 15）の設備を 20 で売却（売却益 5）
設備の取得額: 300 + X − 30 = 350 → X = 80
営業: 70 + 35 − 5 − 15 + 8 + 8 = 101
投資: 設備の取得 −80、設備の売却 +20 → −60
財務: 社債の発行 +50、配当の支払 −40 → +10
合計: 101 − 60 + 10 = 51 ＝ 現金の増加 51`),
 FIG(wf([{l:'営業',v:101,t:'s'},{l:'投資',v:-60},{l:'財務',v:10},{l:'現金の\n増加',t:'e'}],{label:'キャッシュ・フローの合計'}),'3区分の合計が貸借対照表の現金の増減と一致すれば、作成は正しい')),
TIP(`検算のこつは、利益剰余金、設備、社債など「動きが複数ある科目」についてT勘定を描くことである。期首 + 増加 − 減少 = 期末 の式で、問題文にない取引（例: 償還、株式配当）が浮かび上がる。`))],
qs:[
{q:'Under the indirect method, amortization of discount on bonds payable is:',ja:'間接法において、社債の割引額（discount）の償却はどう扱うか。',c:['Added to net income','Subtracted from net income','Reported as a financing activity','Ignored'],a:0,ex:'discountの償却は利息費用のうち現金を払っていない部分なので、純利益に加算する。premiumの償却は減算する。'},
{q:'An investor reports $12,000 of equity-method income and receives no dividends. Under the indirect method, the $12,000 is:',ja:'投資家は持分法による投資利益12,000を計上し、配当は受け取っていない。間接法でこの12,000はどう扱うか。',c:['Added to net income','Subtracted from net income','Reported as an investing inflow','Reported as a financing inflow'],a:1,ex:'持分法投資利益は現金を伴わないので、純利益から減算する。配当を受け取った場合は、その分だけ減算額が小さくなる。'},
{q:'Cash paid to reacquire the company\'s own common stock is reported in the statement of cash flows as:',ja:'自社の普通株式を買い戻すために支払った現金は、キャッシュ・フロー計算書でどう報告するか。',c:['An operating outflow','An investing outflow','A financing outflow','A noncash transaction'],a:2,ex:'自己株式の取得は株主との資金のやり取りなので、財務活動の支出である。'},
{q:'During the year a company issued common stock for $100,000, paid dividends of $30,000, repaid $50,000 of bank loan principal, and purchased equipment for $80,000. What is net cash provided by financing activities?',ja:'当期に普通株式を100,000で発行し、配当30,000を支払い、銀行借入金の元本50,000を返済し、設備を80,000で購入した。財務活動によるキャッシュ・フローはいくらか。',c:['$20,000','$(60,000)','$100,000','$50,000'],a:0,ex:'財務活動は 100,000 − 30,000 − 50,000 = 20,000。設備の購入は投資活動である。'}]});

ADD('u04',{moresecs:[
S('希薄化後EPSの総合例（潜在株式が複数ある場合）',
PR(`潜在株式が複数あるときは、それぞれの<b>増分EPS</b>（分子の増加 ÷ 分母の増加）を計算し、<b>小さい順</b>（最も希薄化する順）に1つずつ加えていく。加えた結果EPSが上がる段階で止め、それ以降の証券は逆希薄化として除く。オプションは分子が増えないので増分EPSはゼロで、通常は最初に加える。`),
EX('オプション・転換社債・転換優先株式',
 `純利益1,000,000、優先配当（転換優先株式）80,000、普通株式の加重平均400,000株。オプションの自己株式法による増加10,000株。転換社債の税引後利息60,000（50,000株に転換）。転換優先株式は40,000株に転換。`,
 TB(['証券','分子の増加','分母の増加','増分EPS'],[['オプション','0','10,000','0.00'],['転換社債','60,000','50,000','1.20'],['転換優先株式','80,000','40,000','2.00']],[1,2,3]),
 CALC(`Basic EPS = (1,000,000 − 80,000) ÷ 400,000 = 2.30
+ オプション   : 920,000 ÷ 410,000 = 2.24（下がる → 含める）
+ 転換社債     : 980,000 ÷ 460,000 = 2.13（下がる → 含める）
+ 転換優先株式 : 1,060,000 ÷ 500,000 = 2.12（下がる → 含める）
Diluted EPS = 2.12`),
 FIG(gbars(['Basic','+オプション','+転換社債','+転換優先'],[{n:'EPS',c:'a',v:[2.30,2.24,2.13,2.12],f:v=>v.toFixed(2)}],{h:170,max:2.6,label:'希薄化の順番'}),'増分EPSが小さい順に加える。途中でEPSが上がる証券が出たら、そこで止める')),
TIP(`転換優先株式を転換したと仮定すると、優先配当は支払わないことになるので、分子から差し引いていた優先配当を<b>足し戻す</b>。転換社債は利息を<b>税引後</b>で足し戻す。逆希薄化で除いた証券も、その存在は注記で開示する。`))],
qs:[
{q:'Net income is $1,000,000 and weighted-average common shares are 400,000. Convertible bonds, if converted, would add $60,000 of after-tax interest and 50,000 shares. There are no other potential common shares. What is diluted EPS?',ja:'純利益1,000,000、普通株式の加重平均400,000株。転換社債を転換すると、税引後利息60,000が加わり50,000株増える。ほかに潜在株式はない。希薄化後EPSはいくらか。',c:['$2.50','$2.36','$2.22','$2.65'],a:1,ex:'Basic EPS 2.50。増分EPS 60,000 ÷ 50,000 = 1.20はBasicより小さいので希薄化する。(1,000,000 + 60,000) ÷ 450,000 = 2.36。'},
{q:'In computing diluted EPS using the if-converted method for convertible preferred stock, the numerator is adjusted by:',ja:'転換優先株式に転換仮定法を適用して希薄化後EPSを計算する際、分子はどう調整するか。',c:['Adding back after-tax interest','Adding back the preferred dividends deducted in basic EPS','Subtracting the preferred dividends','No adjustment'],a:1,ex:'転換を仮定すると優先配当は発生しないので、Basic EPSで差し引いた優先配当を足し戻す。税引後利息の足し戻しは転換社債の場合である。'},
{q:'Potential common shares that would increase EPS if included are:',ja:'含めるとEPSが増加する潜在株式はどう扱うか。',c:['Included in diluted EPS','Excluded from diluted EPS but disclosed','Included in basic EPS','Reported as treasury stock'],a:1,ex:'逆希薄化（antidilutive）の証券は希薄化後EPSの計算から除く。ただし、将来希薄化しうる証券として注記で開示する。'},
{q:'When a company has several potentially dilutive securities, they are included in diluted EPS in what order?',ja:'希薄化しうる証券が複数あるとき、希薄化後EPSにはどの順番で含めるか。',c:['In order of issuance date','From the largest to the smallest number of shares','From the most dilutive (lowest incremental EPS) to the least dilutive','All at once, regardless of effect'],a:2,ex:'増分EPSの小さい順（最も希薄化する順）に1つずつ加え、EPSが上がる段階で止める。'}]});

ADD('u05',{moresecs:[
S('取得後の連結: 公正価値修正の償却と非支配持分',
PR(`取得日に子会社の資産を公正価値に修正した差額は、取得後の連結でも引き継がれる。修正した資産が償却資産なら追加の減価償却費が、棚卸資産なら販売時に追加の売上原価が発生する。これらは連結上の子会社の利益を減らし、<b>非支配持分に配分する利益</b>にも影響する。`),
EX('取得1年目の連結純利益の配分',
 `親会社Pは子会社Sの80%を保有する。取得日に、建物が公正価値より50,000過小（残存耐用年数10年）、棚卸資産が20,000過小（当期中にすべて販売）だった。Sの個別の純利益は200,000である。`,
 FIG(wf([{l:'Sの個別\n純利益',v:200000,t:'s'},{l:'建物の\n追加償却',v:-5000},{l:'棚卸資産\nの修正',v:-20000},{l:'修正後の\n利益',t:'e'}],{min:150000,max:210000,label:'修正後の子会社利益'}),'修正後の子会社利益 175,000（縦軸は150,000から始まる）'),
 CALC(`修正後の子会社利益 = 200,000 − 5,000 − 20,000 = 175,000
NCIに帰属する純利益 = 175,000 × 20% = 35,000
（建物の修正は2年目以降も毎年5,000ずつ償却が続く）`)),
TIP(`のれんは公開企業では償却しないので、この調整には含めない。なお、NCIの残高は「取得日のNCIの公正価値 + NCIに帰属する利益 − NCIへの配当」で毎期更新される。`))],
qs:[
{q:'A subsidiary that is 80% owned reports net income of $200,000. On the acquisition date, a building was undervalued by $50,000 with a 10-year remaining life. What net income is attributable to the noncontrolling interest this year?',ja:'80%子会社の純利益は200,000。取得日に建物が50,000過小で、残存耐用年数は10年。当期の非支配持分に帰属する純利益はいくらか。',c:['$40,000','$39,000','$35,000','$41,000'],a:1,ex:'修正後の子会社利益 = 200,000 − 50,000 ÷ 10 = 195,000。NCIはその20%で39,000。'},
{q:'In consolidation, a $50,000 receivable of the parent from its subsidiary should be:',ja:'連結において、親会社の子会社に対する債権50,000はどう処理するか。',c:['Eliminated in full against the subsidiary\'s payable','Eliminated only to the extent of the parent\'s ownership','Reported as a related party receivable','Reclassified to equity'],a:0,ex:'グループ内の債権債務は、持分比率にかかわらず全額を相殺消去する。'},
{q:'Unrealized intercompany profit on sales from a subsidiary to its parent (upstream) is eliminated and allocated:',ja:'子会社から親会社への販売（upstream）の未実現利益は、消去したうえでどう配分するか。',c:['Entirely to the controlling interest','Entirely to the noncontrolling interest','Proportionately to the controlling and noncontrolling interests','Not eliminated'],a:2,ex:'upstreamの未実現利益は、子会社の利益に含まれるので、親会社株主とNCIに持分比率で負担させる。downstreamは全額を親会社株主が負担する。'},
{q:'A parent increases its ownership in a subsidiary from 80% to 90% while retaining control. The difference between the price paid and the carrying amount of the NCI acquired is:',ja:'親会社が支配を維持したまま子会社の持分を80%から90%に増やした。支払額と取得したNCIの帳簿価額の差額はどう処理するか。',c:['Recognized as a gain or loss in net income','Recorded as goodwill','Recognized in equity (additional paid-in capital)','Deferred and amortized'],a:2,ex:'支配を維持したまま持分が変動する取引は資本取引であり、損益もののれんも計上せず、差額は資本剰余金（APIC）で調整する。'}]});

ADD('u06',{moresecs:[
S('NFPのキャッシュ・フローと寄付基金（endowment）',
PR(`NFPのキャッシュ・フロー計算書の区分は営利企業とほぼ同じだが、NFP特有の論点がある。<b>長期的な目的（建物の取得、寄付基金の元本など）に使途を限定された現金の寄付</b>は、営業活動ではなく<b>財務活動</b>の収入とする。資金を外部から集める取引という性質が、株式の発行に近いためである。`),
FIG(cols([{h:'営業活動',c:'a',items:['制約なしの寄付','会費・事業収入','職員への支払']},{h:'投資活動',c:'b',items:['設備の購入','投資証券の売買']},{h:'財務活動',c:'g',items:['長期目的に限定\nされた寄付','寄付基金の\n元本の寄付','借入れ・返済']}],{fs:10,label:'NFPのキャッシュ・フロー区分'}),'2025年版Blueprintでは、NFPについて直接法を前提とする記述が削除されている（Becker）'),
TB(['寄付基金の種類','純資産の区分'],[['寄付者が元本の永久維持を求めた基金（perpetual）','With donor restrictions'],['一定期間後に使える基金（term endowment）','With donor restrictions（期間満了まで）'],['理事会が自ら基金に指定した資金（board-designated, quasi-endowment）','Without donor restrictions']]),
TIP(`寄付者の制約がある寄付基金の運用益は、州法（UPMIFA）に基づき理事会が支出を決める（appropriate）までは、制約ありの純資産として扱うのが原則である。`))],
qs:[
{q:'An NFP receives a $500,000 cash gift that the donor restricts to construction of a new building. In the statement of cash flows, the receipt is reported as:',ja:'NFPが新しい建物の建設に使途を限定された現金500,000の寄付を受け取った。キャッシュ・フロー計算書ではどう報告するか。',c:['An operating activity','An investing activity','A financing activity','A noncash activity'],a:2,ex:'長期的な目的に使途を限定された現金の寄付は、財務活動の収入として報告する。'},
{q:'Resources that an NFP\'s board designates to function as an endowment are reported as:',ja:'NFPの理事会が寄付基金として扱うと指定した資金は、どの純資産として報告するか。',c:['Net assets with donor restrictions','Net assets without donor restrictions','A liability','Temporarily restricted net assets'],a:1,ex:'理事会の指定は寄付者の制約ではないので、制約なしの純資産である（quasi-endowment）。'},
{q:'An NFP records a multi-year unconditional promise to give at present value. Subsequent accretion of the discount is reported as:',ja:'NFPは複数年にわたる無条件の寄付の約束を現在価値で計上した。その後の割引の巻き戻しはどう報告するか。',c:['Interest income','Contribution revenue','A reduction of fundraising expense','Other comprehensive income'],a:1,ex:'寄付の約束の割引の巻き戻しは、受取利息ではなく寄付収益として計上する。'},
{q:'Under UPMIFA, investment gains on a donor-restricted endowment fund are generally classified, until appropriated for expenditure, as:',ja:'UPMIFAのもとで、寄付者の制約がある寄付基金の運用益は、支出が決定されるまで一般にどう区分するか。',c:['Net assets without donor restrictions','Net assets with donor restrictions','Deferred revenue','A liability to the donor'],a:1,ex:'寄付者の制約がある寄付基金の運用益は、理事会が支出を決めるまで制約ありの純資産として扱う。'}]});
