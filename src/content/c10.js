/* ===== 既存単元の深掘り（u13〜u18） ===== */
ADD('u13',{moresecs:[
S('債務の条件変更・ゼロクーポン債・新株予約権付社債',
PR(`借入金の条件（利率、満期など）を貸手と交渉して変えた場合、それが実質的に新しい借入れなのか、単なる条件の修正なのかを判定する。新しい条件のキャッシュ・フローの現在価値（元の実効金利で割引）が、元の残りのキャッシュ・フローの現在価値と<b>10%以上</b>違えば「実質的に異なる」として、旧債務の消滅（extinguishment）と新債務の発行として処理し、損益を認識する。10%未満なら条件の修正（modification）として、新しい実効金利で将来に向けて処理する。`),
FIG(dchain([{q:'新旧のキャッシュ・フローの\n現在価値の差は10%以上か\n（元の実効金利で割引）',y:'消滅として処理\n損益を認識',yc:'b'}],{t:'条件の修正として処理（損益なし）\n新しい実効金利で将来に向けて',c:'a'},{label:'債務の条件変更'}),'財務的に困難な借手への譲歩（troubled debt restructuring）は別のルールによる'),
H4('ゼロクーポン債'),
PR(`利息を払わず、額面より大きく割り引いて発行する社債である。毎期の利息費用はすべて割引額の償却であり、簿価は満期に向けて額面まで増えていく。実効金利法の考え方は通常の割引社債と同じである。`),
EX('ゼロクーポン債の利息費用',`額面1,000,000ドル、5年満期のゼロクーポン債を、利回り8%となる680,580ドルで発行した（8%・5年の現価係数0.68058）。1年目の利息費用は680,580 × 8% = 54,446で、現金の支払はないため、全額が簿価に加わる。`),
H4('新株予約権付社債（分離型）'),
PR(`社債と、分離して売買できる新株予約権（detachable warrants）を一緒に発行した場合は、払込金額を<b>それぞれの公正価値の比率</b>で配分する。予約権に配分した額は資本剰余金（APIC – warrants）とし、社債の割引額が増える。`))],
qs:[
{q:'A borrower and lender modify the terms of a debt instrument. The present value of the cash flows under the new terms differs by 15% from the present value of the remaining cash flows under the original terms. How is the modification accounted for?',ja:'借手と貸手が債務の条件を変更した。新しい条件のキャッシュ・フローの現在価値は、元の条件の残りのキャッシュ・フローの現在価値と15%異なる。どう処理するか。',c:['As a modification, with a new effective interest rate prospectively','As an extinguishment of the old debt and issuance of new debt, with a gain or loss','As a troubled debt restructuring in all cases','No accounting is required'],a:1,ex:'現在価値の差が10%以上なので「実質的に異なる」とされ、旧債務の消滅と新債務の発行として処理し、損益を認識する。'},
{q:'A five-year, $1,000,000 zero-coupon bond is issued for $680,580 to yield 8%. What is interest expense in Year 1?',ja:'額面1,000,000、5年満期のゼロクーポン債を、利回り8%となる680,580で発行した。1年目の利息費用はいくらか。',c:['$0','$80,000','$54,446','$63,884'],a:2,ex:'利息費用 = 期首簿価 × 実効金利 = 680,580 × 8% = 54,446。現金の支払はなく、全額が割引額の償却として簿価に加わる。'},
{q:'Bonds are issued with detachable stock warrants. The proceeds are allocated between the bonds and the warrants based on:',ja:'分離型の新株予約権付社債を発行した。払込金額は社債と予約権にどう配分するか。',c:['The face amount of the bonds','Their relative fair values','The par value of the stock','Entirely to the bonds'],a:1,ex:'分離して売買できる予約権が付いている場合は、社債と予約権の公正価値の比率で配分し、予約権分は資本剰余金とする。'},
{q:'Under U.S. GAAP, debt issuance costs are generally presented as:',ja:'USGAAPで、社債発行費は一般にどう表示するか。',c:['An expense when incurred','A deferred charge (asset)','A direct deduction from the carrying amount of the debt','A reduction of equity'],a:2,ex:'社債発行費は負債の帳簿価額から直接控除し、実効金利法で利息費用として配分する。'}]});

ADD('u14',{moresecs:[
S('株主資本等変動計算書の作成',
PR(`株主資本等変動計算書（statement of changes in stockholders' equity）は、株主資本の各構成要素の期首から期末への動きを一覧にする。TBSでは、取引の一覧から表を完成させる問題が出る。各取引がどの列に影響するか、合計が変わるかを押さえる。`),
EX('株主資本等変動計算書（単位: 千ドル）',
 TB(['','普通株式','APIC','利益剰余金','AOCI','自己株式','合計'],[['期首残高','100','400','500','20','(50)','970'],['過年度修正（税引後）','','','(15)','','','(15)'],['純利益','','','120','','','120'],['その他の包括利益','','','','10','','10'],['現金配当','','','(40)','','','(40)'],['10%株式配当（時価）','10','140','(150)','','','0'],['自己株式の取得','','','','','(30)','(30)'],['**期末残高','110','540','415','30','(80)','1,015']],[1,2,3,4,5,6]),
 FIG(wf([{l:'期首',v:970,t:'s'},{l:'過年度\n修正',v:-15},{l:'純利益',v:120},{l:'OCI',v:10},{l:'配当',v:-40},{l:'自己\n株式',v:-30},{l:'期末',t:'e'}],{min:850,max:1080,label:'株主資本の増減'}),'株式配当は列の間の振替なので、合計は変わらない（縦軸は850から始まる）')),
TIP(`利益剰余金の留保（appropriation）も、株式配当と同じく株主資本の中の振替であり、合計は変わらない。清算配当（liquidating dividend）は、利益剰余金ではなく払込資本（APIC）を減らす。`))],
qs:[
{q:'A company with 10,000 shares of $10 par stock outstanding declares a 2-for-1 stock split. After the split:',ja:'額面10ドルの株式10,000株が流通している会社が、2対1の株式分割を行った。分割後はどうなるか。',c:['20,000 shares of $10 par; total par doubles','20,000 shares of $5 par; total par unchanged','10,000 shares of $20 par','20,000 shares of $10 par; retained earnings decreases'],a:1,ex:'株式分割は株数を2倍、1株の額面を半分にするだけで、額面総額も株主資本の合計も変わらず、仕訳は不要である。'},
{q:'Beginning retained earnings are $500,000. During the year, net income is $120,000, cash dividends declared are $40,000, and a prior period adjustment (net of tax) reduces retained earnings by $15,000. What is ending retained earnings?',ja:'期首利益剰余金500,000。当期の純利益120,000、宣言した現金配当40,000、過年度修正（税引後）による減少15,000。期末の利益剰余金はいくらか。',c:['$580,000','$565,000','$595,000','$545,000'],a:1,ex:'500,000 − 15,000 + 120,000 − 40,000 = 565,000。過年度修正は期首残高を修正する。'},
{q:'A board of directors appropriates $200,000 of retained earnings for plant expansion. The effect on total stockholders\' equity is:',ja:'取締役会が工場拡張のために利益剰余金200,000を留保した。株主資本の合計への影響はどれか。',c:['Decrease of $200,000','Increase of $200,000','No effect','Decrease, with an equal increase in liabilities'],a:2,ex:'留保は利益剰余金の中で区分を変えるだけで、資産を取り分けるわけではない。株主資本の合計は変わらない。'},
{q:'A liquidating dividend is recorded as a reduction of:',ja:'清算配当（liquidating dividend）はどの減少として記録するか。',c:['Retained earnings','Additional paid-in capital','Common stock at par','Treasury stock'],a:1,ex:'清算配当は利益の分配ではなく払込資本の払戻しであるため、資本剰余金（APIC）を減らす。'}]});

ADD('u15',{moresecs:[
S('収益認識の個別論点',
PR(`5ステップの考え方を、よく出る取引の型に当てはめておく。どれも「いつ顧客が支配を得るか」「何が別個の履行義務か」の判断に帰着する。`),
FIG(cols([{h:'委託販売',c:'a',items:['委託者は\n受託者が最終顧客に\n販売した時に収益','出荷時には\n収益にしない']},{h:'ライセンス',c:'b',items:['アクセスする権利\n（ブランドなど）\n→ 期間にわたり','使用する権利\n（ソフトなど）\n→ 一時点']},{h:'ギフトカード',c:'g',items:['販売時は\n契約負債','未使用見込み分\n（breakage）は\n使用割合に応じて']}],{fs:9.5,label:'収益認識の個別論点'}),'いずれも、顧客が支配を得る時点を見極めることが出発点である'),
TB(['論点','処理'],[['請求済未出荷（bill-and-hold）','顧客の要請による保管で、商品が特定・分離され、出荷可能で、他に転用できないなどの要件を満たせば、出荷前でも収益'],['契約の変更（別個の財を独立販売価格で追加）','別の新しい契約として処理'],['顧客のオプション（重要な権利）','将来の割引など、契約がなければ得られない重要な権利は別個の履行義務として取引価格を配分'],['再購入契約（先渡し・コール）','顧客は支配を得ていないため、リースまたは金融取引として処理']]),
EX('ギフトカードの未使用見込み（breakage）',`100ドルのギフトカードを販売した。過去の実績から10%は使用されないと見込む。顧客が45ドル分を使った時点で、使用された割合（45 ÷ 90 = 50%）に応じて未使用見込み分10ドルの50%（5ドル）も収益に認識する。収益の合計は50ドルとなる。`))],
qs:[
{q:'A consignor ships goods to a consignee. When does the consignor generally recognize revenue?',ja:'委託者が受託者に商品を発送した。委託者は一般にいつ収益を認識するか。',c:['When the goods are shipped to the consignee','When the consignee sells the goods to an end customer','When the consignee pays the consignor','At the end of the consignment period'],a:1,ex:'委託品の支配は委託者に残っているため、受託者が最終顧客に販売した時点で収益を認識する。'},
{q:'A software company grants a customer a license to use its existing software (functional intellectual property) with no significant ongoing updates. Revenue for the license is recognized:',ja:'ソフトウェア会社が、既存のソフトウェアを使用するライセンス（機能的な知的財産、重要な継続的更新なし）を顧客に付与した。ライセンスの収益はいつ認識するか。',c:['Over the license term','At the point in time the customer can use and benefit from the license','When cash is collected','At the end of the license term'],a:1,ex:'使用する権利（right to use）のライセンスは、顧客が使用して便益を得られる時点で一時点の収益とする。ブランドなどアクセスする権利は期間にわたり認識する。'},
{q:'A retailer sells a $100 gift card and expects 10% breakage based on reliable history. The customer redeems $45. How much total revenue is recognized?',ja:'小売業者が100のギフトカードを販売し、信頼できる実績から10%は使われないと見込む。顧客が45分を使用した。認識する収益の合計はいくらか。',c:['$45','$50','$55','$100'],a:1,ex:'使用見込み額は90。そのうち45（50%）が使用されたので、未使用見込み分10の50%（5）も認識する。45 + 5 = 50。'},
{q:'A contract is modified to add distinct goods at their standalone selling price. The modification is accounted for as:',ja:'契約を変更し、別個の財を独立販売価格で追加した。この変更はどう処理するか。',c:['A cumulative catch-up adjustment to the original contract','A separate contract','A termination of the original contract','A change in accounting estimate'],a:1,ex:'別個の財を独立販売価格で追加する変更は、元の契約とは別の新しい契約として処理する。'}]});

ADD('u16',{moresecs:[
S('リース負債の再測定と変動リース料',
PR(`リース開始後に状況が変わると、リース負債を測り直す（remeasurement）。再測定による負債の増減は、原則として使用権資産で調整する。どの変化で再測定するかを押さえておく。`),
FIG(flowV([{t:'借手の支配下にある重要な事象\n（例: 大規模な改装で、延長\nオプションの行使が合理的に確実に）'},{t:'リース期間・購入オプションの評価を見直す',c:'b'},{t:'新しい割引率でリース負債を再測定し、\n差額を使用権資産で調整する',c:'a'}],{fs:10,label:'リース負債の再測定'}),'指数・レートに連動するリース料の変動だけでは、原則として再測定しない'),
TB(['リース料の種類','処理'],[['固定リース料','リース負債に含める'],['指数・レート（CPIなど）に連動','開始日の指数でリース負債に含め、その後の変動分は発生時の費用'],['売上高や使用量に連動','リース負債に含めず、発生時の費用'],['行使が合理的に確実な購入オプション','行使価格をリース負債に含める']]),
TIP(`ファイナンス・リースの使用権資産の償却期間は、所有権が移転するか、購入オプションの行使が合理的に確実なら<b>資産の耐用年数</b>、そうでなければ<b>リース期間と耐用年数の短い方</b>である。`))],
qs:[
{q:'A store lease requires fixed rent of $10,000 per month plus 2% of sales. How is the 2% of sales payment treated?',ja:'店舗のリースは月額固定10,000に加え、売上高の2%の賃料を求める。売上高の2%の支払はどう扱うか。',c:['Included in the lease liability at commencement using expected sales','Expensed as incurred and excluded from the lease liability','Capitalized as part of the right-of-use asset when paid','Recognized as a reduction of revenue'],a:1,ex:'売上高や使用量に連動する変動リース料は、リース負債に含めず、発生時の費用とする。'},
{q:'Lease payments increase annually based on the consumer price index (CPI). At commencement, the lease liability is measured using:',ja:'リース料は毎年、消費者物価指数（CPI）に連動して増える。開始日のリース負債はどう測定するか。',c:['The CPI expected for each future year','The CPI at the commencement date','The highest CPI over the past five years','Only the first year\'s payment'],a:1,ex:'指数に連動するリース料は、開始日の指数でリース負債に含める。その後の指数の変動による増加分は、発生時の費用とする。'},
{q:'After commencement, a significant event within the lessee\'s control makes exercise of a renewal option reasonably certain. The lessee should:',ja:'リース開始後、借手の支配下にある重要な事象により、更新オプションの行使が合理的に確実になった。借手はどうするか。',c:['Make no change until the option is exercised','Remeasure the lease liability and adjust the right-of-use asset','Recognize a gain in net income','Reclassify the lease as short-term'],a:1,ex:'リース期間の評価が変わったので、リース負債を新しい割引率で再測定し、差額を使用権資産で調整する。'},
{q:'Under a finance lease in which ownership transfers to the lessee at the end of the lease, the right-of-use asset is amortized over:',ja:'リース終了時に所有権が借手に移転するファイナンス・リースでは、使用権資産をどの期間で償却するか。',c:['The lease term','The useful life of the underlying asset','The shorter of the lease term and five years','The lessor\'s depreciation period'],a:1,ex:'所有権が移転する（または購入オプションの行使が合理的に確実な）場合は、資産の耐用年数で償却する。それ以外は、リース期間と耐用年数の短い方である。'}]});

ADD('u17',{moresecs:[
S('実効税率の差異分析',
PR(`財務諸表の注記では、法定税率で計算した税額と、実際に計上した法人税等の費用との差を説明する（実効税率の差異分析、rate reconciliation）。差の原因は、永久差異、州税、税額控除などであり、一時差異は差の原因にならない（税率が一定なら、繰延税金で相殺されるため）。`),
EX('法定税率21%から実効税率へ',
 `税引前利益1,000,000ドル。地方債の受取利息（非課税）50,000、損金不算入の罰金20,000、研究開発の税額控除15,000、州税（連邦税の効果控除後）30,000。`,
 TB(['項目','税額','税率'],[['法定税率による税額 1,000,000 × 21%','210,000','21.0%'],['地方債の受取利息 50,000 × 21%','(10,500)','(1.05)%'],['罰金 20,000 × 21%','4,200','0.42%'],['研究開発の税額控除','(15,000)','(1.5)%'],['州税（純額）','30,000','3.0%'],['**法人税等の費用','218,700','21.87%']],[1,2]),
 FIG(wf([{l:'法定\n21%',v:210000,t:'s'},{l:'地方債\n利息',v:-10500},{l:'罰金',v:4200},{l:'税額\n控除',v:-15000},{l:'州税',v:30000},{l:'実効\n21.87%',t:'e'}],{min:180000,max:245000,label:'実効税率の差異'}),'永久差異・税額控除・州税が、法定税率と実効税率の差を生む（縦軸は180,000から始まる）')),
TIP(`前受収益のように「税務では先に課税され、会計では後で収益になる」項目は、将来減算一時差異として繰延税金資産を生む。逆に、税務の加速償却は将来加算一時差異として繰延税金負債を生む。`))],
qs:[
{q:'Pretax income is $1,000,000, including $50,000 of tax-exempt municipal interest. The statutory rate is 21% and there are no other differences. What is the effective tax rate?',ja:'税引前利益1,000,000には非課税の地方債利息50,000が含まれる。法定税率21%で、ほかに差異はない。実効税率はいくらか。',c:['21.00%','19.95%','22.05%','20.50%'],a:1,ex:'税額 = (1,000,000 − 50,000) × 21% = 199,500。実効税率 = 199,500 ÷ 1,000,000 = 19.95%。'},
{q:'Rent received in advance is taxable when received but is recognized as revenue for book purposes when earned. This creates:',ja:'前受家賃は受取時に課税されるが、会計上は役務提供時に収益となる。これにより何が生じるか。',c:['A deferred tax liability','A deferred tax asset','A permanent difference','No difference'],a:1,ex:'税務で先に課税されるので、将来の税金を減らす効果があり、将来減算一時差異として繰延税金資産を生む。'},
{q:'Under current federal tax law, a net operating loss arising in tax years beginning after 2017 can generally be:',ja:'現行の連邦税法では、2018年以降の課税年度に生じた欠損金は、一般にどう扱えるか。',c:['Carried back 2 years and forward 20 years','Carried forward indefinitely, limited to 80% of taxable income in each year','Carried forward 5 years with no limitation','Neither carried back nor forward'],a:1,ex:'2018年以降に生じた欠損金は原則として繰戻しできず、期限なく繰り越せるが、各年の控除額は課税所得の80%までに制限される。'},
{q:'How are deferred tax liabilities classified on a classified balance sheet under U.S. GAAP?',ja:'USGAAPの分類された貸借対照表で、繰延税金負債はどう分類するか。',c:['Current','Noncurrent','Based on the classification of the related asset','Split between current and noncurrent'],a:1,ex:'繰延税金資産・負債はすべて非流動に分類する。同じ納税主体・税務当局の分は相殺して純額で表示する。'}]});

ADD('u18',{moresecs:[
S('債務保証とコミットメント',
PR(`<b>債務保証</b>（guarantee）は、他者が債務を払えなかった場合に代わりに払う約束である。保証には、①将来支払う可能性という偶発的な面と、②保証期間中に待機する義務（stand-ready obligation）という面がある。ASC 460は、保証の開始時に、待機する義務の<b>公正価値</b>を負債に計上することを求める。支払の可能性がremoteでも、この負債と注記は必要である。`),
FIG(cols([{h:'保証の開始時',c:'a',items:['待機義務の\n公正価値を\n負債に計上','可能性がremote\nでも計上する']},{h:'その後',c:'b',items:['保証人が支払う\n可能性が高くなれば\n偶発損失として追加計上','注記: 保証の内容、\n最大支払額']}],{fs:10,label:'債務保証の処理'}),'子会社の債務を親会社が保証する場合などは、公正価値での当初認識の例外がある'),
H4('コミットメント（契約上の約束）'),
PR(`<b>解約できない長期の購入契約</b>（unconditional purchase obligation）は、契約時点では資産も負債も計上しないが、内容と今後の支払額を注記する。契約価格より市場価格が下がり、損失が見込まれる場合は、その損失を発生した期に計上する。`),
EX('購入契約の損失',`来年、原材料を1トン500ドルで10,000トン買う解約不能の契約を結んでいる。期末に市場価格が1トン450ドルに下落し、回復は見込めない。損失（500 − 450）× 10,000 = 500,000を当期に計上し、同額を負債（estimated loss on purchase commitments）とする。`))],
qs:[
{q:'A company issues a guarantee of another entity\'s debt in an arm\'s-length transaction. Payment under the guarantee is considered remote. At inception, the guarantor should:',ja:'独立第三者間の取引で、他の企業の債務を保証した。保証に基づく支払の可能性はほとんどない（remote）。保証の開始時に保証人はどうするか。',c:['Make no entry and no disclosure','Disclose the guarantee only','Recognize a liability for the fair value of the stand-ready obligation and disclose the guarantee','Recognize a liability for the maximum potential payment'],a:2,ex:'ASC 460により、保証の開始時に待機する義務の公正価値を負債に計上し、注記する。支払の可能性がremoteでも同じである。'},
{q:'A company has a noncancelable contract to purchase raw materials next year at $500 per ton. At year-end, the market price falls to $450 per ton and is not expected to recover. The company should:',ja:'翌年に原材料を1トン500で購入する解約不能の契約がある。期末に市場価格が1トン450に下がり、回復は見込めない。企業はどうするか。',c:['Disclose the commitment only','Recognize a loss for the decline in the current period','Recognize the loss when the materials are received','Record the materials as inventory at $450'],a:1,ex:'解約不能の購入契約で損失が見込まれる場合は、損失を当期に計上し、同額を負債とする。'},
{q:'A company is the plaintiff in a lawsuit and expects to receive a substantial settlement. How should the probable gain be reported?',ja:'企業が訴訟の原告で、多額の和解金を受け取る見込みである。その可能性が高い利得はどう報告するか。',c:['Recognized as a receivable and gain','Recognized in other comprehensive income','Not recognized until realized; may be disclosed','Recognized net of estimated legal costs'],a:2,ex:'偶発利得は実現するまで認識しない。注記での開示はできるが、実現の可能性について誤解を招かないようにする。'},
{q:'A lawsuit pending at year-end is settled after year-end, but before the statements are issued, for an amount greater than the liability accrued. The company should:',ja:'期末に係争中だった訴訟が、期末日後・財務諸表の発行前に、計上済みの負債より多い金額で和解した。企業はどうするか。',c:['Disclose the settlement only','Adjust the year-end liability to the settlement amount','Record the additional amount in the next year','Make no change'],a:1,ex:'訴訟の原因は期末日に既に存在していたため、修正後発事象として期末の負債を和解額に修正する。'},
{q:'A loss contingency is reasonably possible and can be estimated. The company should:',ja:'偶発損失の可能性は合理的にある（reasonably possible）程度で、金額は見積もれる。企業はどうするか。',c:['Accrue the loss','Disclose the contingency but not accrue it','Neither accrue nor disclose','Accrue half of the estimate'],a:1,ex:'計上するのはprobableかつ見積可能な場合だけである。reasonably possibleなら注記のみとする。'},
{q:'Which loss contingency generally requires disclosure even if the likelihood of loss is remote?',ja:'損失の可能性がほとんどない（remote）場合でも、一般に開示が必要な偶発事象はどれか。',c:['A pending lawsuit','A guarantee of another entity\'s debt','Possible future product warranty claims','The risk of uninsured property damage'],a:1,ex:'他の企業の債務の保証は、可能性がremoteでも開示する。その他の偶発損失は、remoteなら原則として開示不要である。'},
{q:'After year-end, but before the statements are issued, a company issues $5 million of bonds. This event should be:',ja:'期末日後、財務諸表の発行前に、5百万ドルの社債を発行した。この事象はどう扱うか。',c:['Recognized by adjusting the year-end balance sheet','Disclosed in the notes if material, without adjusting the statements','Ignored','Recorded as a prior period adjustment'],a:1,ex:'社債の発行は期末日後に生じた事象であり、財務諸表は修正せず、重要であれば注記で開示する（開示後発事象）。'}]});
