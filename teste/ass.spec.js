const { test, expect } = require('@playwright/test');

const scenarios = [
    { 
        id: 'Pos_Fun_0001', 
        input: 'suBha udhaeesanak', 
        expected: 'සුභ උදෑසනක්' 
    },
    { 
        id: 'Pos_Fun_0002', 
        input: 'oyaata kohomadha?', 
        expected: 'ඔයාට කොහොමද?' 
    },
    { 
        id: 'Pos_Fun_0003', 
        input: 'mama gedhara yanavaa', 
        expected: 'මම ගෙදර යනවා' 
    },
    { 
        id: 'Pos_Fun_0004', 
        input: 'potha teebal eka uda thiyanna', 
        expected: 'පොත ටේබල් එක උඩ තියන්න' 
    },
    { 
        id: 'Pos_Fun_0005', 
        input: 'mama gedhara yanavaa', 
        expected: 'මම ගෙදර යනවා' 
    },
    { 
        id: 'Pos_Fun_0006', 
        input: 'oyaa kavadhaavath hithuvee naeedha podi disiShans valin jiivithaya loku vidhihata venas venna puLuvan kiyalaa?', 
        expected: 'ඔයා කවදාවත් හිතුවේ නෑද පොඩි ඩිසිෂන්ස් වලින් ජීවිතය ලොකු විදිහට වෙනස් වෙන්න පුළුවන් කියලා?' 
    },
    { 
        id: 'Pos_Fun_0007', 
        input: 'Samahara aya salli thiyen nisa sathuta wenawa, namuth mata nam sathuta enne podi jayagrahana  valin.', 
        expected: 'සමහර අය සල්ලි තියෙන් නිස සතුට wඑනwඅ, නමුත් මට නම් සතුට එන්නෙ පොඩි ජයග්‍රහන  වලින්.' 
    },
    { 
        id: 'Pos_Fun_0008', 
        input: 'labana sathiye api yanavaa trip ekak yaapanayee.', 
        expected: 'ලබන සතියෙ අපි යනවා trip එකක් යාපනයේ.' 
    },
    { 
        id: 'Pos_Fun_0009', 
        input: 'magee yaaluvek innavaa indhiyaavee.', 
        expected: 'මගේ යාලුවෙක් ඉන්නවා ඉන්දියාවේ.'
    },
    { 
        id: 'Pos_Fun_0010', 
        input: 'oyaa kavadhdha enna hithan inne?',
         expected: 'ඔයා කවද්ද එන්න හිතන් ඉන්නේ?'
    },
    { 
        id: 'Pos_Fun_0011', 
        input: 'mata apagee projekt eka haritama kompiit karanna oona.', 
        expected: 'මට අපගේ ප්‍රොජෙක්ට් එක හරිටම කොම්පීට් කරන්න ඕන.'
    },
    { 
        id: 'Pos_Fun_0012', 
        input: 'issarahata yanna.', 
        expected: 'ඉස්සරහට යන්න.'
    },
    { 
        id: 'Pos_Fun_0013', 
        input: 'adoo vaedak baaragaththaanam eeka hariyata karapankoo.',
        expected: 'අඩෝ වැඩක් බාරගත්තානම් ඒක හරියට කරපන්කෝ.'
    },
    { 
        id: 'Pos_Fun_0014', 
        input: 'magee puQQchi sellam karanna thamaa puLuvan velaa naethnam mama hithannee naethi veyi.',
        expected: 'මගේ පුංචි සෙල්ලම් කරන්න තමා පුළුවන් වෙලා නැත්නම් මම හිතන්නේ නැති වෙයි.'
    },
    { 
        id: 'Pos_Fun_0015', 
        input: 'oyaagee gedhara monavadha hadhannee?', 
        expected: 'ඔයාගේ ගෙදර මොනවද හදන්නේ?'
    },
    { 
        id: 'Pos_Fun_0016', 
        input: 'hari hari', 
        expected: 'හරි හරි' },
    { 
        id: 'Pos_Fun_0017', 
        input: 'mokadhdha mehema venee?', 
        expected: 'මොකද්ද මෙහෙම වෙනේ?' 
    },
    { 
        id: 'Pos_Fun_0018', 
        input: 'mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee.',
        expected: 'මම ගෙදර යනවා, හැබැයි වහින නිසා දැන්ම යන්නේ නෑ.' 
    },
    { 
        id: 'Pos_Fun_0019', 
        input: 'mama dhanne naee',
         expected: 'මම දන්නෙ නෑ' },
    { 
        id: 'Pos_Fun_0020', 
        input: 'mama OTP eka dhaalaa WhatsApp karanna oonee.',
        expected: 'මම OTP එක දාලා WhatsApp කරන්න ඕනේ.' 
    },
    { 
        id: 'Pos_Fun_0021', 
        input: 'mama gedhara yanna hadhanavaa oyaa enavadha?',
         expected: 'මම ගෙදර යන්න හදනවා ඔයා එනවද?' 
    },
    { 
        id: 'Pos_Fun_0022', 
        input: 'ela machan, api heta chill karamu',
         expected:   'එල මචන්, අපි හෙට chill කරමු' 
    },
    { 
        id: 'Pos_Fun_0023', 
        input: 'oyaa enavaa nam mama balan innavaa', 
        expected: 'ඔයා එනවා නම් මම බලන් ඉන්නවා' 
    },
    { 
        id: 'Pos_Fun_0024', 
        input: 'mata Zoom eken koLaBA miitin ekak thiyenavaa',
         expected: 'මට Zoom එකෙන් කොළඹ මීටින් එකක් තියෙනවා' 
    },
    { 
        id: 'Pos_Fun_0025', 
        input: 'mama office yanna oonee. traffic hariyata amaaruyi. heta 8.30ta meeting ekak thiyenavaa Zoom ekee. oyaa enavadha?',
         expected: 'මම office යන්න ඕනේ. traffic හරියට අමාරුයි. හෙට 8.30ට meeting එකක් තියෙනවා Zoom එකේ. ඔයා එනවද?' 
    },
    { 
        id: 'Neg_Fun_0001', 
        input: 'adha harima rasneyi', 
        expected: 'අද හරිය' 
    },
    { 
        id: 'Neg_Fun_0002', 
        input: 'Mama podi kale indan hondatama loku dreams thiyenawa. Ehema namuth jeewithaya hari easy nemei kiyala mama slow slow igena gatta. Dawasakata mama ude 6.00ta nagitinnawa, phone eka check karala weather balala, passe office yanawa. Colombo traffic nisa samahara dawas walata late wenna puluwan, namuth mama ehema hari try karanawa time ekata reach wenna. Office eke mama IT field eke weda karanawa, team eka hari friendly nisa stress eka adui. Zoom meetings, emails, deadlines kiyala dewal godak thiyenawa, eth mama calm widihata weda karanna try karanawaa Lunch time eka wenakota api yaluwo okkoma ekathu wela podi jokes kiyala hina wenawa. Ehema moments thama jeewithaye lassanama dewal kiyala mata hithenawa. Evening time eke mama gym yanawa naththam podi walk ekak karanawa mind eka clear karaganna. Gedara awilla amma ekka kathaa karala, dinner eka kana eka mama hari adarei. Samahara dawas walata mama hithanawa “api karanne hari dewalda kiyala3 eth passe honda hithak enawa, mokada mama karanne mage best eka kiyala. Future eke mama loku success ekak hoyaganna one, eth ehema kiyala hari hurry wenne na. Step by step, patience ekka, consistency ekka yanna thama mage plan eka. Jeewithaya perfect wenna one nemei, namuth hari honest, simple saha happy wenna puluwan nam eka hari loku deyak kiyala mama viswasakaranawa', 
        expected:'මම පොඩි කාලේ ඉඳන්ම හොඳටම ලොකු සිහින තිබ්බා. එහෙම නමුත් ජීවිතය හරි ලේසි නෙමෙයි කියලා මම ටික ටික ඉගෙන ගත්තා. දවසකට මම උදේ 6.00ට නැගිටිනවා, ෆෝන් එක චෙක් කරලා කාලගුණය බලලා, පස්සේ ඔෆිස් යනවා. කොළඹ ට්‍රැෆික් නිසා සමහර දවස්වලට ලේට් වෙන්න පුළුවන්, නමුත් මම එහෙම හරි වෙලාවට රීච් වෙන්න ට්‍රයි කරනවා. ඔෆිස් එකේ මම IT ක්ෂේත්‍රයේ වැඩ කරනවා, ටීම් එක හරි ෆ්‍රෙන්ඩ්ලි නිසා ස්ට්‍රෙස් එක අඩුයි. Zoom මීටින්ග්ස්, ඊමේල්ස්, ඩෙඩ්ලයින්ස් වගේ දේවල් ගොඩක් තියෙනවා, ඒත් මම සන්සුන් විදිහට වැඩ කරන්න උත්සාහ කරනවා. ලන්ච් ටයිම් එක වෙද්දී අපි යාළුවෝ ඔක්කොම එකතු වෙලා පොඩි ජෝක්ස් කියලා හිනා වෙනවා. එහෙම මොමන්ට්ස් තමයි ජීවිතයේ ලස්සනම දේවල් කියලා මට හිතෙනවා. හවස වෙද්දී මම ජිම් යනවා නැත්නම් මයින්ඩ් එක ක්ලියර් කරගන්න පොඩි වොක් එකක් කරනවා. ගෙදර ආවම අම්මා එක්ක කතා කරලා, ඩින්නර් එක කන එක මම හරි ආදරෙයි. සමහර දවස්වලට “අපි කරන දේ හරිද?” කියලා හිතෙනවා, ඒත් පස්සේ හොඳ හිතක් එනවා, මොකද මම මගේ හොඳම එක කරනවා කියලා. අනාගතයේ මම ලොකු සක්සස් එකක් හොයාගන්න ඕන, ඒත් එහෙම කියලා ඉක්මන් වෙන්නෙ නෑ. පියවරෙන් පියවර, ඉවසීමත් එක්ක, ස්ථිරතාවත් එක්ක යන්න තමයි මගේ සැලැස්ම. ජීවිතය පර්ෆෙක්ට් වෙන්න ඕන නෑ, නමුත් හරිම සත්‍ය, සරල සහ සතුටින් ජීවත් වෙන්න පුළුවන් නම් ඒක හරිම ලොකු දෙයක් කියලා මම විශ්වාස කරනවා.'
    },
    { 
        id: 'Neg_Fun_0003', 
        input: 'oya mokadha karanne?',
        expected: 'ඔයා මොකද්ද කරනේ?' 
    },
    { 
        id: 'Neg_Fun_0004', 
        input: 'mata udhee naegitina eka hari karadharayak.',
        expected: 'මම උදේ නැගිටින එක හරි කරදරයක්.' 
    },
     { 
        id: 'Neg_Fun_0005', 
        input: 'mata bohomayak aya apagee jiivithayata ennee ahamben.', 
        expected: 'මම බොහොමයක් අය අපගේ ජීවිතයට එන්නේ අහම්බෙන්.' 
    },
    { 
        id: 'Neg_Fun_0006', 
        input: 'mata oyaagee help eka oonee.',
         expected: 'මට ඔයාගේ හෙල්ප් එක ඕනේ.' 
    },
    { 
        id: 'Neg_Fun_0007', 
        input: 'karunakarala mata help ekak karanna puluvandha? documents tika check karala email ekak yavanna.', 
        expected: 'කරුණාකරලා මට help එකක් කරන්න පුළුවන්ද? documents ටික check කරලා email එකක් යවන්න.' 
    },
    { 
        id: 'Neg_Fun_0008', 
        input: 'oyaage phone eka ring wenawa.',
         expected: 'ඔයාගේ ෆෝන් එක රිං වෙනවා.' 
    },
    { 
        id: 'Neg_Fun_0009', 
        input: 'mata oyage address eka one.', 
        expected: 'මට ඔයාගේ ඇඩ්‍රස් එක ඕනේ.' 
    },
    { 
        id: 'Neg_Fun_0010', 
        input: 'oyaage car eka newei neda?', 
        expected: 'ඔයාගේ කාර් එක නෙවේ නේද?' 
    }
];


test.describe('Singlish Translation Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/', { 
            waitUntil: 'load', 
            timeout: 60000 
        });
    });

    for (const data of scenarios) {
        test(`Testing ${data.id} - ${data.input}`, async ({ page }) => {
            const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
            
            await page.waitForTimeout(2000);
            await inputField.fill(''); 
            await inputField.fill(data.input); 

            await page.waitForTimeout(5000); 

            const outputField = page.locator('.card').filter({ hasText: 'Sinhala' }).locator('div.whitespace-pre-wrap');
            const actualText = (await outputField.innerText()).trim();

            console.log(`Test ID: ${data.id} | Input: ${data.input} | Expected: ${data.expected} | Actual: ${actualText}`);

            expect(actualText).toBe(data.expected);
        });
    }
});