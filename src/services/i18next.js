import i18next from "i18next";
import { initReactI18next } from "react-i18next";


i18next
.use(initReactI18next)
.init({
    compatibilityJSON: 'v3',
    debug:true,
    fallbackLng: 'sv',
    resources: { 
        sv: {
            translation: {
                //header
                appNamePart1: 'KA',
                appNamePart2: 'TJING',
                appInfo: 'by NewSeed',
                // navigation
                navigationSettings: 'Inställningar',
                navigationPayment: 'Kassa',
                //about app
                aboutHeaderText: 'Välkommen till Katjing!',
                aboutText: 'Appen som underlättar kioskförsäljning för idrottsföreningar.',
                settingsHeader: 'Inställningar',
                settingsText1: 'I inställningar finns det möjlighet att lägga till varor, med namn och pris. Förslagsvis kan man lägga till en emoji som föreställer/symboliserar varan. Se exempel i bilden.', 
                settingsText2: 'Varorna läggs i en lista med namn och pris. Denna syns under fältet där man lägger till varor.  När varorna är tillagda har man möjlighet att byta plats på dessa. Det finns även möjlighet att radera enskild vara.',
                settingsText3: 'Man kan lägga till swishnummer, mottagare och meddelande i inställningar som visas i kassavyn där en QR-kod automatiskt kommer att skapas. ',
                settingsText4: 'Det finns även en möjlighet att koppla ett Google Sheet för att där kunna spara information om försäljningen. Genom att registrera köpen på i kassan så kan man genom att trycka på "Synkronisera med Google Sheets" skapa ett ark med alla sparade köp. ',
                settingsText5: 'När alla inställningar är klara finns det möjlighet att låsa inställningar genom ett barnlås. Då krävs det ett lösenkod för att komma in på inställningsvyn. Om man gör en ändring och går tillbaka till inställningar kommer vyn återigen låsas. Vill stänga av barnlås trycker man på inaktivera barnlås.',
                paymentHeader: 'Kassa',
                paymentText1: 'I kassan finns varukorgen med de sparade varorna. Man kan lägga varor i varukrogen genom att öka antal på högra sidan om varorna. Det finns möjlighet att lägga till ett valfritt belopp i varukorgen. Totalsumman av varorna syns i nedre delen av vyn. När kunden har betalt finns det två val. ”Nollställ” som nollar antal i varukorgen eller ”Registrera” vilken förutom att nolla antal i varukorgen även sparar köpet lokalt så att dessa senare kan laddas upp till Google Sheet.',
                paymentText2: 'I betalningsvyn syns swishuppgifter med Qr-kod, nummer och mottagare (om det är angivet). Här står även totalsumman av köpet. Denna vy går att vända upp och ner genom att trycka på pilarna i övre hörnan. Detta är praktiskt om köparen står på motsatta sida och man ser vyn från vars ett håll.',
                paymentText3: 'Man kan använda funktionen med eller utan Swish. Appen kan fungera som en förenklad räknemaskin. Lycka till med försäljningen!',
                paymentText4: 'Läs mer om Katjing på vår hemsida som du når via knappen här bredvid.',
                appLink: 'https://katjing.newseed.se/',
                companyHeaderText: 'NewSeed',
                companyHeaderTextPart2: '- förverkligar idéer.',
                companyText1: 'NewSeed förverkligar idéer. Med det menar vi att vilken svår idé du än har, eller vilket IT-problem du än sitter fast med, så vill vi göra allt vi kan för att lösa det. Vi har över 20 års erfarenhet av webb-, app-, och systemutveckling och drivs av att lösa problem andra tror är omöjliga - saker är bara omöjliga så länge ingen har lyckats göra dem!', 
                companyText2: 'NewSeed ska vara en partner att lita på inom IT-utveckling. Vi hjälper till att förenkla och förbättra. Vårt mål är att IT-systemen ska upplevas som enkla och skapa mervärde för verksamheten.', 
                companyLink: 'https://newseed.se/',
                closeHomebtn: 'Stäng',
                
                
                //settings
                settingText: 'Inställningar',
                addItemTextHeader: 'Lägg till vara i säljvyn',
                addItemText1: 'Namn',
                addItemTextPlaceholder1: '\uD83C\uDF6B choklad',
                addItemText2: 'Pris',
                addItemTextPlaceholder2: '15',
                addItemButtonText: 'Lägg till',
                addSwishTextHeader: 'Swish-information',
                addSwishText1: 'Swishnummer',
                addSwishTextPlaceholder1: 'Endast siffror',
                addSwishTextMessage: 'Meddelande',
                addSwishTextMessagePlaceholder: 'Meddelande till köparen, max 25 tecken',
                swishNameText: 'Mottagare',
                swishNameTextPlaceholder: 'Mottagarens namn',
                addSwishButtonText: 'Spara Swish-information',
                itemList: 'Varor',
                deliteOneItemBtn: 'Radera varan',
                deliteAllItemsBtn: 'Radera alla varor',
                settingHeaderGoogleInfo: 'Sälj-rapporter i Google Sheets',
                settingGoogleInfoText: 'Genom att logga in i ditt Google-konto kan du ladda upp sälj-rapporter till Google Sheets.',
                childLockBtn: 'Aktivera Barnlås',
                googleBtnText: 'Visa senaste',
                googleSignoutBtn: 'Logga ut',
                googleSignInBtn: 'Logga in',
                googleUploadBtn: 'Ladda upp',
                settingsGoogleSheetLastSync: 'Senast uppladdad:',
                settingGoogleDataDeleteHeader: 'Logga ut från Google Sheets?',
                settingGoogleDataDeleteInfo: 'Genom att gå vidare kommer all användardata till google drive att nollställas i appen. Dina Google Sheets hittar du fortfarande i Google Drive på webben. Dessa måste du radera manuellt där.',
                settingGoogleDataDeleteCancelBtn: 'Avbryt',
                settingGoogleDataDeleteConfirmBtn: 'Logga ut',
                settingGoogleDataDeleteToast: 'Google Data Nollställd',
                googleSheetRefreshTokenError: 'Fel uppstod vid uppladdning till Google. Prova att logga ut och in igen.',
                settingHeaderLockInfo: 'Lås inställningar genom att aktivera barnlås',
                settingLockInfoText: 'Genom att aktivera barnlåset låses inställningar och kan endast öppnas med rätt lösenkod.',
                settingDeliteAllItemsHeader:'Vill du verkligen radera alla varor?',
                settingDeliteAllItemText:'Om du går vidare kommer alla varor i listan att raderas.',
                settingDeliteAllItemBtnBack:'Avbryt',
                settingDeliteAllItemBtnDelete: 'Radera',

                //childLock - Not Set
                childLockHeader: 'Aktivera barnlås',
                childLockInstruction: 'Aktivera barnlås och lås inställningar genom att skriva in din valda sex-siffriga kod i fälten nedan.',
                childLockText1: 'Ange lösenkod:',
                childLockText2: 'Upprepa lösenkod:',
                childLockNote: 'OBS När du väljer att aktivera barnlås är det viktigt att du/ ni kommer ihåg denna. Det är endast genom denna kod man kan öppna upp vyn för inställningarna.',
                childLockCancelBtn: 'Avbryt',
                childLockConfirmBtn: 'Aktivera barnlås',

                //childLock - Active
                activeChildLockHeader: 'Lås upp barnlås',
                activeChildLockInstruction: 'Fyll i din 6-siffriga kod för att öppna inställningar. Du har fem försök att öppna låset innan inloggningen till inställningar låses.',
                activeChildLockText1: 'Lösenkod:',
                activeChildLockForgotPass: 'Glömt ditt lösenkod?',
                activeChildLockNote: 'Om du glömt ditt lösenkod kan du låsa upp inställningarna genom denna knapp. MEN all sparad data i inställningar kommer att nollställas och behövas fyllas i på nytt.',
                activeChildLockUnlockBtn: 'Lås upp barnlås',
                activeChildLockDeactivateBtn: 'Inaktivera barnlås',
                activeChildLockResetBtn: 'Återställ inställningar',
                activeChildLockChangePassHeader: 'Byt lösenkod',
                activeChildLockChangePassInfo: 'Byt lösenkod till barnlås genom att skriva in din valda sex-siffriga kod i fälten nedan.',
                activeChildLockChangePassConfirmBtn: 'Byt lösenkod',
                activeChildLockWarning: 'Barnlås är aktivt',

                //childLockModal
                childLockModalHeader: 'Är du säker på att du vill återställa inställningar?',
                childLockModalInfo: 'All sparad data i inställningar kommer att nollställas och behövas fyllas i på nytt.',

                // Payment
                paymentHeaderText: 'Kassa',
                checkoutHeaderText: 'Varulista',
                checkoutAmountCost: 'kr',
                checkoutAmountText: 'st',
                oneCostNameText: 'Extra vara',
                oneCostNamePlaceholder: 'Loppisvaror',
                oneCostPriceText: 'Pris',
                oneCostPricePlaceholder: '100',
                oneCostButtonText: 'Lägg till',
                checkoutTotalSumText: 'Totalsumma:', 
                checkoutTotalSumValue: 'kr',
                checkoutSaveSuccess: 'Köpet är registrerat',
                checkoutSaveFailed: 'Köpet gick inte att registrera',
                //swishViewHeaderText: 'Betalningsinformation',
                swishSumText: 'Summa att betala:',
                swishMsgText: 'Meddelande:',
                swishInfoTextAboutSwish: 'Katjing har inget samarbete med Swish men vi älskar deras tjänst!',
                swishViewNewCustumerText: 'Nollställ',
                swishViewRegBuyText: 'Registrera', 
                oneItemNoName: 'Eget belopp',
                

                //message
                savedItem: 'Varan är sparad',
                savedSwish: 'Swishuppgifterna är sparade',
                saveOneItem: 'Engångsbeloppet är sparat',
                errorSaved: 'Ej sparad. Fyll i båda fälten',
                inputMessagePrice: 'Fyll i pris. Endast siffor utan mellanslag eller tecken.',
                inputMessageName: 'Fyll i varans namn. Minst två tecken.',
                inputMessageSwishNumber: 'Fyll i swishnummer. Endast siffor.',
                googleSheetToastSuccess: 'Säljrapport uppladdad till Google Sheets!',
                googleSheetAddError: 'Det gick inte att spara till Google Sheets!',
                googleSheetToastEmptyStorage: 'Inga köp registrerade som går att ladda upp!',
                googleSheetToastError: 'Går ej att ladda upp',
                googleNotUploaded: 'Aldrig',
                googleSheetOpenError: 'Det finns ännu ingen uppladdad rapport.',
                //googleSheetsMessage2: '',
                childlockChangeBtnText: 'Byt lösenkod till barnlås',
                googleSheetNotLoggedIn: 'Logga först in för att använda rapporter i Google Sheets.',


                // Sheets
                sheetColumnId: 'Id',
                sheetColumnName: 'Namn',
                sheetColumnPrice: 'Pris',
                sheetColumnAmount: 'Antal',
                sheetColumnPaid: 'Betalt',
                sheetColumnDate: 'Datum',
                sheetColumnSwishNumber: 'Swishnummer',
                sheetColumnSum: 'Summa',
            }   
        }
    }
})
