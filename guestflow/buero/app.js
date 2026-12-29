const ABGLEICH = window !== top && /[?&]abgleich=1/.test(location.search); if (ABGLEICH) window.setInterval = () => 0; // unsichtbar im Dienstplan-Fenster, siehe abgleichStart
const HINTERGRUND = window === top && /[?&]hintergrund=1/.test(location.search), ECHTTAKT = window.setInterval.bind(window), Hin_ruht = () => HINTERGRUND && Hin.vorn; // unsichtbares Fenster am Büro-PC, siehe hinTakt
if (HINTERGRUND) window.setInterval = (f, ms) => ECHTTAKT(() => { if (!Hin_ruht()) f(); }, ms);
const LANG=['de','en','uk','ar','sq'];const TXT={de:{roleOwner:'Inhaber',roleStaff:'Mitarbeiter',overview:'Übersicht',tasks:'Aufgaben',inbox:'Gästepostfach',handover:'Übergabe',reports:'Berichte',features:'Funktionen',knowledge:'Teamwissen',settings:'Einstellungen',localOnly:'Lokaler Browser-Speicher',localTitle:'Lokale App · noch nicht mit Hotelsystemen verbunden',localText:'Keine E-Mails, Buchungen, Schlüsselcodes oder Zahlungen werden ausgelöst. Daten bleiben in diesem Browser.',foot:'Lokaler Test · Rollenumschaltung ist eine Vorschau und kein Zugriffsschutz.',hello:'Betriebsübersicht',open:'Offene Aufgaben',messages:'Offene Nachrichten',issues:'Prüfpunkte',accepted:'Übergabe angenommen',exceptions:'Abweichungszentrale',room:'Zimmerstatus widersprüchlich',payment:'Zahlungsstatus unklar',key:'keyBoy-Antwort fehlt',activity:'Aktivitätsprotokoll',create:'Aufgabe anlegen',title:'Titel',desc:'Beschreibung',assignee:'Zuständigkeit',priority:'Priorität',add:'Speichern',cancel:'Abbrechen',complete:'Erledigen',escalate:'Eskaliert',ready:'Bereit',critical:'Dringend',inboxTitle:'Gästepostfach',draft:'Entwurf vorbereiten',handoverTitle:'Schichtübergabe',accept:'Übergabe annehmen',reportTitle:'Betriebsberichte',day:'Tagesübersicht',week:'Wochenübersicht',export:'Datensicherung exportieren',restore:'Demo-Datensicherung wiederherstellen',featureTitle:'Modulverwaltung',featureDesc:'Einzeln vorsehen oder abwählen. In dieser App keine Live-Aktivierung.',planned:'Vorgemerkt',off:'Aus',knowledgeTitle:'Mehrsprachiges Teamwissen',settingsTitle:'Einstellungen',hotel:'Hotel / Haus',language:'Sprache',role:'Ansicht',reset:'Demo zurücksetzen',saved:'Lokal gespeichert',demo:'DEMO',taskAdded:'Neue Demo-Aufgabe angelegt',drafted:'Antwortentwurf vorgemerkt',restored:'Datensicherung eingelesen',resetDone:'Lokale Demo-Daten zurückgesetzt',downloaded:'Demo-Datensicherung heruntergeladen',empty:'Keine offenen Einträge',exported:'Datensicherung erstellt'},en:{roleOwner:'Owner',roleStaff:'Employee',overview:'Overview',tasks:'Tasks',inbox:'Guest inbox',handover:'Handover',reports:'Reports',features:'Features',knowledge:'Team knowledge',settings:'Settings',localOnly:'Local browser storage',localTitle:'Local app · not connected to hotel systems',localText:'No emails, bookings, key codes, or payments are triggered. Data stays in this browser.',foot:'MVP · role switch is a preview, not access control.',hello:'Operations overview',open:'Open tasks',messages:'Open messages',issues:'Checks',accepted:'Handover accepted',exceptions:'Exception center',room:'Room status mismatch',payment:'Payment status unclear',key:'No keyBoy response',activity:'Activity log',create:'Create task',title:'Title',desc:'Description',assignee:'Assigned team',priority:'Priority',add:'Save',cancel:'Cancel',complete:'Complete',escalate:'Escalate',ready:'Ready',critical:'Urgent',inboxTitle:'Guest inbox',draft:'Prepare draft',handoverTitle:'Shift handover',accept:'Accept handover',reportTitle:'Operations reports',day:'Daily view',week:'Weekly view',export:'Export backup',restore:'Restore demo backup',featureTitle:'Module controls',featureDesc:'Select or deselect modules. No live activation in this app.',planned:'Planned',off:'Off',knowledgeTitle:'Multilingual team knowledge',settingsTitle:'Settings',hotel:'Property',language:'Language',role:'View',reset:'Reset demo',saved:'Saved locally',demo:'DEMO',taskAdded:'Demo task created',drafted:'Reply draft prepared',restored:'Backup imported',resetDone:'Local demo data reset',downloaded:'Demo backup downloaded',empty:'Nothing open',exported:'Backup created'},uk:{roleOwner:'Власник',roleStaff:'Працівник',overview:'Огляд',tasks:'Завдання',inbox:'Повідомлення гостей',handover:'Передача зміни',reports:'Звіти',features:'Функції',knowledge:'Знання команди',settings:'Налаштування',localOnly:'Локальне сховище браузера',localTitle:'Локальний застосунок · без з’єднання із системами готелю',localText:'Листи, бронювання, коди й платежі не виконуються. Дані залишаються в цьому браузері.',foot:'MVP · перемикання ролей є демонстрацією, а не захистом доступу.',hello:'Огляд роботи',open:'Відкриті завдання',messages:'Відкриті повідомлення',issues:'Перевірки',accepted:'Передачу прийнято',exceptions:'Центр відхилень',room:'Статус номера різниться',payment:'Статус оплати неясний',key:'Немає відповіді keyBoy',activity:'Журнал дій',create:'Створити завдання',title:'Назва',desc:'Опис',assignee:'Відповідальний',priority:'Пріоритет',add:'Зберегти',cancel:'Скасувати',complete:'Завершити',escalate:'Передати',ready:'Готово',critical:'Терміново',inboxTitle:'Повідомлення гостей',draft:'Підготувати чернетку',handoverTitle:'Передача зміни',accept:'Прийняти передачу',reportTitle:'Звіти роботи',day:'Денний огляд',week:'Тижневий огляд',export:'Експорт резервної копії',restore:'Відновити демо-копію',featureTitle:'Керування модулями',featureDesc:'Окремо вибирайте або вимикайте. Без запуску в реальній системі.',planned:'Заплановано',off:'Вимкнено',knowledgeTitle:'Багатомовні знання команди',settingsTitle:'Налаштування',hotel:'Готель',language:'Мова',role:'Перегляд',reset:'Скинути демо',saved:'Збережено локально',demo:'ДЕМО',taskAdded:'Демо-завдання створено',drafted:'Чернетку відповіді підготовлено',restored:'Резервну копію імпортовано',resetDone:'Локальні дані демо скинуто',downloaded:'Демо-копію завантажено',empty:'Немає відкритих справ',exported:'Резервну копію створено'},ar:{roleOwner:'المالك',roleStaff:'الموظف',overview:'نظرة عامة',tasks:'المهام',inbox:'رسائل الضيوف',handover:'تسليم الوردية',reports:'التقارير',features:'الميزات',knowledge:'معرفة الفريق',settings:'الإعدادات',localOnly:'تخزين محلي في المتصفح',localTitle:'تطبيق محلي · غير متصل بأنظمة الفندق',localText:'لا يتم إرسال رسائل أو حجوزات أو رموز أو مدفوعات حقيقية. تبقى البيانات في هذا المتصفح.',foot:'نسخة أولية · تبديل الدور للعرض فقط وليس حماية وصول.',hello:'نظرة على التشغيل',open:'المهام المفتوحة',messages:'الرسائل المفتوحة',issues:'نقاط التحقق',accepted:'تم قبول التسليم',exceptions:'مركز الاستثناءات',room:'اختلاف حالة الغرفة',payment:'حالة الدفع غير واضحة',key:'لا يوجد رد من keyBoy',activity:'سجل النشاط',create:'إنشاء مهمة',title:'العنوان',desc:'الوصف',assignee:'الفريق المسؤول',priority:'الأولوية',add:'حفظ',cancel:'إلغاء',complete:'إكمال',escalate:'تصعيد',ready:'جاهز',critical:'عاجل',inboxTitle:'رسائل الضيوف',draft:'إعداد مسودة',handoverTitle:'تسليم الوردية',accept:'قبول التسليم',reportTitle:'تقارير التشغيل',day:'عرض يومي',week:'عرض أسبوعي',export:'تصدير نسخة احتياطية',restore:'استعادة نسخة تجريبية',featureTitle:'إدارة الوحدات',featureDesc:'حدد الوحدات أو أوقفها. لا يوجد تفعيل مباشر في هذا التطبيق.',planned:'مخطط',off:'متوقف',knowledgeTitle:'معرفة الفريق متعددة اللغات',settingsTitle:'الإعدادات',hotel:'الفندق',language:'اللغة',role:'العرض',reset:'إعادة ضبط العرض',saved:'حُفظ محلياً',demo:'تجريبي',taskAdded:'أُنشئت مهمة تجريبية',drafted:'أُعدت مسودة الرد',restored:'تم استيراد النسخة',resetDone:'أُعيد ضبط بيانات العرض',downloaded:'تم تنزيل النسخة',empty:'لا توجد عناصر مفتوحة',exported:'أُنشئت نسخة احتياطية'},sq:{roleOwner:'Pronari',roleStaff:'Punonjësi',overview:'Përmbledhje',tasks:'Detyrat',inbox:'Mesazhet e mysafirëve',handover:'Dorëzimi i turnit',reports:'Raportet',features:'Funksionet',knowledge:'Njohuritë e ekipit',settings:'Cilësimet',localOnly:'Ruajtje lokale në shfletues',localTitle:'Aplikacion lokal · pa lidhje me sistemet e hotelit',localText:'Nuk kryhen email-e, rezervime, kode ose pagesa reale. Të dhënat mbeten në këtë shfletues.',foot:'MVP · ndërrimi i rolit është demonstrim, jo kontroll aksesi.',hello:'Përmbledhje e operacioneve',open:'Detyra të hapura',messages:'Mesazhe të hapura',issues:'Kontrolle',accepted:'Dorëzimi u pranua',exceptions:'Qendra e mospërputhjeve',room:'Statusi i dhomës nuk përputhet',payment:'Statusi i pagesës i paqartë',key:'Pa përgjigje nga keyBoy',activity:'Regjistri i aktiviteteve',create:'Krijo detyrë',title:'Titulli',desc:'Përshkrimi',assignee:'Ekipi përgjegjës',priority:'Përparësia',add:'Ruaj',cancel:'Anulo',complete:'Përfundo',escalate:'Përcill',ready:'Gati',critical:'Urgjente',inboxTitle:'Mesazhet e mysafirëve',draft:'Përgatit draft',handoverTitle:'Dorëzimi i turnit',accept:'Prano dorëzimin',reportTitle:'Raportet e operacioneve',day:'Pamja ditore',week:'Pamja javore',export:'Eksporto kopje rezervë',restore:'Rivendos kopjen demo',featureTitle:'Kontrollet e moduleve',featureDesc:'Zgjidhni ose fikni modulet veçmas. Pa aktivizim real.',planned:'Planifikuar',off:'Fikur',knowledgeTitle:'Njohuri shumëgjuhëshe të ekipit',settingsTitle:'Cilësimet',hotel:'Hoteli',language:'Gjuha',role:'Pamja',reset:'Rivendos demon',saved:'U ruajt lokalisht',demo:'DEMO',taskAdded:'U krijua detyrë demo',drafted:'U përgatit drafti',restored:'Kopja u importua',resetDone:'Të dhënat demo u rivendosën',downloaded:'Kopja demo u shkarkua',empty:'Nuk ka elemente të hapura',exported:'U krijua kopja'}};
const ADDTXT={de:{setup:'Einrichtung',scenario:'Testablauf',scenarioTitle:'Vollständigen Hotelablauf simulieren',scenarioDesc:'Gästeanfrage → Aufgabe → Antwortentwurf → Schichtübergabe → Inhaberbericht. Es werden keine Nachrichten oder Hotelaktionen ausgeführt.',run:'Simulation starten',resetScenario:'Simulationsdaten zurücksetzen',step:'Schritt',next:'Weiter',back:'Zurück',finish:'Einrichtung speichern',setupTitle:'Hotel einrichten',setupDesc:'Diese Angaben setzt die App in Antwortvorlagen ein.',setupDone:'Einrichtung als inaktive Planung gespeichert.',rolesTitle:'Rollen und Aufgabenbereiche',accessNote:'Diese Rollenansicht ist nur eine UI-Simulation. Echte Rechte müssen serverseitig geprüft werden.',auditExport:'Protokoll exportieren',search:'Protokoll durchsuchen',actor:'Akteur',reason:'Aktion / Grund',hotel:'Hotel / Haus',staffTeam:'Mitarbeiterbereich'},en:{setup:'Setup',scenario:'Workflow test',scenarioTitle:'Simulate a complete hotel workflow',scenarioDesc:'Guest request → team task → reply draft → shift handover → owner report. No messages or hotel actions are executed.',run:'Start simulation',resetScenario:'Reset simulation data',step:'Step',next:'Next',back:'Back',finish:'Save setup',setupTitle:'Set up hotel',setupDesc:'Prepare rules and responsibilities for future activation.',setupDone:'Setup saved as an inactive plan.',rolesTitle:'Roles and task areas',accessNote:'This role view is a UI simulation. Real permissions must be enforced server-side.',auditExport:'Export activity log',search:'Search activity log',actor:'Actor',reason:'Action / reason',hotel:'Property',staffTeam:'Team area'},uk:{setup:'Налаштування',scenario:'Тест процесу',scenarioTitle:'Змоделювати повний процес готелю',scenarioDesc:'Запит гостя → завдання команді → чернетка відповіді → передача зміни → звіт власнику. Повідомлення та реальні дії не виконуються.',run:'Почати симуляцію',resetScenario:'Скинути дані симуляції',step:'Крок',next:'Далі',back:'Назад',finish:'Зберегти налаштування',setupTitle:'Налаштувати готель',setupDesc:'Підготувати правила та відповідальних для майбутнього запуску.',setupDone:'Налаштування збережено як неактивний план.',rolesTitle:'Ролі та зони завдань',accessNote:'Це лише симуляція інтерфейсу. Реальні права мають перевірятися на сервері.',auditExport:'Експортувати журнал',search:'Пошук у журналі',actor:'Виконавець',reason:'Дія / причина',hotel:'Готель',staffTeam:'Команда'},ar:{setup:'الإعداد',scenario:'اختبار سير العمل',scenarioTitle:'محاكاة سير عمل فندقي كامل',scenarioDesc:'طلب ضيف ← مهمة للفريق ← مسودة رد ← تسليم الوردية ← تقرير المالك. لا يتم تنفيذ رسائل أو إجراءات حقيقية.',run:'بدء المحاكاة',resetScenario:'إعادة ضبط بيانات المحاكاة',step:'الخطوة',next:'التالي',back:'السابق',finish:'حفظ الإعداد',setupTitle:'إعداد الفندق',setupDesc:'جهّز القواعد والمسؤوليات للتشغيل لاحقاً.',setupDone:'حُفظ الإعداد كخطة غير مفعّلة.',rolesTitle:'الأدوار ومجالات المهام',accessNote:'عرض الأدوار محاكاة فقط. يجب فرض الصلاحيات الحقيقية على الخادم.',auditExport:'تصدير سجل النشاط',search:'البحث في السجل',actor:'المنفذ',reason:'الإجراء / السبب',hotel:'الفندق',staffTeam:'الفريق'},sq:{setup:'Konfigurimi',scenario:'Testi i rrjedhës',scenarioTitle:'Simulo një proces të plotë hoteli',scenarioDesc:'Kërkesë mysafiri → detyrë ekipi → draft përgjigjeje → dorëzim turni → raport pronari. Nuk kryhen mesazhe ose veprime reale.',run:'Nis simulimin',resetScenario:'Rivendos të dhënat e simulimit',step:'Hapi',next:'Vazhdo',back:'Mbrapa',finish:'Ruaj konfigurimin',setupTitle:'Konfiguro hotelin',setupDesc:'Përgatit rregullat dhe përgjegjësitë për aktivizimin e ardhshëm.',setupDone:'Konfigurimi u ruajt si plan joaktiv.',rolesTitle:'Rolet dhe fushat e detyrave',accessNote:'Kjo pamje rolesh është vetëm simulim. Lejet reale duhet të zbatohen nga serveri.',auditExport:'Eksporto regjistrin',search:'Kërko në regjistër',actor:'Vepruesi',reason:'Veprimi / arsyeja',hotel:'Hoteli',staffTeam:'Ekipi'}};

/* ================================================================
   HausPilot-App v17
   Lokal: Daten im Browser (Store). Online: Supabase (Cloud, Outbox).
   ================================================================ */

// ---------- Zusätzliche Texte (DE vollständig, EN; andere Sprachen fallen auf DE zurück)
const V3TXT = {
  de: {
    subbrand: 'Betriebs-App', taskAdded: 'Aufgabe angelegt', setupDone: 'Einrichtung gespeichert.', footCloud: 'Online · Daten und Rechte werden zentral auf dem Server geprüft.', rooms: 'Zimmer', roomsTitle: 'Zimmerstatus', roomsDesc: 'Status antippen und ändern. Housekeeping und Rezeption sehen denselben Stand.',
    st_clean: 'Sauber · frei', st_occupied: 'Belegt', st_departure: 'Abreise', st_dirty: 'Zu reinigen', st_cleaning: 'In Reinigung', st_inspect: 'Zur Kontrolle', st_blocked: 'Gesperrt',
    roomNote: 'Notiz', room: 'Zimmer', due: 'Fällig', status: 'Status', all: 'Alle', inProgress: 'In Arbeit', done: 'Erledigt', reopen: 'Wieder öffnen', start: 'Beginnen', del: 'Löschen',
    overdue: 'Überfällig', escalated: 'Eskaliert', newRequest: 'Anfrage erfassen', guest: 'Gast', channel: 'Kanal', subject: 'Betreff', message: 'Nachricht',
    toTask: 'Aufgabe daraus', reply: 'Antwort vorbereiten', template: 'Vorlage', copy: 'Text kopieren', copied: 'In Zwischenablage kopiert', markDone: 'Abschließen',
    handoverAuto: 'Automatisch aus dem aktuellen Stand', handoverNotes: 'Notizen für die nächste Schicht', yourName: 'Ihr Name', finishShift: 'Übergabe abschließen',
    pendingHandover: 'Offene Übergabe', noPending: 'Keine offene Übergabe', acceptedBy: 'angenommen von', handoverHistory: 'Letzte Übergaben', from: 'von',
    today: 'Heute', createdToday: 'Heute angelegt', doneToday: 'Heute erledigt', openByTeam: 'Offen nach Team', roomsByStatus: 'Zimmer nach Status', print: 'Drucken', csv: 'CSV exportieren',
    noExceptions: 'Keine Abweichungen – alles im Plan.', unanswered: 'Unbeantwortet seit', hours: 'Std.', roomList: 'Zimmernummern (durch Komma getrennt)', saveRooms: 'Zimmer übernehmen',
    removeExamples: 'Beispieldaten entfernen', examplesRemoved: 'Beispieldaten entfernt', example: 'Beispiel', storageInfo: 'Speicher', lastSaved: 'Zuletzt gespeichert',
    taskFromMsg: 'Aufgabe aus Gästeanfrage', statusChanged: 'Status geändert', requestAdded: 'Gästeanfrage erfasst', handoverDone: 'Übergabe abgeschlossen', handoverAccepted: 'Übergabe angenommen',
    phone: 'Telefon', email: 'E-Mail', walkin: 'Persönlich', whatsapp: 'WhatsApp', confirmDelete: 'Wirklich löschen?', open_: 'Offen', none: '—',
    day_: 'Tagesliste', service: 'Wartung', complaints: 'Beschwerden', lost: 'Fundsachen', routines: 'Routinen', saved_: 'Gespeichert', wishes: 'Gästewünsche', channels: 'Buchungsportale', resto: 'Reservierungen', orders: 'Bestellungen', menu: 'Speisekarte', recht: 'Recht aktuell', lohn: 'Lohnkosten', ueb: 'Übernahme', geld: 'Was bleibt übrig?', akte: 'Personalmappe', rechte: 'PIN und Rechte', parties: 'Feiern', haccp: 'Temperaturen', stock: 'Lager', clock: 'Stempeluhr', roster: 'Dienstplan', team: 'Mitarbeiter', closing: 'Tagesabschluss', more: 'Mehr in GuestFlow', apps: 'Programme', plan: 'Vorschau', import: 'Listen einlesen', ready: 'Startklar', scanner: 'Scanner', schulung: 'Schulungen', kegel: 'Kegelbahn', belegung: 'Belegungsplan', links: 'Verbindungen', push: 'Nachrichten', checks: 'Prüftermine', regulars: 'Stammgäste', month: 'Monatsauswertung', zettel: 'Stundenzettel', woche: 'Wochenbericht', mhd: 'Haltbarkeit und Verlust', verkauf: 'Verkauf und Rezepte', belege: 'Rechnungen', betrieb: 'Sicherung und Betrieb', reinigung: 'Reinigungsplan', einarb: 'Einarbeitung', scan: 'Zimmer scannen', qr: 'QR-Codes', sheet: 'Notfallblatt',
    contact: 'Kontakt (Telefon/E-Mail des Hauses)', reception: 'Rezeption besetzt bis', notConfigured: 'noch nicht eingetragen'
  },
  en: {
    subbrand: 'Operations app', taskAdded: 'Task created', setupDone: 'Setup saved.', footCloud: 'Online · data and permissions are enforced on the server.', rooms: 'Rooms', roomsTitle: 'Room status', roomsDesc: 'Tap a status to change it. Housekeeping and reception share the same view.',
    st_clean: 'Clean · vacant', st_occupied: 'Occupied', st_departure: 'Departure', st_dirty: 'To clean', st_cleaning: 'Cleaning', st_inspect: 'To inspect', st_blocked: 'Out of order',
    roomNote: 'Note', room: 'Room', due: 'Due', status: 'Status', all: 'All', inProgress: 'In progress', done: 'Done', reopen: 'Reopen', start: 'Start', del: 'Delete',
    overdue: 'Overdue', escalated: 'Escalated', newRequest: 'Log request', guest: 'Guest', channel: 'Channel', subject: 'Subject', message: 'Message',
    toTask: 'Create task', reply: 'Prepare reply', template: 'Template', copy: 'Copy text', copied: 'Copied to clipboard', markDone: 'Close',
    handoverAuto: 'Generated from current status', handoverNotes: 'Notes for the next shift', yourName: 'Your name', finishShift: 'Complete handover',
    pendingHandover: 'Open handover', noPending: 'No open handover', acceptedBy: 'accepted by', handoverHistory: 'Recent handovers', from: 'from',
    today: 'Today', createdToday: 'Created today', doneToday: 'Done today', openByTeam: 'Open by team', roomsByStatus: 'Rooms by status', print: 'Print', csv: 'Export CSV',
    noExceptions: 'No exceptions – all on track.', unanswered: 'Unanswered for', hours: 'h', roomList: 'Room numbers (comma separated)', saveRooms: 'Apply rooms',
    removeExamples: 'Remove sample data', examplesRemoved: 'Sample data removed', example: 'Sample', storageInfo: 'Storage', lastSaved: 'Last saved',
    taskFromMsg: 'Task from guest request', statusChanged: 'Status changed', requestAdded: 'Guest request logged', handoverDone: 'Handover completed', handoverAccepted: 'Handover accepted',
    phone: 'Phone', email: 'Email', walkin: 'In person', whatsapp: 'WhatsApp', confirmDelete: 'Really delete?', open_: 'Open', none: '—',
    day_: 'Day list', service: 'Maintenance', complaints: 'Complaints', lost: 'Lost & found', routines: 'Routines', saved_: 'Saved', wishes: 'Guest requests', channels: 'Booking channels', resto: 'Reservations', orders: 'Orders', menu: 'Menu', recht: 'Legal updates', lohn: 'Payroll costs', ueb: 'Takeover', geld: 'What is left?', akte: 'Staff files', rechte: 'PIN and access', parties: 'Events', haccp: 'HACCP', stock: 'Stock', clock: 'Time clock', roster: 'Roster', team: 'Staff', closing: 'Daily closing', more: 'More in GuestFlow', apps: 'Programs', plan: 'Forecast', import: 'Import lists', ready: 'Setup check', scanner: 'Scanner', schulung: 'Training', kegel: 'Bowling lane', belegung: 'Day plan', links: 'Connections', push: 'Notifications', checks: 'Inspections', regulars: 'Regular guests', month: 'Monthly report', zettel: 'Timesheets', woche: 'Weekly report', mhd: 'Expiry and waste', verkauf: 'Sales and recipes', belege: 'Invoices', betrieb: 'Backup and operation', reinigung: 'Cleaning plan', einarb: 'Onboarding', scan: 'Scan room', qr: 'QR codes', sheet: 'Emergency sheet',
    contact: 'Contact (property phone/email)', reception: 'Reception staffed until', notConfigured: 'not set yet'
  },
  uk: { day_: 'Список на день', service: 'Ремонт', complaints: 'Скарги', lost: 'Знайдені речі', routines: 'Регулярні завдання', rooms: 'Номери', saved_: 'Збережено', wishes: 'Побажання гостей', channels: 'Портали бронювання', resto: 'Бронювання столиків', orders: 'Замовлення', menu: 'Меню', parties: 'Святкування', stock: 'Склад', clock: 'Облік часу', roster: 'Графік змін', team: 'Працівники', closing: 'Закриття дня', apps: 'Програми', plan: 'Прогноз', import: 'Імпорт списків', ready: 'Готовність', scanner: 'Сканер', schulung: 'Навчання', kegel: 'Кегельбан', belegung: 'План зайнятості', links: 'З’єднання', push: 'Сповіщення', checks: 'Перевірки', regulars: 'Постійні гості', month: 'Звіт за місяць', sheet: 'Аварійний аркуш' },
  ar: { day_: 'قائمة اليوم', service: 'الصيانة', complaints: 'الشكاوى', lost: 'المفقودات', routines: 'المهام المتكررة', rooms: 'الغرف', saved_: 'تم الحفظ', wishes: 'طلبات الضيوف', channels: 'بوابات الحجز', resto: 'حجوزات المطعم', orders: 'الطلبات', menu: 'قائمة الطعام', parties: 'المناسبات', stock: 'المخزن', clock: 'ساعة الدوام', roster: 'جدول الورديات', team: 'الموظفون', closing: 'إغلاق اليوم', apps: 'البرامج', plan: 'التوقعات', import: 'استيراد القوائم', ready: 'الجاهزية', scanner: 'الماسح', schulung: 'التدريب', kegel: 'صالة البولينغ', belegung: 'خطة الإشغال', links: 'الاتصالات', push: 'الإشعارات', checks: 'مواعيد الفحص', regulars: 'الضيوف الدائمون', month: 'تقرير الشهر', sheet: 'ورقة الطوارئ' },
  sq: { day_: 'Lista e ditës', service: 'Mirëmbajtja', complaints: 'Ankesat', lost: 'Sende të gjetura', routines: 'Detyra të përsëritura', rooms: 'Dhomat', saved_: 'U ruajt', wishes: 'Kërkesat e mysafirëve', channels: 'Portalet e rezervimit', resto: 'Rezervimet', orders: 'Porositë', menu: 'Menuja', parties: 'Festat', stock: 'Magazina', clock: 'Ora e punës', roster: 'Orari i punës', team: 'Punonjësit', closing: 'Mbyllja e ditës', apps: 'Programet', plan: 'Parashikimi', import: 'Importo lista', ready: 'Gati për punë', scanner: 'Skaner', schulung: 'Trajnime', kegel: 'Pista e bowlingut', belegung: 'Plani i ditës', links: 'Lidhjet', push: 'Njoftimet', checks: 'Kontrollet', regulars: 'Klientët e rregullt', month: 'Raporti mujor', sheet: 'Fleta e emergjencës' }
};

const TEAMS = ['Rezeption', 'Housekeeping', 'Wartung', 'Frühstück', 'Service', 'Küche'];
const ROOM_STATES = ['clean', 'occupied', 'departure', 'dirty', 'cleaning', 'inspect', 'blocked'];
const ROOM_COLOR = { clean: 'green', occupied: '', departure: 'amber', dirty: 'red', cleaning: 'amber', inspect: 'amber', blocked: 'red' };
const TASK_STATES = ['offen', 'in Arbeit', 'erledigt', 'eskaliert'];
const OPEN_STATES = ['offen', 'in Arbeit', 'eskaliert'];

// Antwortvorlagen (aus hotel-assistent-emailvorlagen.md, gekürzt). Platzhalter werden aus der Einrichtung befüllt.
const TEMPLATES = [
  { id: 'checkin', name: 'Anreise & Check-in', text: 'Guten Tag {GAST},\n\nvielen Dank für Ihre Nachricht. Ihr Zimmer steht am Anreisetag ab {CHECKIN} Uhr bereit. Falls Sie später anreisen, geben Sie uns bitte kurz Bescheid.\n\nBei Fragen erreichen Sie uns unter {KONTAKT}.\n\nFreundliche Grüße\n{HOTEL}' },
  { id: 'early', name: 'Früher Check-in (Anfrage)', text: 'Guten Tag {GAST},\n\ngern prüfen wir, ob Ihr Zimmer früher bereitsteht. Regulär ist der Check-in ab {CHECKIN} Uhr möglich. Wir melden uns am Anreisetag, sobald wir mehr wissen – eine feste Zusage können wir vorab leider nicht geben.\n\nFreundliche Grüße\n{HOTEL}' },
  { id: 'late', name: 'Späte Anreise', text: 'Guten Tag {GAST},\n\nvielen Dank für die Information zu Ihrer späten Anreise. Wir haben dies notiert und melden uns mit den Details zum Check-in nach Rezeptionsschluss.\n\nBei Fragen erreichen Sie uns unter {KONTAKT}.\n\nFreundliche Grüße\n{HOTEL}' },
  { id: 'breakfast', name: 'Frühstück', text: 'Guten Tag {GAST},\n\nunser Frühstück findet täglich von {FRUEHSTUECK} Uhr statt. Falls Sie besondere Wünsche haben (z. B. Unverträglichkeiten), teilen Sie uns diese gern vorab mit.\n\nGuten Appetit und freundliche Grüße\n{HOTEL}' },
  { id: 'checkout', name: 'Check-out', text: 'Guten Tag {GAST},\n\nbitte geben Sie Ihr Zimmer am Abreisetag bis {CHECKOUT} Uhr frei. Für Fragen hilft Ihnen unser Team unter {KONTAKT} gern weiter.\n\nWir wünschen Ihnen eine gute Heimreise.\n{HOTEL}' },
  { id: 'thanks', name: 'Danke / allgemein', text: 'Guten Tag {GAST},\n\nvielen Dank für Ihre Nachricht. Wir kümmern uns darum und melden uns zeitnah bei Ihnen.\n\nFreundliche Grüße\n{HOTEL}' }
];

// ---------- Hilfsfunktionen
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nowIso = () => new Date().toISOString();
const uid = p => (typeof isCloud==='function' && isCloud() && crypto.randomUUID) ? crypto.randomUUID() : p + '-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 4).toUpperCase();
const isToday = iso => { if (!iso) return false; const d = new Date(iso), n = new Date(); return d.toDateString() === n.toDateString(); };
const fmt = iso => { if (!iso) return '—'; const d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString(locale(), { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); };
const locale = () => ({ de: 'de-DE', en: 'en-GB', uk: 'uk-UA', ar: 'ar', sq: 'sq-AL' }[S.lang] || 'de-DE');
const isOpen = t => OPEN_STATES.includes(t.status);
const isOverdue = t => isOpen(t) && t.due && new Date(t.due) < new Date();
const teamLabel = t => t; // Teamnamen bleiben Deutsch (Hausbezeichnungen)

function tr(k) {
  return V3TXT[S.lang]?.[k] || ADDTXT[S.lang]?.[k] || TXT[S.lang]?.[k] || V3TXT.de[k] || ADDTXT.de[k] || TXT.de[k] || k;
}

// ---------- Datenmodell & Speicher
const STORE_KEY = 'hotelAssistantApp';
const VERSION = 2;

function seed() {
  const h = 3600e3, t = Date.now();
  return {
    version: VERSION, mode: null, hotelId: null, lang: 'de', role: 'owner', staffTeam: 'Rezeption', page: 'overview', setupStep: 0,
    setup: { hotel: '', defaultLanguage: 'de', languages: ['de', 'en', 'uk', 'ar', 'sq'], checkin: '15:00', checkout: '11:00', breakfast: '07:00–10:00', delegate: '', reportChannel: 'E-Mail', contact: '', receptionUntil: '20:00' },
    setupComplete: false,
    property: 'Mein Haus', properties: ['Mein Haus'],
    modules: [],
    rooms: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map((n, i) => ({ no: n, status: ['occupied', 'departure', 'clean', 'dirty', 'occupied', 'clean', 'cleaning', 'blocked', 'clean', 'occupied', 'inspect', 'clean'][i], note: i === 7 ? 'Heizung defekt' : '', updated: nowIso(), example: true })),
    tasks: [
      { id: 'FO-218', title: 'Spätanreise vorbereiten', desc: 'Anleitung für Self-Check-in prüfen', team: 'Rezeption', priority: 'Normal', status: 'offen', room: '4', due: new Date(t + 6 * h).toISOString(), created: nowIso(), example: true },
      { id: 'HK-104', title: 'Abreisezimmer reinigen', desc: 'Check-out bestätigt', team: 'Housekeeping', priority: 'Normal', status: 'offen', room: '2', due: new Date(t + 3 * h).toISOString(), created: nowIso(), example: true },
      { id: 'MT-033', title: 'Heizung prüfen', desc: 'Gast meldet kaltes Zimmer', team: 'Wartung', priority: 'Dringend', status: 'offen', room: '8', due: new Date(t - 0.5 * h).toISOString(), created: nowIso(), example: true },
      { id: 'FB-052', title: 'Frühstückszahl vorbereiten', desc: 'Morgen · Gästeliste prüfen', team: 'Frühstück', priority: 'Normal', status: 'offen', room: '', due: '', created: nowIso(), example: true }
    ],
    inbox: [
      { id: 'MSG-031', guest: 'Familie Beispiel', subject: 'Früher Check-in möglich?', channel: 'E-Mail', room: '', ref: '', text: 'Wir kommen gegen 11 Uhr an – ist das Zimmer schon frei?', status: 'Eingegangen', received: new Date(t - 3 * h).toISOString(), example: true },
      { id: 'MSG-034', guest: 'Herr Muster', subject: 'Frühstückszeit?', channel: 'Telefon', room: '5', ref: '', text: 'Ab wann gibt es Frühstück am Sonntag?', status: 'Eingegangen', received: new Date(t - 0.5 * h).toISOString(), example: true }
    ],
    handovers: [],
    stays: [
      { id: 'AU-1', src: 'own', guest: 'Familie Beispiel', room: '3', persons: 4, from: ymd(), to: plusDays(ymd(), 3), eta: '17 Uhr', bf: true, contact: '', note: 'Kinderbett', status: 'erwartet', example: true },
      { id: 'AU-2', src: 'own', guest: 'Herr Muster', room: '2', persons: 1, from: plusDays(ymd(), -2), to: ymd(), eta: '', bf: true, contact: '', note: '', status: 'da', example: true },
      { id: 'AU-3', src: 'own', guest: 'Frau Probe', room: '5', persons: 2, from: plusDays(ymd(), -1), to: plusDays(ymd(), 2), eta: '', bf: true, contact: '', note: '', status: 'da', example: true }
    ],
    bookings: [], orders: [], wishes: [], news: [],
    tables: ['1', '2', '3', '4', '5', '6'].map((n, i) => ({ id: 'T' + n, no: n, seats: [2, 2, 4, 4, 6, 8][i], area: '' })),
    resv: [{ id: 'RV-1', src: 'own', guest: 'Familie Beispiel', persons: 4, date: ymd(), time: '18:30', table: 'T3', dur: 120, contact: '', note: 'Kinderstuhl', status: 'bestaetigt', example: true }],
    routines: [{ id: 'RO-1', title: 'Kühlhaus-Temperatur prüfen', desc: '', team: 'Frühstück', rhythm: 'taeglich', wday: 1, mday: 1, time: '09:00', active: true, created: nowIso(), example: true }],
    tickets: [{ id: 'MT-1', title: 'Heizung defekt', room: '8', desc: 'Bleibt kalt', status: 'open', photos: [], created: nowIso(), example: true }],
    complaints: [{ id: 'BE-1', kind: 'Lärm', room: '5', guest: 'Frau Probe', text: 'Musik bis nach Mitternacht.', due: plusDays(ymd(), 1), status: 'offen', solution: '', created: nowIso(), example: true }],
    lost: [{ id: 'FU-1', text: 'Schwarzer Regenschirm', place: 'Restaurant', note: 'Rezeption, Fach 2', status: 'found', created: nowIso(), example: true }],
    audit: [],
    savedAt: null
  };
}

// Übernimmt Daten aus der Codex-Version (version 1) ohne Verlust
function migrate(x) {
  const base = seed();
  if (!x || typeof x !== 'object') return base;
  if (x.version === VERSION) return { ...base, ...x, setup: { ...base.setup, ...(x.setup || {}) } };
  if (x.version === 1) {
    const m = { ...base, lang: x.lang || 'de', role: x.role || 'owner', staffTeam: x.staffTeam || 'Rezeption', modules: x.modules || [], audit: x.audit || [], setup: { ...base.setup, ...(x.setup || {}) }, setupComplete: !!x.setupComplete };
    if (x.property) { m.property = x.property; m.properties = [...new Set([x.property, ...(x.properties || [])])]; }
    m.tasks = (x.tasks || []).map(o => ({ room: '', due: '', created: nowIso(), ...o, status: o.status === 'an Inhaber übergeben' ? 'eskaliert' : o.status }));
    m.inbox = (x.inbox || []).map(o => ({ guest: '', channel: 'E-Mail', room: '', text: '', received: nowIso(), ...o }));
    return m;
  }
  return base;
}

const Store = {
  load() { try { return migrate(JSON.parse(localStorage.getItem(STORE_KEY))); } catch { return seed(); } },
  save(state) { try { state.savedAt = nowIso(); localStorage.setItem(STORE_KEY, JSON.stringify(state)); return true; } catch { return false; } }
};

let S = seed();
const PREFS_KEY = 'hotelbuero-prefs';
function savePrefs() { if (HINTERGRUND) return; try { localStorage.setItem(PREFS_KEY, JSON.stringify({ mode: S.mode, hotelId: S.hotelId, lang: S.lang, role: S.role, staffTeam: S.staffTeam, page: S.page })); } catch {} }
function loadPrefs() { try { return JSON.parse(localStorage.getItem(PREFS_KEY)) || {}; } catch { return {}; } }
// Cloud: nur Ansichts-Einstellungen lokal merken – Hoteldaten bleiben auf dem Server
function save() { savePrefs(); if (S.mode !== 'cloud') Store.save(S); }
function actorName() {
  const who = (typeof isCloud === 'function' && isCloud()) ? (Cloud.profile?.full_name || Cloud.user?.email || '') : '';
  const role = S.role === 'owner' ? tr('roleOwner') : tr('roleStaff') + ' (' + S.staffTeam + ')';
  if (Person.now && isShared()) return Person.now.name + ' · ' + role;
  return who ? who + ' · ' + role : role;
}
function addAudit(action, reason = '') {
  Asst.mute = Date.now(); // eigene Aktionen nicht als Neuigkeit melden
  S.audit.unshift({ at: new Date().toLocaleString(locale()), iso: nowIso(), actor: actorName(), hotel: S.property, action, reason });
  S.audit = S.audit.slice(0, 500);
  save();
  if (typeof persistAudit === 'function') persistAudit(S.audit[0]);
}
function toast(msg) {
  if (ABGLEICH || HINTERGRUND) return;
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200);
}

// ================================================================
// Cloud-Anbindung (Supabase, GuestFlow-Projekt) – Tabellen hb_*
// Login mit denselben Konten wie GuestFlow (Admin/Staff-Dashboard).
// Rechte werden serverseitig per RLS geprüft (Hotelzugang + Rolle).
// ================================================================
const SB_URL = 'https://zohdlnsznsmoedsnamcn.supabase.co';
const SB_KEY = 'sb_publishable_W_sGM_YG_dtJMybvUqt0aw_F9GzmvS7'; // öffentlicher Schlüssel, Schutz über RLS
let sb = null, sbChannel = null;
const Cloud = { user: null, profile: null, hotels: [], ready: false, error: '', loading: false, pendingRender: false };

const isCloud = () => S.mode === 'cloud' && !!Cloud.user && !!S.hotelId;
const isAdmin = () => !isCloud() || Cloud.profile?.role === 'admin';
function sbClient() {
  if (!sb && window.supabase?.createClient) sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, storageKey: 'hotelbuero-auth' }, global: { fetch: async (u, o) => { const r = await fetch(u, o); if (r.status === 401 && String(u?.url || u).includes('/functions/v1/')) r.clone().json().then(j => { if (/Nicht angemeldet|Ungültige Anmeldung/.test(j?.error)) sitzungWeg(); }).catch(() => {}); return r; } } });
  return sb;
}
const roomId = no => (S.rooms.find(r => r.no === no) || {}).id || null;
const roomNo = id => (S.rooms.find(r => r.id === id) || {}).no || '';

// ---------- Anmeldung
// Die Anmeldung wurde auf dem Server beendet, zum Beispiel weil sich dasselbe Konto woanders abgemeldet hat: gleich neu anmelden lassen.
async function sitzungWeg() {
  if (sitzungWeg.an) return; sitzungWeg.an = true;
  try { await sbClient().auth.signOut({ scope: 'local' }); } catch {}
  unsubscribe(); Object.assign(Pin, { H: '', gesetzt: false, frei: false }); for (const k of Object.keys(Lazy)) delete Lazy[k]; Cloud.user = null; Cloud.ready = false; Cloud.kiosk = false; Cloud.error = 'Deine Anmeldung ist abgelaufen. Bitte einmal neu anmelden.'; sitzungWeg.an = false; render();
}
async function cloudInit() {
  const c = sbClient();
  if (!c) { Cloud.error = 'Supabase-Bibliothek nicht geladen (keine Internetverbindung?)'; return; }
  const { data } = await c.auth.getSession();
  if (data?.session) { let weg = false; try { const { error } = await c.auth.getUser(); weg = !!error && (error.status === 401 || error.status === 403 || error.name === 'AuthSessionMissingError'); } catch {} if (weg) await sitzungWeg(); else await afterLogin(data.session.user); }
  if (!Cloud.listening) c.auth.onAuthStateChange((ev, session) => { if (ev === 'SIGNED_OUT') { Cloud.user = null; unsubscribe(); render(); } });
  Cloud.listening = true;
}
async function login(e) {
  e.preventDefault();
  if (!sbClient()) { Cloud.error = 'Anmeldung gerade nicht möglich: Verbindungsbibliothek fehlt. Seite neu laden.'; render(); return; }
  const f = new FormData(e.target), btn = e.target.querySelector('button.primary');
  btn.disabled = true; btn.textContent = '…'; Cloud.error = '';
  const { data, error } = await sbClient().auth.signInWithPassword({ email: f.get('email').trim().includes('@') ? f.get('email').trim() : f.get('email').trim().toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/\s+/g, '-') + TABDOM, password: f.get('password') });
  if (error) { Cloud.error = error.message === 'Invalid login credentials' ? 'Name, E-Mail oder Passwort falsch.' : /banned/i.test(error.message) ? 'Dieser Zugang ist gesperrt. Bitte bei der Leitung melden.' : error.message; render(); return; }
  await afterLogin(data.user);
}
// ---------- v27: andere Hotels ausblenden (nur auf diesem Gerät, gelöscht wird nichts). Ohne eigene Auswahl zeigt HausPilot nur das eigene Haus.
const HOTELKEY = 'hb-hotels';
const hotelWahl = () => { try { const l = JSON.parse(localStorage.getItem(HOTELKEY)); return Array.isArray(l) ? l : null; } catch { return null; } };
function hotelsSichtbar() { const alle = Cloud.alle || [], w = hotelWahl(), l = alle.filter(h => w ? w.includes(h.id) : same(h.name) === same(KB.name)); return l.length ? l : alle; }
function hotelsKarte() {
  if (!isCloud() || !isAdmin() || (Cloud.alle || []).length < 2) return '';
  return `<section class="card s6" id="hotels"><h2>Angezeigte Hotels</h2><p>Haken weg heißt: Das Hotel ist in HausPilot auf diesem Gerät nicht mehr zu sehen. Gelöscht wird nichts, in GuestFlow läuft es weiter.</p>${Cloud.alle.map(h => `<label class="check"><input type="checkbox" ${Cloud.hotels.some(x => x.id === h.id) ? 'checked' : ''} onchange="hotelZeigen('${h.id}', this.checked)"> ${esc(h.name)}</label>`).join('')}</section>`;
}
async function hotelZeigen(id, an) {
  const l = Cloud.hotels.map(h => h.id).filter(x => x !== id); if (an) l.push(id);
  if (!l.length) { toast('Mindestens ein Hotel muss sichtbar bleiben.'); return render(); }
  if (!l.includes(S.hotelId) && Outbox.jobs.length) { toast('Bitte warten, bis alles gespeichert ist.'); return render(); }
  try { localStorage.setItem(HOTELKEY, JSON.stringify(l)); } catch {} Cloud.hotels = hotelsSichtbar(); S.properties = Cloud.hotels.map(h => h.name);
  if (!l.includes(S.hotelId)) await switchHotel(Cloud.hotels[0].name); else render(); toast(an ? 'Hotel wird wieder angezeigt.' : 'Hotel ausgeblendet.');
}
async function afterLogin(user) {
  Cloud.user = user; if (await kioskStart(user)) return;
  const c = sbClient();
  const [{ data: prof, error: e1 }, { data: acc, error: e2 }] = await Promise.all([
    c.from('profiles').select('id, full_name, role').eq('id', user.id).maybeSingle(),
    c.from('admin_hotel_access').select('hotel_id, hotels(id, name)').eq('user_id', user.id)
  ]);
  if (e1 || e2) { // Netz-/Serverfehler: angemeldet bleiben, später erneut versuchen
    Cloud.user = null; Cloud.error = 'Keine Verbindung zum Server. Die Anmeldung bleibt erhalten.'; Cloud.retryLogin = true; render(); return;
  }
  Cloud.retryLogin = false;
  Cloud.profile = prof || { role: 'guest' };
  Cloud.alle = (acc || []).map(a => a.hotels).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name)); Cloud.hotels = hotelsSichtbar();
  if (!['staff', 'kitchen', 'reception', 'admin'].includes(Cloud.profile.role) || !Cloud.hotels.length) {
    Cloud.error = 'Dieses Konto hat keinen Team-Zugang zu einem Hotel. Bitte im GuestFlow-Admin unter Mitarbeiter freischalten.';
    await c.auth.signOut({ scope: 'local' }); Cloud.user = null; render(); return;
  }
  S.mode = 'cloud';
  if (HINTERGRUND) S.hotelId = Cloud.hotels.find(h => same(h.name) === same(KB.name))?.id || S.hotelId;
  if (!Cloud.hotels.some(h => h.id === S.hotelId)) S.hotelId = Cloud.hotels[0].id;
  if (Cloud.profile.role !== 'admin') { S.role = 'staff'; if (Cloud.profile.role === 'reception') S.staffTeam = 'Rezeption'; if (Cloud.profile.role === 'kitchen') S.staffTeam = 'Küche'; }
  if (ABGLEICH) return abgleichBereit();
  await tabStart(); await loadAll(); subscribe(); render();
}
async function logout() {
  if ((Outbox.jobs.length || scWait().length) && !confirm('Es gibt noch nicht gespeicherte Änderungen. Trotzdem abmelden?')) return;
  if (!Cloud.kiosk) try { await Promise.race([pushEnd(), new Promise(ok => setTimeout(ok, 3000))]); } catch {}
  setGeraet({ shared: false, tablet: null, kiosk: null }); Cloud.kiosk = false; Person.now = Person.prev = null; Outbox.jobs = []; Base.clear(); Cloud.netError = ''; unsubscribe(); if (Pin.frei) try { await sbClient().rpc('hb_pin_sperren', { p_hotel: Pin.H }); } catch {} Object.assign(Pin, { H: '', gesetzt: false, frei: false }); for (const k of Object.keys(Lazy)) delete Lazy[k]; await sbClient()?.auth.signOut({ scope: 'local' }); Cloud.user = null; Cloud.ready = false; S = { ...seed(), lang: S.lang, mode: 'cloud' }; savePrefs(); render(); }
function useLocal() { S = Store.load(); S.mode = 'local'; localRoutines(); save(); render(); }

// ---------- Laden
// v35: Nach einer Änderung wird nur geladen, was dazu gehört. Alles zusammen beim Start, nach Verbindungsabbruch und alle 5 Minuten bei Bewegung.
const TEILE = { hb_zimmerstatus: [1, 2], zimmer_status: [1, 2], hb_aufgaben: [2], hb_anfragen: [3], hb_uebergaben: [4], hb_protokoll: [5], hb_einstellungen: [6], hb_aufenthalte: [7, 14], bookings: [8, 9, 14], hb_routinen: [10], maintenance_tickets: [11], hb_beschwerden: [12], lost_found_items: [13], hb_reservierungen: [17], restaurant_reservations: [18], orders: [19], concierge_requests: [20] };
const VOLL = new Set(['zimmer_status', 'bookings', 'hb_routinen', 'hb_aufenthalte']); // hier rechnet der Server beim Tagesstart mit (Abreisen, Reinigung, Routinen)
const Teil = { q: null, H: '', voll: 0, tag: '', offen: new Set(), alles: false };
async function loadAll(nur) {
  if (Cloud.kiosk) return;
  if (Outbox.jobs.length) { Outbox.reload = true; return; } // erst speichern, dann laden
  const seq = Outbox.seq, c = sbClient(), H = S.hotelId, since = new Date(Date.now() - 14 * 864e5).toISOString();
  Cloud.loading = true;
  const today = ymd(), bis = plusDays(today, 31), alt = plusDays(today, -1); if (!nur || Teil.H !== H || !Teil.q || Teil.tag !== today || Date.now() - Teil.voll > 5 * 60000) nur = null; if (nur) Teil.offen.forEach(i => nur.add(i)); const geholt = [...Teil.offen]; Teil.offen.clear();
  if (!nur) { const { error } = await c.rpc('hb_tagesstart', { p_hotel: H }); if (error) console.warn('Tagesstart', error.message); }
  const q = await Promise.all([
    () => c.from('rooms').select('id, room_number, floor, is_active').eq('hotel_id', H),
    () => c.from('hb_zimmerstatus').select('*').eq('hotel_id', H),
    () => c.from('hb_aufgaben').select('*').eq('hotel_id', H).or(`status.neq.erledigt,erledigt_at.gte.${since}`).order('created_at', { ascending: false }).limit(500),
    () => c.from('hb_anfragen').select('*').eq('hotel_id', H).or(`status.neq.Erledigt,erledigt_at.gte.${since}`).order('eingegangen_at', { ascending: false }).limit(300),
    () => c.from('hb_uebergaben').select('*').eq('hotel_id', H).order('created_at', { ascending: false }).limit(30),
    () => c.from('hb_protokoll').select('*').eq('hotel_id', H).order('created_at', { ascending: false }).limit(300),
    () => c.from('hb_einstellungen').select('*').eq('hotel_id', H).maybeSingle(),
    () => c.from('hb_aufenthalte').select('*').eq('hotel_id', H).neq('status', 'storniert').or(`abreise.gte.${alt},status.in.(erwartet,da)`).order('anreise').limit(1000),
    () => c.from('bookings').select('id, room_id, check_in, check_out, guests_count, status, profiles!guest_id(full_name)').eq('hotel_id', H).gte('check_out', alt).lte('check_in', bis).in('status', ['confirmed', 'checked_in', 'completed']).limit(1000),
    () => c.from('pms_reservierungen').select('id, quelle, gast_vorname, gast_nachname, anreise, abreise, erwachsene, kinder, status').eq('hotel_id', H).is('booking_id', null).gte('abreise', alt).lte('anreise', bis).limit(1000),
    () => c.from('hb_routinen').select('*').eq('hotel_id', H).order('created_at'),
    () => c.from('maintenance_tickets').select('*').eq('hotel_id', H).order('created_at', { ascending: false }).limit(500),
    () => c.from('hb_beschwerden').select('*').eq('hotel_id', H).order('created_at', { ascending: false }).limit(300),
    () => c.from('lost_found_items').select('*').eq('hotel_id', H).order('created_at', { ascending: false }).limit(300),
    () => c.rpc('hb_fruehstueck', { p_hotel: H, p_von: today, p_bis: plusDays(today, 7) }),
    () => c.from('externe_belegungen').select('id, room_id, start_datum, ende_datum, titel, externe_kalender(name)').eq('hotel_id', H).gte('ende_datum', alt).lte('start_datum', bis).limit(1000),
    () => c.from('restaurant_tables').select('id, table_number, plaetze, bereich').eq('hotel_id', H),
    () => c.from('hb_reservierungen').select('*').eq('hotel_id', H).gte('datum', today).lte('datum', bis).order('datum').limit(1000),
    () => c.from('restaurant_reservations').select('id, reservation_date, reservation_time, persons_count, area, special_requests, status, table_id, dauer_min, sitzt_seit, profiles!guest_id(full_name)').eq('hotel_id', H).gte('reservation_date', today).lte('reservation_date', bis).limit(1000),
    () => c.rpc('hb_bestellungen', { p_hotel: H }),
    () => c.from('concierge_requests').select('id, room_id, request_type, details, status, created_at').eq('hotel_id', H).in('status', ['open', 'in_progress']).order('created_at').limit(200),
    () => c.from('staff_announcements').select('id, title, body, created_at').eq('hotel_id', H).order('created_at', { ascending: false }).limit(5)
  ].map((f, i) => !nur || nur.has(i) ? f() : Teil.q[i]));
  Cloud.loading = false;
  const err = q.find((r, i) => r.error && i !== 3); // Anfragen: Küche hat keinen Zugriff (gewollt)
  if (err) { geholt.forEach(i => Teil.offen.add(i)); if (nur) Teil.voll = 0; if (Cloud.ready) Cloud.netError = 'Keine Verbindung. Der angezeigte Stand kann veraltet sein.'; else Cloud.error = 'Laden fehlgeschlagen: ' + err.error.message; netbar(); return; }
  if (H !== S.hotelId) return;
  if (Cloud.ready && seq !== Outbox.seq) { if (nur) { nur.forEach(i => Teil.offen.add(i)); scheduleReload([]); } else scheduleReload(); return; } // inzwischen wurde etwas geändert
  Teil.q = q; Teil.H = H; if (!nur) { Teil.voll = Date.now(); Teil.tag = today; }
  Cloud.netError = ''; netbar();
  const [rooms, zs, tasks, msgs, hos, prot, sett, stays, books, pms, routs, ticks, compl, lost, bf, ext, tables, resv, gfresv, orders, wishes, news] = q.map(r => r.data);
  const st = Object.fromEntries((zs || []).map(z => [z.room_id, z]));
  S.rooms = (rooms || []).filter(r => r.is_active !== false)
    .sort((a, b) => String(a.room_number).localeCompare(String(b.room_number), 'de', { numeric: true }))
    .map(r => ({ id: r.id, no: String(r.room_number), status: st[r.id]?.status || 'clean', note: st[r.id]?.notiz || '', updated: st[r.id]?.updated_at || null }));
  S.tasks = (tasks || []).map(t => ({ id: t.id, title: t.titel, desc: t.beschreibung || '', team: t.team, priority: t.prioritaet, status: t.status, room: roomNo(t.room_id), due: t.faellig_at || '', created: t.created_at, doneAt: t.erledigt_at, msg: t.anfrage_id, who: t.zustaendig || null }));
  S.inbox = (msgs || []).map(m => ({ id: m.id, guest: m.gast || '', channel: m.kanal, subject: m.betreff, room: roomNo(m.room_id), text: m.nachricht || '', contact: m.kontakt || '', status: m.status, draft: m.entwurf || '', template: m.vorlage || '', received: m.eingegangen_at, closedAt: m.erledigt_at, taskId: (S.tasks.find(t => t.msg === m.id) || {}).id }));
  S.handovers = (hos || []).map(h => ({ id: h.id, at: h.created_at, by: h.von_name, team: h.team, notes: h.notizen || '', snapshot: { urgent: [], open: [], rooms: [], messages: [], ...(h.stand || {}) }, acceptedAt: h.angenommen_at, acceptedBy: h.angenommen_von }));
  S.audit = (prot || []).map(a => ({ at: new Date(a.created_at).toLocaleString(locale()), iso: a.created_at, actor: a.actor_name || '—', hotel: hotelName(), action: a.aktion, reason: a.grund || '' }));
  S.setup = { ...seed().setup, ...(sett?.setup || {}) }; S.setupComplete = !!sett?.setup?.hotel;
  S.modules = sett?.module || [];
  S.stays = (stays || []).map(a => ({ id: a.id, src: 'own', guest: a.gast, room: roomNo(a.room_id), persons: a.personen, from: a.anreise, to: a.abreise, eta: a.ankunft || '', bf: a.fruehstueck, contact: a.kontakt || '', note: a.notiz || '', status: a.status, created: a.created_at }));
  S.bookings = [
    ...(books || []).map(b => ({ id: b.id, src: 'gf', srcName: 'GuestFlow', guest: b.profiles?.full_name || 'Gast', room: roomNo(b.room_id), persons: b.guests_count, from: b.check_in, to: b.check_out, status: { confirmed: 'erwartet', checked_in: 'da', completed: 'abgereist' }[b.status] })),
    ...(pms || []).filter(p => !/cancel|storn/i.test(p.status)).map(p => ({ id: p.id, src: 'pms', srcName: p.quelle, guest: [p.gast_vorname, p.gast_nachname].filter(Boolean).join(' ') || 'Gast', room: '', persons: (p.erwachsene ?? 1) + (p.kinder || 0), from: p.anreise, to: p.abreise, status: 'erwartet' })),
    ...(ext || []).map(x => ({ id: 'x' + x.id, src: 'ical', srcName: x.externe_kalender?.name || 'Kalender', guest: 'Gast über ' + (x.externe_kalender?.name || 'Portal'), room: roomNo(x.room_id), persons: 0, from: x.start_datum, to: x.ende_datum, status: x.start_datum > today ? 'erwartet' : x.ende_datum < today ? 'abgereist' : 'erwartet' }))
  ];
  S.tables = (tables || []).map(t => ({ id: t.id, no: String(t.table_number), seats: t.plaetze, area: t.bereich })).sort((a, b) => a.no.localeCompare(b.no, 'de', { numeric: true }));
  S.resv = [
    ...(resv || []).map(x => ({ id: x.id, src: 'own', guest: x.gast, persons: x.personen, date: x.datum, time: x.uhrzeit.slice(0, 5), table: x.tisch_id || '', dur: x.dauer_min, contact: x.kontakt || '', note: x.notiz || '', status: x.status })),
    ...(gfresv || []).map(x => ({ id: x.id, src: 'gf', guest: x.profiles?.full_name || 'Gast', persons: x.persons_count, date: x.reservation_date, time: x.reservation_time.slice(0, 5), table: x.table_id || '', dur: x.dauer_min, contact: '', note: x.special_requests || '', outdoor: x.area === 'outdoor', status: x.status === 'confirmed' && x.sitzt_seit ? 'sitzt' : { pending: 'angefragt', confirmed: 'bestaetigt', cancelled: 'storniert', completed: 'fertig' }[x.status] }))
  ];
  S.orders = orders || []; S.news = news || [];
  S.wishes = (wishes || []).map(w => ({ id: w.id, room: roomNo(w.room_id), kind: w.request_type, text: w.details || '', status: w.status, at: w.created_at }));
  S.breakfast = Object.fromEntries((bf || []).map(x => [x.tag, x.personen]));
  S.routines = (routs || []).map(x => ({ id: x.id, title: x.titel, desc: x.beschreibung || '', team: x.team, rhythm: x.rhythmus, wday: x.wochentag, mday: x.monatstag, time: x.uhrzeit.slice(0, 5), active: x.aktiv, created: x.created_at }));
  S.tickets = (ticks || []).map(x => { const m = /^Zimmer (\S+) · ([\s\S]+)$/.exec(x.title); return { id: x.id, title: m ? m[2] : x.title, room: m ? m[1] : '', desc: x.description || '', status: x.status, photos: x.photo_urls || [], created: x.created_at, doneAt: x.resolved_at }; });
  S.complaints = (compl || []).map(x => ({ id: x.id, kind: x.kategorie, room: roomNo(x.room_id), guest: x.gast || '', text: x.beschreibung, due: x.frist || '', status: x.status, solution: x.loesung || '', created: x.created_at, doneAt: x.erledigt_at }));
  S.lost = (lost || []).map(x => ({ id: x.id, text: x.description, place: x.location || '', note: x.staff_note || '', status: x.status, created: x.created_at }));
  Base.clear();
  S.tasks.forEach(t => remember('task', t)); S.inbox.forEach(m => remember('msg', m)); S.handovers.forEach(h => remember('handover', h));
  Object.entries({ stay: S.stays, routine: S.routines, ticket: S.tickets, complaint: S.complaints, lost: S.lost, resv: S.resv.filter(x => x.src === 'own') }).forEach(([k, l]) => l.forEach(x => remember(k, x)));
  S.property = hotelName(); S.properties = Cloud.hotels.map(h => h.name);
  if (nur) return; const stamm = loadRegulars(); await pinLaden(sbClient(), S.hotelId); Cloud.ready = true; Cloud.error = ''; const want = startPage && !Cloud.started ? startPage : ''; Cloud.started = true; if (want === 'menu' && isAdmin()) setTimeout(() => kOpen(startGericht || '')); else if (want && may(want)) S.page = want;
  await stamm; dueChecks();
}
const hotelName = () => (Cloud.hotels.find(h => h.id === S.hotelId) || {}).name || '';
async function switchHotel(name) { const h = Cloud.hotels.find(x => x.name === name); if (!h) return; if (Outbox.jobs.length) { toast('Bitte warten, bis alles gespeichert ist.'); render(); return; } S.hotelId = h.id; Cloud.ready = false; savePrefs(); unsubscribe(); render(); await loadAll(); subscribe(); render(); }

// ---------- Live-Aktualisierung
let reloadTimer = null;
function subscribe() {
  unsubscribe();
  const H = S.hotelId, c = sbClient();
  sbChannel = c.channel('hb-' + H);
  ['hb_aufgaben', 'hb_anfragen', 'hb_zimmerstatus', 'hb_uebergaben', 'hb_aufenthalte', 'hb_beschwerden', 'hb_routinen', 'maintenance_tickets', 'bookings', 'zimmer_status', 'hb_reservierungen', 'restaurant_reservations', 'orders', 'concierge_requests'].forEach(t => sbChannel.on('postgres_changes', { event: '*', schema: 'public', table: t, filter: 'hotel_id=eq.' + H }, () => scheduleReload(VOLL.has(t) ? null : TEILE[t]))
    .on('postgres_changes', { event: 'DELETE', schema: 'public', table: t }, () => scheduleReload(VOLL.has(t) ? null : TEILE[t]))); // Löschungen kommen nur ohne Filter an
  dpKanal(); let was = false;
  sbChannel.subscribe(st => {
    if (st === 'SUBSCRIBED') { if (was) scheduleReload(); was = true; }
    else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { Cloud.netError = 'Live-Verbindung unterbrochen. Der angezeigte Stand kann veraltet sein.'; netbar(); }
  });
}
function unsubscribe() { dpKanalZu(); if (sbChannel) { sbClient()?.removeChannel(sbChannel); sbChannel = null; } }
function scheduleReload(teile) {
  if (Array.isArray(teile)) teile.forEach(i => Teil.offen.add(i)); else Teil.alles = true;
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(async () => { const nur = Teil.alles ? null : new Set(Teil.offen); Teil.alles = false; await loadAll(nur); safeRender(); }, 400);
}
// Offenes Formular oder angefangener Text: nicht überschreiben, auch wenn das Feld gerade keinen Fokus hat
let formTouched = false;
const editing = () => formTouched || !!document.querySelector('#taskForm form, #msgForm form, #entryForm form, #newsForm form, .replybox');
document.addEventListener('input', e => { if (e.target.closest?.('#content form, #content .replybox')) formTouched = true; });
// Nicht neu zeichnen, während jemand tippt – sonst geht die Eingabe verloren
function safeRender() {
  const a = document.activeElement;
  if (editing() || (a && document.getElementById('content')?.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName))) { Cloud.pendingRender = true; netbar(); return; }
  render();
}
document.addEventListener('focusout', () => setTimeout(() => { if (Cloud.pendingRender && !editing() && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) { Cloud.pendingRender = false; render(); } }, 150));

// ---------- Speichern
const ROW = {
  task: t => ({ id: t.id, hotel_id: S.hotelId, titel: t.title, beschreibung: t.desc || null, team: t.team, prioritaet: t.priority, status: t.status, room_id: roomId(t.room), faellig_at: t.due || null, anfrage_id: t.msg || null, created_at: t.created, erledigt_at: t.doneAt || null, zustaendig: t.who || null }),
  msg: m => ({ id: m.id, hotel_id: S.hotelId, gast: m.guest || null, kanal: m.channel, betreff: m.subject, room_id: roomId(m.room), nachricht: m.text || null, kontakt: m.contact || null, status: m.status, entwurf: m.draft || null, vorlage: m.template || null, eingegangen_at: m.received, erledigt_at: m.closedAt || null }),
  room: r => ({ room_id: r.id, hotel_id: S.hotelId, status: r.status, notiz: r.note || null, updated_at: r.updated || nowIso(), updated_by: Cloud.user.id }),
  handover: h => ({ id: h.id, hotel_id: S.hotelId, von_name: h.by, team: h.team, notizen: h.notes || null, stand: h.snapshot, created_at: h.at, angenommen_von: h.acceptedBy || null, angenommen_at: h.acceptedAt || null }),
  stay: a => ({ id: a.id, hotel_id: S.hotelId, gast: a.guest, room_id: roomId(a.room), personen: a.persons, anreise: a.from, abreise: a.to, ankunft: a.eta || null, fruehstueck: a.bf, kontakt: a.contact || null, notiz: a.note || null, status: a.status }),
  routine: x => ({ id: x.id, hotel_id: S.hotelId, titel: x.title, beschreibung: x.desc || null, team: x.team, rhythmus: x.rhythm, wochentag: x.wday, monatstag: x.mday, uhrzeit: x.time, aktiv: x.active }),
  ticket: x => ({ id: x.id, hotel_id: S.hotelId, title: (x.room ? 'Zimmer ' + x.room + ' · ' : '') + x.title, description: x.desc || null, status: x.status, photo_urls: x.photos, resolved_at: x.doneAt || null }),
  complaint: x => ({ id: x.id, hotel_id: S.hotelId, kategorie: x.kind, room_id: roomId(x.room), gast: x.guest || null, beschreibung: x.text, frist: x.due || null, status: x.status, loesung: x.solution || null, erledigt_at: x.doneAt || null }),
  resv: x => ({ id: x.id, hotel_id: S.hotelId, tisch_id: x.table || null, gast: x.guest, kontakt: x.contact || null, personen: x.persons, datum: x.date, uhrzeit: x.time, dauer_min: x.dur, notiz: x.note || null, status: x.status }),
  lost: x => ({ id: x.id, hotel_id: S.hotelId, reported_by: 'staff', description: x.text, location: x.place || null, staff_note: x.note || null, status: x.status }),
  settings: () => ({ hotel_id: S.hotelId, setup: S.setup, module: S.modules, updated_at: nowIso() })
};
const TABLE = { task: ['hb_aufgaben', 'id'], msg: ['hb_anfragen', 'id'], room: ['hb_zimmerstatus', 'room_id'], handover: ['hb_uebergaben', 'id'], settings: ['hb_einstellungen', 'hotel_id'], stay: ['hb_aufenthalte', 'id'], routine: ['hb_routinen', 'id'], ticket: ['maintenance_tickets', 'id'], complaint: ['hb_beschwerden', 'id'], lost: ['lost_found_items', 'id'], resv: ['hb_reservierungen', 'id'] };
// Zimmerstatus zusätzlich an GuestFlow melden (belegt/Abreise gibt es dort nicht)
const GF_ROOM = { clean: 'kontrolliert', inspect: 'sauber', dirty: 'schmutzig', cleaning: 'in_arbeit', blocked: 'gesperrt' };
// Zuletzt bekannter Serverstand je Zeile: gespeichert werden nur geänderte Felder,
// damit zwei Geräte sich nicht gegenseitig überschreiben.
const Base = new Map();
const remember = (kind, obj) => Base.set(kind + obj.id, ROW[kind](obj));
// Warteschlange: speichert der Reihe nach; ohne Netz bleibt alles stehen und wird erneut versucht.
const Outbox = { jobs: [], busy: false, seq: 0, timer: null, reload: false };
function enqueue(run) { Outbox.seq++; Outbox.jobs.push(run); flush(); }
const isNetError = r => !navigator.onLine || r.status === 0 || r.status >= 500 || /failed to fetch|networkerror|load failed|timeout/i.test(r.error?.message || '');
async function flush() {
  if (Outbox.busy) return;
  Outbox.busy = true; clearTimeout(Outbox.timer);
  while (Outbox.jobs.length) {
    const job = Outbox.jobs[0]; let res;
    try { res = await job(); } catch (e) { res = { error: e, status: 0 }; }
    if (Outbox.jobs[0] !== job) continue; // inzwischen abgemeldet
    if (res.error && isNetError(res)) { Outbox.timer = setTimeout(flush, 8000); Outbox.busy = false; netbar(); return; }
    Outbox.jobs.shift();
    if (res.error && res.error.code !== '23505') cloudFail(res.error); // 23505: war schon gespeichert
    else if (res.missing) { toast('Eintrag wurde inzwischen gelöscht oder ist gesperrt.'); Outbox.reload = true; }
  }
  Outbox.busy = false; netbar();
  if (Outbox.reload) { Outbox.reload = false; scheduleReload(); }
}
function persist(kind, obj) {
  if (!isCloud()) return;
  const [table, key] = TABLE[kind], row = ROW[kind](obj), c = sbClient(); (TEILE[table] || []).forEach(i => Teil.offen.add(i));
  if (kind === 'room' || kind === 'settings') {
    enqueue(() => c.from(table).upsert(row, { onConflict: key }));
    if (kind === 'room' && GF_ROOM[obj.status]) enqueue(() => c.from('zimmer_status').upsert({ ...row, status: GF_ROOM[obj.status] }, { onConflict: 'room_id' }));
    Outbox.reload = Outbox.reload || kind === 'room'; // Server legt die Reinigungsaufgabe an
    return;
  }
  const old = Base.get(kind + obj.id);
  Base.set(kind + obj.id, row);
  if (!old) return enqueue(() => c.from(table).insert(row));
  const diff = Object.fromEntries(Object.entries(row).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(old[k])));
  if (!Object.keys(diff).length) return;
  enqueue(async () => { const r = await c.from(table).update(diff).eq(key, obj.id).select(key); return { ...r, missing: !r.error && !r.data?.length }; });
}
function persistDelete(kind, id) {
  if (!isCloud()) return;
  const [table, key] = TABLE[kind], c = sbClient(); Base.delete(kind + id); (TEILE[table] || []).forEach(i => Teil.offen.add(i));
  enqueue(() => c.from(table).delete().eq(key, id));
}
function persistAudit(a) {
  if (!isCloud()) return;
  Teil.offen.add(5); const c = sbClient(), row = { hotel_id: S.hotelId, actor: Cloud.user.id, actor_name: a.actor, aktion: a.action.slice(0, 500), grund: (a.reason || '').slice(0, 500) || null, created_at: a.iso };
  enqueue(() => c.from('hb_protokoll').insert(row));
}
function cloudFail(error) {
  const rls = /row-level security|permission/i.test(error.message);
  toast(rls ? 'Keine Berechtigung für diese Aktion.' : 'Nicht gespeichert: ' + error.message);
  Outbox.reload = true;
}
// Hinweisleiste: nicht gespeichert / veraltet / neuer Stand wartet
function netbar() {
  const el = document.getElementById('netbar'); if (!el) return;
  const wait = Outbox.jobs.length && (Outbox.timer || !navigator.onLine) && !Outbox.busy;
  let msg = '', cls = 'red';
  if (isCloud()) {
    if (wait) msg = `Keine Verbindung: ${Outbox.jobs.length} Änderung(en) noch nicht gespeichert. App bitte geöffnet lassen. <button class="linkbtn" onclick="flush()">Jetzt versuchen</button>`;
    else if (Cloud.netError || !navigator.onLine) msg = esc(Cloud.netError || 'Keine Internetverbindung. Der angezeigte Stand kann veraltet sein.') + ' <button class="linkbtn" onclick="loadAll().then(safeRender)">Neu laden</button>';
    else if (Cloud.pendingRender && editing()) { cls = 'amber'; msg = 'Es gibt Neuigkeiten vom Team. Sie erscheinen, sobald Ihre Eingabe gespeichert oder abgebrochen ist.'; }
  }
  el.innerHTML = msg ? `<div class="notice ${cls}" role="status">${msg}</div>` : '';
}
window.addEventListener('offline', netbar);
window.addEventListener('online', () => { if (Cloud.retryLogin) return cloudInit().then(render); if (isCloud()) { flush(); scheduleReload(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && isCloud()) { flush(); scheduleReload(); } });
window.addEventListener('beforeunload', e => { if (isCloud() && Outbox.jobs.length) e.preventDefault(); });

// ---------- Login-Seite
function loginPage() {
  return `<div class="loginwrap"><section class="card login">
    <h1>HausPilot</h1><p class="muted">Mit Ihrem GuestFlow-Mitarbeiterkonto anmelden. Alle Geräte Ihres Teams sehen dann denselben Stand.</p>
    ${Cloud.error ? `<div class="notice red">${esc(Cloud.error)}</div>` : ''}${Cloud.retryLogin ? `<button class="btn wide" onclick="cloudInit().then(render)">Erneut verbinden</button>` : ''}
    <form onsubmit="login(event)"><div class="field"><label>E-Mail oder Name des Tablets</label><input type="text" name="email" autocomplete="username" autocapitalize="none" spellcheck="false" required></div>
    <div class="field"><label>Passwort</label><input type="password" name="password" autocomplete="current-password" required></div>
    <button class="btn primary wide">Anmelden</button></form>
    <hr><button class="btn wide" onclick="useLocal()">Ohne Konto lokal testen</button><button class="linkbtn forgot" onclick="openGf('login')">Passwort vergessen? In GuestFlow zurücksetzen</button>
    <p class="muted">Lokal = nur dieser Browser, Beispieldaten, keine echten Gastdaten.</p></section></div>`;
}

// ---------- Start & Grundgerüst
function init() {
  if (ABGLEICH || HINTERGRUND) window.hbDa = true;
  if (ABGLEICH) return abgleichStart();
  if (HINTERGRUND) { S = { ...seed(), ...loadPrefs(), mode: 'cloud', role: 'owner' }; loadLocal(); return; } // angemeldet wird in hinTakt
  const pr = loadPrefs();
  // Wer die App schon lokal genutzt hat, bleibt zunächst lokal (keine Daten verstecken)
  if (pr.mode === 'local' || (!pr.mode && localStorage.getItem(STORE_KEY))) { S = Store.load(); S.mode = 'local'; }
  else { S = { ...seed(), ...pr, mode: 'cloud' }; }
  const $ = id => document.getElementById(id);
  $('roleSelect').onchange = async e => { const v = e.target.value; if (v === 'owner') { if (!await pinInhaber()) { e.target.value = S.role; return; } } else if (Pin.gesetzt && Pin.frei) return pinSperren(); S.role = v; save(); render(); };
  $('langSelect').onchange = e => { S.lang = e.target.value; save(); render(); };
  $('teamSelect').onchange = async e => { const v = e.target.value; if (isCloud() && !await pinFrage('Team wechseln nur mit PIN', false)) { e.target.value = S.staffTeam || 'Rezeption'; return; } S.staffTeam = v; save(); render(); };
  $('restoreFile').onchange = restore;
  // Änderungen aus einem zweiten Tab übernehmen
  window.addEventListener('storage', e => { if (e.key === STORE_KEY && S.mode === 'local') { S = Store.load(); S.mode = 'local'; render(); } });
  if (S.mode === 'local') localRoutines();
  render(); loadLocal();
  if (S.mode === 'cloud') cloudInit().then(render);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { navigator.serviceWorker.register('sw.js').catch(() => {}); navigator.serviceWorker.controller?.postMessage({ laeuft: true }); }
  window.hbDa = true; try { sessionStorage.removeItem('hb-start'); } catch {}
}

function navFor() {
  const all = S.role === 'owner' ? NAVGROUPS.flatMap(g => g[1]) : teamNav(isCloud() && Cloud.profile?.role === 'kitchen' ? 'Küche' : S.staffTeam);
  return all.filter(k => isCloud() ? k !== 'scenario' : !CLOUDONLY.includes(k));
}

function render() {
  if (ABGLEICH || HINTERGRUND) return;
  const $ = id => document.getElementById(id);
  formTouched = false; Cloud.pendingRender = false;
  const kitchen = isCloud() && Cloud.profile?.role === 'kitchen';
  if (S.mode === 'cloud' && (!isAdmin() || pinZu())) S.role = 'staff';
  if (kitchen) S.staffTeam = 'Küche';
  const needLogin = S.mode !== 'local' && !Cloud.user;
  if (!needLogin && Cloud.kiosk) { document.body.classList.add('auth', 'cloud', 'nurstempel'); document.documentElement.lang = S.lang; $('nav').innerHTML = $('tabbar').innerHTML = $('sheet').innerHTML = $('modeNote').innerHTML = ''; kioskRender($('content')); drawAsst(); drawLock(); return; }
  document.body.classList.remove('nurstempel'); document.body.classList.toggle('auth', needLogin);
  document.body.classList.toggle('cloud', isCloud());
  if (needLogin || (isCloud() && !Cloud.ready)) {
    document.documentElement.lang = S.lang;
    $('nav').innerHTML = $('tabbar').innerHTML = $('sheet').innerHTML = ''; closeSheet();
    $('content').innerHTML = needLogin ? loginPage() : (Cloud.error ? `<div class="notice red">${esc(Cloud.error)}</div><button class="btn" onclick="logout()">Abmelden</button>` : `<div class="empty">Lade Daten …</div>`);
    $('viewRole').textContent = ''; $('propertyName').textContent = '';
    $('modeNote').innerHTML = ''; netbar(); drawAsst(); drawLock();
    return;
  }
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = tr(e.dataset.i));
  $('roleSelect').querySelector('option[value=owner]').disabled = !isAdmin();
  $('roleSelect').value = S.role;
  if (isShared() && Person.now && teamOf(Person.now.id) && !kitchen) S.staffTeam = teamOf(Person.now.id);
  $('teamSelect').disabled = !!geraet().tablet || !!(isShared() && Person.now && teamOf(Person.now.id)); $('teamSelect').value = S.staffTeam || 'Rezeption';
  $('teamSelect').style.display = S.role === 'staff' && !kitchen ? 'block' : 'none';
  $('langSelect').value = S.lang;
  $('viewRole').textContent = S.role === 'owner' ? tr('roleOwner') : tr('roleStaff') + ' · ' + S.staffTeam;
  $('propertyName').textContent = ' · ' + S.property;
  const nav = navFor();
  if (!nav.includes(S.page) && !(['scan', 'qr'].includes(S.page) && isCloud() && nav.includes('rooms')) && !(S.page === 'scan' && isCloud()) && !(isCloud() && HIDDEN17[S.page]?.some(k => nav.includes(k)))) S.page = nav[0];
  try { $('content').innerHTML = pageHtml(); } catch (e) { console.error('Seite ' + S.page, e); $('content').innerHTML = head(tr(S.page), '') + '<div class="notice red"><b>Diese Seite lässt sich gerade nicht anzeigen</b>Alle anderen Seiten gehen weiter. <button class="linkbtn" onclick="Object.keys(Lazy).forEach(k=>delete Lazy[k]);render()">Noch einmal versuchen</button></div>'; }
  if (S.page === 'apps' && appSearch) filterApps();
  if (['import'].includes(S.page)) loadLocal();
  document.querySelector('footer').textContent = isCloud() ? tr('footCloud') : tr('foot');
  $('modeNote').innerHTML = isCloud() ? `<span class="online">● Online</span> · ${esc(Cloud.profile?.full_name || Cloud.user.email)}<br><button class="linkbtn" onclick="logout()">Abmelden</button>${Pin.gesetzt && Pin.frei ? '<br><button class="linkbtn" onclick="closeSheet();pinSperren(\'Gesperrt.\')">Inhaber-Ansicht sperren</button>' : ''}${deviceNote()}` : `Lokaler Browser-Speicher<br><button class="linkbtn" onclick="S.mode='cloud';savePrefs();Cloud.error='';cloudInit().then(render);render()">Mit Team-Konto anmelden</button>`;
  document.body.dataset.page = S.page; drawNav(nav); save(); netbar(); drawAsst(); drawLock(); watchHotel(); if (Scan.wait) openScan();
}

function go(p) { S.page = p; Object.keys(Lazy).forEach(k => { if (Date.now() - (Lazy[k].at || 0) > 20000 && Lazy[k].data !== undefined && k.split('|')[0] === ({ settings: 'report', clock: 'times', ueb: 'leit', geld: 'leit', akte: 'leit', roster: may('team') ? 'roster' : 'myshifts' }[p] || p)) delete Lazy[k]; }); render(); window.scrollTo(0, 0); }
function head(title, sub = '', actions = '') { return `<div class="pagehead"><div><h1>${title}</h1><p>${sub}</p></div>${actions}</div>`; }
function pageHtml() {
  const pages = { overview: S.role === 'owner' ? overview : staffHome, wishes: wishesPage, channels: channelsPage, resto: restoPage, orders: ordersPage, menu: menuPage, recht: rechtPage, lohn: lohnPage, ueb: uebPage, geld: geldPage, akte: aktePage, rechte: rechtePage, parties: partiesPage, haccp: haccpPage, stock: stockPage, clock: clockPage, roster: rosterPage, team: teamPage, closing: closingPage, more: morePage, apps: appsPage, plan: planPage, sheet: sheetPage, import: importPage, ready: readyPage, links: linksPage, scanner: scannerPage, etiketten: etikettenPage, invliste: invlistePage, tempblatt: tempblattPage, schulung: schulungPage, nachweis: nachweisPage, kegel: kegelPage, belegung: belegungPage, push: pushPage, checks: checksPage, regulars: regularsPage, month: monthPage, zettel: zettelPage, woche: wochePage, mhd: mhdPage, verkauf: verkaufPage, belege: belegePage, betrieb: betriebPage, reinigung: reinigungPage, reinblatt: reinblattPage, einarb: einarbPage, kalender: kalenderPage, scan: scanPage, qr: qrPage, rooms: roomsPage, tasks: tasksPage, inbox: inboxPage, handover: handoverPage, reports: reportsPage, setup: setupPage, scenario: scenarioPage, day_: dayPage, service: servicePage, complaints: complaintsPage, lost: lostPage, routines: routinesPage, knowledge: knowledgePage, settings: settingsPage };
  return (pages[S.page] || pages.overview)();
}
const emptyBox = () => `<div class="empty">${tr('empty')}</div>`;

// ---------- Abweichungen (berechnet aus echten Daten)
function exceptionsList() {
  const list = isCloud() ? [...dutyAlerts(), ...(cloudUp() && may('belegung') ? planAlerts() : []), ...(cloudUp() ? [...v30Alerts(), ...v32Alerts(), ...v33Alerts(), ...v34Alerts(), ...v17Alerts(), ...karteAlerts(), ...rechtAlerts(), ...leitAlerts()] : [])] : [];
  S.tasks.filter(isOverdue).forEach(t => list.push({ level: 'red', title: `${tr('overdue')}: ${t.title}`, text: `${t.team}${t.room ? ' · ' + tr('room') + ' ' + t.room : ''} · ${tr('due')} ${fmt(t.due)}`, go: 'tasks' }));
  S.tasks.filter(t => t.status === 'eskaliert').forEach(t => list.push({ level: 'red', title: `${tr('escalated')}: ${t.title}`, text: `${t.team}${t.room ? ' · ' + tr('room') + ' ' + t.room : ''}`, go: 'tasks' }));
  S.tasks.filter(t => isOpen(t) && t.priority === 'Dringend' && !isOverdue(t) && t.status !== 'eskaliert').forEach(t => list.push({ level: 'amber', title: `${tr('critical')}: ${t.title}`, text: `${t.team}${t.room ? ' · ' + tr('room') + ' ' + t.room : ''}`, go: 'tasks' }));
  S.rooms.filter(r => r.status === 'blocked').forEach(r => list.push({ level: 'amber', title: `${tr('room')} ${r.no} · ${tr('st_blocked')}`, text: r.note || tr('none'), go: 'rooms' }));
  S.inbox.filter(m => m.status === 'Eingegangen' && m.received && Date.now() - new Date(m.received) > 2 * 3600e3).forEach(m => list.push({ level: 'amber', title: `${tr('unanswered')} ${Math.floor((Date.now() - new Date(m.received)) / 3600e3)} ${tr('hours')}: ${m.subject}`, text: m.guest || m.id, go: 'inbox' }));
  S.complaints.filter(complaintLate).forEach(c => list.push({ level: 'red', title: `Beschwerde ${tr('overdue').toLowerCase()}: ${c.kind}`, text: (c.room ? tr('room') + ' ' + c.room + ' · ' : '') + 'klären bis ' + dmy(c.due), go: 'complaints' }));
  S.tickets.filter(t => t.status !== 'resolved' && Date.now() - new Date(t.created) > 3 * 864e5).forEach(t => list.push({ level: 'amber', title: `Mangel seit über 3 Tagen offen: ${t.title}`, text: t.room ? tr('room') + ' ' + t.room : '—', go: 'service' }));
  S.resv.filter(r => r.status === 'angefragt' && r.date >= ymd()).forEach(r => list.push({ level: 'amber', title: `Tischreservierung bestätigen: ${dmy(r.date)}, ${r.time} Uhr`, text: `${r.persons} Personen`, go: 'resto' }));
  (isCloud() ? S.checks || [] : []).forEach(p => list.push({ level: p.naechste < ymd() ? 'red' : 'amber', title: `Prüfung ${p.naechste < ymd() ? 'überfällig' : 'fällig'}: ${p.name}`, text: 'Termin ' + longDate(p.naechste), go: 'checks', key: p.id }));
  newOrders().forEach(o => list.push({ level: 'red', title: `Neue Bestellung: ${ORDERKIND(o)}`, text: o.positionen.map(p => p.menge + '× ' + p.name).join(', '), go: 'orders', key: o.id }));
  S.wishes.filter(w => w.status === 'open').forEach(w => list.push({ level: 'amber', title: `Gästewunsch: ${WISH[w.kind] || w.kind}${w.room ? ', Zimmer ' + w.room : ''}`, text: w.text || '—', go: 'wishes', key: w.id }));
  allStays().filter(s => s.from === ymd() && s.status === 'erwartet').forEach(s => { const r = S.rooms.find(x => x.no === s.room); if (!s.room) list.push({ level: 'amber', title: 'Anreise heute ohne Zimmer', text: s.guest, go: 'day_' }); else if (r && r.status !== 'clean') list.push({ level: 'amber', title: `Anreise heute, Zimmer ${r.no} noch nicht frei`, text: tr('st_' + r.status), go: 'rooms' }); });
  return list;
}

function overview() {
  const open = S.tasks.filter(isOpen).length, msgs = S.inbox.filter(m => m.status !== 'Erledigt').length;
  const ex = exceptionsList(), today = ymd(), arrN = allStays().filter(s => s.from === today).length, depN = allStays().filter(s => s.to === today).length;
  const dirty = S.rooms.filter(r => ['dirty', 'departure', 'cleaning', 'inspect'].includes(r.status)).length;
  return head(tr('hello'), esc(S.property) + ' · ' + new Date().toLocaleDateString(locale(), { weekday: 'long', day: '2-digit', month: 'long' })) +
    autoAsk() + readyCard() + heroCard() + (kKachel() ? `<div class="tiles gapb">${kTile(true)}</div>` : '') + `<div class="kpis six">
      <button class="kpi" onclick="dayOffset=0;go('day_')"><b>${arrN} / ${depN}</b><small>Anreisen / Abreisen heute</small></button>
      <button class="kpi" onclick="dayOffset=1;go('day_')"><b>${breakfastOn(plusDays(today, 1))}</b><small>Frühstück morgen</small></button>
      <button class="kpi" onclick="go('tasks')"><b>${open}</b><small>${tr('open')}</small></button>
      <button class="kpi" onclick="go('inbox')"><b>${msgs}</b><small>${tr('messages')}</small></button>
      <button class="kpi ${ex.some(e => e.level === 'red') ? 'alert' : ''}" onclick="document.getElementById('exc').scrollIntoView()"><b>${ex.length}</b><small>${tr('issues')}</small></button>
      <button class="kpi" onclick="go('rooms')"><b>${dirty}/${S.rooms.length}</b><small>${tr('st_dirty')} / ${tr('rooms')}</small></button>
    </div>
    <div class="grid">
      <section class="card s7" id="exc"><h2>${tr('exceptions')}</h2>${ex.length ? ex.slice(0, 8).map(e => `<button class="notice ${e.level} clickable" onclick="go('${e.go}')"><b>${esc(e.title)}</b>${esc(e.text)}</button>`).join('') : `<div class="notice green"><b>✓</b>${tr('noExceptions')}</div>`}</section>
      <section class="card s5"><h2>${tr('activity')}</h2>${S.audit.length ? S.audit.slice(0, 7).map(a => `<div class="activity">${esc(a.at)} · ${esc(a.action)}</div>`).join('') : emptyBox()}</section>
      <section class="card s12"><h2>${tr('roomsTitle')}</h2>${roomGrid(true)}</section>${newsCard()}
    </div>`;
}

// ---------- Zimmer
function roomGrid(compact = false) {
  if (!S.rooms.length) return `<div class="empty">Noch keine Zimmer angelegt.</div>`;
  const arrRooms = new Set(allStays().filter(s => s.from === ymd() && s.status === 'erwartet').map(s => s.room));
  return `<div class="roomgrid ${compact ? 'compact' : ''}">${S.rooms.map(r => `
    <div class="roomcard st-${r.status}">
      <div class="roomno">${esc(r.no)}${arrRooms.has(r.no) ? ' <span class="tag" title="Anreise heute">Anreise</span>' : ''}</div>
      ${compact ? `<small>${tr('st_' + r.status)}</small>` : `
      <select aria-label="${tr('status')} ${tr('room')} ${esc(r.no)}" data-no="${esc(r.no)}" onchange="setRoom(this.dataset.no,this.value)">${ROOM_STATES.map(s => `<option value="${s}" ${s === r.status ? 'selected' : ''}>${tr('st_' + s)}</option>`).join('')}</select>
      <input aria-label="${tr('roomNote')}" placeholder="${tr('roomNote')}" value="${esc(r.note)}" maxlength="80" data-no="${esc(r.no)}" onchange="setRoomNote(this.dataset.no,this.value)">
      <small>${fmt(r.updated)}</small>`}
    </div>`).join('')}</div>`;
}
function roomsPage() {
  const counts = ROOM_STATES.map(s => [s, S.rooms.filter(r => r.status === s).length]).filter(x => x[1]);
  return head(tr('roomsTitle'), tr('roomsDesc'), isCloud() && S.rooms.length ? '<button class="btn noprint" onclick="go(\'qr\')">QR-Codes drucken</button>' : '') +
    `<div class="legend">${counts.map(([s, n]) => `<span class="tag ${ROOM_COLOR[s]}">${tr('st_' + s)}: ${n}</span>`).join('')}</div>
     ${myRooms()}${crewCard()}<section class="card">${roomGrid()}</section>`;
}
function setRoom(no, status) {
  const r = S.rooms.find(x => x.no === no); if (!r) return;
  const old = r.status; r.status = status; r.updated = nowIso(); delete r.example;
  persist('room', r);
  addAudit(`${tr('room')} ${r.no}: ${tr('st_' + old)} → ${tr('st_' + status)}`, tr('statusChanged'));
  // Abreise/zu reinigen erzeugt automatisch eine Housekeeping-Aufgabe, falls noch keine offen ist
  if (!isCloud() && ['dirty', 'departure'].includes(status) && !S.tasks.some(t => isOpen(t) && t.team === 'Housekeeping' && t.room === r.no)) {
    const t = { id: uid('HK'), title: `${tr('room')} ${r.no} reinigen`, desc: status === 'departure' ? tr('st_departure') : tr('st_dirty'), team: 'Housekeeping', priority: 'Normal', status: 'offen', room: r.no, due: '', created: nowIso() };
    S.tasks.unshift(t); persist('task', t);
  }
  // Sauber gemeldet → passende Reinigungsaufgabe erledigen
  if (status === 'clean') S.tasks.filter(t => isOpen(t) && t.team === 'Housekeeping' && t.room === r.no).forEach(t => { t.status = 'erledigt'; t.doneAt = nowIso(); persist('task', t); });
  render();
}
function setRoomNote(no, v) { const r = S.rooms.find(x => x.no === no); if (!r) return; r.note = v.trim(); r.updated = nowIso(); delete r.example; persist('room', r); addAudit(`${tr('room')} ${r.no} · ${tr('roomNote')}: ${r.note || '—'}`); render(); }

// ---------- Aufgaben
let taskFilter = { status: 'open', team: 'all' };
function visibleTasks() { return S.role === 'staff' && !buero() ? S.tasks.filter(x => x.team === S.staffTeam) : S.tasks; }
function taskRow(x) {
  const od = isOverdue(x);
  const stTag = x.status === 'erledigt' ? 'green' : x.status === 'eskaliert' ? 'red' : '';
  let btns = '';
  if (x.status === 'offen') btns += `<button class="btn" onclick="setTask('${esc(x.id)}','in Arbeit')">${tr('start')}</button>`;
  if (isOpen(x)) btns += `<button class="btn primary" onclick="setTask('${esc(x.id)}','erledigt')">${tr('complete')}</button>`;
  if (isOpen(x) && x.status !== 'eskaliert') btns += `<button class="btn" onclick="setTask('${esc(x.id)}','eskaliert')">${tr('escalate')}</button>`;
  if (!isOpen(x)) btns += `<button class="btn" onclick="setTask('${esc(x.id)}','offen')">${tr('reopen')}</button>`;
  if (S.role === 'owner' && isAdmin()) btns += `<button class="btn danger" onclick="deleteTask('${esc(x.id)}')" aria-label="${tr('del')}">✕</button>`;
  return `<div class="row ${od ? 'overdue' : ''}"><div><b>${esc(x.title)}</b>${x.example ? ` <span class="tag">${tr('example')}</span>` : ''}
    <small>${esc(x.team)}${whoName(x.who) ? ' · ' + esc(whoName(x.who)) : ''}${x.room ? ' · ' + tr('room') + ' ' + esc(x.room) : ''} · ${esc(x.desc || '—')}${x.due ? ' · ' + tr('due') + ' ' + fmt(x.due) : ''}${od ? ' · <span class="txt-red">' + tr('overdue') + '</span>' : ''}</small></div>
    <div class="btnrow"><span class="tag ${x.priority === 'Dringend' ? 'red' : 'green'}">${x.priority === 'Dringend' ? tr('critical') : 'Normal'}</span><span class="tag ${stTag}">${esc(stLabel(x.status))}</span>${btns}</div></div>`;
}
function stLabel(s) { return { 'offen': tr('open_'), 'in Arbeit': tr('inProgress'), 'erledigt': tr('done'), 'eskaliert': tr('escalated') }[s] || s; }
function tasksPage() {
  let list = visibleTasks(); if (cloudUp() && list.some(t => t.who)) fresh('crew');
  if (taskFilter.status === 'open') list = list.filter(isOpen); else if (taskFilter.status !== 'all') list = list.filter(t => t.status === taskFilter.status);
  if (S.role === 'owner' && taskFilter.team !== 'all') list = list.filter(t => t.team === taskFilter.team);
  list = [...list].sort((a, b) => (isOverdue(b) - isOverdue(a)) || ((b.priority === 'Dringend') - (a.priority === 'Dringend')) || String(a.due || '9').localeCompare(String(b.due || '9')));
  const filt = `<div class="filters"><select aria-label="${tr('status')}" onchange="taskFilter.status=this.value;render()">${[['open', tr('open')], ['all', tr('all')], ['erledigt', tr('done')], ['eskaliert', tr('escalated')]].map(([v, l]) => `<option value="${v}" ${taskFilter.status === v ? 'selected' : ''}>${l}</option>`).join('')}</select>${S.role === 'owner' ? `<select aria-label="${tr('assignee')}" onchange="taskFilter.team=this.value;render()"><option value="all">${tr('all')}</option>${TEAMS.map(t => `<option ${taskFilter.team === t ? 'selected' : ''}>${t}</option>`).join('')}</select>` : ''}</div>`;
  return head(tr('tasks'), esc(S.property) + (S.role === 'staff' ? ' · ' + S.staffTeam : ''), `<button class="btn primary" onclick="showTaskForm()">+ ${tr('create')}</button>`) +
    `<section class="card"><div id="taskForm"></div>${filt}${list.map(taskRow).join('') || emptyBox()}</section>`;
}
function showTaskForm(pre = {}) {
  const team = pre.team || wTeam();
  document.getElementById('taskForm').innerHTML = `<form class="formgrid boxed" onsubmit="addTask(event)">
    <div class="field"><label>${tr('title')}</label><input name="title" required maxlength="100" value="${esc(pre.title || '')}" autofocus></div>
    <div class="field"><label>${tr('assignee')}</label><select name="team">${TEAMS.map(t => `<option ${t === team ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="field"><label>${tr('desc')}</label><input name="desc" maxlength="200" value="${esc(pre.desc || '')}"></div>
    <div class="field"><label>${tr('room')}</label><select name="room"><option value="">—</option>${S.rooms.map(r => `<option ${r.no === pre.room ? 'selected' : ''}>${esc(r.no)}</option>`).join('')}</select></div>
    <div class="field"><label>${tr('due')}</label><input type="datetime-local" name="due"></div>
    <div class="field"><label>${tr('priority')}</label><select name="priority"><option value="Normal">Normal</option><option value="Dringend">${tr('critical')}</option></select></div>
    <input type="hidden" name="msg" value="${esc(pre.msg || '')}">
    <div class="btnrow"><button class="btn primary">${tr('add')}</button><button type="button" class="btn" onclick="render()">${tr('cancel')}</button></div></form>`;
}
function addTask(e) {
  e.preventDefault();
  const f = new FormData(e.target), due = f.get('due');
  const t = { id: uid(({ Rezeption: 'FO', Housekeeping: 'HK', Wartung: 'MT', 'Frühstück': 'FB' })[f.get('team')] || 'T'), title: f.get('title').trim(), desc: (f.get('desc') || '').trim(), team: f.get('team'), priority: f.get('priority'), status: 'offen', room: f.get('room') || '', due: due ? new Date(due).toISOString() : '', created: nowIso() };
  const msg = S.inbox.find(m => m.id === f.get('msg'));
  if (msg) { t.msg = msg.id; msg.taskId = t.id; if (msg.status === 'Eingegangen') msg.status = 'In Bearbeitung'; }
  S.tasks.unshift(t);
  persist('task', t); if (msg) persist('msg', msg);
  addAudit(`${tr('taskAdded')}: ${t.title} (${t.team})`);
  if (msg) { S.page = 'tasks'; }
  render(); toast(tr('taskAdded'));
}
function setTask(id, status) {
  const x = S.tasks.find(t => t.id === id); if (!x) return;
  x.status = status; x.doneAt = status === 'erledigt' ? nowIso() : null;
  // Reinigungsaufgabe erledigt → Zimmer zur Kontrolle
  if (status === 'erledigt' && x.team === 'Housekeeping' && x.room) { const r = S.rooms.find(r => r.no === x.room); if (r && ['dirty', 'departure', 'cleaning'].includes(r.status)) { r.status = 'inspect'; r.updated = nowIso(); persist('room', r); } }
  persist('task', x); // nach dem Zimmer, sonst entsteht sofort eine neue Reinigungsaufgabe
  addAudit(`${x.title} → ${stLabel(status)}`);
  render();
}
async function deleteTask(id) { if (!await loeschOk(tr('confirmDelete'))) return; const x = S.tasks.find(t => t.id === id); S.tasks = S.tasks.filter(t => t.id !== id); persistDelete('task', id); addAudit(`${x ? x.title : id} · ${tr('del')}`); render(); }

// ---------- Gästepostfach
function inboxPage() {
  if (S.role === 'staff' && !['Rezeption', 'Büro'].includes(S.staffTeam)) return head(tr('inboxTitle'), esc(S.property)) + `<section class="card">${emptyBox()}</section>`;
  const list = [...S.inbox].sort((a, b) => (a.status === 'Erledigt') - (b.status === 'Erledigt') || String(b.received).localeCompare(String(a.received)));
  return head(tr('inboxTitle'), esc(S.property), `<button class="btn primary" onclick="showMsgForm()">+ ${tr('newRequest')}</button>`) +
    `<section class="card"><div id="msgForm"></div>${list.map(m => `<div class="row msg ${m.status === 'Erledigt' ? 'faded' : ''}" id="m-${esc(m.id)}"><div><b>${esc(m.subject)}</b>${m.example ? ` <span class="tag">${tr('example')}</span>` : ''}
      <small>${esc(m.guest || '—')} · ${esc(m.channel)}${m.room ? ' · ' + tr('room') + ' ' + esc(m.room) : ''} · ${fmt(m.received)}${m.taskId ? ' · ✓ ' + tr('tasks') : ''}</small>${m.text ? `<p class="msgtext">${esc(m.text)}</p>` : ''}
      <div id="reply-${esc(m.id)}"></div></div>
      <div class="btnrow"><span class="tag ${m.status === 'Erledigt' ? 'green' : m.status === 'Eingegangen' ? 'red' : ''}">${esc(m.status)}</span>${m.status !== 'Erledigt' ? `<button class="btn" onclick="replyBox('${esc(m.id)}')">${tr('reply')}</button>${m.taskId ? '' : `<button class="btn" onclick="msgToTask('${esc(m.id)}')">${tr('toTask')}</button>`}<button class="btn primary" onclick="closeMsg('${esc(m.id)}')">${tr('markDone')}</button>` : ''}</div></div>`).join('') || emptyBox()}</section>`;
}
function showMsgForm() {
  document.getElementById('msgForm').innerHTML = `<form class="formgrid boxed" onsubmit="addMsg(event)">
    <div class="field"><label>${tr('guest')}</label><input name="guest" maxlength="80" required></div>
    <div class="field"><label>${tr('channel')}</label><select name="channel">${['E-Mail', 'Telefon', 'Persönlich', 'WhatsApp'].map(c => `<option>${c}</option>`).join('')}</select></div>
    <div class="field"><label>Telefon oder E-Mail des Gastes</label><input name="contact" maxlength="160"></div>
    <div class="field"><label>${tr('subject')}</label><input name="subject" maxlength="120" required></div>
    <div class="field"><label>${tr('room')}</label><select name="room"><option value="">—</option>${S.rooms.map(r => `<option>${esc(r.no)}</option>`).join('')}</select></div>
    <div class="field wide"><label>${tr('message')}</label><textarea name="text" maxlength="2000"></textarea></div>
    <div class="btnrow"><button class="btn primary">${tr('add')}</button><button type="button" class="btn" onclick="render()">${tr('cancel')}</button></div></form>`;
}
function addMsg(e) {
  e.preventDefault(); const f = new FormData(e.target);
  const m = { id: uid('MSG'), guest: f.get('guest').trim(), channel: f.get('channel'), subject: f.get('subject').trim(), room: f.get('room') || '', text: (f.get('text') || '').trim(), contact: (f.get('contact') || '').trim(), status: 'Eingegangen', received: nowIso() };
  S.inbox.unshift(m); persist('msg', m); addAudit(`${tr('requestAdded')} (${m.channel})`); render(); toast(tr('requestAdded'));
}
function msgToTask(id) {
  const m = S.inbox.find(x => x.id === id); if (!m) return;
  S.page = 'tasks'; render();
  showTaskForm({ title: m.subject, desc: (m.text || '').slice(0, 150), room: m.room, team: 'Rezeption', msg: m.id });
}
function fillTemplate(text, m) {
  const q = S.setup || {};
  const map = { GAST: m.guest || '', HOTEL: q.hotel || S.property, CHECKIN: q.checkin || '…', CHECKOUT: q.checkout || '…', FRUEHSTUECK: q.breakfast || '…', KONTAKT: q.contact || '[' + tr('contact') + ']' };
  return text.replace(/\{(\w+)\}/g, (all, k) => map[k] ?? all);
}
function replyBox(id) {
  const m = S.inbox.find(x => x.id === id); if (!m) return;
  const guess = /früh|early/i.test(m.subject + m.text) ? 'early' : /spät|late/i.test(m.subject + m.text) ? 'late' : /frühstück|breakfast/i.test(m.subject + m.text) ? 'breakfast' : /check-?out|abreise/i.test(m.subject + m.text) ? 'checkout' : 'thanks';
  const tpl = TEMPLATES.find(t => t.id === (m.template || guess));
  document.getElementById('reply-' + id).innerHTML = `<div class="replybox">
    <div class="field"><label>${tr('template')}</label><select onchange="pickTemplate('${esc(id)}',this.value)">${TEMPLATES.map(t => `<option value="${t.id}" ${t.id === tpl.id ? 'selected' : ''}>${t.name}</option>`).join('')}</select></div>
    <div class="field"><textarea id="rt-${esc(id)}" rows="9">${esc(m.draft || fillTemplate(tplText(tpl), m))}</textarea></div>
    <div class="btnrow"><button class="btn primary" onclick="saveDraft('${esc(id)}',true)">${tr('copy')}</button>${contactLink(m)}<button class="btn" onclick="saveDraft('${esc(id)}')">${tr('add')}</button></div>
    <p class="muted">Die App versendet nichts selbst. Mit Telefon oder E-Mail des Gastes öffnet sie WhatsApp oder Ihr Mailprogramm mit dem fertigen Text.</p></div>`;
}
function pickTemplate(id, tid) { const m = S.inbox.find(x => x.id === id); if (!m) return; m.template = tid; m.draft = ''; save(); persist('msg', m); replyBox(id); }
async function saveDraft(id, copy) {
  const m = S.inbox.find(x => x.id === id); if (!m) return;
  m.draft = document.getElementById('rt-' + id).value;
  if (m.status === 'Eingegangen') m.status = 'Entwurf vorbereitet';
  persist('msg', m);
  addAudit(`${tr('drafted')} (${m.channel})`);
  if (copy) { try { await navigator.clipboard.writeText(m.draft); toast(tr('copied')); } catch { toast(tr('saved')); } } else toast(tr('saved'));
  render(); replyBox(id);
}
function closeMsg(id) { const m = S.inbox.find(x => x.id === id); if (!m) return; m.status = 'Erledigt'; m.closedAt = nowIso(); persist('msg', m); addAudit(`${tr('messages')} (${m.channel}) · ${tr('markDone')}`); render(); }

// ---------- Schichtübergabe
const pendingHandovers = () => S.handovers.filter(h => !h.acceptedAt);
const myTeam = () => S.role === 'staff' ? wTeam() : 'Inhaber';
function handoverSnapshot() {
  return {
    urgent: S.tasks.filter(t => isOpen(t) && (t.priority === 'Dringend' || t.status === 'eskaliert' || isOverdue(t))).map(t => `${t.title} (${t.team}${t.room ? ', ' + tr('room') + ' ' + t.room : ''})`),
    open: S.tasks.filter(t => isOpen(t) && !(t.priority === 'Dringend' || t.status === 'eskaliert' || isOverdue(t))).map(t => `${t.title} (${t.team})`),
    rooms: S.rooms.filter(r => ['dirty', 'departure', 'cleaning', 'inspect', 'blocked'].includes(r.status)).map(r => `${r.no}: ${tr('st_' + r.status)}${r.note ? ' – ' + r.note : ''}`),
    tickets: S.tickets.filter(t => t.status !== 'resolved').map(t => (t.room ? tr('room') + ' ' + t.room + ': ' : '') + t.title),
    complaints: S.complaints.filter(c => c.status !== 'gelöst').map(c => c.kind + (c.room ? ', ' + tr('room') + ' ' + c.room : '')),
    messages: isCloud() && Cloud.profile?.role === 'kitchen' ? ['Für die Küche nicht sichtbar'] : S.inbox.filter(m => m.status !== 'Erledigt').map(m => `${m.channel}${m.room ? ', ' + tr('room') + ' ' + m.room : ''} · ${fmt(m.received)} · ${m.status}`)
  };
}
function snapHtml(s) {
  s = { urgent: [], open: [], rooms: [], messages: [], tickets: [], complaints: [], ...s };
  const block = (title, arr, cls = '') => `<div class="snap ${cls}"><b>${title} (${arr.length})</b>${arr.length ? `<ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<small>${tr('none')}</small>`}</div>`;
  return block(tr('critical') + ' / ' + tr('escalated'), s.urgent, s.urgent.length ? 'red' : '') + block(tr('open'), s.open) + block(tr('rooms'), s.rooms) + block(tr('messages'), s.messages) + block(tr('service'), s.tickets) + block(tr('complaints'), s.complaints);
}
function handoverPage() {
  const pendingCard = pendingHandovers().map(p => `<section class="card s12 highlight"><h2>${tr('pendingHandover')} · ${tr('from')} ${esc(p.by)}${p.team ? ' (' + esc(p.team) + ')' : ''} · ${fmt(p.at)}</h2>${p.notes ? `<div class="notice"><b>${tr('handoverNotes')}</b>${esc(p.notes).replace(/\n/g, '<br>')}</div>` : ''}<div class="snapgrid">${snapHtml(p.snapshot)}</div>
      <form class="btnrow" onsubmit="acceptHandover(event,'${esc(p.id)}')"><input name="name" required maxlength="60" placeholder="${tr('yourName')}" aria-label="${tr('yourName')}"><button class="btn primary">${tr('accept')}</button></form></section>`).join('');
  return head(tr('handoverTitle'), esc(S.property)) + `<div class="grid">${pendingCard}
    <section class="card s8"><h2>${tr('handoverAuto')}</h2><div class="snapgrid">${snapHtml(handoverSnapshot())}</div></section>
    <section class="card s4"><h2>${tr('finishShift')}</h2><form onsubmit="finishHandover(event)"><div class="field"><label>${tr('yourName')}</label><input name="name" required maxlength="60"></div><div class="field"><label>${tr('handoverNotes')}</label><textarea name="notes" rows="5" maxlength="2000"></textarea></div><button class="btn primary">${tr('finishShift')}</button></form>
      <p class="muted">Kritische Fälle sofort an die Vertretung geben – nicht bis zur Übergabe warten.</p></section>
    <section class="card s12"><h2>${tr('handoverHistory')}</h2>${S.handovers.slice(0, 10).map(h => `<div class="row"><div><b>${fmt(h.at)} · ${esc(h.by)}</b><small>${h.acceptedAt ? tr('acceptedBy') + ' ' + esc(h.acceptedBy) + ' · ' + fmt(h.acceptedAt) : tr('pendingHandover')}${h.notes ? ' · ' + esc(h.notes.slice(0, 120)) : ''}</small></div><span class="tag ${h.acceptedAt ? 'green' : 'red'}">${h.acceptedAt ? '✓' : '…'}</span></div>`).join('') || emptyBox()}</section></div>`;
}
function finishHandover(e) {
  e.preventDefault(); const f = new FormData(e.target);
  pendingHandovers().filter(h => h.team === myTeam()).forEach(prev => { prev.acceptedAt = nowIso(); prev.acceptedBy = f.get('name').trim() + ' (übersprungen)'; persist('handover', prev); });
  const h = { id: uid('UE'), at: nowIso(), by: f.get('name').trim(), team: myTeam(), notes: (f.get('notes') || '').trim(), snapshot: handoverSnapshot() };
  S.handovers.unshift(h); persist('handover', h);
  S.handovers = S.handovers.slice(0, 100);
  addAudit(`${tr('handoverDone')} · ${f.get('name').trim()}`); render(); toast(tr('handoverDone'));
}
function acceptHandover(e, id) {
  e.preventDefault(); const h = S.handovers.find(x => x.id === id); if (!h) return;
  h.acceptedAt = nowIso(); h.acceptedBy = new FormData(e.target).get('name').trim(); persist('handover', h);
  addAudit(`${tr('handoverAccepted')} · ${h.acceptedBy}`); render(); toast(tr('handoverAccepted'));
}

// ---------- Berichte (berechnet)
function reportData() {
  return {
    created: S.tasks.filter(t => isToday(t.created)).length,
    done: S.tasks.filter(t => isToday(t.doneAt)).length,
    open: S.tasks.filter(isOpen).length,
    urgent: S.tasks.filter(t => isOpen(t) && t.priority === 'Dringend').length,
    byTeam: TEAMS.map(t => [t, S.tasks.filter(x => isOpen(x) && x.team === t).length]),
    rooms: ROOM_STATES.map(s => [s, S.rooms.filter(r => r.status === s).length]),
    msgsOpen: S.inbox.filter(m => m.status !== 'Erledigt').length,
    msgsToday: S.inbox.filter(m => isToday(m.received)).length,
    ex: exceptionsList().length
  };
}
function bars(rows, label) { const max = Math.max(1, ...rows.map(r => r[1])); return rows.map(([k, v]) => `<div class="bar"><span>${esc(label(k))}</span><div><i style="width:${(v / max) * 100}%"></i></div><b>${v}</b></div>`).join(''); }
function reportsPage() {
  const d = reportData();
  return head(tr('reportTitle'), esc(S.property) + ' · ' + tr('today') + ' ' + new Date().toLocaleDateString(locale()), `<div class="btnrow noprint"><button class="btn" onclick="window.print()">${tr('print')}</button><button class="btn" onclick="exportTasksCsv()">${tr('csv')}</button></div>`) +
    `<div class="kpis"><div class="kpi"><b>${d.created}</b><small>${tr('createdToday')}</small></div><div class="kpi"><b>${d.done}</b><small>${tr('doneToday')}</small></div><div class="kpi"><b>${d.open}</b><small>${tr('open')}</small></div><div class="kpi ${d.ex ? 'alert' : ''}"><b>${d.ex}</b><small>${tr('issues')}</small></div></div>
     <div class="grid"><section class="card s6"><h2>${tr('openByTeam')}</h2>${bars(d.byTeam, k => k)}</section>
     <section class="card s6"><h2>${tr('roomsByStatus')}</h2>${bars(d.rooms, k => tr('st_' + k))}</section>
     <section class="card s12"><h2>${tr('messages')}</h2><p>${tr('today')}: <b>${d.msgsToday}</b> · ${tr('open')}: <b>${d.msgsOpen}</b></p></section></div>`;
}
function csvDownload(rows, name) {
  const csv = rows.map(r => r.map(v => '"' + String(v ?? '').replaceAll('"', '""') + '"').join(';')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function exportTasksCsv() { csvDownload([['ID', 'Titel', 'Team', 'Zimmer', 'Priorität', 'Status', 'Fällig', 'Angelegt', 'Erledigt'], ...S.tasks.map(t => [t.id, t.title, t.team, t.room, t.priority, t.status, fmt(t.due), fmt(t.created), fmt(t.doneAt)])], 'aufgaben-' + new Date().toISOString().slice(0, 10) + '.csv'); addAudit('Aufgaben als CSV exportiert'); }
function exportAudit() { csvDownload([['Zeit', 'Akteur', 'Haus', 'Aktion', 'Grund'], ...S.audit.map(x => [x.at, x.actor, x.hotel, x.action, x.reason])], 'aktivitaetsprotokoll.csv'); addAudit('Aktivitätsprotokoll exportiert'); render(); }

// ================================================================
// v6: Tagesliste, Wartung, Beschwerden, Fundsachen, Routinen
// ================================================================
function ymd(d = new Date()) { return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
function plusDays(s, n) { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const dmy = s => s ? new Date(s + 'T12:00:00').toLocaleDateString(locale(), { weekday: 'short', day: '2-digit', month: '2-digit' }) : '—';
const roomOptions = sel => `<option value="">—</option>${S.rooms.map(r => `<option ${r.no === sel ? 'selected' : ''}>${esc(r.no)}</option>`).join('')}`;
const canDelete = () => S.role === 'owner' && isAdmin();
const fld = (label, html, cls = '') => `<div class="field ${cls}"><label>${label}</label>${html}</div>`;
function openForm(html, submit) {
  const el = document.getElementById('entryForm'); if (!el) return;
  el.innerHTML = `<form class="formgrid boxed" onsubmit="${submit}">${html}<div class="btnrow"><button class="btn primary">Speichern</button><button type="button" class="btn" onclick="render()">Abbrechen</button></div></form>`;
  el.scrollIntoView({ block: 'nearest' }); el.querySelector('input,select,textarea')?.focus();
}
const formVals = e => { e.preventDefault(); return Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])); };

// ---------- Tagesliste
let dayOffset = 0;
// Alle Aufenthalte in einer Form: eigene Einträge, GuestFlow-Buchungen, Hotelsoftware
const allStays = () => [...S.stays.filter(s => s.status !== 'storniert'), ...(S.bookings || [])];
const nightsOver = (s, d) => s.from < d && s.to >= d;
function breakfastOn(d) {
  if (isCloud()) return S.breakfast?.[d] || 0;
  return S.stays.filter(s => s.status !== 'storniert' && s.bf && nightsOver(s, d)).reduce((n, s) => n + s.persons, 0);
}
function stayRow(s, kind) {
  const own = s.src === 'own', room = S.rooms.find(r => r.no === s.room);
  let btn = '';
  if (own && kind === 'arr' && s.status === 'erwartet') btn += `<button class="btn primary" onclick="stayArrive('${esc(s.id)}')">Angekommen</button>`;
  if (own && kind !== 'arr' && s.status !== 'abgereist') btn += `<button class="btn ${kind === 'dep' ? 'primary' : ''}" onclick="stayDepart('${esc(s.id)}')">Abgereist</button>`;
  if (own) btn += `<button class="btn" onclick="showStayForm('${esc(s.id)}')">Ändern</button>`;
  const st = { erwartet: 'Erwartet', da: 'Im Haus', abgereist: 'Abgereist' }[s.status] || s.status;
  return `<div class="row"><div><b>${s.room ? tr('room') + ' ' + esc(s.room) : 'Ohne Zimmer'} · ${esc(s.guest)}</b>${s.example ? ` <span class="tag">${tr('example')}</span>` : ''}
    <small>${s.src === 'ical' ? 'Personenzahl unbekannt' : s.persons + ' Pers.'} · ${dmy(s.from)} – ${dmy(s.to)}${s.eta ? ' · Ankunft ' + esc(s.eta) : ''}${own ? (s.bf ? ' · mit Frühstück' : ' · ohne Frühstück') : ' · aus ' + esc(s.srcName)}${s.note ? ' · ' + esc(s.note) : ''}</small>${regularNote(s.guest, s.contact)}</div>
    <div class="btnrow">${kind === 'arr' && room && s.status === 'erwartet' ? `<span class="tag ${room.status === 'clean' ? 'green' : 'red'}">${tr('st_' + room.status)}</span>` : ''}<span class="tag ${s.status === 'da' ? 'green' : ''}">${st}</span>${btn}</div></div>`;
}
function dayPage() {
  const today = ymd(), d = plusDays(today, dayOffset);
  const days = `<div class="btnrow noprint daybar">${[0, 1, 2, 3, 4, 5, 6].map(i => `<button class="btn ${i === dayOffset ? 'primary' : ''}" onclick="dayOffset=${i};render()">${i === 0 ? tr('today') : i === 1 ? 'Morgen' : dmy(plusDays(today, i))}</button>`).join('')}</div>`;
  const print = `<button class="btn noprint" onclick="window.print()">${tr('print')}</button>`;
  if (S.role === 'staff' && ['Frühstück', 'Küche'].includes(S.staffTeam))
    return head('Frühstück', esc(S.property), print) + `<section class="card">${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = plusDays(today, i); return `<div class="row"><div><b>${i === 0 ? tr('today') : i === 1 ? 'Morgen' : dmy(x)}</b><small>${dmy(x)}</small></div><span class="bigno">${breakfastOn(x)} Pers.</span></div>`; }).join('')}</section>`;
  const all = allStays(), byRoom = (a, b) => String(a.room).localeCompare(String(b.room), 'de', { numeric: true });
  const arr = all.filter(s => s.from === d).sort(byRoom), dep = all.filter(s => s.to === d).sort(byRoom), stay = all.filter(s => s.from < d && s.to > d && s.status !== 'abgereist').sort(byRoom);
  const late = dayOffset === 0 ? S.stays.filter(s => (s.status === 'da' && s.to < d) || (s.status === 'erwartet' && s.from < d)) : [];
  const sec = (title, list, kind) => `<section class="card s12"><h2>${title} (${list.length})</h2>${list.map(s => stayRow(s, kind)).join('') || emptyBox()}</section>`;
  return head(tr('day_'), esc(S.property) + ' · ' + dmy(d), `<div class="btnrow noprint">${print}<button class="btn primary" onclick="showStayForm()">+ Aufenthalt eintragen</button></div>`) + days +
    `<div id="entryForm"></div><div class="kpis"><div class="kpi"><b>${arr.length}</b><small>Anreisen</small></div><div class="kpi"><b>${dep.length}</b><small>Abreisen</small></div><div class="kpi"><b>${[...arr, ...stay].reduce((n, s) => n + s.persons, 0)}</b><small>Gäste in dieser Nacht</small></div><div class="kpi"><b>${breakfastOn(d)}</b><small>Frühstück an diesem Tag</small></div></div>${(S.bookings || []).some(s => s.src === 'ical' && nightsOver(s, d)) ? '<div class="notice amber">Buchungen aus Portal-Kalendern sind bei Gäste- und Frühstückszahl nicht mitgezählt, weil die Portale keine Personenzahl liefern.</div>' : ''}
    <div class="grid">${late.length ? sec('Bitte prüfen: Datum schon vorbei', late, 'late') : ''}${sec('Anreisen', arr, 'arr')}${sec('Abreisen', dep, 'dep')}${sec('Bleiben', stay, 'stay')}</div>`;
}
function showStayForm(id, pre) {
  const base = plusDays(ymd(), dayOffset), s = S.stays.find(x => x.id === id) || pre || { guest: '', room: '', persons: 2, from: base, to: plusDays(base, 1), eta: '', bf: true, contact: '', note: '' };
  openForm(`<input type="hidden" name="id" value="${esc(id || '')}">` + fld('Gast', `<input name="guest" required maxlength="120" value="${esc(s.guest)}">`) + fld(tr('room'), `<select name="room">${roomOptions(s.room)}</select>`) +
    fld('Anreise', `<input type="date" name="from" required value="${s.from}">`) + fld('Abreise', `<input type="date" name="to" required value="${s.to}">`) +
    fld('Personen', `<input type="number" name="persons" min="1" max="50" required value="${s.persons}">`) + fld('Ankunft ca.', `<input name="eta" maxlength="40" placeholder="z. B. 18 Uhr" value="${esc(s.eta)}">`) +
    fld('Telefon oder E-Mail', `<input name="contact" maxlength="160" value="${esc(s.contact)}">`) + fld(tr('roomNote'), `<input name="note" maxlength="1000" value="${esc(s.note)}">`) +
    `<label class="check"><input type="checkbox" name="bf" ${s.bf ? 'checked' : ''}> mit Frühstück</label>` + (id ? `<div class="btnrow"><button type="button" class="btn danger" onclick="stayCancel('${esc(id)}')">Stornieren</button></div>` : '<span></span>'), 'saveStay(event)');
}
function saveStay(e) {
  const f = formVals(e);
  if (f.to <= f.from) { toast('Die Abreise muss nach der Anreise liegen.'); return; }
  const clash = f.room && allStays().find(x => x.id !== f.id && x.room === f.room && x.status !== 'abgereist' && x.from < f.to && x.to > f.from);
  if (clash && !confirm(`Zimmer ${f.room} ist in dieser Zeit schon belegt (${clash.guest}, ${dmy(clash.from)} – ${dmy(clash.to)}). Trotzdem speichern?`)) return;
  let s = S.stays.find(x => x.id === f.id); const neu = !s;
  if (!s) { s = { id: uid('AU'), src: 'own', status: 'erwartet', created: nowIso() }; S.stays.push(s); }
  Object.assign(s, { guest: f.guest, room: f.room, persons: Number(f.persons), from: f.from, to: f.to, eta: f.eta, contact: f.contact, note: f.note, bf: !!f.bf }); delete s.example;
  persist('stay', s); addAudit(`Aufenthalt ${neu ? 'eingetragen' : 'geändert'}${s.room ? ' · ' + tr('room') + ' ' + s.room : ''}`); if (isCloud()) Outbox.reload = true;
  render(); toast(tr('saved_'));
}
function stayArrive(id) {
  const s = S.stays.find(x => x.id === id); if (!s) return;
  if (!s.room) { toast('Bitte zuerst ein Zimmer eintragen.'); showStayForm(id); return; }
  const r = S.rooms.find(x => x.no === s.room);
  if (r && r.status !== 'clean' && !confirm(`Zimmer ${r.no} ist nicht als sauber gemeldet (${tr('st_' + r.status)}). Trotzdem einchecken?`)) return;
  s.status = 'da'; persist('stay', s); if (r) setRoom(r.no, 'occupied'); else render();
}
function stayDepart(id) { const s = S.stays.find(x => x.id === id); if (!s) return; s.status = 'abgereist'; persist('stay', s); if (s.room && S.rooms.some(r => r.no === s.room)) setRoom(s.room, 'dirty'); else render(); }
async function stayCancel(id) { const s = S.stays.find(x => x.id === id); if (!s || !await stornoOk('Aufenthalt wirklich stornieren?')) return; s.status = 'storniert'; persist('stay', s); addAudit('Aufenthalt storniert' + (s.room ? ' · ' + tr('room') + ' ' + s.room : '')); render(); }

// ---------- Wartung (gemeinsam mit GuestFlow: maintenance_tickets)
let ticketFilter = { room: '', done: false };
const TICKET = { open: 'Offen', in_progress: 'In Arbeit', resolved: 'Erledigt' };
function servicePage() {
  let list = S.tickets.filter(t => ticketFilter.done || ticketFilter.room ? true : t.status !== 'resolved');
  if (ticketFilter.room) list = list.filter(t => t.room === ticketFilter.room);
  list = [...list].sort((a, b) => (a.status === 'resolved') - (b.status === 'resolved') || String(b.created).localeCompare(String(a.created)));
  return head(tr('service'), esc(S.property), `<button class="btn primary" onclick="showTicketForm()">+ Mangel melden</button>`) + `<div id="entryForm"></div><section class="card"><div class="filters"><select aria-label="Zimmer" onchange="ticketFilter.room=this.value;render()"><option value="">Alle Zimmer</option>${S.rooms.map(r => `<option ${r.no === ticketFilter.room ? 'selected' : ''}>${esc(r.no)}</option>`).join('')}</select><label class="check"><input type="checkbox" ${ticketFilter.done ? 'checked' : ''} onchange="ticketFilter.done=this.checked;render()"> auch erledigte</label></div>
    ${ticketFilter.room ? `<p class="muted">Verlauf für Zimmer ${esc(ticketFilter.room)}, neueste zuerst</p>` : ''}
    ${list.map(t => `<div class="row ${t.status === 'resolved' ? 'faded' : ''}"><div><b>${t.room ? tr('room') + ' ' + esc(t.room) + ' · ' : ''}${esc(t.title)}</b>${t.example ? ` <span class="tag">${tr('example')}</span>` : ''}<small>${esc(t.desc || '—')} · gemeldet ${fmt(t.created)}${t.doneAt ? ' · erledigt ' + fmt(t.doneAt) : ''}</small></div>
      <div class="btnrow">${(t.photos || []).map((p, i) => `<button class="btn" onclick="showPhoto('${esc(t.id)}',${i})">Foto${t.photos.length > 1 ? ' ' + (i + 1) : ''}</button>`).join('')}<span class="tag ${t.status === 'resolved' ? 'green' : t.status === 'open' ? 'red' : ''}">${TICKET[t.status] || esc(t.status)}</span>${t.status === 'open' ? `<button class="btn" onclick="setTicket('${esc(t.id)}','in_progress')">${tr('start')}</button>` : ''}${t.status !== 'resolved' ? `<button class="btn primary" onclick="setTicket('${esc(t.id)}','resolved')">${tr('complete')}</button>` : `<button class="btn" onclick="setTicket('${esc(t.id)}','open')">${tr('reopen')}</button>`}</div></div>`).join('') || emptyBox()}</section>`;
}
function showTicketForm(room = ticketFilter.room) {
  openForm(fld('Was ist defekt?', '<input name="title" required maxlength="100" placeholder="z. B. Heizung bleibt kalt">') + fld(tr('room'), `<select name="room">${roomOptions(room)}</select>`) + fld('Beschreibung', '<textarea name="desc" maxlength="1000"></textarea>', 'wide') +
    (isCloud() ? fld('Foto (optional)', '<input type="file" name="photo" accept="image/*">', 'wide') : '') + `<label class="check"><input type="checkbox" name="block"> Zimmer sperren, bis es behoben ist</label><span></span>`, 'saveTicket(event)');
}
async function shrinkPhoto(file) {
  const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(Error('Foto nicht lesbar')), 'image/jpeg', .8));
}
async function saveTicket(e) {
  const f = formVals(e), btn = e.target.querySelector('button.primary'), H = S.hotelId, t = { id: uid('MT'), title: f.title, room: f.room, desc: f.desc, status: 'open', photos: [], created: nowIso(), doneAt: null };
  btn.disabled = true;
  if (isCloud() && f.photo?.size) {
    btn.textContent = 'Foto wird hochgeladen …';
    try {
      const path = `${H}/${t.id}.jpg`, { error } = await sbClient().storage.from('maintenance-photos').upload(path, await shrinkPhoto(f.photo), { contentType: 'image/jpeg' });
      if (error) throw error; t.photos = [`${SB_URL}/storage/v1/object/public/maintenance-photos/${path}`];
    } catch { if (!confirm('Das Foto konnte nicht hochgeladen werden. Mangel ohne Foto speichern?')) { btn.disabled = false; btn.textContent = 'Speichern'; return; } }
    if (H !== S.hotelId) return;
  }
  S.tickets.unshift(t); persist('ticket', t); addAudit(`Mangel gemeldet: ${t.room ? tr('room') + ' ' + t.room + ' · ' : ''}${t.title}`);
  if (f.block && t.room) { const r = S.rooms.find(x => x.no === t.room); if (r) { r.note = t.title.slice(0, 80); setRoom(r.no, 'blocked'); } }
  render(); toast('Mangel gemeldet');
}
function setTicket(id, status) {
  const t = S.tickets.find(x => x.id === id); if (!t) return;
  t.status = status; t.doneAt = status === 'resolved' ? nowIso() : null; persist('ticket', t); addAudit(`${t.title} → ${TICKET[status]}`);
  const r = S.rooms.find(x => x.no === t.room);
  if (status === 'resolved' && r?.status === 'blocked' && !S.tickets.some(x => x.room === t.room && x.status !== 'resolved') && confirm(`Zimmer ${r.no} ist gesperrt. Freigeben und zur Reinigung geben?`)) { r.note = ''; setRoom(r.no, 'dirty'); return; }
  render();
}
async function showPhoto(id, i) {
  const p = S.tickets.find(x => x.id === id)?.photos?.[i]; if (!p) return;
  let url = p; const m = /\/maintenance-photos\/([^?]+)/.exec(p), path = m ? decodeURIComponent(m[1]) : /^https?:/.test(p) ? null : p;
  if (path) { const { data, error } = await sbClient().storage.from('maintenance-photos').createSignedUrl(path, 300); if (error) { toast('Foto kann gerade nicht geladen werden.'); return; } url = data.signedUrl; }
  const o = document.createElement('button'); o.className = 'photo'; o.setAttribute('aria-label', 'Foto schließen'); const img = new Image(); img.alt = 'Foto zum Mangel'; img.src = url; o.append(img); o.onclick = () => o.remove(); document.body.append(o); o.focus();
}

// ---------- Beschwerden
const COMPLAINT_KINDS = ['Sauberkeit', 'Lärm', 'Technik', 'Essen & Trinken', 'Service', 'Rechnung', 'Sonstiges'];
const complaintLate = c => c.status !== 'gelöst' && c.due && c.due < ymd();
function complaintsPage() {
  const list = [...S.complaints].sort((a, b) => (a.status === 'gelöst') - (b.status === 'gelöst') || String(a.due || '9').localeCompare(String(b.due || '9')));
  return head(tr('complaints'), esc(S.property), '<button class="btn primary" onclick="showComplaintForm()">+ Beschwerde erfassen</button>') + `<div id="entryForm"></div><section class="card">${list.map(c => `<div class="row msg ${complaintLate(c) ? 'overdue' : ''} ${c.status === 'gelöst' ? 'faded' : ''}"><div><b>${esc(c.kind)}${c.room ? ' · ' + tr('room') + ' ' + esc(c.room) : ''}${c.guest ? ' · ' + esc(c.guest) : ''}</b>${c.example ? ` <span class="tag">${tr('example')}</span>` : ''}<small>${fmt(c.created)}${c.due ? ' · klären bis ' + dmy(c.due) : ''}${complaintLate(c) ? ' · <span class="txt-red">' + tr('overdue') + '</span>' : ''}</small><p class="msgtext">${esc(c.text)}</p>${c.solution ? `<p class="msgtext"><b>Lösung:</b> ${esc(c.solution)}</p>` : ''}</div>
    <div class="btnrow"><span class="tag ${c.status === 'gelöst' ? 'green' : c.status === 'offen' ? 'red' : ''}">${{ offen: 'Offen', 'in Klärung': 'In Klärung', 'gelöst': 'Gelöst' }[c.status]}</span>${c.status === 'offen' ? `<button class="btn" onclick="setComplaint('${esc(c.id)}','in Klärung')">In Klärung</button>` : ''}${c.status !== 'gelöst' ? `<button class="btn primary" onclick="showSolution('${esc(c.id)}')">Lösen</button>` : `<button class="btn" onclick="setComplaint('${esc(c.id)}','offen')">${tr('reopen')}</button>`}${canDelete() ? `<button class="btn danger" aria-label="Löschen" onclick="removeEntry('complaint','${esc(c.id)}')">✕</button>` : ''}</div></div>`).join('') || emptyBox()}</section>`;
}
function showComplaintForm() { openForm(fld('Art', `<select name="kind">${COMPLAINT_KINDS.map(k => `<option>${k}</option>`).join('')}</select>`) + fld(tr('room'), `<select name="room">${roomOptions('')}</select>`) + fld('Gast (optional)', '<input name="guest" maxlength="120">') + fld('Klären bis', `<input type="date" name="due" value="${plusDays(ymd(), 1)}">`) + fld('Was ist passiert?', '<textarea name="text" required maxlength="2000"></textarea>', 'wide'), 'saveComplaint(event)'); }
function saveComplaint(e) { const f = formVals(e), c = { id: uid('BE'), ...f, status: 'offen', solution: '', created: nowIso(), doneAt: null }; S.complaints.unshift(c); persist('complaint', c); addAudit(`Beschwerde erfasst (${c.kind})`); render(); toast(tr('saved_')); }
function setComplaint(id, status, solution) { const c = S.complaints.find(x => x.id === id); if (!c) return; c.status = status; c.doneAt = status === 'gelöst' ? nowIso() : null; if (solution !== undefined) c.solution = solution; persist('complaint', c); addAudit(`Beschwerde (${c.kind}) → ${status}`); render(); }
function showSolution(id) { openForm(fld('Wie wurde es gelöst?', '<textarea name="solution" required maxlength="2000"></textarea>', 'wide'), `event.preventDefault();setComplaint('${esc(id)}','gelöst',this.solution.value.trim())`); }

// ---------- Fundsachen (gemeinsam mit GuestFlow: lost_found_items)
const LOST = { open: 'Vom Gast gesucht', found: 'Gefunden', returned: 'Zurückgegeben', closed: 'Abgeschlossen' };
function lostPage() {
  const done = x => ['returned', 'closed'].includes(x.status), list = [...S.lost].sort((a, b) => done(a) - done(b) || String(b.created).localeCompare(String(a.created)));
  return head(tr('lost'), esc(S.property), '<button class="btn primary" onclick="showLostForm()">+ Fund eintragen</button>') + `<div id="entryForm"></div><section class="card">${list.map(x => `<div class="row ${done(x) ? 'faded' : ''}"><div><b>${esc(x.text)}</b>${x.example ? ` <span class="tag">${tr('example')}</span>` : ''}<small>${esc(x.place || 'Ort unbekannt')} · ${fmt(x.created)}${x.note ? ' · ' + esc(x.note) : ''}</small></div><div class="btnrow"><span class="tag ${done(x) ? 'green' : x.status === 'open' ? 'red' : ''}">${LOST[x.status]}</span>${x.status === 'open' ? `<button class="btn" onclick="setLost('${esc(x.id)}','found')">Gefunden</button>` : ''}${done(x) ? '' : `<button class="btn primary" onclick="setLost('${esc(x.id)}','returned')">Zurückgegeben</button><button class="btn" onclick="setLost('${esc(x.id)}','closed')">Abschließen</button>`}</div></div>`).join('') || emptyBox()}</section>`;
}
function showLostForm() { openForm(fld('Was wurde gefunden?', '<input name="text" required maxlength="200">') + fld('Wo?', `<input name="place" list="orte" maxlength="100"><datalist id="orte">${S.rooms.map(r => `<option value="Zimmer ${esc(r.no)}">`).join('')}</datalist>`) + fld('Aufbewahrt bei / Notiz', '<input name="note" maxlength="300">', 'wide'), 'saveLost(event)'); }
function saveLost(e) { const f = formVals(e), x = { id: uid('FU'), ...f, status: 'found', created: nowIso() }; S.lost.unshift(x); persist('lost', x); addAudit(`Fundsache eingetragen: ${x.text}`); render(); toast(tr('saved_')); }
function setLost(id, status) { const x = S.lost.find(y => y.id === id); if (!x) return; x.status = status; persist('lost', x); addAudit(`Fundsache → ${LOST[status]}`); render(); }

// ---------- Routinen
const WDAYS = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const routineText = r => ({ taeglich: 'täglich', woechentlich: 'jeden ' + WDAYS[r.wday - 1], monatlich: 'monatlich am ' + r.mday + '.' }[r.rhythm]) + ' bis ' + r.time + ' Uhr';
function routinesPage() {
  return head(tr('routines'), 'Die App legt die Aufgabe am fälligen Tag automatisch für das Team an.', '<button class="btn primary" onclick="showRoutineForm()">+ Routine anlegen</button>') + `<div id="entryForm"></div><section class="card">${S.routines.map(r => `<div class="row ${r.active ? '' : 'faded'}"><div><b>${esc(r.title)}</b>${r.example ? ` <span class="tag">${tr('example')}</span>` : ''}<small>${esc(r.team)} · ${routineText(r)}${r.desc ? ' · ' + esc(r.desc) : ''}</small></div><div class="btnrow"><span class="tag ${r.active ? 'green' : ''}">${r.active ? 'Aktiv' : 'Pausiert'}</span><button class="btn" onclick="toggleRoutine('${esc(r.id)}')">${r.active ? 'Pausieren' : 'Fortsetzen'}</button><button class="btn" onclick="showRoutineForm('${esc(r.id)}')">Ändern</button><button class="btn danger" aria-label="Löschen" onclick="removeEntry('routine','${esc(r.id)}')">✕</button></div></div>`).join('') || emptyBox()}</section>`;
}
function showRoutineForm(id) {
  const r = S.routines.find(x => x.id === id) || { title: '', desc: '', team: 'Rezeption', rhythm: 'taeglich', wday: 1, mday: 1, time: '10:00' }, o = (v, l, s) => `<option value="${v}" ${String(v) === String(s) ? 'selected' : ''}>${l}</option>`;
  openForm(`<input type="hidden" name="id" value="${esc(id || '')}">` + fld('Aufgabe', `<input name="title" required maxlength="100" value="${esc(r.title)}" placeholder="z. B. Kühlhaus-Temperatur prüfen">`) + fld(tr('assignee'), `<select name="team">${TEAMS.map(t => o(t, t, r.team)).join('')}</select>`) +
    fld('Wie oft?', `<select name="rhythm">${o('taeglich', 'Täglich', r.rhythm)}${o('woechentlich', 'Wöchentlich', r.rhythm)}${o('monatlich', 'Monatlich', r.rhythm)}</select>`) + fld('Fällig bis (Uhrzeit)', `<input type="time" name="time" required value="${esc(r.time)}">`) +
    fld('Wochentag (nur wöchentlich)', `<select name="wday">${WDAYS.map((w, i) => o(i + 1, w, r.wday)).join('')}</select>`) + fld('Tag im Monat (nur monatlich)', `<input type="number" name="mday" min="1" max="31" required value="${r.mday}">`) + fld('Beschreibung', `<input name="desc" maxlength="500" value="${esc(r.desc)}">`, 'wide'), 'saveRoutine(event)');
}
function saveRoutine(e) {
  const f = formVals(e); let r = S.routines.find(x => x.id === f.id);
  if (!r) { r = { id: uid('RO'), active: true, created: nowIso() }; S.routines.push(r); }
  Object.assign(r, { title: f.title, team: f.team, rhythm: f.rhythm, time: f.time, wday: Number(f.wday), mday: Number(f.mday), desc: f.desc }); delete r.example;
  persist('routine', r); addAudit(`Routine gespeichert: ${r.title}`); if (isCloud()) Outbox.reload = true; else localRoutines(); render(); toast(tr('saved_'));
}
function toggleRoutine(id) { const r = S.routines.find(x => x.id === id); if (!r) return; r.active = !r.active; persist('routine', r); addAudit(`Routine ${r.active ? 'fortgesetzt' : 'pausiert'}: ${r.title}`); if (!isCloud()) localRoutines(); render(); }
// Lokaler Modus: gleiche Regel wie hb_tagesstart auf dem Server
function routineDue(r, today = ymd()) {
  const d = new Date(today + 'T12:00:00');
  if (r.rhythm === 'taeglich') return today;
  if (r.rhythm === 'woechentlich') return plusDays(today, -(((d.getDay() || 7) - r.wday + 7) % 7));
  const day = off => { const last = new Date(d.getFullYear(), d.getMonth() + off + 1, 0, 12); last.setDate(Math.min(r.mday, last.getDate())); return ymd(last); };
  return day(0) > today ? day(-1) : day(0);
}
function localRoutines() {
  S.routines.filter(r => r.active).forEach(r => {
    const due = routineDue(r); if (due < ymd(new Date(r.created)) || (r.last && r.last >= due)) return;
    r.last = due; S.tasks.unshift({ id: uid('RT'), title: r.title, desc: r.desc, team: r.team, priority: 'Normal', status: 'offen', room: '', due: new Date(due + 'T' + r.time).toISOString(), created: nowIso(), example: r.example });
  });
}
async function removeEntry(kind, id) { const list = { complaint: 'complaints', routine: 'routines' }[kind]; if (!await loeschOk(tr('confirmDelete'))) return; S[list] = S[list].filter(x => x.id !== id); persistDelete(kind, id); addAudit((kind === 'routine' ? 'Routine' : 'Beschwerde') + ' gelöscht'); render(); }

// ---------- Kontakt: E-Mail, WhatsApp oder Telefon mit vorbereitetem Text öffnen (senden tut der Mensch)
function contactLink(m) {
  const c = (m.contact || '').trim(); if (!c) return '';
  if (c.includes('@')) return `<button class="btn" onclick="openContact('${esc(m.id)}','mail')">In E-Mail öffnen</button>`;
  return c.replace(/\D/g, '').length >= 6 ? `<button class="btn" onclick="openContact('${esc(m.id)}','wa')">In WhatsApp öffnen</button>` : '';
}
async function openContact(id, how) {
  const m = S.inbox.find(x => x.id === id); if (!m) return; const text = document.getElementById('rt-' + id)?.value || '';
  if (how === 'mail') location.href = `mailto:${encodeURIComponent(m.contact.trim()).replace('%40', '@')}?subject=${encodeURIComponent(/^(re|aw):/i.test(m.subject) ? m.subject : 'AW: ' + m.subject)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
  else { let n = m.contact.replace(/[^\d+]/g, ''); n = n.startsWith('+') ? n.slice(1) : n.startsWith('00') ? n.slice(2) : n.startsWith('0') ? '49' + n.slice(1) : n; window.open(`https://wa.me/${n}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); }
  saveDraft(id);
}

// ---------- Teamwissen und Vorlagen, vom Inhaber änderbar
const WISSEN = [
  { t: 'Rezeption · Zutritt', x: 'Nur bestätigte Buchungs- und Schlüsseldaten verwenden. Bei unklarer Zuordnung keinen Ersatzschlüssel ausgeben, sondern die Vertretung fragen.' },
  { t: 'Housekeeping · Ablauf', x: 'Zimmer auf „In Reinigung“ setzen, reinigen, dann „Zur Kontrolle“. Erst nach der Kontrolle „Sauber · frei“. Defekte sofort unter „Wartung“ melden.' },
  { t: 'Notfall', x: 'Feuerwehr und Rettungsdienst: 112\nPolizei: 110\nBitte ergänzen: Hauskontakte, Sammelplatz, Haupthähne und Sicherungskasten.' }
];
const wissen = () => S.setup.wissen || WISSEN;
function knowledgePage() {
  return head(tr('knowledge'), esc(S.property), canDelete() ? '<button class="btn primary" onclick="showWissen(-1)">+ Eintrag</button>' : '') + `<div id="entryForm"></div><div class="grid">${wissen().map((w, i) => `<section class="card s6"><h2>${esc(w.t)}</h2><p class="msgtext">${esc(w.x)}</p>${canDelete() ? `<div class="btnrow"><button class="btn" onclick="showWissen(${i})">Ändern</button><button class="btn danger" aria-label="Löschen" onclick="deleteWissen(${i})">✕</button></div>` : ''}</section>`).join('')}</div>`;
}
function showWissen(i) { const w = wissen()[i] || { t: '', x: '' }; openForm(fld('Überschrift', `<input name="t" required maxlength="100" value="${esc(w.t)}">`, 'wide') + fld('Text', `<textarea name="x" rows="6" required maxlength="4000">${esc(w.x)}</textarea>`, 'wide'), `saveWissen(event,${i})`); }
function saveWissen(e, i) { const f = formVals(e), l = wissen().map(w => ({ ...w })); if (i < 0) l.push(f); else l[i] = f; S.setup.wissen = l; persist('settings'); addAudit('Teamwissen geändert'); render(); toast(tr('saved_')); }
async function deleteWissen(i) { if (!await loeschOk(tr('confirmDelete'))) return; S.setup.wissen = wissen().filter((_, n) => n !== i); persist('settings'); addAudit('Teamwissen geändert'); render(); }
const tplText = t => S.setup.vorlagen?.[t.id] || t.text;
function templatesCard() { return `<section class="card s12"><h2>Antwortvorlagen</h2><p class="muted">Platzhalter: {GAST} {HOTEL} {CHECKIN} {CHECKOUT} {FRUEHSTUECK} {KONTAKT}</p>${TEMPLATES.map(t => `<details><summary>${t.name}</summary><form onsubmit="saveTemplate(event,'${t.id}')"><div class="field"><textarea name="text" rows="8" required maxlength="4000" aria-label="${t.name}">${esc(tplText(t))}</textarea></div><button class="btn primary">Speichern</button></form></details>`).join('')}</section>`; }
function saveTemplate(e, id) { const f = formVals(e); S.setup.vorlagen = { ...(S.setup.vorlagen || {}), [id]: f.text }; persist('settings'); addAudit('Antwortvorlage geändert'); render(); toast(tr('saved_')); }

// ================================================================
// v7: Sprachassistent. Versteht feste deutsche Befehle direkt im Gerät;
// freie Fragen gehen nur an die KI, wenn die Leitung sie eingeschaltet hat.
// ================================================================
const Asst = { log: [], confirm: null, undo: null, open: false, listening: false, rec: null, known: null, announced: new Set(), sound: true, alerts: true };
try { Object.assign(Asst, JSON.parse(localStorage.getItem('hotelbuero-assistent')) || {}); } catch {}
const asstPrefs = () => { try { localStorage.setItem('hotelbuero-assistent', JSON.stringify({ sound: Asst.sound, alerts: Asst.alerts })); } catch {} };
const asstName = () => S.setup.assistent || 'Assistent';
const may = page => navFor().includes(page);
const plural = (n, one, many) => n === 0 ? 'keine ' + many.replace(/^(offene|fällige) /, '$1n ') : n === 1 ? 'eine ' + one : n + ' ' + many;
const pluralN = (n, one, many) => n === 0 ? 'kein ' + one : n === 1 ? 'ein ' + one : n + ' ' + many;
const listDe = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' und ' + a.at(-1);
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const NUMS = { null: 0, ein: 1, eins: 1, eine: 1, einer: 1, zwei: 2, zwo: 2, drei: 3, vier: 4, 'fünf': 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, 'zwölf': 12, dreizehn: 13, vierzehn: 14, 'fünfzehn': 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19, zwanzig: 20, 'dreißig': 30 };
const NUMRE = Object.keys(NUMS).sort((a, b) => b.length - a.length).join('|');

// ---------- Sprache verstehen
function cleanCmd(raw) {
  let t = ' ' + raw.replace(/[„“"!?]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const name = asstName().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  t = t.replace(new RegExp(`^ (?:(?:hey|hallo|hi|okay|ok) )?${name},? `, 'i'), ' ').replace(/^ (?:hey|okay|ok),? /i, ' ').replace(/ bitte(?= )/gi, '').replace(/[.,]+ $/, ' ');
  t = t.replace(/\bzimmer-?nummer\b/gi, 'Zimmer').replace(/[\s,.]+(?:und )?(?:notier|merk|schreib|trag|vermerk|informier|benachrichtig)\w*(?: dir)? (?:das|es|die|den|alle|bitte)\b.*$/i, ' ').replace(/[\s,.]+(?:und )?sage? .{0,40}\bbescheid\b.*$/i, ' ');
  return t.replace(new RegExp(`(zimmer|nummer) (${NUMRE})(?= |,|:)`, 'gi'), (_, z, n) => z + ' ' + NUMS[n.toLowerCase()]).trim();
}
function findRoom(t) {
  const m = /\bzimmer(?: nummer)? ([\wäöüß-]+)/i.exec(t); if (!m) return { asked: false };
  const no = m[1].toLowerCase(), room = S.rooms.find(r => r.no.toLowerCase() === no);
  return { asked: room ? true : /\d/.test(no), room, no: m[1], phrase: (/(?:in|im|bei|auf|von|für) $/i.exec(t.slice(0, m.index)) || [''])[0] + m[0] };
}
const WD = ['sonntag', 'montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag'];
const DAYRE = /(?<![\wäöüß])(übermorgen|heute|morgen|sonntag|montag|dienstag|mittwoch|donnerstag|freitag|samstag|(\d{1,2})\.\s?(\d{1,2})\.?(\d{4})?)(?![\wäöüß])/gi;
function dayOf(word, m) {
  const w = word.toLowerCase(), t = ymd();
  if (w === 'heute') return t; if (w === 'morgen') return plusDays(t, 1); if (w === 'übermorgen') return plusDays(t, 2);
  if (WD.includes(w)) return plusDays(t, ((WD.indexOf(w) - new Date(t + 'T12:00').getDay() + 7) % 7) || 7);
  const y = m[4] || t.slice(0, 4), d = `${y}-${String(m[3]).padStart(2, '0')}-${String(m[2]).padStart(2, '0')}`;
  if (isNaN(new Date(d + 'T12:00')) || ymd(new Date(d + 'T12:00')) !== d) return null;
  return !m[4] && d < t ? String(+y + 1) + d.slice(4) : d;
}
const daysIn = t => [...t.replace(/guten morgen/gi, '').matchAll(DAYRE)].map(m => dayOf(m[1], m)).filter(Boolean);
function timeIn(t) {
  let m = new RegExp(`\\bin (\\d+|${NUMRE}|einer halben) (minuten?|stunden?)`, 'i').exec(t);
  if (m) { const n = /halben/i.test(m[1]) ? .5 : isNaN(m[1]) ? NUMS[m[1].toLowerCase()] : +m[1]; return { rel: n * (/^min/i.test(m[2]) ? 1 : 60), phrase: m[0] }; }
  m = new RegExp(`\\b(?:um |bis |gegen |ab )?(halb|viertel nach|viertel vor|dreiviertel) (\\d{1,2}|${NUMRE})(?: uhr)?(?![\\wäöüß])`, 'i').exec(t);
  if (m) { const w = m[1].toLowerCase(); let h = isNaN(m[2]) ? NUMS[m[2].toLowerCase()] : +m[2]; if (h < 8) h += 12; if (w !== 'viertel nach') h -= 1; const min = { halb: 30, 'viertel nach': 15, 'viertel vor': 45, dreiviertel: 45 }[w]; return h > 23 ? null : { hm: String(h).padStart(2, '0') + ':' + min, phrase: m[0] }; }
  m = new RegExp(`\\b(?:um |bis |gegen |ab )?(\\d{1,2}|${NUMRE})(?::(\\d{2}))? ?uhr(?: (\\d{1,2}|${NUMRE})(?![\\wäöüß]))?`, 'i').exec(t) || /\b(?:um |bis |gegen |ab )?(\d{1,2}):(\d{2})\b/i.exec(t) || new RegExp(`\\bum (\\d{1,2}|${NUMRE})(?![\\wäöüß])()()`, 'i').exec(t);
  if (!m) return null;
  const n = x => !x ? 0 : isNaN(x) ? NUMS[x.toLowerCase()] : +x; let h = n(m[1]); if (h > 0 && h < 7 && !/\d:\d/.test(m[0]) && !/morgens|\bfrüh\b|nachts/i.test(t)) h += 12; // „um 5“ meint tagsüber 17 Uhr
  const min = n(m[2] || m[3]);
  return h > 23 || min > 59 ? null : { hm: String(h).padStart(2, '0') + ':' + String(min).padStart(2, '0'), phrase: m[0] };
}
const dayName = d => d === ymd() ? 'heute' : d === plusDays(ymd(), 1) ? 'morgen' : 'am ' + new Date(d + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
const teamIn = t => /housekeeping|reinigung|zimmermädchen|putz|handt[uü]ch|bettw|staubsaug/i.test(t) ? 'Housekeeping' : /wartung|technik|hausmeister|reparier/i.test(t) ? 'Wartung' : /küche|koch/i.test(t) ? 'Küche' : /frühstück/i.test(t) ? 'Frühstück' : /\bservice\b|kellner|restaurant/i.test(t) ? 'Service' : /rezeption|empfang/i.test(t) ? 'Rezeption' : null;
const STATUSW = [['blocked', /gesperrt|sperren|\bsperr/i], ['inspect', /kontroll|gereinigt|geputzt|fertig/i], ['cleaning', /in reinigung|in arbeit|wird (?:gerade )?(?:gereinigt|geputzt)/i], ['dirty', /schmutzig|dreckig|zu reinigen|nicht sauber|muss (?:noch )?(?:gereinigt|geputzt) werden|(?:reinigen|putzen)$/i], ['departure', /abreise/i], ['occupied', /belegt/i], ['clean', /sauber|\bfrei\b|freigeben|bezugsfertig/i]];
function statusIn(t) { for (const k of ['cleaning', 'dirty']) if (STATUSW.find(x => x[0] === k)[1].test(t)) return k; return STATUSW.find(([, re]) => re.test(t))?.[0] || null; }
const PAGES = { clock: /stempel|zeiterfassung/i, roster: /dienstplan|schichten/i, closing: /tagesabschluss|kassenabschluss/i, resto: /reservierung|tische/i, orders: /bestellung/i, menu: /speisekarte/i, ueb: /übernahme/i, geld: /bleibt übrig|gewinn/i, rechte: /\bpin\b|rechte der|berechtigung/i, akte: /personalmappe|personalakte/i, lohn: /lohnkosten|personalkosten|lohnrechner|lohn ?kalkulator/i, recht: /mindestlohn|minijob|gesetz|recht aktuell|rechtlich|vorschrift/i, haccp: /haccp|temperatur/i, plan: /vorschau|personalplanung/i, zettel: /stundenzettel|stundenliste|lohnbüro/i, woche: /wochenbericht/i, verkauf: /rezept|verkauft|bestellvorschlag/i, belege: /rechnung/i, betrieb: /sicherung|backup|ausfall/i, reinigung: /reinigungsplan|putzplan/i, einarb: /einarbeit|einweis|neue leute/i, mhd: /haltbar|\bmhd\b|weggeworfen|verlustliste/i, month: /monatsauswertung|monatsbericht|auswertung/i, checks: /prüftermin|prüfung|wartungsplan/i, regulars: /stammg[aä]st/i, import: /listen? einlesen|import/i, ready: /startklar|systemcheck/i, links: /verbindung/i, scanner: /scanner/i, schulung: /schulung|unterweisung/i, kegel: /kegel/i, belegung: /belegung/i, push: /nachrichten einstellen|push/i, sheet: /notfallblatt/i, stock: /lager|bestand/i, parties: /feiern/i, wishes: /wünsche/i, channels: /portal|booking|kanäle/i, team: /mitarbeiter/i, overview: /übersicht|startseite/i, day_: /tagesliste|anreise|abreise/i, rooms: /zimmer/i, tasks: /aufgaben/i, inbox: /postfach|anfragen|nachrichten/i, handover: /übergabe/i, service: /wartung|mängel/i, complaints: /beschwerden/i, lost: /fundsachen/i, routines: /routinen/i, reports: /berichte?/i, knowledge: /wissen/i, setup: /einrichtung/i, settings: /einstellungen/i };
const words = s => s.toLowerCase().replace(/[^\wäöüß ]/g, ' ').split(' ').filter(w => w.length > 2 && !/^(die|der|das|den|dem|und|ist|sind|für|von|vom|zum|zur|mit|aufgabe|erledigt|fertig|herr|frau|familie|was|wie|steht|über|hat|haben|wird)$/.test(w));
function findStay(t, list) {
  const r = findRoom(t); if (r.room) return list.filter(s => s.room === r.room.no); if (r.asked) return [];
  const w = words(t); return list.filter(s => words(s.guest).some(n => w.includes(n)));
}

// ---------- Lage und nächste Schritte
function myExceptions() { return exceptionsList().filter(e => may(e.go) && (S.role === 'owner' || buero() || e.go !== 'tasks' || e.text.startsWith(S.staffTeam))); }
function nextSteps() {
  const out = [], today = ymd();
  if (may('rooms')) allStays().filter(s => s.from === today && s.status === 'erwartet' && s.room).sort((a, b) => String(parseInt(a.eta) || 99).padStart(2, '0').localeCompare(String(parseInt(b.eta) || 99).padStart(2, '0'))).forEach(s => {
    const r = S.rooms.find(x => x.no === s.room); if (!r || r.status === 'clean') return;
    const eta = s.eta ? `, Ankunft ${s.eta}` : '';
    if (r.status === 'inspect') out.push({ text: `Zimmer ${r.no} kontrollieren, dort ist heute Anreise${eta}.`, label: 'Ist sauber', cmd: `Zimmer ${r.no} ist sauber` });
    else if (['dirty', 'departure', 'cleaning'].includes(r.status)) { const t = S.tasks.find(x => isOpen(x) && x.team === 'Housekeeping' && x.room === r.no); out.push({ text: `Zimmer ${r.no} zuerst reinigen, dort ist heute Anreise${eta}.`, ...(t && t.priority !== 'Dringend' ? { label: 'Vorziehen', cmd: `Zimmer ${r.no} vorziehen` } : { label: 'Zimmer', page: 'rooms' }) }); }
    else out.push({ text: `Zimmer ${r.no} ist ${tr('st_' + r.status).toLowerCase()}, dort ist heute aber Anreise${eta}.`, label: 'Tagesliste', page: 'day_' });
  });
  if (may('day_') && may('inbox')) { const n = allStays().filter(s => s.from === today && s.status === 'erwartet' && !s.room).length; if (n) out.push({ text: `${n === 1 ? 'Einer Anreise' : n + ' Anreisen'} heute noch ein Zimmer zuteilen.`, label: 'Tagesliste', page: 'day_' }); }
  visibleTasks().filter(t => isOpen(t) && (isOverdue(t) || t.priority === 'Dringend' || t.status === 'eskaliert')).slice(0, 3).forEach(t => out.push({ text: `${t.title}${t.room && !t.title.includes('Zimmer') ? ', Zimmer ' + t.room : ''} (${isOverdue(t) ? 'überfällig' : 'dringend'}).`, label: 'Aufgaben', page: 'tasks' }));
  if (may('complaints')) { const n = S.complaints.filter(c => c.status !== 'gelöst').length; if (n) out.push({ text: `${cap(plural(n, 'Beschwerde', 'Beschwerden'))} klären.`, label: 'Beschwerden', page: 'complaints' }); }
  if (may('inbox')) { const n = S.inbox.filter(m => m.status === 'Eingegangen').length; if (n) out.push({ text: `${cap(plural(n, 'Gästeanfrage', 'Gästeanfragen'))} beantworten.`, label: 'Postfach', page: 'inbox' }); }
  if (may('orders') && newOrders().length) out.unshift({ text: `${newOrders().length === 1 ? 'Eine neue Bestellung' : newOrders().length + ' neue Bestellungen'} annehmen.`, label: 'Bestellungen', page: 'orders' });
  if (may('wishes')) { const n = S.wishes.filter(w => w.status === 'open').length; if (n) out.push({ text: `${n === 1 ? 'Einen Gästewunsch' : n + ' Gästewünsche'} erfüllen.`, label: 'Wünsche', page: 'wishes' }); }
  if (may('resto') && mayBook()) { const n = S.resv.filter(r => r.status === 'angefragt' && r.date >= today).length; if (n) out.push({ text: `${n === 1 ? 'Eine Tischreservierung' : n + ' Tischreservierungen'} bestätigen.`, label: 'Restaurant', page: 'resto' }); }
  if (pendingHandovers().length) out.push({ text: 'Offene Schichtübergabe annehmen.', label: 'Übergabe', page: 'handover' });
  return out.slice(0, 6);
}
function greeting() { const h = new Date().getHours(), fn = isCloud() ? (Cloud.profile?.full_name || '').trim() : '', n = fn.includes('@') ? '' : fn.split(' ')[0]; return (h < 11 ? 'Guten Morgen' : h < 18 ? 'Guten Tag' : 'Guten Abend') + (n ? ' ' + n : '') + '.'; }
function briefing() {
  const t = ymd(), out = [greeting()], open = visibleTasks().filter(isOpen);
  if (may('day_') && may('inbox')) {
    const all = allStays(), a = all.filter(s => s.from === t), d = all.filter(s => s.to === t);
    out.push(`Heute ${a.length === 1 ? 'gibt es eine Anreise' : 'gibt es ' + plural(a.length, 'Anreise', 'Anreisen')} und ${plural(d.length, 'Abreise', 'Abreisen')}.`);
  }
  if (may('day_')) out.push(`Zum Frühstück morgen: ${breakfastOn(plusDays(t, 1)) === 1 ? 'eine Person' : breakfastOn(plusDays(t, 1)) + ' Personen'}.`);
  if (may('resto')) { const l = S.resv.filter(r => r.date === t && liveResv(r)); if (l.length) out.push(`Im Restaurant ${l.length === 1 ? 'ist heute noch eine Reservierung' : `sind heute noch ${l.length} Reservierungen`} mit ${l.reduce((n, r) => n + r.persons, 0)} Gästen offen.`); }
  if (may('rooms') && S.rooms.length) { const c = k => S.rooms.filter(r => k.includes(r.status)).length; out.push(`${cap(pluralN(c(['clean']), 'Zimmer', 'Zimmer'))} ${c(['clean']) <= 1 ? 'ist' : 'sind'} sauber und frei, ${c(['dirty', 'departure', 'cleaning', 'inspect'])} noch zu machen${c(['blocked']) ? `, ${c(['blocked'])} gesperrt` : ''}.`); }
  out.push(`${cap(plural(open.length, 'offene Aufgabe', 'offene Aufgaben'))}${open.some(isOverdue) ? `, davon ${open.filter(isOverdue).length} überfällig` : ''}.`);
  const n = nextSteps(); out.push(n.length ? 'Als Erstes: ' + n[0].text : 'Es liegt nichts Dringendes an.');
  return out.join(' ');
}

// ---------- Befehle ausführen. Antwort: { say, show?, ask?, undo?, buttons? }  (say ohne Gastnamen, show darf sie zeigen)
const no = say => ({ say });
function ask(say, yes, show) { return { say, show, ask: yes }; }
function newTask(x) {
  const t = { id: uid('T'), title: cap(x.title).slice(0, 100), desc: x.desc || '', team: x.team, priority: x.urgent ? 'Dringend' : 'Normal', status: 'offen', room: x.room || '', due: x.due || '', created: nowIso() };
  S.tasks.unshift(t); persist('task', t); addAudit(`${tr('taskAdded')}: ${t.title} (${t.team})`); render(); return t;
}
const undoTask = t => () => { const x = S.tasks.find(y => y.id === t.id); if (!x) return; if (isAdmin()) { S.tasks = S.tasks.filter(y => y !== x); persistDelete('task', x.id); addAudit(`${x.title} · ${tr('del')}`); render(); } else setTask(x.id, 'erledigt'); };
function dueFrom(t, fallback) {
  const tm = timeIn(t), days = daysIn(t);
  if (tm?.rel) return new Date(Date.now() + tm.rel * 60000);
  if (!tm && !days.length) return fallback || null;
  let d = days[0] || ymd(); const at = new Date(d + 'T' + (tm?.hm || '18:00'));
  if (!days.length && at < new Date()) at.setDate(at.getDate() + 1);
  return at;
}
const stripWhen = t => { const tm = timeIn(t); return (tm ? t.replace(tm.phrase, ' ') : t).replace(new RegExp('(?:\\b(?:am|bis|für|von) )?' + DAYRE.source, 'gi'), ' ').replace(/\b(dringend|sofort|eilig|früh|morgens)\b/gi, ' ').replace(/\s+/g, ' ').trim(); };
const tidy = s => s.replace(/^[\s:,.–-]+|[\s:,.–-]+$/g, '').replace(/^(?:an|dass|daran,? dass|bitte|in|im|ist|hat|wegen|für|:)\s+/i, '').replace(/\s+(?:in|im|ist|bis|um|am)$/i, '').replace(/\s+/g, ' ').trim();
const whenDe = d => dayName(ymd(d)) + ' um ' + d.toLocaleTimeString('de-DE', { hour: 'numeric', minute: '2-digit' }) + ' Uhr';

function runCmd(raw) {
  const t = cleanCmd(raw), low = t.toLowerCase(), R = findRoom(t), question = /\?\s*$/.test(raw) || /^(wie|was|welche|wer|wo\b|wann|ist|sind|gibt|haben|hat|zeig|status|sag|liste|nenn|in welchem|kommt|kommen)/i.test(t);
  if (!t) return no('Ich habe nichts verstanden.');
  if (Asst.confirm) {
    const c = Asst.confirm; Asst.confirm = null;
    if (/^(ja|jawohl|jo|genau|mach|okay|ok|richtig|gerne)\b/i.test(low) || /^(ja|ok|okay)$/i.test(raw.trim())) return c();
    if (/^(nö$|nein|stopp?|abbrechen|nicht|falsch)\b/i.test(low)) return no('In Ordnung, ich mache nichts.');
  }
  if (isCloud()) {
    const k = /^(.+?) (?:ist|hat sich|meldet sich)\b.*\bkrank\b/i.exec(t); if (k && !R.room) { if (/^ich$/i.test(k[1])) { showSick(); } else showSick(k[1].replace(/^(der|die|frau|herr) /i, '')); return no('Ich habe die Krankmeldung geöffnet. Bitte prüfen und speichern.'); }
    if (/^(krankmeldung|ich bin krank)/i.test(t)) { showSick(); return no('Ich habe die Krankmeldung geöffnet. Bitte prüfen und speichern.'); }
    if (/(wer (reinigt|putzt|macht welche zimmer)|wie (sind|ist).*(zimmer|reinigung).*verteilt)/i.test(t)) return crewSay();
  }
  if (/^(ja|nein|ok|okay)$/i.test(raw.trim())) return no('Gerade ist nichts offen, das ich bestätigen müsste.');
  if (/^(stopp?|ruhe|leise|still)$/i.test(low)) { window.speechSynthesis?.cancel(); return { say: '', show: 'In Ordnung.' }; }
  if (/rückgängig|nimm das zurück/i.test(low)) { if (!Asst.undo) return no('Es gibt nichts, was ich rückgängig machen kann.'); const u = Asst.undo; Asst.undo = null; u(); return no('Erledigt, ich habe es zurückgenommen.'); }
  if (/^(danke|vielen dank|super|perfekt|gut gemacht)\b/i.test(low)) return no('Gern.');
  if (/^(hilfe|befehle)$|was kannst du|wie funktionierst du/i.test(low)) return { say: 'Du kannst mich nach der Lage fragen, Zimmer melden, Aufgaben verteilen, Mängel aufnehmen und dich erinnern lassen.', show: helpText() };
  if (R.asked && !R.room && !question) return no(`Zimmer ${R.no} gibt es in ${S.property} nicht. ${S.rooms.length && S.rooms.length <= 12 ? 'Es gibt: ' + S.rooms.map(r => r.no).join(', ') + '.' : 'Bitte sag mir die Nummer noch einmal.'}`);

  // --- anlegen
  let m;
  if ((m = /^erinner(?:e|n)?\b(?: mich)?(?: daran)?(.*)$/i.exec(t))) {
    const due = /\bum\b/i.test(m[1]) && !timeIn(m[1]) ? null : dueFrom(m[1]), title = tidy(stripWhen(m[1]).replace(/^\W*an (?:die|den|das|der|dem) /i, '')); if (!title) return no('Woran soll ich erinnern?'); if (!due) return no('Wann soll ich dich erinnern? Sag zum Beispiel: Erinnere mich um 15 Uhr an die Lieferung.');
    const x = newTask({ title, desc: 'Erinnerung', team: wTeam(), due: due.toISOString(), room: R.room?.no });
    return { say: `Ich erinnere dich ${whenDe(due)}: ${x.title}.`, undo: undoTask(x) };
  }
  if ((m = /^(?:(?:erstelle?|lege?|neue|mach|anlegen) )?(?:eine )?(?:neue )?aufgabe\b(?! .*\b(?:erledigt|fertig|abhaken)\b)(.*)$/i.exec(t))) {
    const urgent = /dringend|sofort|eilig/i.test(m[1]), due = dueFrom(m[1]), team = (/\b(?:für|an) (?:die |das |den |team )?(housekeeping|wartung|technik|hausmeister|rezeption|empfang|küche|frühstück|service|restaurant|reinigung)/i.exec(m[1]) || [])[1];
    const title = tidy(tidy(stripWhen(m[1].replace(/\b(?:für|an) (?:die |das |den |team )?(?:housekeeping|wartung|technik|hausmeister|rezeption|empfang|küche|frühstück|service|restaurant|reinigung)\b/i, ' ').replace(/^ ?an\b/i, ' '))));
    if (!title) return no('Was soll gemacht werden? Sag zum Beispiel: Aufgabe für Housekeeping, Handtücher in Zimmer 4.');
    const x = newTask({ title, team: teamIn(team || '') || teamIn(title) || wTeam(), room: R.room?.no, due: due?.toISOString(), urgent });
    return { say: `Aufgabe für ${x.team} angelegt: ${x.title}${due ? ', fällig ' + whenDe(due) : ''}${urgent ? ', dringend' : ''}.`, undo: undoTask(x) };
  }
  if ((m = /^(?:schreib(?:e)? )?(?:in die )?übergabe[: ,]+(.+)$/i.exec(t)) && !question) { go('handover'); const el = document.querySelector('#content section.s4 [name=notes]'); if (el) { el.value = cap(m[1]); formTouched = true; } return no('Ich habe es in die Übergabe geschrieben. Bitte mit deinem Namen abschließen.'); }
  if (!question && may('complaints') && (m = /^(?:neue )?beschwerde\b(.+)$/i.exec(t) || /beschwert sich,?(?: über| wegen)?(.+)$/i.exec(t))) {
    const text = tidy(R.phrase ? m[1].replace(R.phrase, ' ') : m[1]); if (!text) return no('Worum geht es bei der Beschwerde?');
    const kind = /laut|lärm|musik/i.test(text) ? 'Lärm' : /schmutz|dreck|sauber|haar/i.test(text) ? 'Sauberkeit' : /essen|frühstück|kalt.*suppe|trinken/i.test(text) ? 'Essen & Trinken' : /rechnung|preis/i.test(text) ? 'Rechnung' : /heizung|tv|fernseh|wlan|dusche|licht/i.test(text) ? 'Technik' : 'Sonstiges';
    const c = { id: uid('BE'), kind, room: R.room?.no || '', guest: '', text: cap(text), due: plusDays(ymd(), 1), status: 'offen', solution: '', created: nowIso(), doneAt: null };
    S.complaints.unshift(c); persist('complaint', c); addAudit(`Beschwerde erfasst (${kind})`); render(); return { say: `Beschwerde aufgenommen${c.room ? ' für Zimmer ' + c.room : ''}, Art ${kind}, zu klären bis morgen.`, buttons: [['Ansehen', 'öffne Beschwerden']] };
  }
  if (!question && may('lost') && ((m = /^(?:neue )?fundsache\b(.+)$/i.exec(t)) || (m = /^(?:ich habe |wir haben |es wurde )?(.+?)(?: wurde)? gefunden$/i.exec(t)))) {
    let text = m[1], place = ''; const p = /\b(?:in|im|auf|an|am|unter|bei)\b(?: (?:der|dem|den))? .+$/i.exec(text); if (p) { place = cap(p[0].replace(/^(?:in|im|auf|an|am|unter|bei)(?: (?:der|dem|den))? /i, '')); text = text.replace(p[0], ''); }
    const x = { id: uid('FU'), text: cap(tidy(text)), place, note: '', status: 'found', created: nowIso() }; if (!x.text) return no('Was wurde gefunden?');
    S.lost.unshift(x); persist('lost', x); addAudit(`Fundsache eingetragen: ${x.text}`); render(); return { say: `Fundsache eingetragen: ${x.text}${place ? ', ' + place : ''}.`, buttons: [['Ansehen', 'öffne Fundsachen']] };
  }
  if (!question && may('service') && (/^(?:neuer )?mangel\b/i.test(t) || /kaputt|defekt|tropft|undicht|verstopft|(?:geht|funktioniert|läuft|spült) nicht|klemmt|leckt/i.test(t))) {
    let title = cap(tidy(tidy((R.phrase ? t.replace(R.phrase, ' ') : t).replace(/^(?:neuer )?mangel\b/i, '').replace(/^\s*(?:in|im|bei)\b(?=\s{2})/i, '')).replace(/\bist (?=kaputt|defekt|undicht|verstopft)/i, '')).replace(/^(?:ist |sind |hat )?(?:die|der|das|den) /i, ''));
    title = title.replace(/^(Tropft|Klemmt|Leckt) (?:die|der|das) (.+)$/i, (_, v, n) => n + ' ' + v.toLowerCase());
    if (!title) return no('Was ist kaputt?');
    const x = { id: uid('MT'), title: title.slice(0, 100), room: R.room?.no || '', desc: '', status: 'open', photos: [], created: nowIso(), doneAt: null };
    S.tickets.unshift(x); persist('ticket', x); addAudit(`Mangel gemeldet: ${x.room ? 'Zimmer ' + x.room + ' · ' : ''}${x.title}`); render();
    const tell2 = /informier|benachrichtig|\bbescheid\b/i.test(raw); if (tell2) newTask({ title: `${x.room ? 'Zimmer ' + x.room + ': ' : ''}${x.title}`.slice(0, 150), team: 'Wartung', room: x.room, urgent: /dringend|sofort|notfall/i.test(raw) });
    return { say: `Mangel gemeldet${x.room ? ' für Zimmer ' + x.room : ''}: ${x.title}.${tell2 ? ' Die Wartung hat dazu eine Aufgabe bekommen.' : ''}`, buttons: x.room && R.room.status !== 'occupied' ? [['Zimmer sperren', `Zimmer ${x.room} sperren`]] : [], undo: () => setTicketQuiet(x.id) };
  }
  if (!question && may('resto') && mayBook() && /\btisch\b/i.test(t) && /^(?:reserviere?|buche?|trage?|neue[rn]?|tisch|einen tisch)/i.test(t)) {
    const day = daysIn(t)[0] || ymd(), tm = timeIn(t), pm = new RegExp(`(\\d+|${NUMRE})(?= (?:personen|person|gäste|leute))|für (\\d+|${NUMRE})\\b`, 'i').exec(t), n = pm && (pm[1] || pm[2]), nm = /(?:auf|name|für) (?:den namen )?((?:[Hh]errn?|[Ff]rau|[Ff]amilie) )?([A-ZÄÖÜ][\wäöüß-]+)/.exec(t.replace(/für (?:\d+|[a-zäöü]+) (?:personen|person|gäste|leute)/i, ' ')), off = Math.round((new Date(day) - new Date(ymd())) / 864e5);
    restoDay = off >= 0 && off < 7 ? off : 0; go('resto'); showResv(null, { guest: nm ? cap((nm[1] || '').replace(/herrn/i, 'Herr')) + nm[2] : '', persons: n ? (isNaN(n) ? NUMS[n.toLowerCase()] : +n) || 2 : 2, date: day, time: tm?.hm ? (+tm.hm.slice(0, 2) < 11 && !/morgens|\bfrüh|brunch/i.test(t) ? String(+tm.hm.slice(0, 2) + 12) + tm.hm.slice(2) : tm.hm) : '18:00' }); formTouched = true;
    return no('Ich habe die Reservierung vorbereitet. Bitte kurz prüfen und speichern.');
  }
  if (!question && may('day_') && may('inbox') && /^(?:trage?|reserviere?|buche?|neue anreise|neuer aufenthalt|neuer gast)\b/i.test(t)) {
    const days = daysIn(t), pm = new RegExp(`(\\d+|${NUMRE}) (?:personen|person|gäste|leute)`, 'i').exec(t), from = days[0] || ymd(), to = days.find(d => d > from) || plusDays(from, 1);
    let name = stripWhen(t).replace(/^(?:trage?|reserviere?|buche?|neue anreise|neuer aufenthalt|neuer gast)\b/i, '').replace(R.phrase || '\u0000', ' ').replace(pm?.[0] || '\u0000', ' ').replace(/\b(?:ein|eintragen|für|in|von|vom|bis|zum|ab|mit|ohne|frühstück|und)\b/gi, ' ').replace(/[,:.]/g, ' ').replace(/\s+/g, ' ').trim();
    dayOffset = Math.max(0, Math.min(6, Math.round((new Date(from) - new Date(ymd())) / 864e5))); go('day_');
    showStayForm(null, { guest: name.replace(/(^| )[a-zäöü]/g, x => x.toUpperCase()), room: R.room?.no || '', persons: pm ? (isNaN(pm[1]) ? NUMS[pm[1].toLowerCase()] : +pm[1]) || 1 : 2, from, to, eta: '', bf: !/ohne frühstück/i.test(t), contact: '', note: '' }); formTouched = true;
    return no('Ich habe das Formular ausgefüllt. Bitte kurz prüfen und speichern.');
  }

  // --- An- und Abreise
  if (!question && may('day_') && may('inbox') && /angekommen|eingecheckt|checkt ein|einchecken|check-?in|\bist da$|\bsind da$/i.test(t)) {
    const l = findStay(t, S.stays.filter(s => s.status === 'erwartet' && s.from <= ymd())); if (l.length !== 1) return stayMiss(t, l, 'erwartete Anreise');
    const s = l[0]; if (!s.room) { go('day_'); showStayForm(s.id); return no('Dieser Anreise fehlt noch ein Zimmer. Bitte zuerst eintragen.'); }
    const r = S.rooms.find(x => x.no === s.room), dirty = r && r.status !== 'clean';
    return ask(`${dirty ? `Achtung, Zimmer ${s.room} ist ${tr('st_' + r.status).toLowerCase()}. ` : ''}Soll ich Zimmer ${s.room} einchecken?`, () => { const o = r?.status; s.status = 'da'; persist('stay', s); if (r) setRoom(r.no, 'occupied'); else render(); return { say: `Zimmer ${s.room} ist eingecheckt.`, undo: () => { const y = S.stays.find(x => x.id === s.id); if (y) { y.status = 'erwartet'; persist('stay', y); } if (o) setRoom(s.room, o); } }; }, `${dirty ? `Achtung, Zimmer ${s.room} ist ${tr('st_' + r.status).toLowerCase()}. ` : ''}${s.guest} in Zimmer ${s.room} einchecken?`);
  }
  if (!question && may('day_') && may('inbox') && /abgereist|ausgecheckt|checkt aus|auschecken|check-?out|\bist weg$|\bsind weg$/i.test(t)) {
    const l = findStay(t, S.stays.filter(s => s.status === 'da')); if (l.length !== 1) return stayMiss(t, l, 'Gast im Haus');
    const s = l[0]; return ask(`Soll ich Zimmer ${s.room || 'ohne Nummer'} auschecken und zur Reinigung geben?`, () => { stayDepart(s.id); return { say: `Zimmer ${s.room} ist ausgecheckt. Die Reinigung weiß Bescheid.`, undo: () => { const y = S.stays.find(x => x.id === s.id); if (y) { y.status = 'da'; persist('stay', y); } if (s.room) { S.tasks.filter(k => isOpen(k) && k.team === 'Housekeeping' && k.room === s.room).forEach(k => { k.status = 'erledigt'; k.doneAt = nowIso(); persist('task', k); }); setRoom(s.room, 'occupied'); } } }; }, `${s.guest} aus Zimmer ${s.room || '—'} auschecken und das Zimmer zur Reinigung geben?`);
  }

  // --- Zimmer
  if (R.room && /vorziehen|zuerst reinigen/i.test(t)) {
    const x = S.tasks.find(k => isOpen(k) && k.team === 'Housekeeping' && k.room === R.room.no); if (!x) return no(`Für Zimmer ${R.room.no} ist keine Reinigung offen.`);
    x.priority = 'Dringend'; persist('task', x); addAudit(`${x.title} → ${tr('critical')}`); render(); return { say: `Zimmer ${R.room.no} steht bei der Reinigung jetzt ganz oben.`, undo: () => { const y = S.tasks.find(k => k.id === x.id); if (y) { y.priority = 'Normal'; persist('task', y); render(); } } };
  }
  if (R.room && may('rooms') && !question && !/aufgabe/i.test(t)) {
    let st = statusIn(t.replace(R.phrase, ' ').trim());
    if (/nicht mehr gesperrt|entsperr/i.test(t)) st = 'dirty';
    else if (st && st !== 'dirty' && /\b(?:nicht|kein|noch nicht)\b/i.test(t)) return { say: `Was soll ich für Zimmer ${R.room.no} melden?`, buttons: [['Zu reinigen', `Zimmer ${R.room.no} ist schmutzig`], ['In Reinigung', `Zimmer ${R.room.no} ist in Reinigung`], ['Sauber', `Zimmer ${R.room.no} ist sauber`]] };
    if (st) { const r = R.room, old = r.status; if (old === st) return no(`Zimmer ${r.no} steht schon auf ${tr('st_' + st)}.`); setRoom(r.no, st); return { say: `Zimmer ${r.no} ist jetzt ${({ clean: 'sauber und frei', inspect: 'zur Kontrolle gemeldet', dirty: 'zum Reinigen gemeldet', cleaning: 'in Reinigung', occupied: 'belegt', departure: 'als Abreise eingeplant', blocked: 'gesperrt' })[st]}.`, undo: () => setRoom(r.no, old) }; }
  }
  // --- Aufgabe erledigt
  if (!question && /erledigt|fertig|abhaken/i.test(t)) {
    const w = words(t), score = x => words(x.title + ' ' + x.room).filter(k => w.some(y => y === k || (k.length > 4 && y.startsWith(k.slice(0, 5))))).length, l = visibleTasks().filter(isOpen).map(x => [x, score(x)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]), best = l.filter(x => x[1] === l[0][1]);
    if (!l.length) return { say: 'Dazu finde ich keine offene Aufgabe.', buttons: [['Aufgaben', 'öffne Aufgaben']] };
    if (best.length > 1) return { say: 'Das passt auf mehrere Aufgaben. Welche meinst du?', buttons: best.slice(0, 4).map(([x]) => [x.title, null, () => finishTask(x)]) };
    return ask(`Soll ich „${best[0][0].title}“ als erledigt abhaken?`, () => finishTask(best[0][0]));
  }

  // --- Fragen
  const day = daysIn(t)[0] || ymd();
  if ((m = /^(?:öffne|starte?)\b(.+)$/i.exec(t)) && !R.room) { const a = findApp(m[1]), pg = Object.keys(PAGES).find(k => PAGES[k].test(m[1])); if (a && !(pg && may(pg) && a.group !== 'Programme')) { openApp(a.id); return no(`Ich öffne ${a.name}.`); } if (/programme/i.test(m[1])) { go('apps'); return no('Programme ist offen.'); } }
  if ((m = /^(?:öffne|geh(?:e)? zu|zeig(?:e)?(?: mir)?)\b(.*)$/i.exec(t)) && !R.room) { const p = Object.keys(PAGES).find(k => PAGES[k].test(m[1])); if (p && !/^zeig/i.test(t)) { if (!may(p)) return no(!isCloud() && CLOUDONLY.includes(p) ? 'Das geht erst nach der Anmeldung mit deinem Team-Konto.' : 'Dieser Bereich ist für deine Ansicht nicht freigegeben.'); if (p === 'day_') dayOffset = Math.max(0, Math.min(6, Math.round((new Date(day) - new Date(ymd())) / 864e5))); go(p); return no(`${tr(p)} ist offen.`); } }
  if (day !== ymd() && may('day_') && may('inbox') && /was (?:ist|steht|liegt|gibt|kommt)|\blage\b|überblick/i.test(low) && !/anreis|abreis|frühstück/i.test(low)) {
    if (day > plusDays(ymd(), 7)) return no('Einen Überblick kann ich dir für die nächsten 7 Tage geben.');
    const a = allStays().filter(s => s.from === day), d = allStays().filter(s => s.to === day), k = S.tasks.filter(x => isOpen(x) && x.due && ymd(new Date(x.due)) === day);
    return no(`${cap(dayName(day))}: ${plural(a.length, 'Anreise', 'Anreisen')}, ${plural(d.length, 'Abreise', 'Abreisen')}, ${breakfastOn(day)} Personen zum Frühstück und ${plural(k.length, 'fällige Aufgabe', 'fällige Aufgaben')}${k.length ? ': ' + k.slice(0, 3).map(x => x.title).join(', ') : ''}.`);
  }
  if (/\blage\b|briefing|tagesbericht|guten (morgen|tag|abend)|was gibt(?:'?s| es) neues|was steht .*an\b|wie läuft|überblick/i.test(low) || /^(moin|hallo|servus)$/i.test(low)) return { say: briefing(), steps: true };
  if (/zuerst|als nächstes|priorität|wichtig/i.test(low)) { const n = nextSteps(); return n.length ? { say: n.slice(0, 3).map((x, i) => ['Zuerst: ', 'Dann: ', 'Danach: '][i] + x.text).join(' '), steps: true } : no('Es liegt nichts Dringendes an.'); }
  if (/wie spät|uhrzeit/i.test(low)) return no('Es ist ' + new Date().toLocaleTimeString('de-DE', { hour: 'numeric', minute: '2-digit' }) + ' Uhr.');
  if (/frühstück/i.test(low) && may('day_') && !/wann|uhr/i.test(low)) { if (day < ymd() || day > plusDays(ymd(), 7)) return no('Die Frühstückszahl kenne ich nur für die nächsten 7 Tage.'); return no(`Zum Frühstück ${dayName(day)}: ${breakfastOn(day) === 1 ? 'eine Person' : breakfastOn(day) + ' Personen'}.`); }
  if (/reservierung|tisch/i.test(low) && may('resto')) { const l = S.resv.filter(r => r.date === day && liveResv(r)).sort((a, b) => a.time.localeCompare(b.time)); return { say: l.length ? `${cap(dayName(day))} ${l.length === 1 ? 'gibt es eine Reservierung' : `gibt es ${l.length} Reservierungen`} mit ${l.reduce((n, r) => n + r.persons, 0)} Gästen. Die erste um ${l[0].time} Uhr.` : `${cap(dayName(day))} gibt es keine offenen Reservierungen.`, show: l.length ? l.map(r => `• ${r.time} Uhr, ${r.persons} Pers., ${r.guest}${r.table ? ', Tisch ' + tableNo(r.table) : ''}`).join('\n') : undefined, buttons: [['Reservierungen', 'öffne Reservierungen']] }; }
  if (/bestellung/i.test(low) && may('orders')) { const l = S.orders.filter(o => o.status !== 'delivered' && !OLDORDER(o)); return no(l.length ? `${l.length} offene ${l.length === 1 ? 'Bestellung' : 'Bestellungen'}: ${l.slice(0, 5).map(ORDERKIND).join(', ')}.` : 'Es gibt keine offenen Bestellungen.'); }
  const guests = may('day_') && may('inbox');
  if (/anreise|abreise|wer kommt|wer reist|kommen (?:heute|morgen)/i.test(low) && guests) {
    if (day > plusDays(ymd(), 31)) return no('So weit reicht die Tagesliste nicht. Sie zeigt die nächsten 31 Tage.');
    const dep = /abreis|reist .*ab/i.test(low), l = allStays().filter(s => (dep ? s.to : s.from) === day), rooms = l.filter(s => s.room).map(s => s.room), open = l.filter(s => !s.room).length;
    return { say: `${cap(dayName(day))} ${l.length === 1 ? 'gibt es eine' : 'gibt es ' + (l.length || 'keine')} ${dep ? 'Abreise' : 'Anreise'}${l.length === 1 ? '' : 'n'}${rooms.length ? `, Zimmer ${listDe(rooms)}` : ''}${open ? `, ${open} ohne Zimmer` : ''}.`, show: l.length ? `${cap(dayName(day))}, ${dep ? 'Abreisen' : 'Anreisen'}:\n` + l.map(s => `• ${s.room ? 'Zimmer ' + s.room : 'ohne Zimmer'}: ${s.guest}, ${s.persons} Pers.${s.eta && !dep ? ', ' + s.eta : ''}`).join('\n') : undefined };
  }
  if (guests && /gäste .*(haus|heute)|wie viele gäste|belegung|auslastung/i.test(low)) { const l = allStays().filter(s => s.from <= ymd() && s.to > ymd() && s.status !== 'abgereist'), n = l.reduce((a, s) => a + s.persons, 0), rn = new Set(l.map(s => s.room).filter(Boolean)).size; return no(`Heute Nacht ${n === 1 ? 'ist ein Gast' : `sind ${n} Gäste`} eingeplant, in ${rn} von ${S.rooms.length} Zimmern.`); }
  if (guests && /welche[ms]? zimmer .*(?:wohnt|ist|hat|liegt|schläft) |wo (?:ist|wohnt)/i.test(low + ' ') && !/frei|sauber|schmutzig|gesperrt|belegt|reinig/i.test(low)) { const l = findStay(t, allStays().filter(s => s.status !== 'abgereist')); if (l.length) return { say: l.length === 1 ? (l[0].room ? `In Zimmer ${l[0].room}.` : 'Dort ist noch kein Zimmer eingetragen.') : 'Dazu gibt es mehrere Einträge.', show: l.map(s => `${s.guest}: ${s.room ? 'Zimmer ' + s.room : 'ohne Zimmer'}, ${dmy(s.from)} – ${dmy(s.to)}`).join('\n') }; }
  if (R.asked && !R.room) return no(`Zimmer ${R.no} kenne ich nicht.`);
  if (R.room) { const r = R.room, tk = S.tickets.filter(x => x.room === r.no && x.status !== 'resolved'), s = guests ? allStays().find(x => x.room === r.no && x.from <= ymd() && x.to >= ymd() && x.status !== 'abgereist') : null; return { say: `Zimmer ${r.no}: ${tr('st_' + r.status)}${r.note ? ', ' + r.note : ''}${tk.length ? `. Offener Mangel: ${tk.map(x => x.title).join(', ')}` : ''}.`, show: `Zimmer ${r.no}: ${tr('st_' + r.status)}${r.note ? '\nNotiz: ' + r.note : ''}${s ? `\nGast: ${s.guest}, bis ${dmy(s.to)}` : ''}${tk.length ? '\nMangel: ' + tk.map(x => x.title).join(', ') : ''}` }; }
  if (/zimmer/i.test(low) && may('rooms')) { const want = /frei|sauber|verfügbar/i.test(low) ? ['clean'] : /gesperrt/i.test(low) ? ['blocked'] : /belegt/i.test(low) ? ['occupied'] : /kontroll/i.test(low) ? ['inspect'] : ['dirty', 'departure', 'cleaning', 'inspect'], l = S.rooms.filter(r => want.includes(r.status)).map(r => r.no), nm = want[0] === 'clean' ? 'sauber und frei' : want[0] === 'blocked' ? 'gesperrt' : want[0] === 'occupied' ? 'belegt' : want[0] === 'inspect' ? 'zu kontrollieren' : 'noch zu machen'; return no(l.length ? `${cap(nm)}: Zimmer ${listDe(l)}.` : `Kein Zimmer ist ${nm}.`); }
  if (/überfällig/i.test(low)) { const l = visibleTasks().filter(isOverdue); return no(l.length ? 'Überfällig: ' + l.slice(0, 5).map(x => x.title).join(', ') + '.' : 'Nichts ist überfällig.'); }
  if (/aufgabe|zu tun|to-?do/i.test(low)) { const tm = teamIn(low), l = visibleTasks().filter(x => isOpen(x) && (!tm || x.team === tm)).sort((a, b) => isOverdue(b) - isOverdue(a) || (b.priority === 'Dringend') - (a.priority === 'Dringend')); return { say: `${cap(plural(l.length, 'offene Aufgabe', 'offene Aufgaben'))}${tm ? ' für ' + tm : ''}${l.length ? '. ' + l.slice(0, 3).map(x => x.title).join(', ') + (l.length > 3 ? ' und weitere' : '') : ''}.`, show: l.length ? l.slice(0, 10).map(x => `• ${x.title} (${x.team})${x.due ? ', fällig ' + fmt(x.due) : ''}`).join('\n') : undefined, buttons: [['Aufgaben', 'öffne Aufgaben']] }; }
  if (/mängel|mangel|wartung|defekt|kaputt/i.test(low) && may('service')) { const l = S.tickets.filter(x => x.status !== 'resolved'); return no(l.length ? `Offene Mängel: ${l.slice(0, 5).map(x => (x.room ? `Zimmer ${x.room} ` : '') + x.title).join(', ')}.` : 'Es gibt keine offenen Mängel.'); }
  if (/beschwerde/i.test(low) && may('complaints')) { const l = S.complaints.filter(x => x.status !== 'gelöst'); return no(l.length ? `${cap(plural(l.length, 'offene Beschwerde', 'offene Beschwerden'))}: ${l.slice(0, 4).map(x => x.kind + (x.room ? ' in Zimmer ' + x.room : '')).join(', ')}.` : 'Es gibt keine offenen Beschwerden.'); }
  if (/anfrage|nachricht|postfach|mail/i.test(low) && may('inbox')) { const l = S.inbox.filter(x => x.status !== 'Erledigt'); return { say: `${cap(plural(l.length, 'offene Gästeanfrage', 'offene Gästeanfragen'))}.`, show: l.length ? l.slice(0, 6).map(x => `• ${x.subject} (${x.guest || x.channel})`).join('\n') : undefined, buttons: l.length ? [['Postfach', 'öffne Postfach']] : [] }; }
  if (/fundsache|gefunden/i.test(low) && may('lost')) { const l = S.lost.filter(x => ['open', 'found'].includes(x.status)); return no(l.length ? `Offene Fundsachen: ${l.slice(0, 5).map(x => x.text).join(', ')}.` : 'Es gibt keine offenen Fundsachen.'); }
  if (/check-?in|check-?out|frühstück/i.test(low)) { const q = S.setup; return no(/out/i.test(low) ? `Check-out ist bis ${q.checkout} Uhr.` : /in/i.test(low) && /check/i.test(low) ? `Check-in ist ab ${q.checkin} Uhr.` : `Frühstück gibt es von ${q.breakfast.replace('–', ' bis ')} Uhr.`); }
  const ww = words(t), kn = wissen().map(w => [w, words(w.t).filter(x => ww.includes(x)).length * 3 + words(w.x).filter(x => ww.includes(x)).length]).sort((a, b) => b[1] - a[1])[0];
  if (kn?.[1] && question) return no(`${kn[0].t}: ${kn[0].x}`);
  return null;
}
function setTicketQuiet(id) { const t = S.tickets.find(x => x.id === id); if (!t) return; t.status = 'resolved'; t.doneAt = nowIso(); persist('ticket', t); addAudit(`${t.title} → zurückgenommen`); render(); }
function finishTask(x) { if (!S.tasks.some(t => t.id === x.id && isOpen(t))) return no('Die Aufgabe ist schon erledigt.'); setTask(x.id, 'erledigt'); return { say: `Erledigt: ${x.title}.`, undo: () => setTask(x.id, 'offen') }; }
function stayMiss(t, l, what) { return l.length ? { say: 'Das passt auf mehrere Einträge. Bitte nenne mir die Zimmernummer.', show: 'Mehrere Treffer:\n' + l.map(s => `• ${s.guest}, Zimmer ${s.room || '—'}`).join('\n') } : { say: `Dazu finde ich keine${what.startsWith('Gast') ? 'n' : ''} ${what}. Buchungen aus GuestFlow checkst du in GuestFlow ein und aus.`, buttons: [['Tagesliste', 'öffne Tagesliste']] }; }
const helpText = () => ['So kannst du mit mir reden:', '• Wie ist die Lage?', '• Was ist als Nächstes wichtig?', '• Zimmer 5 ist sauber', '• Zimmer 8 Heizung defekt', '• Aufgabe für Housekeeping: Handtücher in Zimmer 4 bis 15 Uhr', '• Erinnere mich um 14 Uhr an die Lieferung', ...(may('inbox') ? ['• Wer kommt morgen?', '• Trage Müller ein, Zimmer 3, von morgen bis Freitag, 2 Personen', '• Zimmer 3 ist abgereist', '• Beschwerde Zimmer 5: Musik zu laut'] : []), ...(may('resto') && mayBook() ? ['• Tisch für 4 Personen morgen um 19 Uhr auf Müller'] : []), '• Schwarzer Schirm im Restaurant gefunden', ...(hasApp('kontora') ? ['• Öffne Kontora'] : []), '• Rückgängig'].join('\n');

// ---------- Gespräch
async function tell(raw, viaVoice = false) {
  raw = raw.trim().slice(0, 500); if (!raw || Asst.busy) return;
  Asst.log.push({ me: true, text: raw }); let a;
  try { a = runCmd(raw); } catch (e) { console.error(e); a = no('Das hat nicht geklappt. Bitte trag es direkt in der App ein.'); }
  if (!a) a = await askKi(raw);
  answer(a, viaVoice);
}
function answer(a, viaVoice) {
  if (a.ask) Asst.confirm = a.ask; if (a.undo) Asst.undo = a.undo;
  Asst.log.push({ text: a.show ?? a.say, buttons: [...(a.ask ? [['Ja', 'ja'], ['Nein', 'nein']] : []), ...(a.buttons || []), ...(a.undo ? [['Rückgängig', 'rückgängig']] : [])], steps: a.steps ? nextSteps() : null });
  Asst.log = Asst.log.slice(-40); drawAsst(); speak(a.say, viaVoice, () => { if (viaVoice && a.ask) listen(); });
}
async function askKi(raw) {
  const help = { say: 'Das habe ich nicht verstanden.', show: 'Das habe ich nicht verstanden.\n\n' + helpText() };
  if (!isCloud() || !S.setup.ki) return help;
  Asst.busy = true; drawAsst();
  try {
    const { data, error } = await sbClient().functions.invoke('hb-assistent', { body: { hotelId: S.hotelId, frage: raw, lage: kiContext() } });
    if (error || !data?.antwort) throw error || Error('leer');
    const cmd = (data.befehl || '').trim();
    return cmd ? ask(`Meinst du: ${cmd}?`, () => runCmd(cmd) || no('Das kann ich leider nicht ausführen.')) : no(data.antwort);
  } catch (e) { console.warn('KI', e); return no('Die KI ist gerade nicht erreichbar. Die festen Befehle funktionieren weiter. Sag „Hilfe“ für Beispiele.'); }
  finally { Asst.busy = false; }
}
// Bewusst ohne Gastnamen, Kontakte, Nachrichten, Beschwerdetexte und Aufgabentitel
function kiContext() {
  const g = may('inbox') && may('day_'), st = d => allStays().filter(s => s.from === d).length + ' Anreisen, ' + allStays().filter(s => s.to === d).length + ' Abreisen', l = d => S.resv.filter(r => r.date === d && liveResv(r)), rs = d => `${l(d).length} mit ${l(d).reduce((n, r) => n + r.persons, 0)} Gästen`;
  return [`Jetzt: ${new Date().toLocaleString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}`, ...(may('rooms') ? [`Zimmer: ${S.rooms.map(r => r.no + ' ' + tr('st_' + r.status)).join('; ')}`] : []), `Offene Aufgaben je Team: ${TEAMS.map(t => t + ' ' + S.tasks.filter(x => isOpen(x) && x.team === t).length).join(', ')}`, ...(g ? [`Heute ${st(ymd())}; morgen ${st(plusDays(ymd(), 1))}`, `Offene Beschwerden: ${S.complaints.filter(c => c.status !== 'gelöst').length}`] : []), ...(may('resto') ? [`Tischreservierungen heute ${rs(ymd())}; morgen ${rs(plusDays(ymd(), 1))}`] : []), `Frühstück morgen: ${breakfastOn(plusDays(ymd(), 1))}`, `Offene Mängel: ${S.tickets.filter(t => t.status !== 'resolved').length}`, `Check-in ab ${S.setup.checkin}, Check-out bis ${S.setup.checkout}, Frühstück ${S.setup.breakfast}`].join('\n').slice(0, 4000);
}

// ---------- Ton
let voices = []; const loadVoices = () => { voices = window.speechSynthesis?.getVoices() || []; }; loadVoices(); window.speechSynthesis?.addEventListener?.('voiceschanged', loadVoices);
function speak(text, force, done) {
  const sy = window.speechSynthesis; if (!sy || !text || !Asst.sound || !force) { done?.(); return; }
  sy.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/[„“•]/g, '').replace(/\n/g, '. ')); u.lang = 'de-DE'; const v = voices.filter(x => x.lang?.startsWith('de')); u.voice = v.find(x => x.localService && /natural|online|google/i.test(x.name)) || v.find(x => x.localService) || v[0] || null; u.rate = 1.05; u.onend = () => done?.(); sy.speak(u);
}
function listen() {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition; toggleAsst(true);
  if (!Rec) { answer(no('Dieser Browser kann keine Sprache erkennen. Nimm Chrome oder Edge, oder tippe den Befehl.')); return; }
  if (Asst.listening) { Asst.rec?.stop(); return; }
  window.speechSynthesis?.cancel(); const r = new Rec(); Asst.rec = r; r.lang = 'de-DE'; r.interimResults = true; r.maxAlternatives = 1; let final = '', err = '';
  r.onresult = e => { let i = ''; for (const x of e.results) x.isFinal ? final = x[0].transcript : i += x[0].transcript; const f = document.getElementById('asstInput'); if (f) f.value = final || i; };
  r.onerror = e => { err = e.error; };
  r.onend = () => { Asst.listening = false; Asst.rec = null; drawAsst(); if (final) return tell(final, true); if (err === 'not-allowed' || err === 'service-not-allowed') answer(no('Ich darf das Mikrofon nicht benutzen. Bitte im Browser neben der Adresse freigeben.')); else if (err === 'network') answer(no('Die Spracherkennung braucht Internet. Du kannst den Befehl auch tippen.')); };
  Asst.listening = true; drawAsst(); try { r.start(); } catch { Asst.listening = false; drawAsst(); }
}

// ---------- Von selbst melden
function watchHotel() {
  if (S.mode === 'cloud' && !(isCloud() && Cloud.ready)) { Asst.known = null; return; }
  const key = e => S.hotelId + e.go + (e.key || '') + e.title.replace(/\d+ Std\.|\d+ h/, ''), ex = myExceptions(), now = new Set(ex.map(key));
  if (Asst.known && Asst.scope === S.hotelId + S.role + S.staffTeam && Asst.alerts && Date.now() - (Asst.mute || 0) > 4000) {
    const neu = ex.filter(e => !Asst.known.has(key(e)));
    if (neu.length) { const s = neu.slice(0, 2).map(e => e.go === 'inbox' ? 'Eine Gästeanfrage wartet seit über zwei Stunden' : e.title).join('. ') + (neu.length > 2 ? `. Und ${neu.length - 2} weitere Hinweise` : '') + '.'; notify(s, neu[0].go); }
  }
  Asst.known = now; Asst.scope = S.hotelId + S.role + S.staffTeam;
  if (Asst.alerts) visibleTasks().filter(t => isOpen(t) && t.desc === 'Erinnerung' && t.due && new Date(t.due) <= new Date() && Date.now() - new Date(t.due) < 15 * 60000 && !Asst.announced.has(t.id)).forEach(t => { Asst.announced.add(t.id); notify(`Erinnerung: ${t.title}.`, 'tasks'); });
}
function notify(text, page) { if (HINTERGRUND) return; Asst.log.push({ text, alert: true, buttons: [['Ansehen', null, () => { go(page); return null; }]] }); Asst.log = Asst.log.slice(-40); if (!Asst.open) { Asst.unread = (Asst.unread || 0) + 1; toast(text); } drawAsst(); if (!Asst.listening) speak(text, true); }
setInterval(watchHotel, 20000);

// ---------- Anzeige
function toggleAsst(open = !Asst.open) { Asst.open = open; if (open) { Asst.unread = 0; if (!Asst.log.length) Asst.log.push({ text: briefing(), steps: nextSteps() }); } else { Asst.rec?.stop(); window.speechSynthesis?.cancel(); } drawAsst(); if (open && innerWidth > 800) document.getElementById('asstInput')?.focus(); }
function asstButton(li, bi) { const b = Asst.log[li]?.buttons?.[bi]; if (!b) return; if (b[2]) { const a = b[2](); if (a) answer(a); return; } tell(b[1]); }
function asstStep(li, si) { const s = Asst.log[li]?.steps?.[si]; doStep(s); }
function doStep(s) { if (!s) return; if (s.cmd) { toggleAsst(true); tell(s.cmd); } else { go(s.page); if (innerWidth <= 800) toggleAsst(false); } }
function drawAsst() {
  let el = document.getElementById('asst'); if (!el) { el = document.createElement('div'); el.id = 'asst'; document.body.append(el); }
  const ready = S.mode === 'local' || (isCloud() && Cloud.ready); if (!ready) { el.innerHTML = ''; Asst.log = []; Asst.confirm = Asst.undo = null; Asst.open = false; return; }
  const old = document.getElementById('asstInput'), val = old?.value && !Asst.sent ? old.value : '', focus = old && document.activeElement === old; Asst.sent = false;
  if (!Asst.open) { el.innerHTML = `<button class="orb fab noprint" onclick="toggleAsst(true)" aria-label="${esc(asstName())} öffnen"><i></i>${Asst.unread ? `<span class="count">${Asst.unread}</span>` : ''}</button>`; return; }
  el.innerHTML = `<section class="asst" role="dialog" aria-label="${esc(asstName())}"><header><span class="orb small ${Asst.listening ? 'on' : ''}"><i></i></span><b>${esc(asstName())}</b><small>${Asst.listening ? 'Ich höre zu …' : Asst.busy ? 'Ich denke nach …' : 'Bereit'}</small>
    <button onclick="Asst.sound=!Asst.sound;asstPrefs();if(!Asst.sound)window.speechSynthesis?.cancel();drawAsst()" aria-pressed="${Asst.sound}">Ton ${Asst.sound ? 'an' : 'aus'}</button><button onclick="toggleAsst(false)" aria-label="Schließen">✕</button></header>
    <div class="alog" aria-live="polite">${Asst.log.map((x, i) => `<div class="amsg ${x.me ? 'me' : ''} ${x.alert ? 'warn' : ''}">${esc(x.text)}${x.steps?.length ? stepList(x.steps, `asstStep(${i},`) : ''}${x.buttons?.length && i === Asst.log.length - 1 || x.alert ? `<div class="btnrow">${(x.buttons || []).map((b, n) => `<button class="btn" onclick="asstButton(${i},${n})">${esc(b[0])}</button>`).join('')}</div>` : ''}</div>`).join('')}</div>
    <div class="chips">${['Wie ist die Lage?', 'Was ist wichtig?', ...(may('inbox') ? ['Wer kommt morgen?'] : []), 'Welche Zimmer sind frei?', 'Hilfe'].map(c => `<button onclick="tell(this.textContent)">${c}</button>`).join('')}</div>
    <form onsubmit="event.preventDefault();const v=this.q.value;Asst.sent=true;tell(v)"><button type="button" class="mic ${Asst.listening ? 'on' : ''}" onclick="listen()">${Asst.listening ? 'Stopp' : 'Sprechen'}</button><input id="asstInput" name="q" maxlength="500" autocomplete="off" placeholder="Befehl oder Frage" aria-label="Befehl oder Frage"><button class="btn primary">Senden</button></form></section>`;
  const i = document.getElementById('asstInput'); if (val) i.value = val; if (focus) i.focus(); const l = el.querySelector('.alog'); l.scrollTop = l.scrollHeight;
}
const stepList = (steps, call) => `<ol class="steps">${steps.map((s, i) => `<li><span>${esc(s.text)}</span><button class="btn" onclick="${call}${i})">${esc(s.label)}</button></li>`).join('')}</ol>`;
function heroCard() { const st = nextSteps(); return `<section class="hero"><button class="orb" onclick="listen()" aria-label="Sprechen"><i></i></button><div><p class="brief">${esc(briefing())}</p><div class="btnrow noprint"><button class="btn primary" onclick="listen()">Sprechen</button><button class="btn" onclick="speak(briefing(),true)">Vorlesen</button><button class="btn" onclick="toggleAsst(true)">Schreiben</button></div>${st.length ? `<h2>Als Nächstes</h2>${stepList(st, 'heroStep(')}` : ''}</div></section>`; }
function heroStep(i) { doStep(nextSteps()[i]); }
function asstCard() { return `<section class="card s12"><h2>Sprachassistent</h2><form onsubmit="saveAsst(event)"><div class="formgrid">${fld('Name', `<input name="name" maxlength="20" required value="${esc(asstName())}">`)}<div><label class="check"><input type="checkbox" name="alerts" ${Asst.alerts ? 'checked' : ''}> Auf diesem Gerät von selbst melden, wenn etwas dringend wird</label>${isCloud() ? `<label class="check"><input type="checkbox" name="ki" ${S.setup.ki ? 'checked' : ''}> KI für freie Fragen erlauben (gilt für alle Geräte)</label>` : ''}</div></div>${isCloud() ? '<p class="muted">Mit KI geht der Text deiner Frage an den Anbieter Groq (USA), dazu Zimmerstatus und Anzahlen ohne Gastnamen. Bitte keine Gastdaten in freie Fragen sprechen. Feste Befehle laufen immer ohne KI.</p>' : ''}<p class="muted">Beim Sprechen wandelt der Browser den Ton in Text um. Chrome und Edge schicken ihn dafür an Google bzw. Microsoft. Zugehört wird nur, nachdem du auf „Sprechen“ gedrückt hast.</p><button class="btn primary">Speichern</button></form></section>`; }
function saveAsst(e) { const f = formVals(e); S.setup.assistent = f.name; if (isCloud()) S.setup.ki = !!f.ki; Asst.alerts = !!f.alerts; asstPrefs(); persist('settings'); addAudit('Sprachassistent eingestellt'); render(); toast(tr('saved_')); }
document.addEventListener('keydown', e => { if (e.ctrlKey && e.code === 'Space') { e.preventDefault(); if (S.mode === 'local' || isCloud()) listen(); } if (e.key === 'Escape' && Asst.open) toggleAsst(false); });

// ================================================================
// v8: Alltagstool für Leitung und Mitarbeiter: Restaurant, Team, Lager, HACCP, Kanäle
// ================================================================
const NAVGROUPS = [
  ['Heute', ['overview', 'day_', 'belegung', 'tasks', 'handover', 'inbox', 'wishes', 'sheet']],
  ['Hotel', ['rooms', 'service', 'checks', 'lost', 'complaints', 'regulars', 'channels']],
  ['Restaurant', ['resto', 'kegel', 'orders', 'menu', 'parties', 'haccp', 'reinigung', 'scanner', 'stock', 'verkauf', 'mhd']],
  ['Team', ['clock', 'roster', 'team', 'einarb', 'schulung', 'knowledge', 'push']],
  ['Programme', ['apps', 'links', 'more']],
  ['Leitung', ['ueb', 'geld', 'belege', 'lohn', 'akte', 'rechte', 'recht', 'betrieb', 'ready', 'plan', 'zettel', 'woche', 'month', 'closing', 'import', 'routines', 'reports', 'setup', 'scenario', 'settings']]
];
const CLOUDONLY = ['betrieb', 'reinigung', 'einarb', 'verkauf', 'belege', 'rechte', 'ueb', 'geld', 'akte', 'lohn', 'recht', 'scanner', 'schulung', 'kegel', 'belegung', 'links', 'ready', 'plan', 'zettel', 'woche', 'mhd', 'month', 'import', 'push', 'checks', 'regulars', 'wishes', 'channels', 'orders', 'menu', 'parties', 'haccp', 'stock', 'clock', 'roster', 'team', 'closing', 'more'];
const STAFFNAV = {
  Rezeption: ['overview', 'day_', 'belegung', 'kegel', 'tasks', 'rooms', 'inbox', 'wishes', 'resto', 'orders', 'parties', 'handover', 'service', 'complaints', 'lost', 'regulars', 'checks', 'scanner', 'stock', 'clock', 'roster', 'reinigung', 'einarb', 'schulung', 'knowledge', 'push', 'sheet', 'apps', 'links'],
  Housekeeping: ['overview', 'rooms', 'tasks', 'service', 'lost', 'scanner', 'stock', 'handover', 'clock', 'roster', 'reinigung', 'einarb', 'schulung', 'knowledge', 'push', 'apps'],
  Wartung: ['overview', 'service', 'checks', 'tasks', 'rooms', 'scanner', 'stock', 'handover', 'clock', 'roster', 'reinigung', 'einarb', 'schulung', 'knowledge', 'push', 'apps'],
  'Frühstück': ['overview', 'day_', 'tasks', 'orders', 'haccp', 'scanner', 'stock', 'mhd', 'service', 'handover', 'clock', 'roster', 'reinigung', 'einarb', 'schulung', 'knowledge', 'push', 'apps'],
  Service: ['overview', 'resto', 'belegung', 'kegel', 'regulars', 'orders', 'menu', 'tasks', 'parties', 'handover', 'haccp', 'scanner', 'stock', 'mhd', 'service', 'clock', 'roster', 'reinigung', 'einarb', 'schulung', 'knowledge', 'push', 'apps'],
  'Küche': ['overview', 'orders', 'resto', 'menu', 'haccp', 'scanner', 'stock', 'verkauf', 'mhd', 'parties', 'day_', 'tasks', 'service', 'handover', 'clock', 'roster', 'reinigung', 'einarb', 'schulung', 'knowledge', 'push', 'apps', 'links']
};
STAFFNAV['Büro'] = [...new Set([...STAFFNAV.Rezeption, ...Object.values(STAFFNAV).flat()])];
const buero = () => S.role === 'staff' && S.staffTeam === 'Büro', wTeam = () => S.role === 'staff' && !buero() ? S.staffTeam : 'Rezeption'; // Aufgaben kennen kein Team „Büro“
const TABS = { 'Büro': ['overview', 'day_', 'resto', 'tasks'], owner: ['overview', 'day_', 'resto', 'tasks'], Rezeption: ['overview', 'day_', 'rooms', 'tasks'], Housekeeping: ['overview', 'rooms', 'tasks', 'service'], Wartung: ['overview', 'service', 'tasks', 'rooms'], 'Frühstück': ['overview', 'day_', 'orders', 'tasks'], Service: ['overview', 'resto', 'orders', 'tasks'], 'Küche': ['overview', 'orders', 'haccp', 'tasks'] };
function badgeN(k) {
  return { tasks: () => visibleTasks().filter(isOpen).length, inbox: () => S.inbox.filter(m => m.status !== 'Erledigt').length, handover: () => pendingHandovers().length, service: () => S.tickets.filter(t => t.status !== 'resolved').length, complaints: () => S.complaints.filter(c => c.status !== 'gelöst').length, orders: () => newOrders().length, wishes: () => S.wishes.filter(w => w.status === 'open').length, checks: () => (S.checks || []).length, resto: () => S.resv.filter(r => r.status === 'angefragt' && r.date >= ymd()).length }[k]?.() || 0;
}
const badge = k => { const n = badgeN(k); return n ? ` <span class="count">${n}</span>` : ''; };
function drawNav(nav) {
  const groups = NAVGROUPS.map(([g, l]) => [g, l.filter(k => nav.includes(k))]).filter(x => x[1].length);
  const btn = (k, cls) => `<button class="${cls} ${S.page === k ? 'active' : ''}" ${S.page === k ? 'aria-current="page"' : ''} onclick="closeSheet();go('${k}')">${tr(k)}${badge(k)}</button>`;
  const vorn = navVorn(nav), rest = nav.filter(k => !vorn.includes(k)), offen = rest.includes(S.page), rn = rest.reduce((n, k) => n + badgeN(k), 0);
  document.getElementById('nav').innerHTML = vorn.map(k => btn(k, 'navbtn')).join('') + (rest.length ? (offen && !NavAuf ? btn(S.page, 'navbtn') : '') + `<button class="navbtn navmehr" aria-expanded="${NavAuf}" onclick="NavAuf=!NavAuf;render()">${NavAuf ? 'Weniger' : `Mehr (${rest.length})`}${rn && !NavAuf ? ` <span class="count">${rn}</span>` : ''}</button>` + (NavAuf ? groups.map(([g, l]) => [g, l.filter(k => rest.includes(k))]).filter(x => x[1].length).map(([g, l]) => `<div class="navgroup">${g}</div>${l.map(k => btn(k, 'navbtn')).join('')}`).join('') : '') : '');
  const tabs = (TABS[S.role === 'owner' ? 'owner' : S.staffTeam] || TABS.owner).filter(k => nav.includes(k));
  document.getElementById('tabbar').innerHTML = tabs.map(k => btn(k, 'tab')).join('') + `<button class="tab ${tabs.includes(S.page) ? '' : 'active'}" onclick="openSheet()">Alle Bereiche</button>`;
  document.getElementById('sheet').innerHTML = `<div class="sheethead"><b>Alle Bereiche</b><button class="btn" onclick="closeSheet()">Schließen</button></div>${rest.length ? `<h2>Wichtig</h2><div class="tiles">${vorn.map(k => btn(k, 'tile')).join('')}</div>` : ''}${groups.map(([g, l]) => [g, rest.length ? l.filter(k => rest.includes(k)) : l]).filter(x => x[1].length).map(([g, l]) => `<h2>${g}</h2><div class="tiles">${l.map(k => btn(k, 'tile')).join('')}</div>`).join('')}<div class="sheetnote">${document.getElementById('modeNote').innerHTML}</div>`;
}
const openSheet = () => document.getElementById('sheet').classList.add('open');
const closeSheet = () => document.getElementById('sheet').classList.remove('open');

// ---------- Daten, die nur eine Seite braucht: erst beim Öffnen laden
const Lazy = {}; const LOAD = {};
const HIDDEN17 = { reinblatt: ['reinigung'], kalender: ['team'], etiketten: ['scanner', 'haccp'], invliste: ['scanner'], tempblatt: ['haccp'], nachweis: ['team'] };
function need(key) {
  const z = Lazy[key];
  if (!z || z.hotel !== S.hotelId) { Lazy[key] = { hotel: S.hotelId }; refresh(key); }
  return Lazy[key];
}
async function refresh(key) {
  const H = S.hotelId, arg = key.split('|');
  try { const data = await LOAD[arg[0]](sbClient(), H, arg[1]); if (H !== S.hotelId) return; Lazy[key] = { hotel: H, data, at: Date.now() }; }
  catch (e) { console.warn(key, e); if (H === S.hotelId) Lazy[key] = { ...Lazy[key], hotel: H, error: noFn(e) || ['PGRST205', '42P01'].includes(e?.code) ? 'fehlt' : true }; }
  safeRender();
}
const must = r => { if (r.error) throw r.error; return r.data; };
function lazyBox(z, key, html) { return z.error === 'fehlt' && z.data === undefined ? '<div class="notice amber">Dieser Bereich ist noch nicht freigeschaltet. Dafür fehlt noch ein Teil in der Datenbank.</div>' : z.data !== undefined ? (z.error ? `<div class="notice red">Aktualisieren fehlgeschlagen. Der Stand kann alt sein. <button class="linkbtn" onclick="refresh('${key}')">Neu laden</button></div>` : '') + html(z.data) : z.error ? `<div class="notice red">Das konnte nicht geladen werden. <button class="linkbtn" onclick="Lazy['${key}'].error=false;refresh('${key}');render()">Noch einmal versuchen</button></div>` : '<div class="empty">Wird geladen …</div>'; }
// Direkt speichern (nicht über die Warteschlange): ohne Netz sagt die App das sofort
async function act(run, msg, ...keys) {
  let r; try { r = await run(sbClient(), S.hotelId); } catch (e) { r = { error: e }; }
  if (r?.error) { const m = r.error.message || ''; toast(/fetch|network|load failed/i.test(m) || !navigator.onLine ? 'Keine Verbindung. Bitte noch einmal versuchen.' : /row-level|permission|zugriff/i.test(m) ? 'Dafür fehlt die Berechtigung.' : 'Nicht gespeichert: ' + m); return false; }
  if (Array.isArray(r?.data) && !r.data.length) { toast('Der Eintrag ist nicht mehr da oder gesperrt.'); return false; }
  formTouched = false; const f = document.querySelector('#entryForm form'); if (f) f.remove();
  if (msg) { toast(msg); if (Person.now && isShared()) addAudit(msg); } render(); keys.forEach(refresh); if (keys.some(k => ['duty', 'dp', 'crew', 'kegel'].includes(k))) { dpPing(); if (onPc() && dp()) dpSync(); } return r?.data ?? true;
}
const busyForm = e => { const b = e.target.querySelector('button.primary'); if (b) b.disabled = true; return () => { if (b) b.disabled = false; }; };
const num = s => { const n = parseFloat(String(s ?? '').replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); return isNaN(n) ? null : n; };
const qty = n => Number(n ?? 0).toLocaleString('de-DE', { maximumFractionDigits: 2 });
const eur = n => Number(n ?? 0).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const hm = t => String(t || '').slice(0, 5);

// ---------- Startseite für Mitarbeiter
function newsCard() {
  if (!isCloud()) return '';
  return `<section class="card s12"><h2>Infos für das Team</h2><div id="newsForm"></div>${S.news.map(n => `<div class="row"><div><b>${esc(n.title)}</b><small>${fmt(n.created_at)}</small><p class="msgtext">${esc(n.body)}</p></div>${canDelete() ? `<button class="btn danger" aria-label="Löschen" onclick="deleteNews('${esc(n.id)}')">✕</button>` : ''}</div>`).join('') || '<div class="empty">Keine neuen Infos</div>'}${canDelete() ? '<button class="btn" onclick="showNews()">+ Info schreiben</button>' : ''}</section>`;
}
function showNews() { document.getElementById('newsForm').innerHTML = `<form class="formgrid boxed" onsubmit="saveNews(event)">${fld('Überschrift', '<input name="title" required maxlength="100">', 'wide')}${fld('Text', '<textarea name="body" required maxlength="2000"></textarea>', 'wide')}<div class="btnrow"><button class="btn primary">Veröffentlichen</button><button type="button" class="btn" onclick="render()">Abbrechen</button></div></form>`; formTouched = true; }
async function saveNews(e) { const f = formVals(e), done = busyForm(e); if (await act((c, H) => c.from('staff_announcements').insert({ hotel_id: H, created_by: Cloud.user.id, title: f.title, body: f.body }), 'Info veröffentlicht')) scheduleReload(); else done(); }
async function deleteNews(id) { if (await loeschOk(tr('confirmDelete')) && await act(c => c.from('staff_announcements').delete().eq('id', id), 'Gelöscht')) scheduleReload(); }
function staffHome() {
  const nav = navFor().filter(k => k !== 'overview');
  return head(greeting().replace(/\.$/, ''), `${esc(S.property)} · ${esc(S.staffTeam)}`) + tabLeer() + dutyCards() + myRooms() + heroCard() + `<div class="tiles big">${nav.includes('menu') && !isAdmin() ? '' : kTile(true)}${(v => { const t = k => `<button class="tile" onclick="go('${k}')">${tr(k)}${badge(k)}</button>`, l = nav.filter(k => k !== 'menu' || !isAdmin()), a = l.filter(k => v.includes(k)), m = l.filter(k => !v.includes(k)); return a.map(t).join('') + '</div>' + (m.length ? `<details class="mehrk"><summary>Mehr (${m.length})</summary><div class="tiles big">${m.map(t).join('')}</div></details>` : ''); })(navVorn(navFor()))}` + newsCard();
}

// ---------- Restaurant: Reservierungen aus GuestFlow und eigene (Telefon, persönlich)
let restoDay = 0;
const RST = { angefragt: 'Angefragt', bestaetigt: 'Bestätigt', sitzt: 'Sitzt', fertig: 'Fertig', nicht_gekommen: 'Nicht gekommen', storniert: 'Storniert' };
const tableNo = id => (S.tables.find(t => t.id === id) || {}).no || '';
const liveResv = r => !['storniert', 'nicht_gekommen', 'fertig'].includes(r.status);
const mins = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
const overlaps = (a, b) => a.date === b.date && mins(a.time) < mins(b.time) + b.dur && mins(b.time) < mins(a.time) + a.dur;
const mayBook = () => !(isCloud() && Cloud.profile?.role === 'kitchen');
function restoPage() {
  const today = ymd(), d = plusDays(today, restoDay), list = S.resv.filter(r => r.date === d && r.status !== 'storniert').sort((a, b) => a.time.localeCompare(b.time)), live = list.filter(r => r.status !== 'nicht_gekommen');
  return head(tr('resto'), esc(S.property) + ' · ' + dmy(d), `<div class="btnrow noprint"><button class="btn" onclick="window.print()">${tr('print')}</button>${mayBook() ? '<button class="btn primary" onclick="showResv()">+ Reservierung</button>' : ''}</div>`) +
    `<div class="btnrow noprint daybar">${[0, 1, 2, 3, 4, 5, 6].map(i => `<button class="btn ${i === restoDay ? 'primary' : ''}" onclick="restoDay=${i};render()">${i === 0 ? tr('today') : i === 1 ? 'Morgen' : dmy(plusDays(today, i))}</button>`).join('')}</div><div id="entryForm"></div>
    <div class="kpis"><div class="kpi"><b>${live.length}</b><small>Reservierungen</small></div><div class="kpi"><b>${live.reduce((n, r) => n + r.persons, 0)}</b><small>Gäste</small></div><div class="kpi"><b>${live.filter(r => r.status === 'angefragt').length}</b><small>Noch zu bestätigen</small></div><div class="kpi"><b>${live.filter(r => !r.table && liveResv(r)).length}</b><small>Ohne Tisch</small></div></div>
    <section class="card">${list.map(resvRow).join('') || '<div class="empty">Keine Reservierungen</div>'}</section>
    <section class="card gap"><h2>Tische</h2>${S.tables.length ? `<div class="roomgrid">${S.tables.map(t => { const l = live.filter(r => r.table === t.id && liveResv(r)), now = l.find(r => r.status === 'sitzt'); return `<div class="roomcard ${now ? 'st-dirty' : l.length ? 'st-cleaning' : 'st-clean'}"><div class="roomno">${esc(t.no)}</div><small>${t.seats} Plätze${t.area && t.area !== 'Restaurant' ? ' · ' + esc(t.area) : ''}</small><small>${now ? 'Besetzt' : l.length ? 'Reserviert ' + l.map(r => r.time).join(', ') : 'Frei'}</small></div>`; }).join('')}</div>` : '<div class="empty">Noch keine Tische angelegt.</div>'}${canDelete() && isCloud() ? `<p><button class="btn" onclick="openGf('tischplan')">Tische in GuestFlow bearbeiten</button></p>` : ''}</section>`;
}
function resvRow(r) {
  const b = (s, l, p) => `<button class="btn ${p ? 'primary' : ''}" onclick="setResv('${esc(r.id)}','${s}')">${l}</button>`; let btn = '';
  if (mayBook()) {
    if (r.status === 'angefragt') btn += b('bestaetigt', 'Bestätigen', 1);
    if (r.status === 'bestaetigt') btn += b('sitzt', 'Sind da', 1) + (r.src === 'own' ? b('nicht_gekommen', 'Nicht gekommen') : '');
    if (r.status === 'sitzt') btn += b('fertig', 'Fertig', 1);
    if (['angefragt', 'bestaetigt'].includes(r.status)) btn += b('storniert', 'Absagen');
    if (r.src === 'own' && liveResv(r)) btn += `<button class="btn" onclick="showResv('${esc(r.id)}')">Ändern</button>`;
  }
  return `<div class="row ${liveResv(r) ? '' : 'faded'}"><div><b>${esc(r.time)} Uhr · ${r.persons} Pers. · ${esc(r.guest)}</b>${r.example ? ` <span class="tag">${tr('example')}</span>` : ''}<small>${r.src === 'gf' ? 'aus GuestFlow' + (r.outdoor ? ' · draußen' : '') : 'selbst eingetragen'}${r.contact && mayBook() ? ' · ' + esc(r.contact) : ''}${r.note ? ' · ' + esc(r.note) : ''}</small>${regularNote(r.guest, r.contact)}</div>
    <div class="btnrow">${mayBook() && liveResv(r) && S.tables.length ? `<select class="mini" aria-label="Tisch" onchange="setResvTable('${esc(r.id)}',this.value)"><option value="">Tisch?</option>${S.tables.map(t => `<option value="${esc(t.id)}" ${t.id === r.table ? 'selected' : ''}>Tisch ${esc(t.no)} (${t.seats})</option>`).join('')}</select>` : r.table ? `<span class="tag">Tisch ${esc(tableNo(r.table))}</span>` : ''}<span class="tag ${r.status === 'angefragt' ? 'red' : ['bestaetigt', 'sitzt'].includes(r.status) ? 'green' : ''}">${RST[r.status]}</span>${btn}</div></div>`;
}
function tableProblem(r) {
  const t = S.tables.find(x => x.id === r.table); if (!t) return '';
  const o = S.resv.find(x => x.id !== r.id && x.table === r.table && liveResv(x) && overlaps(x, r));
  if (o) return `Tisch ${t.no} ist um ${o.time} Uhr schon reserviert (${o.guest}).`;
  return r.persons > t.seats ? `Tisch ${t.no} hat nur ${t.seats} Plätze für ${r.persons} Personen.` : '';
}
function saveResvRow(r, gfPatch) { if (r.src === 'own') { persist('resv', r); return; } if (isCloud()) enqueue(async () => { const x = await sbClient().from('restaurant_reservations').update(gfPatch).eq('id', r.id).select('id'); return { ...x, missing: !x.error && !x.data?.length }; }); }
async function setResv(id, status) {
  const r = S.resv.find(x => x.id === id); if (!r) return;
  if (status === 'storniert' && !await stornoOk(`Reservierung um ${r.time} Uhr absagen?${r.src === 'gf' ? ' Der Gast sieht das in GuestFlow.' : ''}`)) return;
  r.status = status; saveResvRow(r, { bestaetigt: { status: 'confirmed' }, sitzt: { sitzt_seit: nowIso() }, fertig: { status: 'completed' }, storniert: { status: 'cancelled' } }[status]);
  addAudit(`Reservierung ${r.time} Uhr → ${RST[status]}`); render();
}
function setResvTable(id, table) { const r = S.resv.find(x => x.id === id); if (!r) return; const p = tableProblem({ ...r, table }); if (p && !confirm(p + ' Trotzdem nehmen?')) { render(); return; } r.table = table; saveResvRow(r, { table_id: table || null }); render(); }
function showResv(id, pre) {
  const r = S.resv.find(x => x.id === id) || { guest: '', persons: 2, date: plusDays(ymd(), restoDay), time: '18:00', table: '', dur: 120, contact: '', note: '', ...pre };
  openForm(`<input type="hidden" name="id" value="${esc(id || '')}">` + fld('Name', `<input name="guest" required maxlength="120" value="${esc(r.guest)}">`) + fld('Personen', `<input type="number" name="persons" min="1" max="300" required value="${r.persons}">`) + fld('Datum', `<input type="date" name="date" required value="${r.date}">`) + fld('Uhrzeit', `<input type="time" name="time" required value="${esc(r.time)}">`) +
    fld('Tisch', `<select name="table"><option value="">Später festlegen</option>${S.tables.map(t => `<option value="${esc(t.id)}" ${t.id === r.table ? 'selected' : ''}>Tisch ${esc(t.no)} (${t.seats} Plätze)</option>`).join('')}</select>`) + fld('Dauer', `<select name="dur">${[60, 90, 120, 150, 180, 240].map(n => `<option value="${n}" ${n === r.dur ? 'selected' : ''}>${n / 60} Std.</option>`.replace('.5', ',5')).join('')}</select>`) + fld('Telefon oder E-Mail', `<input name="contact" maxlength="160" value="${esc(r.contact)}">`) + fld('Wünsche, Allergien, Anlass', `<input name="note" maxlength="1000" value="${esc(r.note)}">`), 'saveResv(event)');
}
function saveResv(e) {
  const f = formVals(e), v = { guest: f.guest, persons: +f.persons, date: f.date, time: f.time, table: f.table, dur: +f.dur, contact: f.contact, note: f.note }, p = v.table && tableProblem({ ...v, id: f.id }); if (p && !confirm(p + ' Trotzdem speichern?')) return;
  let r = S.resv.find(x => x.id === f.id); if (!r) { r = { id: uid('RV'), src: 'own', status: 'bestaetigt' }; S.resv.push(r); }
  Object.assign(r, v); delete r.example; persist('resv', r); addAudit(`Reservierung gespeichert: ${dmy(r.date)} ${r.time} Uhr, ${r.persons} Pers.`);
  const off = Math.round((new Date(r.date) - new Date(ymd())) / 864e5); if (off >= 0 && off < 7) restoDay = off; render(); toast(tr('saved_'));
}

// ---------- Bestellungen (aus der GuestFlow-Gäste-App)
const ORDERKIND = o => ({ room_service: 'Zimmer ' + (o.zimmer || '?'), table_qr: 'Tisch ' + (o.tisch || '?'), takeaway: 'Abholung', delivery: 'Lieferung' })[o.art] || 'Bestellung';
const OLDORDER = o => Date.now() - new Date(o.zeit) > 864e5;
const newOrders = () => S.orders.filter(o => o.status === 'received' && !OLDORDER(o));
function ordersPage() {
  const col = (st, title, next, label) => { const l = S.orders.filter(o => o.status === st && !OLDORDER(o)); return `<section class="card s4"><h2>${title} (${l.length})</h2>${l.map(o => orderCard(o, next, label)).join('') || emptyBox()}</section>`; };
  const old = S.orders.filter(o => o.status !== 'delivered' && OLDORDER(o));
  return head(tr('orders'), 'Bestellungen aus der GuestFlow-Gäste-App', onPc() && (hasApp('kuechenmonitor') || kueAdr()) ? `<span class="tag ${geraet().kueche ? Kue.err ? 'red' : 'green' : ''}">Küchenmonitor ${geraet().kueche ? Kue.err ? 'gestört' : 'verbunden' : 'aus'}</span>` : '') + (Kue.err ? `<div class="notice red"><b>Nicht am Küchenmonitor angekommen</b>${esc(Kue.err)} Es wird weiter versucht.</div>` : '') + `<div class="grid">${col('received', 'Neu', 'preparing', 'Annehmen')}${col('preparing', 'In Arbeit', 'on_the_way', 'Fertig zum Servieren')}${col('on_the_way', 'Unterwegs', 'delivered', 'Serviert')}</div>${old.length ? `<section class="card gap"><details><summary>${old.length} alte, nie abgeschlossene Bestellungen</summary>${old.map(o => `<div class="row"><div><b>${ORDERKIND(o)} · ${fmt(o.zeit)}</b><small>${o.positionen.map(p => p.menge + '× ' + esc(p.name)).join(', ') || 'ohne Positionen'}</small></div><button class="btn" onclick="setOrder('${esc(o.id)}','cancelled')">Stornieren</button></div>`).join('')}</details></section>` : ''}`;
}
function orderCard(o, next, label) {
  const m = Math.floor((Date.now() - new Date(o.zeit)) / 60000);
  return `<div class="ticket ${m > 20 && o.status !== 'on_the_way' ? 'late' : ''}"><div class="btnrow"><b>${esc(ORDERKIND(o))}</b><span class="tag ${m > 20 ? 'red' : ''}">${o.geplant ? 'für ' + fmt(o.geplant) : 'vor ' + m + ' Min.'}</span></div><ul>${o.positionen.map(p => `<li><b>${p.menge}×</b> ${esc(p.name)}${p.notiz ? `<small>${esc(p.notiz)}</small>` : ''}</li>`).join('')}</ul>${o.notiz ? `<p class="msgtext">${esc(o.notiz)}</p>` : ''}<div class="btnrow"><button class="btn primary" onclick="setOrder('${esc(o.id)}','${next}')">${label}</button>${o.status === 'received' ? `<button class="btn" onclick="setOrder('${esc(o.id)}','cancelled')">Stornieren</button>` : ''}</div></div>`;
}
async function setOrder(id, status) {
  const o = S.orders.find(x => x.id === id); if (!o || (status === 'cancelled' && !await stornoOk(`Bestellung ${ORDERKIND(o)} stornieren? Der Gast sieht das in seiner App.`))) return;
  const old = o.status; o.status = status; Outbox.seq++; render();
  if (await act(c => c.from('orders').update({ status }).eq('id', id).eq('status', old).select('id'), '')) addAudit(`Bestellung ${ORDERKIND(o)} → ${{ preparing: 'angenommen', on_the_way: 'fertig', delivered: 'serviert', cancelled: 'storniert' }[status]}`); else o.status = old; scheduleReload();
}

// ---------- Gästewünsche
const WISH = { towels: 'Handtücher', housekeeping: 'Zimmerreinigung', taxi: 'Taxi', wakeup_call: 'Weckruf', luggage: 'Gepäck', flowers: 'Blumen', laundry: 'Wäsche', other: 'Sonstiges' };
function wishesPage() {
  return head(tr('wishes'), 'Wünsche aus der GuestFlow-Gäste-App') + `<section class="card">${S.wishes.map(w => `<div class="row"><div><b>${w.room ? 'Zimmer ' + esc(w.room) + ' · ' : ''}${WISH[w.kind] || esc(w.kind)}</b><small>${fmt(w.at)}</small>${w.text ? `<p class="msgtext">${esc(w.text)}</p>` : ''}</div><div class="btnrow"><span class="tag ${w.status === 'open' ? 'red' : ''}">${w.status === 'open' ? 'Offen' : 'In Arbeit'}</span>${w.status === 'open' ? `<button class="btn" onclick="setWish('${esc(w.id)}','in_progress')">Übernehmen</button>` : ''}<button class="btn primary" onclick="setWish('${esc(w.id)}','done')">Erledigt</button></div></div>`).join('') || emptyBox()}</section>`;
}
async function setWish(id, status) { if (await act(c => c.from('concierge_requests').update({ status }).eq('id', id).select('id'), status === 'done' ? 'Erledigt' : 'Übernommen')) { S.wishes = status === 'done' ? S.wishes.filter(w => w.id !== id) : S.wishes.map(w => w.id === id ? { ...w, status } : w); render(); scheduleReload(); } }

// ---------- Feiern und Gruppen
const PARTY = { neu: 'Neu', in_bearbeitung: 'In Bearbeitung', angebot: 'Angebot gesendet', bestaetigt: 'Bestätigt', abgesagt: 'Abgesagt' };
LOAD.parties = async (c, H) => must(await c.from('feier_anfragen').select('*').eq('hotel_id', H).gte('datum', plusDays(ymd(), -14)).order('datum').limit(300));
function partiesPage() {
  const z = need('parties'); if (onPc()) need('bridge'); need('fplan'); if (may('verkauf')) need('rez');
  return head(tr('parties'), 'Anfragen von Website und Gäste-App', `<div class="btnrow">${hasApp('bestuhlung') ? `<button class="btn" onclick="openApp('bestuhlung')">Festwerk öffnen</button>` : ''}${canDelete() ? `<button class="btn" onclick="openGf('feiern')">Angebote in GuestFlow</button>` : ''}</div>`) + `<section class="card">${lazyBox(z, 'parties', d => d.map(p => `<div class="row msg ${p.status === 'abgesagt' ? 'faded' : ''}"><div><b>${dmy(p.datum)}${p.uhrzeit ? ' ' + esc(p.uhrzeit) : ''} · ${esc(p.anlass)} · ${p.personen} Pers.</b><small>${mayBook() ? esc(p.name) + ' · ' + esc(p.telefon || p.email) : ''}${p.raum ? ' · ' + esc(p.raum) : ''}${p.kegelbahn ? ' · Kegelbahn' : ''}</small>${p.menue_wunsch ? `<p class="msgtext">Menü: ${esc(p.menue_wunsch)}</p>` : ''}${p.nachricht ? `<p class="msgtext">${esc(p.nachricht)}</p>` : ''}${planBox(p)}${fwOffenBox(p)}${partyResult(p)}</div><div class="btnrow">${belegTag(p)}${partyBtns(p)}${canDelete() && p.status === 'bestaetigt' ? `<button class="btn" onclick="toKontora('${esc(p.id)}')">An Kontora</button>` : ''}<select class="mini" aria-label="Status" ${mayBook() ? '' : 'disabled'} onchange="setParty('${esc(p.id)}',this.value)">${Object.entries(PARTY).map(([k, l]) => `<option value="${k}" ${k === p.status ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>`).join('') || '<div class="empty">Keine Anfragen</div>')}</section>${onPc() ? fwOnly(z.data || []) : ''}`;
}
function setParty(id, status) { act(c => c.from('feier_anfragen').update({ status }).eq('id', id).select('id'), tr('saved_'), 'parties'); }

// ---------- HACCP
LOAD.haccp = async (c, H) => must(await c.rpc('haccp_heute', { p_hotel: H })) || [];
function showHaccpPoint() { openForm(fld('Name', '<input name="name" required maxlength="100" placeholder="z. B. Kühlhaus Fleisch">') + fld('Art', '<select name="art"><option value="temperatur">Temperatur</option><option value="check">Kontrolle ja/nein</option></select>') + fld('Mindestens (°C, optional)', '<input name="min">') + fld('Höchstens (°C, optional)', '<input name="max">') + fld('Wie oft?', '<select name="iv"><option value="taeglich">Täglich</option><option value="2x_taeglich">Zweimal täglich</option><option value="woechentlich">Wöchentlich</option></select>') + fld('Hinweis', '<input name="hint" maxlength="200">'), 'saveHaccpPoint(event)'); }
async function saveHaccpPoint(e) { const f = formVals(e), t = f.art === 'temperatur', min = num(f.min), max = num(f.max); if (t && min === null && max === null) { toast('Bitte mindestens einen Grenzwert eintragen.'); return; } const done = busyForm(e); if (!await act((c, H) => c.from('haccp_punkte').insert({ hotel_id: H, name: f.name, art: f.art, min_wert: t ? min : null, max_wert: t ? max : null, intervall: f.iv, hinweis: f.hint || null }), tr('saved_'), 'haccp')) done(); }

// ---------- Lager
let stockSearch = '';
LOAD.stock = async (c, H) => { const [i, b] = await Promise.all([c.rpc('inventur_liste', { p_hotel: H }), c.from('einkauf_bestellungen').select('id, status, positionen, created_at, lieferanten(name, email)').eq('hotel_id', H).in('status', ['entwurf', 'gesendet']).order('created_at', { ascending: false }).limit(50)]); return { items: must(i) || [], orders: must(b) || [] }; };
function stockPage() {
  const z = need('stock'), low = i => i.mindest > 0 && i.bestand <= i.mindest;
  return head(tr('stock'), 'Entnehmen, zählen, nachbestellen', canDelete() ? `<div class="btnrow"><button class="btn" onclick="go('verkauf')">Bestellvorschlag</button><button class="btn" onclick="go('mhd')">Haltbarkeit</button><button class="btn" onclick="Imp.kind='lager';Imp.rows=Imp.res=null;go('import')">Liste einlesen</button><button class="btn primary" onclick="showStockItem()">+ Artikel</button></div>` : '') + `<div id="entryForm"></div>${lazyBox(z, 'stock', d => `<section class="card"><input class="search" id="stockq" placeholder="Artikel oder Lagerplatz suchen" value="${esc(stockSearch)}" oninput="stockSearch=this.value;filterRows(this,'#stockrows .row')"><div id="stockrows">${[...d.items].sort((a, b) => low(b) - low(a) || a.name.localeCompare(b.name)).map(i => `<div class="row" data-q="${esc((i.name + ' ' + (i.lagerplatz || '')).toLowerCase())}" ${stockSearch && !(i.name + ' ' + (i.lagerplatz || '')).toLowerCase().includes(stockSearch.toLowerCase()) ? 'hidden' : ''}><div><b>${esc(i.name)}</b><small>${qty(i.bestand)} ${esc(i.einheit)}${i.mindest > 0 ? ' · mindestens ' + qty(i.mindest) : ''}${i.lagerplatz ? ' · ' + esc(i.lagerplatz) : ''}${i.lieferant ? ' · ' + esc(i.lieferant) : ''}</small></div><div class="btnrow">${low(i) ? '<span class="tag red">Knapp</span>' : ''}<button class="btn primary" onclick="stockForm('${esc(i.id)}','take')">Entnehmen</button><button class="btn" onclick="stockForm('${esc(i.id)}','count')">Zählen</button><button class="btn" onclick="stockForm('${esc(i.id)}','order')">Bestellen</button></div></div>`).join('') || '<div class="empty">Noch keine Artikel angelegt.</div>'}</div></section>
    <section class="card gap"><h2>Offene Bestellungen</h2>${d.orders.map(o => `<div class="row"><div><b>${esc(o.lieferanten?.name || 'Ohne Lieferant')}</b><small>${o.positionen.map(p => `${qty(p.menge)} ${esc(p.einheit || '')} ${esc(p.name)}`).join(', ')}</small></div><div class="btnrow"><span class="tag">${o.status === 'entwurf' ? 'Entwurf' : 'Bestellt'}</span>${canDelete() || (S.role === 'staff' && mayBook()) ? (o.status === 'entwurf' ? `${o.lieferanten?.email ? `<button class="btn" onclick="mailOrder('${esc(o.id)}')">In E-Mail öffnen</button>` : ''}<button class="btn primary" onclick="orderSent('${esc(o.id)}')">Ist bestellt</button>` : `<button class="btn primary" onclick="orderIn('${esc(o.id)}')">Ware ist da</button>`) : ''}</div></div>`).join('') || '<div class="empty">Keine offenen Bestellungen</div>'}</section>`)}`;
}
function filterRows(el, sel) { const q = el.value.toLowerCase(); document.querySelectorAll(sel).forEach(r => r.hidden = !!q && !r.dataset.q.includes(q)); }
function stockForm(id, how) { const i = Lazy.stock.data.items.find(x => x.id === id); if (!i) return; openForm(`<input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="how" value="${how}">` + fld(`${esc(i.name)}: ${{ take: 'Wie viel entnommen?', count: 'Wie viel ist wirklich da?', order: 'Wie viel bestellen?' }[how]} (${esc(i.einheit)})`, `<input name="n" inputmode="decimal" required value="${how === 'order' ? qty(i.bestellmenge ?? Math.max(i.mindest * 2 - i.bestand, 1)).replace(/\./g, '') : how === 'take' ? '1' : ''}">`, 'wide'), 'saveStock(event)'); }
async function saveStock(e) {
  const f = formVals(e), n = num(f.n); if (n === null || n < 0 || (f.how !== 'count' && n === 0)) { toast('Bitte eine gültige Menge eingeben.'); return; } const done = busyForm(e);
  const run = { take: c => c.rpc('hb_lager_entnahme', { p_item: f.id, p_menge: n }), count: c => c.rpc('inventur_buchen', { p_item: f.id, p_gezaehlt: n }), order: c => c.rpc('bestellentwurf_hinzufuegen', { p_item: f.id, p_menge: n }) }[f.how];
  if (!await act(run, { take: 'Entnahme gebucht', count: 'Bestand gezählt', order: 'Auf die Bestellliste gesetzt' }[f.how], 'stock')) done();
}
function showStockItem() { openForm(fld('Artikel', '<input name="name" required maxlength="100">') + fld('Einheit', '<input name="unit" required maxlength="20" value="Stück">') + fld('Bestand jetzt', '<input name="stock" inputmode="decimal" required value="0">') + fld('Mindestbestand', '<input name="min" inputmode="decimal" value="0">') + fld('Einkaufspreis je Einheit', '<input name="price" inputmode="decimal">') + fld('Lagerplatz', '<input name="place" maxlength="60">') + fld('Bereich', '<select name="cat"><option value="sonstiges">Küche / Sonstiges</option><option value="minibar">Minibar</option><option value="reinigung">Reinigung</option></select>'), 'saveStockItem(event)'); }
async function saveStockItem(e) { const f = formVals(e), done = busyForm(e); if (!await act((c, H) => c.from('inventory_items').insert({ hotel_id: H, name: f.name, unit: f.unit, category: f.cat, current_stock: num(f.stock) ?? 0, min_stock: num(f.min) ?? 0, lagerplatz: f.place || null, einkaufspreis: num(f.price) }), 'Artikel angelegt', 'stock')) done(); }
const stockOrder = id => Lazy.stock.data.orders.find(o => o.id === id);
function mailOrder(id) { const o = stockOrder(id); location.href = `mailto:${encodeURIComponent(o.lieferanten.email).replace('%40', '@')}?subject=${encodeURIComponent('Bestellung ' + S.property)}&body=${encodeURIComponent(`Guten Tag,\r\n\r\nbitte liefern Sie uns:\r\n\r\n${o.positionen.map(p => `- ${qty(p.menge)} ${p.einheit || ''} ${p.name}`).join('\r\n')}\r\n\r\nFreundliche Grüße\r\n${S.setup.hotel || S.property}`)}`; }
function orderSent(id) { act(c => c.from('einkauf_bestellungen').update({ status: 'gesendet', gesendet_at: nowIso() }).eq('id', id).eq('status', 'entwurf').select('id'), 'Als bestellt markiert', 'stock'); }
function orderIn(id) { if (confirm('Ist alles vollständig angekommen? Die Mengen werden dem Bestand gutgeschrieben.')) act(c => c.rpc('wareneingang_buchen', { p_bestellung: id }), 'Wareneingang gebucht', 'stock'); }

// ---------- Stempeluhr
LOAD.times = async (c, H) => { const [e, t] = await Promise.all([c.from('employees').select('id, full_name, active, wochenstunden').eq('hotel_id', H).order('full_name'), c.from('time_entries').select('employee_id, entry_type, entry_time').eq('hotel_id', H).gte('entry_time', new Date(monday(0) + 'T00:00').toISOString()).order('entry_time').limit(5000)]); return { emp: must(e), times: must(t) }; };
const monday = off => { const t = ymd(), d = new Date(t + 'T12:00').getDay() || 7; return plusDays(t, 1 - d + off * 7); };
function workedMin(list) { let sum = 0, inn = null; list.forEach(x => { const at = new Date(x.entry_time); if (x.entry_type === 'in') inn = at; else if (inn) { sum += at - inn; inn = null; } }); return { min: Math.round((sum + (inn ? Date.now() - inn : 0)) / 60000), since: inn }; }
const stampPad = () => `<section class="card clock"><h2>Kommen und Gehen</h2><p class="muted">PIN eingeben und stempeln. Die Uhr merkt selbst, ob du kommst oder gehst.</p><form onsubmit="stamp(event)"><input id="pin" name="pin" type="password" inputmode="numeric" pattern="[0-9]{4,6}" maxlength="6" autocomplete="off" required aria-label="PIN"><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '⌫'].map(k => `<button type="button" class="btn" onclick="padKey('${k}')" ${k === 'C' ? 'aria-label="Alles löschen"' : k === '⌫' ? 'aria-label="Letzte Ziffer löschen"' : ''}>${k}</button>`).join('')}</div><button class="btn primary wide">Stempeln</button></form><div id="stampMsg" role="status" aria-live="polite"></div></section>`;
function clockPage() {
  const pad = stampPad();
  if (!may('team')) return head(tr('clock'), esc(S.property)) + pad;
  const z = need('times');
  return head(tr('clock'), esc(S.property)) + nichtDaKarte() + (z.data ? maKarte(z.data) : '') + `<div class="grid gap noprint"><div class="s5">${pad}</div><section class="card s7"><h2>Diese Woche</h2>${lazyBox(z, 'times', d => d.emp.filter(e => e.active || d.times.some(t => t.employee_id === e.id)).map(e => { const w = workedMin(d.times.filter(t => t.employee_id === e.id)); return `<div class="row"><div><b>${esc(e.full_name)}</b><small>${Math.floor(w.min / 60)} Std. ${w.min % 60} Min.${e.wochenstunden ? ' von ' + qty(e.wochenstunden) + ' Std.' : ''}</small></div><span class="tag ${w.since ? 'green' : ''}">${w.since ? 'Da seit ' + fmt(w.since).split(', ').pop() : 'Nicht da'}</span></div>`; }).join('') || '<div class="empty">Noch keine Mitarbeiter mit PIN. </div>')}${canDelete() ? '<button class="btn" onclick="go(\'zettel\')">Stundenzettel und Zeiten nachtragen</button>' : ''}</section></div>`;
}
// ---------- v28: Mitarbeiter und Stempel-Codes direkt bei der Stempeluhr. Codes erzeugt der Server, sie sind nur einmal lesbar und werden nirgends gespeichert.
const Codes = { H: '', l: [], busy: false };
const codeVon = id => Codes.H === S.hotelId ? Codes.l.find(x => x.id === id) : null;
async function personCall(body) { const { data, error } = await sbClient().functions.invoke('hb-person', { body: { hotelId: S.hotelId, ...body } }); if (error) { let m = ''; try { m = (await error.context.json()).error; } catch {} throw Error(m || 'Keine Verbindung. Bitte noch einmal versuchen.'); } return data; }
function maDaten(l) { if (Codes.H !== S.hotelId) Object.assign(Codes, { H: S.hotelId, l: [] }); l.forEach(x => { Codes.l = Codes.l.filter(y => y.id !== x.id); Codes.l.push(x); }); ['team', 'crew'].forEach(k => delete Lazy[k]); formTouched = false; }
function maKarte(d) {
  if (!canDelete()) return '';
  const an = d.emp.filter(e => e.active).sort((a, b) => a.full_name.localeCompare(b.full_name, 'de', { numeric: true })), aus = d.emp.filter(e => !e.active), neu = an.filter(e => codeVon(e.id)), b = Codes.busy ? 'disabled' : '';
  return `${neu.length ? `<section class="card papersheet codes"><h2>${neu.length === 1 ? 'Neuer Stempel-Code' : neu.length + ' neue Stempel-Codes'}</h2><p class="noprint"><b>Bitte jetzt drucken.</b> Die Codes sind nur zu sehen, bis du „Fertig“ drückst oder HausPilot schließt. Danach hilft nur ein neuer Code.</p><div class="scroll"><table class="paper"><thead><tr><th>Mitarbeiter</th><th>Code</th><th>Name / Unterschrift</th></tr></thead><tbody>${neu.map(e => `<tr><td data-cn="${esc(e.id)}">${esc(e.full_name)}</td><td><b class="code">${esc(codeVon(e.id).pin)}</b></td><td></td></tr>`).join('')}</tbody></table></div><div class="btnrow noprint"><button class="btn primary" onclick="window.print()">Drucken</button><button class="btn" onclick="maFertig()">Fertig</button></div></section>` : ''}
  <section class="card gap noprint" id="ma"><h2>Mitarbeiter und Codes</h2>${an.length ? '<p class="muted">Name antippen, ändern, fertig. Er wird sofort gespeichert, der Code bleibt gleich.</p>' : `<p>Noch keine Mitarbeiter. Lege gleich 20 Zugänge mit 6-stelligem Code an und trage die Namen später ein.</p>`}
    <div class="btnrow gapb">${an.length ? '' : `<button class="btn primary" ${b} onclick="maViele(20)">20 Zugänge mit Code anlegen</button>`}<button class="btn ${an.length ? 'primary' : ''}" ${b} onclick="maNeu()">+ Mitarbeiter</button>${an.length ? `<button class="btn" ${b} onclick="maMehr()">Mehrere anlegen</button>` : ''}</div><div id="entryForm"></div>
    ${an.map(e => `<form class="row marow" onsubmit="event.preventDefault();this.name1.blur()"><input name="name1" maxlength="80" aria-label="Name" value="${esc(e.full_name)}" onchange="maName('${esc(e.id)}',this)"><div class="btnrow"><button type="button" class="btn" ${b} onclick="maCode('${esc(e.id)}')">Neuer Code</button><button type="button" class="btn danger" ${b} onclick="maWeg('${esc(e.id)}')">Löschen</button></div></form>`).join('')}
    ${aus.length ? `<details><summary>Ausgeschieden (${aus.length})</summary><p class="muted">Der Code ist gesperrt. Gestempelte Zeiten bleiben erhalten.</p>${aus.map(e => `<div class="row"><b>${esc(e.full_name)}</b><button class="btn" onclick="maZurueck('${esc(e.id)}')">Wieder aktivieren</button></div>`).join('')}</details>` : ''}</section>`;
}
function maFertig() { if (!confirm('Hast du die Codes gedruckt oder aufgeschrieben? Danach sind sie nicht mehr zu sehen.')) return; Codes.l = []; render(); }
function maNeu() { openForm(fld('Vor- und Nachname', '<input name="name" required maxlength="80">', 'wide'), 'maNeuOk(event)'); }
function maMehr() { openForm(fld('Wie viele Zugänge?', '<input name="n" type="number" min="1" max="50" value="5" required>'), 'maMehrOk(event)'); }
async function maNeuOk(e) { const f = formVals(e); await maAnlegen([f.name], busyForm(e)); }
async function maMehrOk(e) { const f = formVals(e); await maViele(Math.min(50, Math.max(1, +f.n || 1)), busyForm(e)); }
async function maViele(n, done) { const da = new Set((Lazy.times?.data?.emp || []).map(e => e.full_name.toLowerCase())), l = []; for (let i = 1; l.length < n; i++) if (!da.has('mitarbeiter ' + i)) l.push('Mitarbeiter ' + i); await maAnlegen(l, done); }
async function maAnlegen(namen, done) {
  if (Codes.busy) return; let gut = false; Codes.busy = true; if (!done) render();
  try { const H = S.hotelId, d = await personCall({ action: 'anlegen', personen: namen }); if (H !== S.hotelId) return; if (!d.neu.length) { toast('Diesen Namen gibt es schon. Bitte einen anderen eintragen.'); return; } gut = true; maDaten(d.neu); dpDazu(d.neu.map(x => x.name)); addAudit(d.neu.length === 1 ? `Mitarbeiter angelegt: ${d.neu[0].name}` : `${d.neu.length} Stempel-Zugänge angelegt`); document.querySelector('#entryForm form')?.remove(); toast(d.neu.length === 1 ? 'Angelegt. Der Code steht oben.' : `${d.neu.length} Zugänge angelegt. Bitte die Codes drucken.`); await refresh('times'); window.scrollTo(0, 0); }
  catch (x) { toast(x.message); delete Lazy.times; } finally { Codes.busy = false; if (gut || !done) render(); else done(); }
}
async function maName(id, el) {
  const e = Lazy.times?.data?.emp.find(x => x.id === id), n = el.value.trim(); if (!e) return; if (!n) { el.value = e.full_name; formTouched = false; return; } if (n === e.full_name) { formTouched = false; return; }
  let r; try { r = await sbClient().from('employees').update({ full_name: n }).eq('id', id).select('id'); } catch (x) { r = { error: x }; }
  if (r.error || !r.data?.length) { toast('Name nicht gespeichert. Bitte noch einmal versuchen.'); el.value = e.full_name; formTouched = false; return; }
  const alt = e.full_name; e.full_name = n; ['team', 'crew'].forEach(k => delete Lazy[k]); formTouched = false; const c = document.querySelector(`[data-cn="${CSS.escape(id)}"]`); if (c) c.textContent = n; addAudit(`Mitarbeiter umbenannt: ${alt} → ${n}`); dpName(id, n); toast('Name gespeichert');
}
async function maCode(id) {
  const e = Lazy.times?.data?.emp.find(x => x.id === id); if (!e || Codes.busy || !confirm(`Neuen Code für ${e.full_name} erzeugen? Der alte gilt dann nicht mehr.`)) return; Codes.busy = true;
  try { const d = await personCall({ action: 'code', employeeId: id }); maDaten([{ id, pin: d.pin }]); addAudit(`Neuer Stempel-Code: ${e.full_name}`); toast('Der neue Code steht oben.'); window.scrollTo(0, 0); } catch (x) { toast(x.message); } Codes.busy = false; render();
}
async function maWeg(id) {
  const e = Lazy.times?.data?.emp.find(x => x.id === id); if (!e || !await loeschOk(`${e.full_name} löschen? Der Code gilt sofort nicht mehr. Gibt es schon gestempelte Zeiten oder Nachweise, bleiben sie erhalten und die Person steht unter „Ausgeschieden“.`)) return;
  const c = sbClient(); let weg = false; try {
    const q = await Promise.all(['time_entries', 'schulungen', 'abwesenheiten', 'stundenkonto_korrekturen'].map(t => c.from(t).select('employee_id').eq('employee_id', id).limit(1))); q.forEach(r => { if (r.error) throw r.error; });
    if (!q.some(r => r.data.length)) { const r = await c.from('employees').delete().eq('id', id); if (r.error && r.error.code !== '23503') throw r.error; weg = !r.error; }
    if (!weg) { const r = await c.from('employees').update({ active: false }).eq('id', id).select('id'); if (r.error || !r.data.length) throw r.error || Error(); }
  } catch { toast('Nicht gelöscht. Bitte die Verbindung prüfen und noch einmal versuchen.'); return; }
  Codes.l = Codes.l.filter(x => x.id !== id); maDaten([]); if (weg) dpWeg(id); addAudit(`Mitarbeiter ${weg ? 'gelöscht' : 'ausgeschieden'}: ${e.full_name}`); toast(weg ? 'Gelöscht' : 'Ausgeschieden. Die gestempelten Zeiten bleiben gespeichert.'); await refresh('times'); render();
}
async function maZurueck(id) { if (await act(c => c.from('employees').update({ active: true }).eq('id', id).select('id'), 'Wieder aktiv, der alte Code gilt wieder.', 'times')) delete Lazy.team; }
function padKey(k) { const p = document.getElementById('pin'); p.value = k === 'C' ? '' : k === '⌫' ? p.value.slice(0, -1) : (p.value + k).slice(0, 6); }
async function stamp(e) {
  e.preventDefault(); const p = document.getElementById('pin'), pin = p.value, out = document.getElementById('stampMsg'), b = e.target.querySelector('.primary'); p.value = ''; b.disabled = true; let text, ok = false;
  try { const { data, error } = await sbClient().functions.invoke('kiosk-clock', { body: { hotelId: S.hotelId, pin } }); if (error) { let m = ''; try { m = (await error.context.json()).error; } catch {} throw Error(m || 'Keine Verbindung. Es wurde nicht gestempelt.'); } ok = true; text = `${data.entryType === 'in' ? 'Willkommen' : 'Schönen Feierabend'}, ${data.employeeName.split(' ')[0]}. ${data.entryType === 'in' ? 'Gekommen' : 'Gegangen'} um ${new Date(data.entryTime).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr.`; }
  catch (x) { text = x.message; }
  b.disabled = false; const o = document.getElementById('stampMsg'); if (o) { o.innerHTML = `<div class="notice ${ok ? 'green' : 'red'}">${esc(text)}</div>`; clearTimeout(stamp.t); stamp.t = setTimeout(() => { const y = document.getElementById('stampMsg'); if (y) y.innerHTML = ''; }, 8000); } if (ok && may('team')) setTimeout(() => refresh('times'), 6000);
}

// ---------- Dienstplan
let week = 0;
LOAD.myshifts = async (c, H) => must(await c.rpc('meine_schichten', { p_hotel: H })) || [];
LOAD.roster = async (c, H, mo) => { const [p, s, st, a] = await Promise.all([c.from('profiles').select('id, full_name, role').eq('hotel_id', H).in('role', ['staff', 'kitchen', 'reception', 'admin']).order('full_name'), c.from('staff_shifts').select('id, staff_id, shift_date, start_time, end_time, role_note').eq('hotel_id', H).gte('shift_date', mo).lte('shift_date', plusDays(mo, 6)).order('start_time'), c.rpc('dienstplan_status', { p_hotel: H, p_woche: mo }), c.from('abwesenheiten').select('art, von, bis, employees(full_name, profile_id)').eq('hotel_id', H).eq('status', 'genehmigt').lte('von', plusDays(mo, 6)).gte('bis', mo)]); return { people: must(p), shifts: must(s), status: must(st) || {}, away: must(a) }; };
function rosterPage() {
  const dz = fresh('dp'); if (dz.data?.version) return dpPage(dz.data); if (dz.data === undefined && !dz.error) return head(tr('roster'), esc(S.property)) + '<div class="empty">Wird geladen …</div>';
  if (!may('team')) {
    const z = need('myshifts');
    return head(tr('roster'), 'Meine Schichten in den nächsten 4 Wochen', sickBtn()) + `<div id="entryForm"></div>${dutyCards()}<section class="card">${lazyBox(z, 'myshifts', d => d.filter(s => s.veroeffentlicht).map(s => `<div class="row"><div><b>${dmy(s.datum)} · ${s.von} bis ${s.bis} Uhr</b><small>${esc(s.notiz || '')}${s.kollegen?.length ? (s.notiz ? ' · ' : '') + 'mit ' + esc(s.kollegen.join(', ')) : ''}</small></div></div>`).join('') || '<div class="empty">Keine veröffentlichten Schichten. Der Plan gilt für dein persönliches Konto, nicht für ein gemeinsames Tablet-Konto.</div>')}</section>`;
  }
  const mo = monday(week), key = 'roster|' + mo, z = need(key), days = [0, 1, 2, 3, 4, 5, 6].map(i => plusDays(mo, i));
  return head(tr('roster'), `Woche ab ${dmy(mo)}`, `<div class="btnrow noprint"><button class="btn" onclick="week--;render()">Vorige</button><button class="btn" onclick="week=0;render()">Diese Woche</button><button class="btn" onclick="week++;render()">Nächste</button><button class="btn" onclick="window.print()">${tr('print')}</button>${sickBtn()}</div>`) + `<div id="entryForm"></div>${dpConnect(dz.data)}${dutyCards()}${lazyBox(z, key, d => `<section class="card"><div class="btnrow noprint gapb"><button class="btn primary" onclick="showShift('${key}')">+ Schicht</button><button class="btn" onclick="copyWeek('${mo}')">Vorwoche übernehmen</button><button class="btn" onclick="publishWeek('${mo}',${d.shifts.length})">${d.status.veroeffentlicht_at ? 'Neu veröffentlichen' : 'Veröffentlichen'}</button><span class="tag ${d.status.veroeffentlicht_at && !d.status.geaendert_danach ? 'green' : 'red'}">${d.status.veroeffentlicht_at ? (d.status.geaendert_danach ? 'Geändert seit Veröffentlichung' : 'Veröffentlicht') : 'Noch nicht veröffentlicht'}</span></div>
    <div class="scroll"><table class="roster"><thead><tr><th>Name</th>${days.map(x => `<th>${dmy(x)}</th>`).join('')}</tr></thead><tbody>${d.people.map(p => `<tr><th>${esc(p.full_name || 'Ohne Namen')}</th>${days.map(x => { const aw = d.away.find(a => a.employees?.profile_id === p.id && a.von <= x && a.bis >= x); return `<td>${aw ? `<span class="tag">${cap(aw.art)}</span>` : ''}${d.shifts.filter(s => s.staff_id === p.id && s.shift_date === x).map(s => `<button class="shift" title="Schicht löschen" onclick="deleteShift('${esc(s.id)}','${key}')">${hm(s.start_time)}–${hm(s.end_time)}${s.role_note ? `<small>${esc(s.role_note)}</small>` : ''}</button>`).join('')}<button class="plus noprint" aria-label="Schicht für ${esc(p.full_name || '')} am ${dmy(x)}" onclick="showShift('${key}','${esc(p.id)}','${x}')">+</button></td>`; }).join('')}</tr>`).join('')}</tbody></table></div><p class="muted">Im Plan erscheinen Personen mit GuestFlow-Konto. Zum Löschen die Schicht antippen.</p></section>`)}`;
}
function showShift(key, who, day) { const d = Lazy[key].data, mo = key.split('|')[1]; openForm(`<input type="hidden" name="key" value="${key}">` + fld('Person', `<select name="who" required>${d.people.map(p => `<option value="${esc(p.id)}" ${p.id === who ? 'selected' : ''}>${esc(p.full_name || 'Ohne Namen')}</option>`).join('')}</select>`) + fld('Tag', `<input type="date" name="day" required value="${day || (mo > ymd() ? mo : ymd())}">`) + fld('Von', '<input type="time" name="from" required value="07:00">') + fld('Bis', '<input type="time" name="to" required value="15:30">') + fld('Bereich / Notiz', '<input name="note" maxlength="60" placeholder="z. B. Frühdienst Service">', 'wide'), 'saveShift(event)'); }
async function saveShift(e) { const f = formVals(e); if (f.from === f.to) { toast('Beginn und Ende sind gleich.'); return; } const done = busyForm(e); if (!await act((c, H) => c.from('staff_shifts').insert({ hotel_id: H, staff_id: f.who, shift_date: f.day, start_time: f.from, end_time: f.to, role_note: f.note || null }), 'Schicht eingetragen', f.key)) done(); }
async function deleteShift(id, key) { if (await loeschOk('Diese Schicht löschen?')) act(c => c.from('staff_shifts').delete().eq('id', id), 'Schicht gelöscht', key); }
function copyWeek(mo) { act((c, H) => c.rpc('dienstplan_woche_kopieren', { p_hotel: H, p_von: plusDays(mo, -7), p_nach: mo }), 'Vorwoche übernommen', 'roster|' + mo); }
function publishWeek(mo, n) { if (!n) { toast('In dieser Woche sind noch keine Schichten eingetragen.'); return; } if (confirm('Dienstplan veröffentlichen? GuestFlow benachrichtigt dann die eingeplanten Mitarbeiter.')) act((c, H) => c.rpc('dienstplan_veroeffentlichen', { p_hotel: H, p_woche: mo }), 'Dienstplan veröffentlicht', 'roster|' + mo); }

// ---------- Mitarbeiter
LOAD.team = async (c, H) => { const [e, p, a] = await Promise.all([c.from('employees').select('id, full_name, active, profile_id').eq('hotel_id', H).order('full_name'), c.from('profiles').select('id, full_name, role').eq('hotel_id', H).in('role', ['staff', 'kitchen', 'reception', 'admin']).order('full_name'), c.from('abwesenheiten').select('id, art, von, bis, notiz, employees(full_name)').eq('hotel_id', H).eq('status', 'beantragt').order('von')]); return { emp: must(e), acc: must(p), req: must(a) }; };
function teamPage() {
  const z = need('team'); need('schulung'); if (onPc()) need('bridge');
  return head(tr('team'), esc(S.property), `<div class="btnrow">${canDelete() ? `<button class="btn" onclick="Imp.kind='mitarbeiter';Imp.rows=Imp.res=null;go('import')">Liste einlesen</button>` : ''}<button class="btn primary" onclick="showEmp()">+ Mitarbeiter</button></div>`) + `<div id="entryForm"></div>${lazyBox(z, 'team', d => `<div class="grid">${d.req.length ? `<section class="card s12 highlight"><h2>Urlaub und Abwesenheit: bitte entscheiden</h2>${d.req.map(a => `<div class="row"><div><b>${esc(a.employees?.full_name || '')} · ${cap(a.art)}</b><small>${dmy(a.von)} bis ${dmy(a.bis)}${a.notiz ? ' · ' + esc(a.notiz) : ''}</small></div><div class="btnrow"><button class="btn primary" onclick="decide('${esc(a.id)}','genehmigt')">Genehmigen</button><button class="btn" onclick="decide('${esc(a.id)}','abgelehnt')">Ablehnen</button></div></div>`).join('')}</section>` : ''}
    <section class="card s7"><h2>Mitarbeiter mit Stempel-PIN</h2><p class="muted">Am Team erkennt die App, wer reinigt und wer wen vertreten kann. Ein Konto braucht nur, wer Nachrichten auf das eigene Handy bekommen soll.</p>${onPc() && canDelete() && hasApp('unterweisungen') ? '<button class="btn" onclick="teamToTraining()">An Unterweisungen übergeben</button>' : ''}${d.emp.map(e => `<div class="row ${e.active ? '' : 'faded'}"><div><b>${esc(e.full_name)}</b><small>${e.active ? 'Aktiv' : 'Deaktiviert'}${(t => t ? ` · ${cnt(t.n, 'Unterweisung', 'Unterweisungen')}, zuletzt ${longDate(t.last.slice(0, 10))}` : '')(trainingOf(e.full_name))}</small></div><div class="btnrow">${canDelete() ? `<select class="mini" aria-label="Team" onchange="setTeamOf('${esc(e.id)}',this.value)"><option value="">Team?</option>${TEAMS.map(t => `<option ${t === teamOf(e.id) ? 'selected' : ''}>${t}</option>`).join('')}</select><select class="mini" aria-label="Konto" onchange="linkAcc('${esc(e.id)}',this.value)"><option value="">Konto?</option>${d.acc.filter(a => a.id === e.profile_id || !d.emp.some(x => x.profile_id === a.id)).map(a => `<option value="${esc(a.id)}" ${a.id === e.profile_id ? 'selected' : ''}>${esc(a.full_name || 'Ohne Namen')}</option>`).join('')}</select>` : ''}<button class="btn" onclick="showPin('${esc(e.id)}')">Neue PIN</button><button class="btn" onclick="toggleEmp('${esc(e.id)}',${!e.active})">${e.active ? 'Deaktivieren' : 'Aktivieren'}</button></div></div>`).join('') || '<div class="empty">Noch niemand angelegt.</div>'}</section>
    <section class="card s5"><h2>Konten zum Anmelden</h2>${d.acc.map(a => `<div class="row"><div><b>${esc(a.full_name || 'Ohne Namen')}</b><small>${{ admin: 'Leitung', reception: 'Rezeption', kitchen: 'Küche', staff: 'Team' }[a.role]}</small></div></div>`).join('') || emptyBox()}<button class="btn" onclick="openGf('users')">Konto in GuestFlow anlegen</button><p class="muted">Für ein gemeinsames Tablet reicht ein Konto mit der Rolle „Team“. Bereiche der Leitung sind damit gesperrt. Schalte dort nach dem Anmelden „Als gemeinsames Tablet nutzen“ ein, dann meldet sich jeder mit seiner PIN.</p></section></div>`)}`;
}
const PINF = '<input name="pin" type="password" inputmode="numeric" pattern="[0-9]{4,6}" minlength="4" maxlength="6" required autocomplete="new-password">';
function showEmp() { openForm(fld('Vor- und Nachname', '<input name="name" required maxlength="80">') + fld('PIN zum Stempeln (4 bis 6 Ziffern, jede PIN nur einmal vergeben)', PINF), 'saveEmp(event)'); }
function showPin(id) { openForm(`<input type="hidden" name="id" value="${esc(id)}">` + fld(`Neue PIN für ${esc(Lazy.team.data.emp.find(e => e.id === id)?.full_name)}`, PINF, 'wide'), 'saveEmp(event)'); }
async function saveEmp(e) { const f = formVals(e), done = busyForm(e); if (!await act((c, H) => c.functions.invoke('admin-manage-employee', { body: f.id ? { action: 'setPin', hotelId: H, employeeId: f.id, pin: f.pin } : { action: 'create', hotelId: H, fullName: f.name, pin: f.pin } }), tr('saved_'), 'team')) done(); }
function toggleEmp(id, active) { act(c => c.from('employees').update({ active }).eq('id', id).select('id'), tr('saved_'), 'team'); }
function decide(id, status) { act(c => c.from('abwesenheiten').update({ status, entschieden_von: Cloud.user.id, entschieden_at: nowIso() }).eq('id', id).eq('status', 'beantragt').select('id'), status === 'genehmigt' ? 'Genehmigt' : 'Abgelehnt', 'team'); }

// ---------- Buchungskanäle
const ICALBASE = SB_URL + '/functions/v1/guestflow-ical?zimmer=';
LOAD.channels = async (c, H) => { const [r, p] = await Promise.all([c.from('rooms').select('id, room_number, is_active, ical_token, externe_kalender(id, name, letzter_abgleich, letzter_fehler, anzahl_belegungen)').eq('hotel_id', H), c.from('pms_verbindungen').select('*').eq('hotel_id', H)]); return { rooms: must(r).filter(x => x.is_active !== false).sort((a, b) => String(a.room_number).localeCompare(String(b.room_number), 'de', { numeric: true })), pms: must(p) }; };
function channelsPage() {
  const z = need('channels');
  return head(tr('channels'), 'Buchungsportale mit den Zimmern verbinden', '<button class="btn primary" onclick="showCal()">+ Kalender verbinden</button>') + `<div id="entryForm"></div>${lazyBox(z, 'channels', d => `<div class="grid"><section class="card s7"><h2>Kalender je Zimmer</h2><p class="muted">Für Booking.com, Airbnb, Vrbo und jedes Portal mit iCal-Link. Belegte Tage kommen stündlich, aber ohne Namen, Personenzahl und Preis. Damit das Portal deine Buchungen kennt, füge dort den Link aus „Unser Link“ ein.</p>${d.rooms.map(r => `<div class="row"><div><b>Zimmer ${esc(r.room_number)}</b>${(r.externe_kalender || []).map(k => `<small>${esc(k.name)}: ${k.letzter_fehler ? `<span class="txt-red">Fehler: ${esc(k.letzter_fehler)}</span>` : k.letzter_abgleich ? `${k.anzahl_belegungen || 0} Belegungen, Stand ${fmt(k.letzter_abgleich)}` : 'wird abgeglichen'} <button class="linkbtn" onclick="syncCal('${esc(k.id)}')">Abgleichen</button> <button class="linkbtn" onclick="deleteCal('${esc(k.id)}')">Trennen</button></small>`).join('') || '<small>Kein Portal verbunden</small>'}</div><button class="btn" onclick="copyCal('${esc(r.ical_token)}')">Unser Link</button></div>`).join('') || '<div class="empty">Noch keine Zimmer angelegt.</div>'}</section>
    <section class="card s5"><h2>Channel-Manager</h2><p class="muted">Der richtige Weg für vollständige Buchungen mit Namen und Preis von vielen Portalen auf einmal. Angebunden sind SiteMinder und Little Hotelier. Beide kosten extra und brauchen einen Vertrag.</p>${d.pms.map(p => `<div class="row"><div><b>${{ littlehotelier: 'Little Hotelier', siteminder: 'SiteMinder' }[p.quelle] || esc(p.quelle)}</b><small>Hotel-Code ${esc(p.hotel_code)} · ${p.anzahl_reservierungen} Reservierungen${p.letzte_nachricht_at ? ' · zuletzt ' + fmt(p.letzte_nachricht_at) : ''}</small></div><span class="tag ${p.freigegeben ? 'green' : 'red'}">${p.freigegeben ? 'Verbunden' : 'Wartet auf Freigabe'}</span></div>`).join('') || '<div class="empty">Nicht verbunden</div>'}<button class="btn" onclick="openGf('hotelsystem')">Verbindung in GuestFlow einrichten</button></section></div>`)}`;
}
function showCal() { openForm(fld(tr('room'), `<select name="room" required>${Lazy.channels.data?.rooms.map(r => `<option value="${esc(r.id)}">${esc(r.room_number)}</option>`).join('') || ''}</select>`) + fld('Portal', '<select name="name"><option>Booking.com</option><option>Airbnb</option><option>Vrbo</option><option>Anderes Portal</option></select>') + fld('iCal-Link aus dem Portal', '<input type="url" name="url" required pattern="https://.+" placeholder="https://…">', 'wide'), 'saveCal(event)'); }
async function saveCal(e) { const f = formVals(e), done = busyForm(e), r = await act((c, H) => c.from('externe_kalender').insert({ hotel_id: H, room_id: f.room, name: f.name, url: f.url }).select('id'), 'Kalender verbunden', 'channels'); if (!r) return done(); syncCal(r[0].id); }
async function syncCal(id) { if (await act(c => c.rpc('ical_jetzt_abgleichen', { p_kalender: id }), 'Abgleich läuft')) setTimeout(() => { refresh('channels'); scheduleReload(); }, 6000); }
async function deleteCal(id) { if (await loeschOk('Kalender trennen? Die übernommenen Belegungen verschwinden aus der Tagesliste.') && await act(c => c.from('externe_kalender').delete().eq('id', id), 'Getrennt', 'channels')) scheduleReload(); }
async function copyCal(token) { try { await navigator.clipboard.writeText(ICALBASE + token); toast('Link kopiert. Bitte im Portal als Kalender einfügen.'); } catch { prompt('Link zum Kopieren:', ICALBASE + token); } }

// ---------- Tagesabschluss
let closeDay = null;
LOAD.closing = async (c, H, tag) => { const [d, v] = await Promise.all([c.rpc('tagesabschluss_daten', { p_hotel: H, p_tag: tag }), c.from('tagesabschluesse').select('tag, kasse_bar, kasse_karte, kasse_19, kassensturz_ist, notiz').eq('hotel_id', H).order('tag', { ascending: false }).limit(31)]); return { d: must(d), list: must(v) }; };
function closingPage() {
  const tag = closeDay || ymd(), key = 'closing|' + tag, z = need(key), v = x => x == null ? '' : qty(x).replace(/\./g, '');
  return head(tr('closing'), dmy(tag), `<input type="date" class="mini" aria-label="Tag" max="${ymd()}" value="${tag}" onchange="if(this.value){closeDay=this.value;render()}">`) + lazyBox(z, key, ({ d, list }) => { const a = d.abschluss; return `<div class="grid"><section class="card s7"><h2>Kasse</h2><form onsubmit="saveClosing(event,'${key}')"><div class="formgrid">${fld('Bar laut Kasse', `<input name="bar" inputmode="decimal" required value="${v(a?.kasse_bar)}">`)}${fld('Karte laut Kasse', `<input name="karte" inputmode="decimal" required value="${v(a?.kasse_karte)}">`)}${fld('davon Getränke mit 19 %', `<input name="g19" inputmode="decimal" value="${v(a?.kasse_19)}">`)}${fld('Bargeld gezählt', `<input name="ist" inputmode="decimal" value="${v(a?.kassensturz_ist)}">`)}${fld('Notiz', `<input name="notiz" maxlength="500" value="${esc(a?.notiz || '')}">`, 'wide')}</div><button class="btn primary">Tag abschließen</button></form><p class="muted">Das ist eine Auswertung und ersetzt weder die Registrierkasse noch das Kassenbuch.</p></section>
    <section class="card s5"><h2>Aus GuestFlow an diesem Tag</h2>${[['App-Bestellungen', `${d.bestellungen_app?.anzahl || 0} · ${eur(d.bestellungen_app?.betrag)}`], ['Tischrechnungen bezahlt', `${d.tischrechnungen?.anzahl || 0} · ${eur(d.tischrechnungen?.betrag)}`], ['Online-Buchungen', eur(d.online_buchungen)], ['Gutscheine verkauft', eur(d.gutscheine_verkauft)], ['Extras', eur(d.extras)], ['Reservierte Gäste (GuestFlow)', d.gaeste_restaurant || 0]].map(([l, x]) => `<div class="row"><small class="plain">${l}</small><b>${x}</b></div>`).join('')}</section>
    <section class="card s12"><h2>Letzte Abschlüsse</h2>${list.map(x => { const diff = x.kassensturz_ist == null ? null : x.kassensturz_ist - x.kasse_bar; return `<div class="row"><div><b>${dmy(x.tag)} · ${eur(+x.kasse_bar + +x.kasse_karte)}</b><small>Bar ${eur(x.kasse_bar)} · Karte ${eur(x.kasse_karte)}${x.notiz ? ' · ' + esc(x.notiz) : ''}</small></div>${diff === null ? '' : `<span class="tag ${Math.abs(diff) < .005 ? 'green' : 'red'}">${Math.abs(diff) < .005 ? 'Kasse stimmt' : 'Differenz ' + eur(diff)}</span>`}</div>`; }).join('') || emptyBox()}</section></div>`; });
}
async function saveClosing(e, key) {
  const f = formVals(e), bar = num(f.bar), karte = num(f.karte), g = num(f.g19) ?? 0, ist = f.ist ? num(f.ist) : null; if (bar === null || karte === null || (f.ist && ist === null)) { toast('Bitte Beträge als Zahl eingeben.'); return; } if (g > bar + karte) { toast('Die Getränke sind höher als der Umsatz. Bitte prüfen.'); return; }
  const done = busyForm(e), tag = key.split('|')[1]; if (await act((c, H) => c.from('tagesabschluesse').upsert({ hotel_id: H, tag, kasse_bar: bar, kasse_karte: karte, kasse_19: g, kassensturz_ist: ist, notiz: f.notiz || null, daten: { ...Lazy[key].data.d, abschluss: undefined }, abgeschlossen_by: Cloud.user.id }, { onConflict: 'hotel_id,tag' }), 'Tagesabschluss gespeichert', key)) addAudit(`Tagesabschluss ${dmy(tag)} gespeichert`); else done();
}

// ---------- Weitere Funktionen in GuestFlow
const GFURL = 'https://novaworks-it.de/guestflow/admin/#/';
const openGf = r => window.open(GFURL + r, '_blank', 'noopener');
const GFLINKS = [
  ['Hotel', { bookings: 'Buchungen', 'occupancy-calendar': 'Belegungskalender', rooms: 'Zimmer & Preise', preiskalender: 'Preiskalender', 'registration-forms': 'Meldescheine', folio: 'Zimmerrechnung', gaestekartei: 'Gästekartei', 'booking-groups': 'Gruppen', 'company-invoices': 'Firmenrechnungen', schluesselbox: 'Schlüsselbox', 'damage-reports': 'Schäden', parking: 'Parkplätze', extras: 'Extras', pakete: 'Pakete' }],
  ['Restaurant', { menu: 'Speisekarte', tischplan: 'Tischplan', kuechenmonitor: 'Küchenmonitor', tischrechnung: 'Tischrechnung', feiern: 'Feiern & Angebote', raeume: 'Räume', bowling: 'Kegelbahn', rezepturen: 'Rezepturen', einkauf: 'Einkauf', 'restaurant-feedback': 'Feedback' }],
  ['Gäste & Werbung', { 'concierge-chat': 'Gäste-Chat', whatsapp: 'WhatsApp', reviews: 'Bewertungen', newsletter: 'Newsletter', campaigns: 'Kampagnen', coupons: 'Gutscheincodes', 'gift-vouchers': 'Geschenkgutscheine', events: 'Veranstaltungen', gaestemappe: 'Gästemappe', stempelkarte: 'Stempelkarte', website: 'Website' }],
  ['Team', { personal: 'Personal & Stunden', users: 'Konten', 'shift-swap-requests': 'Schichttausch', azubihub: 'AzubiHub' }],
  ['Auswertung', { umsatz: 'Umsatz', kennzahlen: 'Kennzahlen', statistik: 'Statistik', pruefungen: 'Prüftermine', zaehler: 'Zählerstände', kontora: 'Kontora', zahlungen: 'Zahlungen', 'app-settings': 'App-Einstellungen' }]
];
function morePage() { return head(tr('more'), 'Diese Bereiche öffnen sich in GuestFlow. Beim ersten Mal dort anmelden.') + GFLINKS.map(([g, l]) => `<h2 class="sub">${g}</h2><div class="tiles">${Object.entries(l).map(([r, n]) => `<button class="tile" onclick="openGf('${r}')">${esc(n)}</button>`).join('')}</div>`).join(''); }

// ---------- v9: Programme, Listen und Verbindungen
// Das Windows-Programm liefert die Liste und öffnet Dateien. Im Browser oder am Tablet gibt es nur die Online-Programme.
const Local = { list: null, tried: false };
const WEBAPPS = [
  { id: 'gf-admin', name: 'GuestFlow Admin', hint: 'Buchungen, Preise, Gäste', url: 'https://novaworks-it.de/guestflow/admin/' },
  { id: 'gf-team', name: 'GuestFlow Team', hint: 'Team-App am Handy', url: 'https://novaworks-it.de/guestflow/team/', staff: true },
  { id: 'azubihub', name: 'AzubiHub', hint: 'Ausbildung und Berichtsheft', url: 'https://azubihub-app.de/?login', staff: true }
];
async function loadLocal() {
  if (Local.tried || location.host !== '127.0.0.1:47831') return; Local.tried = true;
  try { const r = await fetch('/__apps', { headers: { 'X-Hotelbuero': '1' } }); if (r.ok) Local.list = await r.json(); } catch {}
  if (Local.list) safeRender();
}
const appAllowed = a => S.role === 'owner' || a.staff;
const allApps = () => [...(Local.list || []), ...WEBAPPS.map(w => ({ ...w, group: 'Online' }))].filter(appAllowed);
const hasApp = id => allApps().some(a => a.id === id);
async function openApp(id) {
  const a = allApps().find(x => x.id === id); if (!a) { toast('Das ist auf diesem Gerät nicht vorhanden.'); return false; }
  if (a.url) { window.open(a.url, '_blank', 'noopener'); return true; }
  try { const r = await fetch('/__open?id=' + encodeURIComponent(id), { method: 'POST', headers: { 'X-Hotelbuero': '1' } }); if (!r.ok) throw Error(); toast(`${a.name} wird geöffnet`); return true; } catch { toast(`${a.name} konnte nicht geöffnet werden.`); return false; }
}
LOAD.links = async (c, H) => { const [k, a] = await Promise.all([c.rpc('kontora_verbindung_status', { p_hotel: H }), c.rpc('azubihub_status', { p_hotel: H })]); return { k: must(k) || {}, a: must(a) || {} }; };
let appSearch = '';
function appsPage() {
  const apps = allApps(), groups = [...new Set(['Programme', 'Online', ...apps.map(a => a.group)])], tile = a => `<button class="tile" data-q="${esc((a.name + ' ' + a.group).toLowerCase())}" onclick="openApp('${esc(a.id)}')">${esc(a.name)}${a.hint ? `<small>${esc(a.hint)}</small>` : ''}</button>`;
  const conn = may('links') ? '<div class="btnrow daybar"><button class="btn primary" onclick="go(\'links\')">Programme miteinander verbinden</button></div>' : '';
  return head(tr('apps'), 'Alles von hier aus öffnen') + conn + `<input class="search" placeholder="Programm oder Liste suchen" value="${esc(appSearch)}" oninput="appSearch=this.value;filterApps()">` +
    groups.map(g => { const l = apps.filter(a => a.group === g); if (!l.length && !(g === 'Programme' && kKachel())) return ''; const t = `<div class="tiles">${g === 'Programme' ? kTile() : ''}${l.map(tile).join('')}</div>`; return ['Programme', 'Online', 'Listen und Pläne'].includes(g) ? `<div class="appgroup"><h2 class="sub">${esc(g)}</h2>${t}</div>` : `<details class="appgroup"><summary>${esc(g)} (${l.length})</summary>${t}</details>`; }).join('') +
    appsKarte() + (Local.list ? '' : `<div class="notice amber">Programme und Excel-Listen auf dem PC lassen sich nur aus dem Desktop-Programm „Hotelbuero-Assistent“ öffnen.</div>`);
}
function filterApps() { const q = appSearch.toLowerCase().trim(); document.querySelectorAll('.appgroup').forEach(g => { let n = 0; g.querySelectorAll('.tile').forEach(t => { t.hidden = !!q && !t.dataset.q.includes(q); if (!t.hidden) n++; }); g.hidden = !n; if (g.tagName === 'DETAILS') g.open = !!q; }); }
function findApp(text) {
  const norm = s => s.toLowerCase().replace(/kussmann|programm|liste|excel|\b(?:den|die|das|der)\b/g, ' ').replace(/[^\wäöüß]+/g, ' ').trim(), q = norm(text); if (q.length < 3) return null;
  const l = allApps().map(a => [a, norm(a.name)]); return (l.find(x => x[1] === q) || l.find(x => x[1].startsWith(q)) || l.find(x => q.split(' ').every(w => x[1].includes(w))) || [])[0] || null;
}
async function toKontora(id) {
  const p = Lazy.parties?.data?.find(x => x.id === id); if (!p) return;
  if (!(p.angebot_betrag > 0)) { toast('Bitte zuerst in GuestFlow einen Angebotspreis eintragen.'); return; }
  if (confirm(`Feier „${p.anlass}“ mit ${eur(p.angebot_betrag)} als Auftrag an Kontora übergeben? Der Betrag wird mit 7 % angelegt. Bitte in Kontora prüfen, Getränke haben 19 %.`)) act(c => c.rpc('kontora_auftrag_aus_feier', { p_feier: id }), 'Auftrag für Kontora bereitgestellt', 'links');
}

const ALLERG = [[/gluten/i, 'gluten'], [/krebs/i, 'crustaceans'], [/^ei(er)?\b/i, 'egg'], [/^fisch/i, 'fish'], [/erdn/i, 'peanuts'], [/soja/i, 'soy'], [/milch|laktose/i, 'milk'], [/schalenfr/i, 'nuts'], [/sellerie/i, 'celery'], [/senf/i, 'mustard'], [/sesam/i, 'sesame'], [/schwefel|sulfit/i, 'sulphites'], [/lupine/i, 'lupin'], [/weichtier/i, 'molluscs']];
const ALLERGDE = { gluten: 'Gluten', crustaceans: 'Krebstiere', egg: 'Ei', fish: 'Fisch', peanuts: 'Erdnüsse', soy: 'Soja', milk: 'Milch', nuts: 'Nüsse', celery: 'Sellerie', mustard: 'Senf', sesame: 'Sesam', sulphites: 'Sulfite', lupin: 'Lupinen', molluscs: 'Weichtiere' };
const same = s => s.toLowerCase().replace(/\s+/g, ' ').trim();

// ---------- v11: Vorschau, Notfallblatt, Morgenbericht, Löschfristen, Sicherung, KI
const PLANDEF = { zimmerMin: 30, bleibeMin: 15, schicht: 6, service: 25, kueche: 35, frueh: 30 };
const planSet = () => ({ ...PLANDEF, ...(S.setup.plan || {}) });
LOAD.plan = async (c, H) => { const [v, s] = await Promise.all([c.rpc('hb_vorschau', { p_hotel: H, p_von: ymd(), p_tage: 14 }), c.rpc('inventur_liste', { p_hotel: H })]); return { days: must(v) || [], stock: must(s) || [] }; };
function staffNeed(d) { const p = planSet(), up = (n, per) => n > 0 ? Math.ceil(n / per) : 0, eat = +d.restaurant + +d.feiern, min = d.abreisen * p.zimmerMin + d.bleiben * p.bleibeMin; return { hk: up(min, p.schicht * 60), hkMin: min, frueh: up(d.fruehstueck, p.frueh), service: up(eat, p.service), kueche: up(eat, p.kueche), eat }; }
function planPage() {
  const z = need('plan'), p = planSet(), inp = (k, l) => fld(l, `<input type="number" name="${k}" min="1" max="500" required value="${p[k]}">`);
  return head(tr('plan'), 'Gäste, Personal und Einkauf für die nächsten 14 Tage', `<button class="btn noprint" onclick="window.print()">${tr('print')}</button>`) + lazyBox(z, 'plan', ({ days, stock }) => {
    const soon = stock.filter(i => (i.mindest > 0 && i.bestand <= i.mindest) || (i.reicht_tage != null && i.reicht_tage <= 7)).sort((a, b) => (a.reicht_tage ?? 99) - (b.reicht_tage ?? 99));
    return `<section class="card"><div class="scroll"><table class="roster"><thead><tr><th>Tag</th><th>An / Ab</th><th>Gäste nachts</th><th>Frühstück</th><th>Restaurant</th><th>Reinigung</th><th>Früh</th><th>Service</th><th>Küche</th><th>Geplant</th></tr></thead><tbody>${days.map(d => { const n = staffNeed(d), sum = n.hk + n.frueh + n.service + n.kueche; return `<tr><th>${dmy(d.tag)}</th><td>${d.anreisen} / ${d.abreisen}</td><td>${d.gaeste} in ${d.belegt} Zi.</td><td>${d.fruehstueck}</td><td>${n.eat}${d.feiern ? ` <small>davon ${d.feiern} Feier</small>` : ''}</td><td>${n.hk}${n.hkMin ? ` <small>· ${Math.round(n.hkMin / 6) / 10} Std.</small>`.replace('.', ',').replace(',</small>', '.</small>') : ''}</td><td>${n.frueh}</td><td>${n.service}</td><td>${n.kueche}</td><td><span class="tag ${d.schichten >= sum ? 'green' : 'red'}">${d.schichten} von ${sum}</span></td></tr>`; }).join('')}</tbody></table></div><p class="muted">Die Zahlen zeigen, wie viele Personen gebraucht werden. Grundlage sind nur eingetragene Buchungen und Reservierungen. Laufkundschaft kommt dazu. Bei Portal-Kalendern fehlt die Personenzahl.</p></section>
    <section class="card gap"><h2>Bald nachbestellen</h2>${soon.map(i => `<div class="row"><div><b>${esc(i.name)}</b><small>${qty(i.bestand)} ${esc(i.einheit)}${i.reicht_tage != null ? ` · reicht noch etwa ${i.reicht_tage} Tage` : ''}</small></div><button class="btn" onclick="planOrder('${esc(i.id)}')">Auf die Bestellliste</button></div>`).join('') || '<div class="empty">Nichts knapp. Vorhersagen brauchen gebuchte Entnahmen im Lager.</div>'}</section>
    ${canDelete() ? `<section class="card gap noprint"><details><summary>Richtwerte ändern</summary><form onsubmit="savePlan(event)"><div class="formgrid">${inp('zimmerMin', 'Minuten je Abreisezimmer')}${inp('bleibeMin', 'Minuten je Bleibezimmer')}${inp('schicht', 'Stunden je Reinigungsschicht')}${inp('frueh', 'Frühstücksgäste je Kraft')}${inp('service', 'Restaurantgäste je Servicekraft')}${inp('kueche', 'Restaurantgäste je Koch')}</div><button class="btn primary">Speichern</button></form><p class="muted">Das sind Startwerte von mir. Passe sie nach den ersten Wochen an euren Betrieb an.</p></details></section>` : ''}`; });
}
function planOrder(id) { act(c => c.rpc('bestellentwurf_hinzufuegen', { p_item: id, p_menge: null }), 'Auf die Bestellliste gesetzt', 'plan'); }
function savePlan(e) { const f = formVals(e); S.setup.plan = Object.fromEntries(Object.keys(PLANDEF).map(k => [k, Math.max(1, +f[k] || PLANDEF[k])])); persist('settings'); addAudit('Richtwerte für Personal geändert'); render(); toast(tr('saved_')); }

// Notfallblatt: alles für einen Tag ohne Internet auf Papier
function sheetPage() {
  const t = ymd(), all = allStays(), arr = all.filter(s => s.from === t), dep = all.filter(s => s.to === t), stay = all.filter(s => s.from < t && s.to > t && s.status !== 'abgereist'), row = c => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`, by = (a, b) => String(a.room).localeCompare(String(b.room), 'de', { numeric: true });
  const tab = (h, cols, rows) => `<h2>${h} (${rows.length})</h2>${rows.length ? `<div class="scroll"><table class="paper"><thead>${row(cols).replace(/td>/g, 'th>')}</thead><tbody>${rows.map(row).join('')}</tbody></table></div>` : '<p>Keine</p>'}`;
  const st = l => l.sort(by).map(s => [esc(s.room || '—'), esc(s.guest), s.src === 'ical' ? '?' : s.persons, dmy(s.to), esc([s.eta, s.contact, s.note].filter(Boolean).join(', ')), '☐']), cols = ['Zimmer', 'Gast', 'Pers.', 'Abreise', 'Notiz', 'Erledigt'];
  return head(tr('sheet'), 'Morgens drucken. Enthält Gästedaten: nicht offen liegen lassen und am nächsten Tag vernichten.', '<button class="btn primary noprint" onclick="window.print()">Drucken</button>') + `<section class="card papersheet"><p><b>${esc(S.setup.hotel || S.property)}</b> · ${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · Stand ${new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</p><p>Frühstück heute: <b>${breakfastOn(t)}</b> · morgen: <b>${breakfastOn(plusDays(t, 1))}</b> · Vertretung: ${esc(S.setup.delegate || 'nicht eingetragen')}</p>
    ${tab('Anreisen', cols, st(arr))}${tab('Abreisen', cols, st(dep))}${tab('Bleiben', cols, st(stay))}${tab('Tischreservierungen', ['Uhrzeit', 'Name', 'Pers.', 'Tisch', 'Wünsche'], S.resv.filter(r => r.date === t && liveResv(r)).sort((a, b) => a.time.localeCompare(b.time)).map(r => [r.time, esc(r.guest), r.persons, esc(tableNo(r.table) || '—'), esc([r.contact, r.note].filter(Boolean).join(', '))]))}${tab('Zimmerstatus', ['Zimmer', 'Status', 'Notiz'], S.rooms.map(r => [esc(r.no), tr('st_' + r.status), esc(r.note)]))}${tab('Offene Aufgaben', ['Aufgabe', 'Team', 'Fällig'], S.tasks.filter(isOpen).map(x => [esc(x.title), esc(x.team), x.due ? fmt(x.due) : '—']))}
    <h2>Notizen während des Ausfalls</h2><div class="lines"></div></section>`;
}

// Leitung: Morgenbericht, Löschfrist, Sicherung
LOAD.report = async (c, H) => must(await c.from('hotels').select('tagesbericht_aktiv, tagesbericht_email').eq('id', H).maybeSingle()) || {};
function ownerCards() {
  if (!isCloud()) return ''; const d = +S.setup.loeschtage || 0;
  return `<section class="card s6"><h2>Morgenbericht per E-Mail</h2>${lazyBox(need('report'), 'report', r => `<form onsubmit="saveReport(event)"><label class="check"><input type="checkbox" name="on" ${r.tagesbericht_aktiv ? 'checked' : ''}> Jeden Morgen ab 6 Uhr senden</label>${fld('An diese E-Mail', `<input type="email" name="mail" maxlength="200" value="${esc(r.tagesbericht_email || '')}">`)}<button class="btn primary">Speichern</button></form><p class="muted">Enthält Anreisen, Abreisen, Tische und Feiern mit Namen. Bleibt das Feld leer, geht er an die Kontakt-Adresse aus GuestFlow.</p>`)}</section>
  <section class="card s6"><h2>Gastdaten automatisch löschen</h2><form onsubmit="saveRetention(event)">${fld('Löschen nach', `<select name="d">${[[0, 'Nicht automatisch'], [30, '30 Tagen'], [90, '90 Tagen'], [180, '6 Monaten'], [365, '12 Monaten']].map(([v, l]) => `<option value="${v}" ${v === d ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}<button class="btn primary">Speichern</button></form><p class="muted">Gilt für Aufenthalte, Reservierungen, Anfragen, gelöste Beschwerden, erledigte Aufgaben, Übergaben und Protokoll in HausPilot. GuestFlow-Buchungen und Meldescheine bleiben davon unberührt. Welche Frist richtig ist, klärst du mit deinem Datenschutz- oder Steuerberater.</p></section>
  <section class="card s12"><h2>Eigene Sicherung</h2><p>GuestFlow sichert jede Nacht alles und behält es 30 Tage. Zusätzlich kannst du die Daten dieses Hotels auf deinen PC laden.</p><button class="btn" onclick="fullBackup(this)">Hoteldaten herunterladen</button><p class="muted">Die Datei enthält Gastdaten und ist nicht verschlüsselt. Fotos sind nicht enthalten.</p></section>`;
}
async function saveReport(e) { const f = formVals(e), done = busyForm(e); if (f.on && !f.mail && !confirm('Ohne E-Mail-Adresse geht der Bericht an die Kontakt-Adresse aus GuestFlow. So speichern?')) return done(); if (await act((c, H) => c.from('hotels').update({ tagesbericht_aktiv: !!f.on, tagesbericht_email: f.mail || null }).eq('id', H).select('id'), tr('saved_'), 'report')) addAudit('Morgenbericht ' + (f.on ? 'eingeschaltet' : 'ausgeschaltet')); else done(); }
async function saveRetention(e) { const d = +formVals(e).d; if (d && !await loeschOk(`Ältere Einträge werden ab heute Nacht nach ${d} Tagen endgültig gelöscht. Einschalten?`)) { render(); return; } S.setup.loeschtage = d ? String(d) : ''; persist('settings'); addAudit(d ? `Löschfrist auf ${d} Tage gesetzt` : 'Automatisches Löschen ausgeschaltet'); render(); toast(tr('saved_')); }
const BACKUP = ['hb_aufenthalte', 'hb_reservierungen', 'hb_anfragen', 'hb_aufgaben', 'hb_beschwerden', 'hb_uebergaben', 'hb_routinen', 'hb_zimmerstatus', 'hb_einstellungen', 'hb_protokoll', 'rooms', 'room_types', 'bookings', 'restaurant_tables', 'restaurant_reservations', 'menu_categories', 'menu_items', 'maintenance_tickets', 'lost_found_items', 'inventory_items', 'inventory_stock_movements', 'lagerplaetze', 'haccp_punkte', 'haccp_eintraege', 'hb_schulungen', 'hb_reinigung', 'hb_reinigung_nachweis', 'lieferanten', 'einkauf_bestellungen', 'haccp_punkte', 'haccp_eintraege', 'staff_shifts', 'time_entries', 'abwesenheiten', 'tagesabschluesse', 'feier_anfragen', 'pruefungen', 'hb_pruefnachweise', 'hb_stammgaeste'];
async function fullBackup(btn) {
  btn.disabled = true; const c = sbClient(), H = S.hotelId, out = {};
  try {
    for (const [i, t] of BACKUP.entries()) { btn.textContent = `${i + 1} von ${BACKUP.length} …`; out[t] = []; for (let von = 0; ; von += 1000) { const d = must(await c.from(t).select('*').eq('hotel_id', H).range(von, von + 999)); out[t].push(...d); if (d.length < 1000) break; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ hotel: S.property, erstellt: nowIso(), daten: out })], { type: 'application/json' })); a.download = `hoteldaten-${ymd()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); addAudit('Hoteldaten heruntergeladen'); toast('Sicherung heruntergeladen');
  } catch (e) { toast('Sicherung abgebrochen. Es wurde keine Datei erstellt.'); console.warn(e); }
  btn.disabled = false; btn.textContent = 'Hoteldaten herunterladen';
}

// ================================================================
// v12: Gemeinsames Tablet, Listen einlesen, QR-Codes, Handy-Nachrichten, Prüftermine, Stammgäste, Monat
// ================================================================
// ---------- Gemeinsames Tablet: Wechsel per PIN
// Die Rechte kommen weiter vom angemeldeten Konto. Die PIN sagt nur, wer gerade arbeitet.
const Person = { now: null, last: Date.now(), busy: false };
const LOCK_MIN = 5;
const geraet = () => { try { return JSON.parse(localStorage.getItem('hotelbuero-geraet')) || {}; } catch { return {}; } };
const setGeraet = x => { try { localStorage.setItem('hotelbuero-geraet', JSON.stringify({ ...geraet(), ...x })); } catch {} };
const isShared = () => isCloud() && !!geraet().shared;
const teamOf = id => S.setup.teams?.[id] || '';
function drawLock() {
  let el = document.getElementById('lock'); const on = isShared() && Cloud.ready && !Person.now, app = document.querySelector('.app');
  if (app) app.inert = on; ['asst', 'tabbar', 'sheet'].forEach(id => { const x = document.getElementById(id); if (x) x.inert = on; });
  if (!on) { el?.remove(); return; } if (el) return;
  el = document.createElement('div'); el.id = 'lock'; el.innerHTML = `<section class="card clock" role="dialog" aria-label="PIN eingeben"><h2>Wer arbeitet gerade?</h2><p class="muted">Gib deine Stempel-PIN ein. Hier wird nicht gestempelt.</p><form onsubmit="unlock(event)"><input id="lockpin" type="password" inputmode="numeric" pattern="[0-9]{4,6}" maxlength="6" autocomplete="off" required aria-label="PIN"><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '⌫'].map(k => `<button type="button" class="btn" onclick="lockKey('${k}')">${k}</button>`).join('')}</div><button class="btn primary wide">Weiter</button></form><div id="lockMsg" role="status"></div><button class="linkbtn forgot" onclick="logout()">Dieses Gerät abmelden</button></section>`;
  document.body.append(el); if (!matchMedia('(pointer:coarse)').matches) document.getElementById('lockpin').focus();
}
function lockKey(k) { const p = document.getElementById('lockpin'); p.value = k === 'C' ? '' : k === '⌫' ? p.value.slice(0, -1) : (p.value + k).slice(0, 6); }
async function unlock(e) {
  e.preventDefault(); if (Person.busy) return; const p = document.getElementById('lockpin'), pin = p.value, out = document.getElementById('lockMsg'); p.value = ''; Person.busy = true; out.innerHTML = '<div class="notice">Einen Moment …</div>';
  try {
    const { data, error } = await sbClient().functions.invoke('hb-person', { body: { action: 'pruefen', hotelId: S.hotelId, pin } });
    if (error) { let m = ''; try { m = (await error.context.json()).error; } catch {} throw Error(m || 'Keine Verbindung. Bitte noch einmal versuchen.'); }
    const other = Person.prev && Person.prev !== data.id; Person.now = { id: data.id, name: data.name }; Person.prev = data.id; Person.last = Date.now();
    const t = teamOf(data.id) || geraet().tablet?.team; if (Pin.frei) pinSperren(); if (t && Cloud.profile?.role !== 'kitchen') { S.role = 'staff'; S.staffTeam = t; }
    if (other || !editing()) { Asst.log = []; Asst.confirm = Asst.undo = null; if (other) S.page = 'overview'; render(); } else drawLock(); toast(`Hallo ${data.name.split(' ')[0]}`);
  } catch (x) { out.innerHTML = `<div class="notice red">${esc(x.message)}</div>`; }
  Person.busy = false;
}
function lockNow() { if (!isShared()) return; Person.now = null; if (Asst.open) toggleAsst(false); drawLock(); }
function shareDevice() {
  if (isAdmin()) { alert('Dieses Gerät ist mit einem Leitungskonto angemeldet. Dann hätte jeder am Tablet Zugriff auf alles.\n\nLeg unter „PIN und Rechte“ einen Tablet-Zugang an und melde dieses Gerät damit an.'); return; }
  if (!confirm('Auf diesem Gerät ab jetzt vor jeder Nutzung eine PIN verlangen? Ausschalten geht nur durch Abmelden.')) return;
  setGeraet({ shared: true }); Person.now = Person.prev = null; render();
}
['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => { Person.last = Date.now(); }, { passive: true }));
setInterval(() => { if (isShared() && Person.now && Date.now() - Person.last > LOCK_MIN * 60000) lockNow(); }, 10000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && isShared() && Person.now && Date.now() - Person.last > LOCK_MIN * 60000) lockNow(); });
function deviceNote() { if (!isCloud()) return ''; if (geraet().tablet?.leer) return ''; if (isShared()) return `<br><b>${esc(Person.now?.name || '')}</b> <button class="linkbtn" onclick="closeSheet();lockNow()">Person wechseln</button>`; return '<br><button class="linkbtn" onclick="shareDevice()">Als gemeinsames Tablet nutzen</button>'; }
function setTeamOf(id, team) { S.setup.teams = { ...(S.setup.teams || {}), [id]: team }; persist('settings'); addAudit('Team eines Mitarbeiters geändert'); toast(tr('saved_')); }

// ---------- Listen einlesen (Excel, CSV oder einfügen)
const IMP = {
  zimmer: { name: 'Zimmer', sheet: /^zimmer/i, hint: 'Zimmer und Preise gelten auch in GuestFlow. Mit einem Preis sind sie dort buchbar.', f: [['name', 'Zimmernummer', 1, /^(zimmer|zimmer-?(nr|nummer)|nummer|nr|name|raum)\.?$/i], ['typ', 'Zimmertyp', 1, /typ|kategorie|art/i], ['betten', 'Betten (Personen)', 1, /bett|person|belegung|pers/i, 'int'], ['preis', 'Preis pro Nacht', 1, /preis|rate|euro|€/i, 'num'], ['etage', 'Etage', 0, /etage|stock|geschoss/i, 'int']], ex: ['101', 'Doppelzimmer', '2', '89,00', '1'] },
  tische: { name: 'Tische', f: [['name', 'Tischnummer', 1, /^(tisch|tisch-?(nr|nummer)|nummer|nr|name)\.?$/i], ['plaetze', 'Plätze', 1, /pl[aä]tz|person|sitz/i, 'int'], ['bereich', 'Bereich', 0, /bereich|raum|ort/i]], ex: ['1', '4', 'Restaurant'] },
  mitarbeiter: { name: 'Mitarbeiter', sheet: /^(team|mitarbeiter|personal)$/i, hint: 'Jeder bekommt automatisch eine eigene PIN. Die Liste mit den PINs siehst du nur einmal, bitte gleich drucken.', f: [['name', 'Vor- und Nachname', 1, /name|mitarbeiter/i], ['team', 'Team', 0, /team|abteilung|bereich|position/i, 'team']], ex: ['Anna Muster', 'Housekeeping'] },
  lieferanten: { name: 'Lieferanten', f: [['name', 'Firma', 1, /^(firma|name|lieferant)/i], ['email', 'E-Mail', 0, /mail/i], ['telefon', 'Telefon', 0, /tel|handy|mobil/i], ['kundennummer', 'Kundennummer', 0, /kunden/i], ['liefertage', 'Liefertage', 0, /tag/i], ['notiz', 'Notiz', 0, /notiz|bemerkung/i]], ex: ['Getränke Muster', 'bestellung@beispiel.de', '05642 123', 'K-100', 'Di, Fr', ''] },
  lager: { name: 'Lagerartikel', sheet: /^(waren|lager|artikel|inventur)$/i, hint: 'Der Einkaufspreis gilt je Einheit. Er wird für den Wareneinsatz im Monat gebraucht.', f: [['name', 'Artikel', 1, /artikel|name|bezeichnung|produkt|^zutat|^ware/i], ['einheit', 'Einheit', 0, /einheit|^me$/i], ['bestand', 'Bestand', 0, /^(bestand|menge|ist)/i, 'num'], ['mindest', 'Mindestbestand', 0, /mind|soll/i, 'num'], ['preis', 'Einkaufspreis', 0, /preis|\bek\b/i, 'num'], ['packung', 'Preis gilt für wie viele Einheiten?', 0, /packung enthält|inhalt|gebinde|vpe/i, 'num'], ['lieferant', 'Lieferant', 0, /lieferant/i], ['lagerplatz', 'Lagerplatz', 0, /platz|lagerort|regal/i], ['barcode', 'Barcode', 0, /barcode|ean|gtin/i], ['bereich', 'Bereich', 0, /bereich|gruppe|kategorie/i, 'bereich']], ex: ['Mehl', 'kg', '10', '5', '0,89', '', 'Großhandel Muster', 'Regal 1', '', 'Küche'] },
  pruefungen: { name: 'Prüftermine', sheet: /^prüftermine$/i, f: [['name', 'Was wird geprüft?', 1, /^was|prüfung$|^name|gerät|anlage/i], ['letzte', 'Zuletzt geprüft', 0, /letzt/i, 'date'], ['intervall', 'Alle … Monate', 0, /monat|intervall|turnus/i, 'int'], ['naechste', 'Nächster Termin', 0, /nächst|naechst|fällig/i, 'date'], ['verantwortlich', 'Zuständig', 0, /zuständig|verantw|wer prüft|firma/i]], ex: ['Feuerlöscher', '01.03.2025', '24', '', 'Firma Muster'] }
};
const Imp = { kind: 'zimmer', rows: null, map: {}, sheets: null, res: null, busy: false };
async function unzip(buf) {
  const v = new DataView(buf), u = new Uint8Array(buf); let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw Error('Das ist keine Excel-Datei (.xlsx).');
  const files = {}; let p = v.getUint32(e + 16, true);
  for (let n = v.getUint16(e + 10, true); n--;) { const m = v.getUint16(p + 10, true), cs = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), name = new TextDecoder().decode(u.subarray(p + 46, p + 46 + nl)), o = v.getUint32(p + 42, true); files[name] = [m, cs, o]; p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
  return async name => { const f = files[name]; if (!f) return ''; const s = f[2] + 30 + v.getUint16(f[2] + 26, true) + v.getUint16(f[2] + 28, true), d = u.subarray(s, s + f[1]); return f[0] === 0 ? new TextDecoder().decode(d) : new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(); };
}
async function readXlsx(buf) {
  const get = await unzip(buf), xml = async n => new DOMParser().parseFromString(await get(n), 'text/xml'), all = (d, t) => [...d.getElementsByTagNameNS('*', t)];
  const str = all(await xml('xl/sharedStrings.xml'), 'si').map(x => all(x, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('')), rel = Object.fromEntries(all(await xml('xl/_rels/workbook.xml.rels'), 'Relationship').map(r => [r.getAttribute('Id'), r.getAttribute('Target')])), out = [];
  for (const s of all(await xml('xl/workbook.xml'), 'sheet')) {
    const t = rel[s.getAttribute('r:id') || s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id')] || '', d = await xml(t.startsWith('/') ? t.slice(1) : 'xl/' + t), rows = [];
    for (const r of all(d, 'row').slice(0, 3000)) { const row = []; let next = 0; for (const c of all(r, 'c')) { const ref = /^[A-Z]+/.exec(c.getAttribute('r') || ''), i = ref ? [...ref[0]].reduce((n, x) => n * 26 + x.charCodeAt(0) - 64, 0) - 1 : next, ty = c.getAttribute('t'), v = all(c, 'v')[0]?.textContent; next = i + 1; if (i > 60) continue; row[i] = ty === 's' ? str[+v] ?? '' : ty === 'inlineStr' ? all(c, 't').map(x => x.textContent).join('') : v === undefined || ty === 'e' ? '' : ty === 'str' ? v : ty === 'b' ? v : Number(v); } if (row.some(x => String(x ?? '').trim())) rows.push(Array.from(row, x => x ?? '')); }
    if (rows.length) out.push({ name: s.getAttribute('name'), rows });
  }
  if (!out.length) throw Error('In der Datei steht nichts.'); return out;
}
function readCsv(text) {
  const first = text.replace(/^\uFEFF/, ''), head = first.split(/\r?\n/)[0], sep = ['\t', ';', ','].sort((a, b) => head.split(b).length - head.split(a).length)[0], rows = []; let row = [], c = '', q = false;
  for (let i = 0; i < first.length; i++) { const x = first[i]; if (q) { if (x === '"') { if (first[i + 1] === '"') { c += x; i++; } else q = false; } else c += x; } else if (x === '"' && !c) q = true; else if (x === sep) { row.push(c); c = ''; } else if (x === '\n') { row.push(c.replace(/\r$/, '')); rows.push(row); row = []; c = ''; } else c += x; }
  if (c || row.length) { row.push(c.replace(/\r$/, '')); rows.push(row); } return rows.filter(r => r.some(x => x.trim()));
}
async function impFile(input) {
  const f = input.files?.[0]; if (!f) return; Imp.res = null;
  try {
    if (f.size > 15e6) throw Error('Die Datei ist zu groß.'); if (/\.xls$/i.test(f.name)) throw Error('Altes Excel-Format. Bitte in Excel als .xlsx speichern.');
    const buf = await f.arrayBuffer(); if (/\.xlsx$/i.test(f.name)) { impBest(await readXlsx(buf)); return; }
    let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { t = new TextDecoder('windows-1252').decode(buf); } Imp.sheets = null; impSet(readCsv(t));
  } catch (e) { toast(e.message || 'Die Datei konnte nicht gelesen werden.'); console.warn(e); input.value = ''; }
}
function impSheet(i) { Imp.sheet = i; impSet(Imp.sheets[i].rows); }
function impPaste(e) { const t = formVals(e).text; if (!t) return; Imp.sheets = null; Imp.res = null; impSet(readCsv(t)); }
function impSet(rows) {
  const F = IMP[Imp.kind].f, hit = r => F.filter(f => r.some(c => f[3].test(String(c).trim()))).length; let h = -1, best = 0; rows.slice(0, 15).forEach((r, i) => { if (hit(r) > best) { best = hit(r); h = i; } });
  if (best < Math.min(2, F.length)) h = -1; const headr = h >= 0 ? rows[h].map(c => String(c).trim()) : [], used = new Set(); Imp.map = {};
  F.forEach((f, i) => { const c = h >= 0 ? headr.findIndex((x, n) => !used.has(n) && f[3].test(x)) : i < rows[0].length ? i : -1; if (c >= 0) used.add(c); Imp.map[f[0]] = c; });
  Imp.head = headr; Imp.rows = rows.slice(h + 1); Imp.note = ''; const nc = Imp.map.name, hint = rows.slice(0, Math.max(h, 0)).flat().find(x => /platzhalter/i.test(x)); if (hint) Imp.note = `In der Datei steht: „${String(hint).slice(0, 160)}“ Bitte die Werte vorher prüfen.`;
  // Leere Vordruck-Zeilen und Beispiele gehören nicht zur Liste
  if (h >= 0 && nc >= 0) Imp.rows = Imp.rows.filter(r => { const v = String(r[nc] ?? '').trim(); return v ? !/^beispiel/i.test(v) : F.some(f => f[0] !== 'name' && Imp.map[f[0]] >= 0 && !/^0?$/.test(String(r[Imp.map[f[0]]] ?? '').trim())); });
  const da = headr.findIndex(x => /^vorhanden/i.test(x)); if (Imp.kind === 'pruefungen' && da >= 0) { const n = Imp.rows.length; Imp.rows = Imp.rows.filter(r => /^(ja|x)$/i.test(String(r[da]).trim())); if (n > Imp.rows.length) Imp.note = `${n - Imp.rows.length} Prüfungen stehen in deiner Liste nicht auf „Vorhanden: ja“ und werden ausgelassen.`; }
 formTouched = true; render(); formTouched = true;
}
const isoDate = x => { if (typeof x === 'number') return x > 20000 && x < 80000 ? new Date(Math.round((x - 25569) * 864e5)).toISOString().slice(0, 10) : null; const m = /^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/.exec(String(x).trim()) , i = /^(\d{4})-(\d\d)-(\d\d)/.exec(String(x).trim()), a = m ? [m[3].length === 2 ? '20' + m[3] : m[3], m[2].padStart(2, '0'), m[1].padStart(2, '0')] : i ? i.slice(1) : null; if (!a) return null; const s = a.join('-'), d = new Date(s + 'T12:00:00Z'); return isNaN(d) || d.toISOString().slice(0, 10) !== s ? null : s; };
const teamGuess = x => TEAMS.find(t => t.toLowerCase() === x.toLowerCase()) || teamIn(x) || (/empfang|front/i.test(x) ? 'Rezeption' : /koch|köch/i.test(x) ? 'Küche' : /kellner|restaurant/i.test(x) ? 'Service' : '');
function impCheck() {
  const F = IMP[Imp.kind].f, seen = new Set(), types = new Set(), ok = [], bad = [];
  Imp.rows.forEach((r, n) => {
    const o = {}, err = [];
    F.forEach(([k, label, must, , ty]) => {
      const raw = Imp.map[k] >= 0 ? r[Imp.map[k]] ?? '' : '', s = String(raw).trim(); if (!s) { if (must && !(Imp.kind === 'zimmer' && ['betten', 'preis'].includes(k))) err.push(label + ' fehlt'); return; }
      if (ty === 'num' || ty === 'int') { const v = typeof raw === 'number' ? raw : num(s.replace(/[^\d.,-]/g, '')); if (v === null || v < 0 || (ty === 'int' && !Number.isInteger(v) )) err.push(`${label}: „${s}“ ist keine gültige Zahl`); else o[k] = v; }
      else if (ty === 'date') { if (s === '0') return; const v = isoDate(raw); if (v) o[k] = v; else err.push(`${label}: „${s}“ ist kein Datum`); }
      else if (ty === 'team') { const v = teamGuess(s); if (v) o[k] = v; else err.push(`Team „${s}“ gibt es nicht. Möglich: ${TEAMS.join(', ')}`); }
      else if (ty === 'bereich') o[k] = /minibar/i.test(s) ? 'minibar' : /reinig|putz/i.test(s) ? 'reinigung' : 'sonstiges';
      else o[k] = s.slice(0, 200);
    });
    if (!err.length && Imp.kind === 'zimmer') { const t = o.typ.toLowerCase(); if (!(o.preis > 0 && o.betten > 0) && !types.has(t)) o.neuTyp = true; if (o.preis > 0 && o.betten > 0) types.add(t); }
    if (!err.length && Imp.kind === 'tische' && !(o.plaetze >= 1 && o.plaetze <= 60)) err.push('Plätze bitte zwischen 1 und 60');
    if (o.packung > 0 && o.preis !== undefined) o.preis = Math.round(o.preis / o.packung * 10000) / 10000; else if (o.packung === 0) err.push('Packung enthält 0'); delete o.packung;
    if (!err.length && o.intervall !== undefined && !(o.intervall >= 1 && o.intervall <= 120)) err.push('Monate bitte zwischen 1 und 120');
    if (!err.length && seen.has(o.name.toLowerCase())) err.push('steht doppelt in der Liste'); if (o.name) seen.add(o.name.toLowerCase());
    err.length ? bad.push([n + 1, r, err]) : ok.push(o);
  });
  return { ok, bad };
}
function importPage() {
  const D = IMP[Imp.kind], tabs = `<div class="btnrow daybar">${Object.entries(IMP).map(([k, x]) => `<button class="btn ${k === Imp.kind ? 'primary' : ''}" onclick="Imp.kind='${k}';Imp.rows=Imp.sheets=Imp.res=null;render()">${x.name}</button>`).join('')}</div>`; let body = '';
  if (Imp.res) {
    const r = Imp.res; body = `<section class="card papersheet"><h2>${r.neu} ${D.name} neu angelegt</h2>${r.vorhanden ? `<p>${r.vorhanden} gab es schon. Die wurden nicht verändert.</p>` : ''}${r.pins?.length ? `<p><b>PINs für ${esc(S.property)}.</b> Diese Liste erscheint nur jetzt. Bitte drucken und jedem seine PIN einzeln geben.</p><div class="scroll"><table class="paper"><thead><tr><th>Name</th><th>Team</th><th>PIN</th></tr></thead><tbody>${r.pins.map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.team || '—')}</td><td><b>${esc(p.pin)}</b></td></tr>`).join('')}</tbody></table></div>` : ''}<div class="btnrow noprint">${r.pins?.length ? '<button class="btn primary" onclick="window.print()">Drucken</button>' : ''}<button class="btn" onclick="impDone()">Fertig</button></div></section>`;
  } else if (!Imp.rows) body = `<div class="grid">${pcList() ? `<section class="card s12 highlight"><h2>Direkt von diesem PC</h2><p>${pcList()[1]} übernehmen. Du siehst vorher, was angelegt wird. Die Excel-Datei bleibt unverändert.</p><button class="btn primary" onclick="impPc(this)">Lesen</button></section>` : ''}<section class="card s6"><h2>Datei auswählen</h2><p>Excel (.xlsx) oder CSV. Die Reihenfolge der Spalten ist egal.</p><input type="file" accept=".xlsx,.csv,.txt" aria-label="Datei" onchange="impFile(this)"><p><button class="linkbtn" onclick="impTemplate()">Leere Vorlage herunterladen</button></p></section>
    <section class="card s6"><h2>Oder aus Excel einfügen</h2><form onsubmit="impPaste(event)"><textarea name="text" rows="5" class="widearea" required placeholder="In Excel markieren, kopieren und hier einfügen"></textarea><button class="btn primary">Prüfen</button></form></section>
    <section class="card s12"><h2>Diese Spalten werden erkannt</h2><p>${D.f.map(f => f[2] ? `<b>${f[1]}</b>` : f[1]).join(', ')}</p><p class="muted">Fett = Pflicht.${D.hint ? ' ' + D.hint : ''} Was es schon gibt, bleibt unverändert.</p></section></div>`;
  else {
    const { ok, bad } = impCheck(), n = Math.max(...Imp.rows.map(r => r.length), 1), col = i => Imp.head[i] || 'Spalte ' + (i + 1) + (Imp.rows[0]?.[i] ? ` (${String(Imp.rows[0][i]).slice(0, 20)})` : '');
    body = `<section class="card"><h2>Spalten zuordnen</h2>${Imp.sheets?.length > 1 ? fld('Tabellenblatt', `<select onchange="impSheet(+this.value)">${Imp.sheets.map((s, i) => `<option value="${i}" ${i === Imp.sheet ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>`) : ''}<div class="formgrid three">${D.f.map(f => fld(f[1] + (f[2] ? ' *' : ''), `<select onchange="Imp.map['${f[0]}']=+this.value;render();formTouched=true"><option value="-1">—</option>${Array.from({ length: n }, (_, i) => `<option value="${i}" ${Imp.map[f[0]] === i ? 'selected' : ''}>${esc(col(i))}</option>`).join('')}</select>`)).join('')}</div></section>
    ${bad.length ? `<section class="card gap"><h2>${bad.length} ${bad.length === 1 ? 'Eintrag wird' : 'Einträge werden'} ausgelassen</h2>${bad.slice(0, 15).map(([i, r, e]) => `<div class="row"><div><b>Eintrag ${i}: ${esc(r.filter(x => String(x ?? '').trim()).slice(0, 3).join(', ').slice(0, 60))}</b><small>${esc(e.join(', '))}</small></div></div>`).join('')}${bad.length > 15 ? `<p class="muted">und ${bad.length - 15} weitere</p>` : ''}</section>` : ''}
    ${Imp.note ? `<div class="notice amber">${esc(Imp.note)}</div>` : ''}<section class="card gap"><h2>Das wird angelegt (${ok.length})</h2>${ok.length ? `<div class="scroll"><table class="paper"><thead><tr>${D.f.map(f => `<th>${f[0] === 'packung' ? '' : f[0] === 'preis' && Imp.kind === 'lager' ? 'Preis je Einheit' : f[1]}</th>`).join('')}</tr></thead><tbody>${ok.slice(0, 12).map(o => `<tr>${D.f.map(f => `<td>${f[4] === 'date' && o[f[0]] ? o[f[0]].split('-').reverse().join('.') : f[4] === 'num' && o[f[0]] !== undefined ? qty(o[f[0]]) : esc(o[f[0]] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${ok.length > 12 ? `<p class="muted">und ${ok.length - 12} weitere</p>` : ''}` : `<div class="empty">${Imp.rows.length ? 'Keine gültige Zeile. Bitte die Spalten oben zuordnen.' : 'In der Liste ist noch nichts ausgefüllt.'}</div>`}
    ${ok.some(o => o.neuTyp) ? '<div class="notice amber">Bei manchen Zimmern fehlen Preis oder Betten. Das klappt nur, wenn es den Zimmertyp schon gibt.</div>' : ''}<div class="btnrow"><button class="btn primary" ${ok.length && !Imp.busy ? '' : 'disabled'} onclick="impRun()">${ok.length} ${D.name} anlegen</button><button class="btn" onclick="Imp.rows=null;render()">Abbrechen</button></div></section>`;
  }
  return head(tr('import'), esc(S.property)) + (Imp.res ? '' : tabs) + body;
}
function impTemplate() { const D = IMP[Imp.kind]; csvDownload([D.f.map(f => f[1]), D.ex], `vorlage-${Imp.kind}.csv`); }
async function impRun() {
  if (Imp.busy) return; const { ok } = impCheck(), H = S.hotelId, kind = Imp.kind; if (ok.length > (kind === 'mitarbeiter' ? 100 : 1000)) { toast(`Bitte höchstens ${kind === 'mitarbeiter' ? 100 : 1000} Zeilen auf einmal.`); return; }
  if (!confirm(`${ok.length} ${IMP[kind].name} für „${S.property}“ anlegen?`)) return; Imp.busy = true; render(); formTouched = true;
  try {
    if (kind === 'mitarbeiter') {
      const { data, error } = await sbClient().functions.invoke('hb-person', { body: { action: 'anlegen', hotelId: H, personen: ok.map(o => o.name) } }); if (error) { let m = ''; try { m = (await error.context.json()).error; } catch {} throw Error(m || 'Keine Verbindung.'); }
      const team = Object.fromEntries(ok.map(o => [o.name.toLowerCase(), o.team])); data.neu.forEach(p => p.team = team[p.name.toLowerCase()]); if (H === S.hotelId && data.neu.some(p => p.team)) { S.setup.teams = { ...(S.setup.teams || {}), ...Object.fromEntries(data.neu.filter(p => p.team).map(p => [p.id, p.team])) }; persist('settings'); }
      Imp.res = { neu: data.neu.length, vorhanden: data.vorhanden, pins: data.neu };
    } else Imp.res = must(await sbClient().rpc('hb_import', { p_hotel: H, p_art: kind, p_zeilen: ok.map(({ neuTyp, ...o }) => o) }));
    addAudit(`Liste eingelesen: ${Imp.res.neu} ${IMP[kind].name}`); Imp.rows = Imp.sheets = null; Object.keys(Lazy).forEach(k => delete Lazy[k]); Outbox.reload = true; flush();
  } catch (e) { toast('Nichts angelegt: ' + (e.message || 'unbekannter Fehler')); console.warn(e); }
  Imp.busy = false; formTouched = false; render(); if (Imp.res?.pins?.length) formTouched = true; // PIN-Liste nicht durch Live-Neuigkeiten wegwischen
}
function impDone() { Imp.res = null; render(); }

// ---------- QR-Code im Zimmer
const QRBASE = 'https://novaworks-it.de/guestflow/buero/?zimmer=';
const Scan = { room: null, wait: new URLSearchParams(location.search).get('zimmer') };
if (Scan.wait) history.replaceState(null, '', location.pathname);
async function openScan() {
  if (!Scan.wait || !isCloud() || !Cloud.ready) return; const id = Scan.wait; Scan.wait = null;
  if (!/^[\w-]{2,40}$/.test(id)) return; let r = S.rooms.find(x => x.id === id);
  if (!r) { const { data } = await sbClient().from('rooms').select('hotel_id').eq('id', id).maybeSingle(), h = data && Cloud.hotels.find(x => x.id === data.hotel_id && x.id !== S.hotelId); if (h) { await switchHotel(h.name); r = S.rooms.find(x => x.id === id); } }
  if (!r) { toast('Dieses Zimmer gehört nicht zu deinem Hotel.'); return; } Scan.room = r.id; S.page = 'scan'; render();
}
function scanPage() {
  const r = S.rooms.find(x => x.id === Scan.room); if (!r) return head('Zimmer', '') + '<div class="empty">Bitte den QR-Code im Zimmer mit der Handykamera scannen.</div>';
  const b = (st, l, cls = '') => `<button class="btn big ${cls}" ${r.status === st ? 'disabled' : ''} onclick="scanSet('${st}')">${l}</button>`, tk = S.tickets.filter(t => t.room === r.no && t.status !== 'resolved');
  return head('Zimmer ' + esc(r.no), esc(S.property), `<span class="tag ${ROOM_COLOR[r.status]}">${tr('st_' + r.status)}</span>`) + `<div class="bigbtns">${b('cleaning', 'Ich fange an')}${b('inspect', 'Ist gereinigt', 'primary')}${b('clean', 'Kontrolliert und frei')}${b('dirty', 'Muss gereinigt werden')}<button class="btn big danger" onclick="showTicketForm('${esc(r.no)}')">Etwas ist defekt</button></div><div id="entryForm"></div>
    <section class="card gap"><h2>Offene Mängel</h2>${tk.map(t => `<div class="row"><div><b>${esc(t.title)}</b><small>gemeldet ${fmt(t.created)}</small></div></div>`).join('') || '<div class="empty">Keine</div>'}</section>${r.note ? `<div class="notice amber">Notiz: ${esc(r.note)}</div>` : ''}`;
}
function scanSet(st) { const r = S.rooms.find(x => x.id === Scan.room); if (!r) return; if (r.status === 'occupied' && st !== 'dirty' && !confirm('Das Zimmer ist belegt. Status trotzdem ändern?')) return; if (r.status === 'blocked' && !confirm('Das Zimmer ist gesperrt. Status trotzdem ändern?')) return;
  if (st === 'inspect') S.tasks.filter(t => isOpen(t) && t.team === 'Housekeeping' && t.room === r.no && /reinig/i.test(t.title)).forEach(t => { t.status = 'erledigt'; t.doneAt = nowIso(); persist('room', { ...r, status: st, updated: nowIso() }); persist('task', t); });
  setRoom(r.no, st); toast('Gespeichert'); }
function qrPage() {
  const code = r => { const q = qrcode(0, 'M'); q.addData(QRBASE + r.id); q.make(); return q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); };
  return head('QR-Codes für die Zimmer', 'Ausdrucken und innen im Zimmer anbringen, zum Beispiel im Schrank. Mitarbeiter scannen mit der Handykamera.', '<div class="btnrow noprint"><button class="btn primary" onclick="window.print()">Drucken</button><button class="btn" onclick="go(\'rooms\')">Zurück</button></div>') + `<div class="notice noprint">Ein Gast, der den Code scannt, sieht nur die Anmeldeseite.</div><div class="qrgrid">${S.rooms.map(r => `<div class="qr">${code(r)}<b>Zimmer ${esc(r.no)}</b><small>Nur für Mitarbeiter</small></div>`).join('') || emptyBox()}</div>`;
}

// ---------- Nachrichten aufs Handy
const PUSHK = () => [
  ...(S.role === 'owner' || buero() ? TEAMS : [S.staffTeam]).map(t => ['hb_aufgabe:' + t, 'Neue Aufgaben: ' + t]),
  ...(may('complaints') ? [['hb_beschwerde', 'Neue Beschwerden']] : []), ...(may('resto') ? [['hb_reservierung', 'Neue Tischreservierungen']] : []),
  ...(may('orders') ? [['bestellung', 'Bestellungen aus der Gäste-App']] : []), ...(may('wishes') || S.staffTeam === 'Housekeeping' ? [['gaestewunsch', 'Gästewünsche']] : []), ...(may('service') ? [['mangel', 'Gemeldete Mängel']] : []), ['sos', 'SOS-Notrufe von Gästen'], ['hb_dienst', 'Anfragen zum Einspringen'], ...(['admin', 'reception'].includes(Cloud.profile?.role) ? [['hb_dienst_leitung', 'Freie Schichten und Zusagen'], ['hb_nicht_da', 'Jemand hat Dienst und ist nicht eingestempelt']] : []), ...(may('mhd') ? [['hb_mhd', 'Ware läuft bald ab (morgens)']] : []), ...(Cloud.profile?.role === 'admin' ? [['hb_woche', 'Wochenbericht am Montag'], ['hb_ausfall', 'Büro-PC oder Küchenmonitor ausgefallen']] : [])
];
const pushSub = async () => { const r = await Promise.race([navigator.serviceWorker.ready, new Promise((_, n) => setTimeout(() => n(Error('Bitte die App neu laden und noch einmal versuchen.')), 6000))]); return [r, await r.pushManager.getSubscription()]; };
LOAD.push = async (c, H) => {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return { no: true };
  const [, sub] = await pushSub(); if (!sub) return { on: false }; const d = must(await c.from('team_push_abos').select('kategorien, hotel_id').eq('endpoint', sub.endpoint).maybeSingle()); return { on: !!d && d.hotel_id === H, kat: d?.kategorien || [] };
};
function pushPage() {
  return head(tr('push'), 'Meldungen auf dieses Gerät, auch wenn die App zu ist') + `<section class="card">${lazyBox(need('push'), 'push', d => {
    if (d.no) return `<h2>Hier geht das noch nicht</h2><p>${/iphone|ipad/i.test(navigator.userAgent) ? 'Am iPhone und iPad: In Safari auf „Teilen“ und dann „Zum Home-Bildschirm“ tippen. Danach die App von dort öffnen und wieder hierher gehen.' : 'Dieser Browser kann keine Nachrichten empfangen. Bitte Chrome oder Edge nutzen.'}</p>`;
    const k = PUSHK(), all = !d.on;
    return `${isShared() ? '<div class="notice amber">Dieses Gerät nutzen mehrere. Die Nachrichten sieht jeder, der davorsteht.</div>' : ''}<form onsubmit="pushOn(event)"><h2>${d.on ? 'Eingeschaltet auf diesem Gerät' : 'Was möchtest du bekommen?'}</h2>${k.map(([v, l]) => `<label class="check"><input type="checkbox" name="k" value="${esc(v)}" ${all ? (/^hb_aufgabe/.test(v) && S.role === 'owner' ? '' : 'checked') : d.kat.includes(v) ? 'checked' : ''}> ${l}</label>`).join('')}<div class="btnrow"><button class="btn primary">${d.on ? 'Auswahl speichern' : 'Einschalten'}</button>${d.on ? '<button type="button" class="btn" onclick="pushTest()">Testnachricht</button><button type="button" class="btn danger" onclick="pushOff()">Ausschalten</button>' : ''}</div></form><p class="muted">Gastnamen stehen nicht in den Reservierungs- und Beschwerde-Meldungen. Aufgaben werden mit ihrem Titel angezeigt, also dort keine Gastnamen eintragen. Erlaubt sind Nachrichten auch bei gesperrtem Bildschirm.</p>`; })}</section>`;
}
async function pushOn(e) {
  e.preventDefault(); const kat = [...new FormData(e.target).getAll('k')], done = busyForm(e); if (!kat.length) { toast('Bitte mindestens eine Art auswählen.'); return done(); }
  try {
    if (await Notification.requestPermission() !== 'granted') { toast('Der Browser blockiert Nachrichten. Bitte in den Einstellungen dieser Seite erlauben.'); return done(); }
    let [reg, sub] = await pushSub(); const key = must(await sbClient().rpc('team_push_schluessel')); if (!key) throw Error('Schlüssel fehlt');
    const raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - key.length % 4) % 4)), c => c.charCodeAt(0)); sub ||= await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw });
    const j = sub.toJSON(); if (!await act((c, H) => c.rpc('team_push_anmelden', { p_hotel: H, p_endpoint: sub.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_kategorien: [...kat, 'hb_test'], p_geraet: 'HausPilot ' + navigator.userAgent.slice(0, 90) }), 'Nachrichten eingeschaltet', 'push')) done();
  } catch (x) { console.warn(x); toast('Das hat nicht geklappt: ' + (x.message || 'unbekannter Fehler')); done(); }
}
function pushTest() { act((c, H) => c.rpc('hb_push_test', { p_hotel: H }), 'Testnachricht ist unterwegs'); }
async function pushEnd() { if (!('serviceWorker' in navigator) || !('PushManager' in window)) return; const [, sub] = await pushSub(); if (sub) { await sbClient().rpc('team_push_abmelden', { p_endpoint: sub.endpoint }); await sub.unsubscribe(); } }
async function pushOff() { try { await pushEnd(); toast('Ausgeschaltet'); } catch { toast('Das hat nicht geklappt. Bitte noch einmal versuchen.'); } refresh('push'); }
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data?.page && isCloud() && may(e.data.page)) go(e.data.page); });
const startPage = new URLSearchParams(location.search).get('seite');

// ---------- Prüftermine (gemeinsam mit GuestFlow: pruefungen)
LOAD.checks = async (c, H) => { const [p, n] = await Promise.all([c.from('pruefungen').select('*').eq('hotel_id', H).order('naechste', { nullsFirst: false }), c.from('hb_pruefnachweise').select('*').eq('hotel_id', H).order('datum', { ascending: false }).limit(500)]); return { list: must(p), log: must(n) }; };
const CHECKS = { 'Feuerlöscher': 24, 'Heizung': 12, 'Brandmeldeanlage': 12, 'Aufzug': '', 'Elektrische Geräte': '', 'Elektrische Anlage': '', 'Trinkwasser (Legionellen)': '', 'Lüftung und Fettabzug': '', 'Schankanlage': '', 'Notbeleuchtung': '', 'Spielplatz': '' };
const checkTag = p => { const t = ymd(); return !p.naechste ? ['', 'Kein Termin'] : p.naechste < t ? ['red', 'Überfällig'] : p.naechste <= plusDays(t, p.vorlauf_tage ?? 7) ? ['amber', 'Bald fällig'] : ['green', 'In Ordnung']; };
const longDate = s => s ? s.split('-').reverse().join('.') : '—';
function checksPage() {
  return head(tr('checks'), 'Prüfungen und Wartungen mit Nachweis', `<div class="btnrow noprint"><button class="btn" onclick="window.print()">${tr('print')}</button><button class="btn primary" onclick="showCheck()">+ Prüfung</button></div>`) + `<div id="entryForm"></div>` + lazyBox(need('checks'), 'checks', d => `<section class="card">${d.list.map(p => { const [c, l] = checkTag(p), log = d.log.filter(n => n.pruefung_id === p.id); return `<div class="row"><div><b>${esc(p.name)}</b><small>Nächster Termin ${longDate(p.naechste)} · zuletzt ${longDate(p.letzte)}${p.intervall_monate ? ` · alle ${p.intervall_monate} Monate` : ''}${p.verantwortlich ? ' · ' + esc(p.verantwortlich) : ''}</small>${log.length ? `<details><summary>Nachweise (${log.length})</summary>${log.map(n => `<div class="row"><div><b>${longDate(n.datum)} · ${esc(n.ergebnis)}</b><small>${esc(n.durch)}${n.notiz ? ' · ' + esc(n.notiz) : ''}</small></div>${n.foto_pfad ? `<button class="btn noprint" onclick="showPath('${esc(n.foto_pfad)}')">Foto</button>` : ''}</div>`).join('')}</details>` : ''}</div><div class="btnrow"><span class="tag ${c}">${l}</span><button class="btn primary noprint" onclick="showCheckDone('${esc(p.id)}')">Geprüft</button>${canDelete() || may('checks') ? `<button class="btn noprint" onclick="showCheck('${esc(p.id)}')">Ändern</button>` : ''}</div></div>`; }).join('') || '<div class="empty">Noch keine Prüftermine. Lege sie einzeln an oder lies eine Liste ein.</div>'}</section>`) + '<p class="muted noprint">Abstände sind Vorschläge. Maßgeblich ist, was im Prüfbericht oder in der Vorschrift steht.</p>';
}
function showCheck(id) {
  const p = Lazy.checks?.data?.list.find(x => x.id === id) || { name: '', letzte: '', intervall_monate: 12, naechste: '', verantwortlich: '', vorlauf_tage: 14 };
  openForm(`<input type="hidden" name="id" value="${esc(id || '')}">` + fld('Was wird geprüft?', `<input name="name" list="checklist" required maxlength="150" value="${esc(p.name)}" onchange="const n=CHECKS[this.value];if(n!==undefined)this.form.m.value=n"><datalist id="checklist">${Object.keys(CHECKS).map(k => `<option>${k}</option>`).join('')}</datalist>`) + fld('Alle wie viele Monate? (leer = einmalig)', `<input type="number" name="m" min="1" max="120" value="${p.intervall_monate ?? ''}">`) + fld('Zuletzt geprüft', `<input type="date" name="last" max="${ymd()}" value="${p.letzte || ''}">`) + fld('Nächster Termin (leer = wird berechnet)', `<input type="date" name="next" value="${p.naechste || ''}">`) + fld('Zuständig', `<input name="who" maxlength="120" placeholder="z. B. Firma und Telefon" value="${esc(p.verantwortlich || '')}">`) + fld('Wie viele Tage vorher erinnern?', `<input type="number" name="days" min="0" max="120" required value="${p.vorlauf_tage ?? 14}">`), 'saveCheck(event)');
}
async function saveCheck(e) {
  const f = formVals(e), m = f.m ? +f.m : null; let next = f.next || null; if (!next && f.last && m) { const d = new Date(f.last + 'T12:00:00'), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + m); d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); next = ymd(d); }
  if (!next) { toast('Bitte den nächsten Termin eintragen, oder letzten Termin und Monate.'); return; } const done = busyForm(e), row = { name: f.name, intervall_monate: m, letzte: f.last || null, naechste: next, verantwortlich: f.who || null, vorlauf_tage: +f.days };
  if (await act((c, H) => f.id ? c.from('pruefungen').update(row).eq('id', f.id).select('id') : c.from('pruefungen').insert({ ...row, hotel_id: H }), tr('saved_'), 'checks')) { addAudit(`Prüftermin ${f.id ? 'geändert' : 'angelegt'}: ${f.name}`); dueChecks(); } else done();
}
function showCheckDone(id) { const p = Lazy.checks.data.list.find(x => x.id === id); openForm(`<input type="hidden" name="id" value="${esc(id)}">` + fld(`${esc(p.name)}: geprüft am`, `<input type="date" name="day" required max="${ymd()}" value="${ymd()}">`) + fld('Geprüft durch', `<input name="who" required maxlength="120" value="${esc(p.verantwortlich || '')}">`) + fld('Ergebnis', '<select name="res"><option>ohne Mängel</option><option>mit Mängeln</option><option>nicht bestanden</option></select>') + fld('Foto vom Prüfbericht oder der Plakette', '<input type="file" name="photo" accept="image/*">') + fld('Notiz', '<textarea name="note" maxlength="1000"></textarea>', 'wide'), 'saveCheckDone(event)'); }
async function saveCheckDone(e) {
  const f = formVals(e), done = busyForm(e), p = Lazy.checks.data.list.find(x => x.id === f.id); let path = null;
  if (f.photo?.size) { path = `${S.hotelId}/pruefung-${crypto.randomUUID()}.jpg`; try { const { error } = await sbClient().storage.from('maintenance-photos').upload(path, await shrinkPhoto(f.photo), { contentType: 'image/jpeg' }); if (error) throw error; } catch { if (!confirm('Das Foto konnte nicht hochgeladen werden. Ohne Foto speichern?')) return done(); path = null; } }
  if (!await act(c => c.rpc('hb_pruefung_erledigt', { p_id: f.id, p_datum: f.day, p_durch: f.who, p_ergebnis: f.res, p_notiz: f.note || null, p_foto: path }), 'Nachweis gespeichert', 'checks')) return done();
  addAudit(`Prüfung eingetragen: ${p.name}, ${f.res}`); dueChecks(); if (f.res !== 'ohne Mängel' && may('service') && confirm('Soll dazu gleich ein Mangel für die Wartung angelegt werden?')) { S.page = 'service'; render(); showTicketForm(''); const t = document.querySelector('#entryForm [name=title]'); if (t) { t.value = `${p.name}: Mangel aus Prüfung`.slice(0, 100); formTouched = true; } }
}
async function showPath(path) { const { data, error } = await sbClient().storage.from('maintenance-photos').createSignedUrl(path, 300); if (error) { toast('Foto kann gerade nicht geladen werden.'); return; } const o = document.createElement('button'); o.className = 'photo'; o.setAttribute('aria-label', 'Foto schließen'); const img = new Image(); img.alt = 'Prüfnachweis'; img.src = data.signedUrl; o.append(img); o.onclick = () => o.remove(); document.body.append(o); o.focus(); }
async function dueChecks() { if (!isCloud()) return; const H = S.hotelId, { data } = await sbClient().from('pruefungen').select('id, name, naechste, vorlauf_tage').eq('hotel_id', H).not('naechste', 'is', null).lte('naechste', plusDays(ymd(), 120)); if (H !== S.hotelId || !data) return; S.checks = data.filter(p => p.naechste <= plusDays(ymd(), p.vorlauf_tage ?? 7)); safeRender(); }

// ---------- Stammgäste (nur mit Einwilligung)
const normN = s => String(s || '').toLowerCase().replace(/\b(?:herrn?|frau|familie|fam\.?|dr\.?|prof\.?)(?=\s|$)/g, ' ').replace(/[^\wäöüß]+/g, ' ').trim(), normK = s => { const x = String(s || '').toLowerCase().trim(); return x.includes('@') ? x : x.replace(/\D/g, '').replace(/^(?:0049|49|0)/, ''); };
function regular(name, contact) {
  if (!S.regulars?.length || !normN(name)) return null; const n = normN(name), k = normK(contact), l = S.regulars.filter(g => { const a = normN(g.name); return a === n || (n.length > 3 && !n.includes(' ') && a.split(' ').at(-1) === n) || (a.length > 3 && !a.includes(' ') && n.split(' ').at(-1) === a); });
  const sure = k.length > 4 && l.find(g => normK(g.kontakt) === k); if (sure) return { g: sure, sure: true }; const open = l.filter(g => !(k.length > 4 && normK(g.kontakt).length > 4)); return open.length === 1 ? { g: open[0], sure: false } : null;
}
function regularNote(name, contact) { if (!may('regulars')) return ''; const r = regular(name, contact); if (!r) return ''; return `<div class="regular"><b>${r.sure ? 'Stammgast' : 'Vielleicht Stammgast ' + esc(r.g.name) + ', bitte nachfragen'}</b>${r.g.allergien ? ` <span class="txt-red">Allergien laut Kartei: ${esc(r.g.allergien)}</span>` : ''}${r.g.wuensche ? ` ${esc(r.g.wuensche)}` : ''}</div>`; }
let regSearch = '';
function regularsPage() {
  return head(tr('regulars'), 'Wünsche und Allergien für den nächsten Besuch', '<button class="btn primary" onclick="showRegular()">+ Stammgast</button>') + `<div id="entryForm"></div><section class="card"><input class="search" placeholder="Name suchen" value="${esc(regSearch)}" oninput="regSearch=this.value;filterRows(this,'#regrows .row')"><div id="regrows">${[...(S.regulars || [])].sort((a, b) => a.name.localeCompare(b.name, 'de')).map(g => `<div class="row" data-q="${esc(g.name.toLowerCase())}" ${regSearch && !g.name.toLowerCase().includes(regSearch.toLowerCase()) ? 'hidden' : ''}><div><b>${esc(g.name)}</b><small>${esc([g.kontakt, g.wuensche].filter(Boolean).join(' · ') || '—')}</small>${g.allergien ? `<small class="txt-red">Allergien: ${esc(g.allergien)}</small>` : ''}<small>Einwilligung ${esc(g.einwilligung_art)}, ${longDate(g.einwilligung_am)}</small></div><div class="btnrow"><button class="btn" onclick="showRegular('${esc(g.id)}')">Ändern</button><button class="btn danger" onclick="dropRegular('${esc(g.id)}')">Löschen</button></div></div>`).join('') || '<div class="empty">Noch keine Stammgäste.</div>'}</div><p class="muted">Nur Gäste eintragen, die zugestimmt haben. Allergien sind Gesundheitsdaten, dafür braucht ihr eine ausdrückliche Zustimmung, am besten schriftlich. Widerruft ein Gast, bitte löschen. Die Küche sieht diese Kartei nicht.</p></section>`;
}
function showRegular(id) {
  const g = S.regulars.find(x => x.id === id) || { name: '', kontakt: '', wuensche: '', allergien: '', einwilligung_am: ymd(), einwilligung_art: 'schriftlich' };
  openForm(`<input type="hidden" name="id" value="${esc(id || '')}">` + fld('Vor- und Nachname', `<input name="name" required maxlength="120" value="${esc(g.name)}">`) + fld('Telefon oder E-Mail', `<input name="kontakt" maxlength="160" value="${esc(g.kontakt || '')}">`) + fld('Wünsche', `<textarea name="wuensche" maxlength="1000" placeholder="z. B. ruhiges Zimmer, Tisch am Fenster">${esc(g.wuensche || '')}</textarea>`) + fld('Allergien', `<textarea name="allergien" maxlength="500">${esc(g.allergien || '')}</textarea>`) + fld('Zustimmung erhalten am', `<input type="date" name="am" required max="${ymd()}" value="${g.einwilligung_am}">`) + fld('Wie?', `<select name="art">${['schriftlich', 'E-Mail', 'mündlich'].map(x => `<option ${x === g.einwilligung_art ? 'selected' : ''}>${x}</option>`).join('')}</select>`) + `<label class="check"><input type="checkbox" required ${id ? 'checked' : ''}> Der Gast hat zugestimmt, dass wir diese Angaben speichern</label>`, 'saveRegular(event)');
}
async function saveRegular(e) {
  const f = formVals(e), done = busyForm(e), row = { name: f.name, kontakt: f.kontakt || null, wuensche: f.wuensche || null, allergien: f.allergien || null, einwilligung_am: f.am, einwilligung_art: f.art };
  if (await act((c, H) => f.id ? c.from('hb_stammgaeste').update(row).eq('id', f.id).select('id') : c.from('hb_stammgaeste').insert({ ...row, hotel_id: H }), tr('saved_'))) { addAudit(`Stammgast ${f.id ? 'geändert' : 'angelegt'}`); await loadRegulars(); render(); } else done();
}
async function dropRegular(id) { if (await loeschOk('Diesen Stammgast endgültig löschen?') && await act(c => c.from('hb_stammgaeste').delete().eq('id', id).select('id'), 'Gelöscht')) { addAudit('Stammgast gelöscht'); await loadRegulars(); render(); } }
async function loadRegulars() { const H = S.hotelId; if (!isCloud() || Cloud.profile?.role === 'kitchen') { S.regulars = []; return; } const { data, error } = await sbClient().from('hb_stammgaeste').select('*').eq('hotel_id', H).limit(5000); if (!error && H === S.hotelId) S.regulars = data; }

// ---------- Monatsauswertung
let monthOff = 0;
LOAD.month = async (c, H, m) => { const [y, n] = m.split('-').map(Number), vor = `${n === 1 ? y - 1 : y}-${String(n === 1 ? 12 : n - 1).padStart(2, '0')}-01`, [a, b] = await Promise.all([c.rpc('hb_monat', { p_hotel: H, p_monat: m }), c.rpc('hb_monat', { p_hotel: H, p_monat: vor })]); return { a: must(a), b: must(b) }; };
const monthKey = off => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + off); return ymd(d); };
function monthPage() {
  const m = monthKey(monthOff), key = 'month|' + m, name = new Date(m + 'T12:00').toLocaleDateString('de-DE', { month: 'long', year: 'numeric' }), h = n => n.toLocaleString('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: 1 });
  return head(tr('month'), esc(S.property) + ' · ' + name, `<div class="btnrow noprint"><button class="btn" onclick="monthOff--;render()">Vorheriger</button><button class="btn" ${monthOff >= 0 ? 'disabled' : ''} onclick="monthOff++;render()">Nächster</button><button class="btn" onclick="window.print()">${tr('print')}</button></div>`) + lazyBox(need(key), key, ({ a, b }) => {
    const occ = x => x.zimmer ? x.zimmernaechte / (x.zimmer * x.tage) * 100 : null, sum = x => x.stunden.reduce((n, s) => n + +s.stunden, 0), part = monthOff === 0, k = (l, v, vor) => `<div class="kpi"><b>${v}</b><small>${l}</small><small>Vormonat ${vor}</small></div>`, pc = x => x === null ? '—' : h(x) + ' %', top = (l, f) => l.map(x => `<div class="row"><b>${f(x)[0]}</b><span>${f(x)[1]}</span></div>`).join('') || '<div class="empty">Nichts erfasst</div>';
    return `${part ? `<div class="notice amber">Der Monat läuft noch. Gezählt wird bis einschließlich heute, der Vormonat ist vollständig.</div>` : ''}${S.setup.loeschtage && -monthOff * 30 + 30 > +S.setup.loeschtage ? '<div class="notice amber">Ältere Einträge wurden durch eure Löschfrist schon entfernt. Die Zahlen können zu niedrig sein.</div>' : ''}
    <div class="kpis six">${k('Auslastung Zimmer', pc(occ(a)), pc(occ(b)))}${k('Gästenächte', a.gaestenaechte, b.gaestenaechte)}${k('Reservierte Gäste im Restaurant', a.restaurant, b.restaurant)}${k(`Kasse (${a.abschluesse} Abschlüsse)`, eur(a.kasse), eur(b.kasse))}${k('Wareneinsatz', eur(a.waren), eur(b.waren))}${k('Gestempelte Stunden', h(sum(a)), h(sum(b)))}</div>
    <div class="grid"><section class="card s6"><h2>Stunden je Mitarbeiter</h2>${top(a.stunden, x => [esc(x.name), h(+x.stunden) + ' Std.'])}${a.stempel_offen ? `<div class="notice amber">${a.stempel_offen}× wurde nicht ausgestempelt. Diese Zeiten fehlen in der Summe.</div>` : ''}<p class="muted">Pausen sind nicht abgezogen, wenn sie nicht gestempelt wurden.</p></section>
    <section class="card s6"><h2>Teuerste Waren im Verbrauch</h2>${top(a.waren_top, x => [esc(x.name), eur(x.betrag)])}${a.waren_ohne_preis ? `<div class="notice amber">${a.waren_ohne_preis} verbrauchte Artikel haben keinen Einkaufspreis und fehlen in der Summe.</div>` : ''}<p class="muted">Zählt nur, was im Lager als entnommen gebucht wurde.</p></section>
    <section class="card s6"><h2>Mängel: ${a.maengel} gemeldet, ${a.maengel_offen} noch offen</h2>${top(a.maengel_zimmer, x => ['Zimmer ' + esc(x.zimmer), x.anzahl + '×'])}${a.maengel_art.filter(x => x.anzahl > 1).length ? `<h2 class="sub">Mehrfach gemeldet</h2>${top(a.maengel_art.filter(x => x.anzahl > 1), x => [esc(cap(x.art)), x.anzahl + '×'])}` : ''}</section>
    <section class="card s6"><h2>Beschwerden</h2>${top(a.beschwerden, x => [esc(x.art || 'Sonstiges'), x.anzahl + '×'])}<h2 class="sub">Bestellungen über die Gäste-App</h2><div class="row"><b>${a.bestellungen.anzahl} Bestellungen</b><span>${eur(a.bestellungen.betrag)}</span></div></section></div><p class="muted">Kasse kommt aus euren Tagesabschlüssen. Bei Portal-Kalendern zählt das Zimmer als belegt, die Personenzahl fehlt.</p>`; });
}

// ================================================================
// v13: Suche, Startklar-Prüfung, Listen vom PC, Update-Hinweis
// ================================================================
// ---------- Suche über alles
const Find = { hits: [] };
function findAll(q) {
  const w = q.toLowerCase().split(/\s+/).filter(Boolean), out = [], add = (page, kind, title, text, run, extra = '') => { if (!may(page)) return; const h = (kind + ' ' + title + ' ' + text + ' ' + extra).toLowerCase(); if (w.every(x => h.includes(x))) { const t = title.toLowerCase(); out.push({ kind, title, text, run, score: (t.startsWith(w[0]) || t.split(/\s+/).some(y => y === w[0]) ? 2 : t.includes(w[0]) ? 1 : 0) }); } };
  if (!w.length || q.trim().length < 2 && !/^\d+$/.test(q.trim())) return [];
  S.rooms.forEach(r => { const s = may('inbox') && allStays().find(x => x.room === r.no && x.from <= ymd() && x.to >= ymd() && x.status !== 'abgereist'); add('rooms', 'Zimmer', 'Zimmer ' + r.no, tr('st_' + r.status) + (r.note ? ' · ' + r.note : '') + (s ? ' · ' + s.guest : ''), () => { if (isCloud()) { Scan.room = r.id; S.page = 'scan'; render(); } else go('rooms'); }); });
  if (may('inbox')) allStays().forEach(s => add('day_', 'Gast', s.guest, `${s.room ? 'Zimmer ' + s.room : 'ohne Zimmer'} · ${dmy(s.from)} bis ${dmy(s.to)}`, () => { dayOffset = Math.max(0, Math.min(6, Math.round((new Date(s.from > ymd() ? s.from : ymd()) - new Date(ymd())) / 864e5))); go('day_'); }, (s.contact || '') + ' ' + (s.note || '')));
  S.resv.filter(r => r.date >= ymd() && r.status !== 'storniert').forEach(r => add('resto', 'Tisch', r.guest, `${dmy(r.date)}, ${r.time} Uhr · ${r.persons} Pers.${r.table ? ' · Tisch ' + tableNo(r.table) : ''}`, () => { restoDay = Math.max(0, Math.min(6, Math.round((new Date(r.date) - new Date(ymd())) / 864e5))); go('resto'); }, (r.contact || '') + ' ' + (r.note || '')));
  (S.regulars || []).forEach(g => add('regulars', 'Stammgast', g.name, [g.wuensche, g.allergien && 'Allergien: ' + g.allergien].filter(Boolean).join(' · '), () => { regSearch = g.name; go('regulars'); }, g.kontakt || ''));
  visibleTasks().filter(isOpen).forEach(t => add('tasks', 'Aufgabe', t.title, t.team + (t.due ? ' · fällig ' + fmt(t.due) : ''), () => go('tasks'), (t.desc || '') + (t.room ? ' zimmer ' + t.room : '')));
  S.tickets.filter(t => t.status !== 'resolved').forEach(t => add('service', 'Mangel', t.title, t.room ? 'Zimmer ' + t.room : '', () => { ticketFilter = { room: t.room, done: false }; go('service'); }, t.desc || ''));
  S.lost.filter(x => ['open', 'found'].includes(x.status)).forEach(x => add('lost', 'Fundsache', x.text, x.place, () => go('lost'), x.note || ''));
  S.complaints.filter(c => c.status !== 'gelöst').forEach(c => add('complaints', 'Beschwerde', c.kind, c.text, () => go('complaints'), c.guest + ' ' + c.room));
  S.inbox.filter(m => m.status !== 'Erledigt').forEach(m => add('inbox', 'Anfrage', m.subject, m.guest, () => go('inbox'), m.text));
  (Lazy.stock?.data?.items || []).forEach(i => add('stock', 'Lager', i.name, `${qty(i.bestand)} ${i.einheit}${i.lagerplatz ? ' · ' + i.lagerplatz : ''}`, () => { stockSearch = i.name; go('stock'); }));
  wissen().forEach(k => add('knowledge', 'Wissen', k.t, k.x.slice(0, 90), () => go('knowledge'), k.x));
  navFor().forEach(p => add(p, 'Bereich', tr(p), '', () => go(p)));
  if (may('apps')) allApps().forEach(a => add('apps', a.group === 'Programme' || a.group === 'Online' ? 'Programm' : 'Liste', a.name, a.hint || a.group, () => openApp(a.id)));
  return out.sort((a, b) => b.score - a.score).slice(0, 14);
}
function drawFind(v) {
  const box = document.getElementById('findbox'); Find.hits = v.trim() ? findAll(v) : []; box.hidden = !v.trim();
  box.innerHTML = Find.hits.map((h, i) => `<button role="option" onclick="pickFind(${i})"><span class="tag">${h.kind}</span><span><b>${esc(h.title)}</b>${h.text ? `<small>${esc(h.text)}</small>` : ''}</span></button>`).join('') || '<div class="empty">Nichts gefunden</div>';
}
function closeFind() { const i = document.getElementById('find'); if (i) { i.value = ''; i.blur(); } const b = document.getElementById('findbox'); if (b) b.hidden = true; }
function pickFind(i) { const h = Find.hits[i]; if (!h) return; if (formTouched && !confirm('Deine Eingabe ist noch nicht gespeichert. Trotzdem wechseln?')) return; closeFind(); formTouched = false; h.run(); }
document.addEventListener('DOMContentLoaded', () => {
  const i = document.getElementById('find'); if (!i) return; i.addEventListener('focus', () => { if (isCloud() && Cloud.ready && may('stock')) need('stock'); });
  i.addEventListener('input', () => drawFind(i.value)); i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pickFind(0); } if (e.key === 'Escape') closeFind(); if (e.key === 'ArrowDown') { e.preventDefault(); document.querySelector('#findbox button')?.focus(); } });
  document.getElementById('findbox').addEventListener('keydown', e => { const t = document.activeElement; if (e.key === 'ArrowDown') { e.preventDefault(); t.nextElementSibling?.focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (t.previousElementSibling || i).focus(); } if (e.key === 'Escape') closeFind(); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.finder')) document.getElementById('findbox').hidden = true; });
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); i.focus(); i.select(); } });
});

// ---------- Neue Version bereit
const Upd = { state: '' };
const onPc = () => location.host === '127.0.0.1:47831';
async function checkUpdate() {
  if (document.hidden || Upd.state) return; const own = parseInt((document.querySelector('.ver')?.textContent || '').slice(1)); if (!own) return;
  try {
    if (onPc()) { const v = parseInt((await fetch('/__hb').then(r => r.text())).split(' ')[1]); if (v > own) Upd.state = 'neu laden'; else { const r = await fetch('/__update', { headers: { 'X-Hotelbuero': '1' } }); if (r.ok && (await r.text()) === '1') Upd.state = 'neu starten'; } }
    else { const v = parseInt((/class="ver">v(\d+)/.exec(await fetch('index.html?v=' + Date.now(), { cache: 'no-store' }).then(r => r.text())) || [])[1]); if (v > own) Upd.state = 'neu laden'; }
  } catch {}
  if (Upd.state) drawUpdate();
}
function drawUpdate() { if (!Upd.state || document.getElementById('upd')) return; const d = document.createElement('div'); d.id = 'upd'; d.className = 'noprint'; d.innerHTML = `<span>Eine neue Version ist da.</span><button class="btn primary" onclick="doUpdate(this)">Jetzt aktualisieren</button><button class="btn" onclick="this.parentNode.remove()">Später</button>`; document.body.append(d); }
async function doUpdate(b) {
  if (Outbox.jobs.length) { toast('Bitte kurz warten, es wird noch gespeichert.'); return; } if (editing() && !confirm('Deine Eingabe ist noch nicht gespeichert. Trotzdem aktualisieren?')) return; b.disabled = true; b.textContent = 'Einen Moment …';
  if (Upd.state === 'neu starten') {
    const own = (await fetch('/__hb').then(r => r.text()).catch(() => '')); try { await fetch('/__restart', { method: 'POST', headers: { 'X-Hotelbuero': '1' } }); } catch {}
    let ok = false; for (let i = 0; i < 40 && !ok; i++) { await new Promise(r => setTimeout(r, 500)); ok = await fetch('/__hb').then(r => r.text()).then(t => t !== own, () => false); }
    if (!ok) { toast('Das hat nicht geklappt. Bitte das Fenster schließen und das Programm neu öffnen.'); b.disabled = false; b.textContent = 'Jetzt aktualisieren'; return; }
  }
  formTouched = false; location.reload();
}
setInterval(checkUpdate, 10 * 60000); setTimeout(checkUpdate, 8000); document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(checkUpdate, 1500); });

// ---------- Startklar: Was fehlt noch, welche Verbindung geht?
const TABURL = 'https://novaworks-it.de/guestflow/buero/index.html';
const tryIt = async (f, ms = 9000) => { try { return await Promise.race([f(), new Promise((_, n) => setTimeout(() => n(Error('Zeit überschritten')), ms))]); } catch (e) { console.warn('Prüfung', e); return { fail: true }; } };
LOAD.ready = async (c, H) => {
  const cnt = async (t, f = x => x) => { const r = await f(c.from(t).select('id', { count: 'exact', head: true }).eq('hotel_id', H)); if (r.error) throw r.error; return r.count ?? 0; }, t0 = performance.now();
  const base = must(await c.from('hotels').select('tagesbericht_aktiv, tagesbericht_email').eq('id', H).maybeSingle()) || {}, ms = Math.round(performance.now() - t0);
  const [emp, acc, items, low, sup, dish, chk, kon, azu, cal, pms, bak, fn, web, push] = await Promise.all([
    tryIt(async () => must(await c.from('employees').select('id, active').eq('hotel_id', H)).filter(e => e.active)), tryIt(async () => must(await c.from('admin_hotel_access').select('user_id').eq('hotel_id', H)).length), tryIt(() => cnt('inventory_items')), tryIt(() => cnt('inventory_items', q => q.is('einkaufspreis', null))), tryIt(() => cnt('lieferanten')), tryIt(() => cnt('menu_items')), tryIt(() => cnt('pruefungen')),
    tryIt(async () => must(await c.rpc('kontora_verbindung_status', { p_hotel: H })) || {}), tryIt(async () => must(await c.rpc('azubihub_status', { p_hotel: H })) || {}), tryIt(async () => must(await c.from('externe_kalender').select('name, letzter_abgleich, letzter_fehler').eq('hotel_id', H))), tryIt(() => cnt('pms_verbindungen')), tryIt(async () => must(await c.rpc('datensicherung_status'))),
    tryIt(async () => { const { error } = await c.functions.invoke('hb-person', { body: { action: 'pruefen', hotelId: H, pin: 'x' } }); if (!error) return true; let m = ''; try { m = (await error.context.json()).error; } catch {} if (/PIN nicht erkannt/.test(m)) return true; throw Error(m || 'keine Antwort'); }),
    tryIt(async () => { const r = await fetch(TABURL, { cache: 'no-store' }); if (!r.ok) return { v: 0 }; return { v: parseInt((/class="ver">v(\d+)/.exec(await r.text()) || [])[1]) || 0 }; }), tryIt(() => LOAD.push(c, H))]);
  const karte = Local.list ? await tryIt(async () => { const r = await fetch('/__karte', { headers: { 'X-Hotelbuero': '1' } }); if (!r.ok) throw Error('Kalkulator'); return true; }) : null;
  return { ms, base, emp, acc, items, low, sup, dish, chk, kon, azu, cal, pms, bak, fn, web, push, karte, at: nowIso() };
};
function readyList(d) {
  const bad = x => x?.fail, n = (x, one, many) => bad(x) ? 'Konnte nicht geprüft werden' : `${x} ${x === 1 ? one : many}`, own = parseInt((document.querySelector('.ver')?.textContent || '').slice(1)), noTeam = bad(d.emp) ? 0 : d.emp.filter(e => !teamOf(e.id)).length, imp = k => `Imp.kind='${k}';Imp.rows=Imp.res=null;go('import')`;
  // Zustand: ok, todo (nötig), opt (freiwillig), bad (Störung)
  const st = (x, need = true) => bad(x) ? 'bad' : x ? 'ok' : need ? 'todo' : 'opt', bk = d.bak && !bad(d.bak) ? d.bak : null, bkOld = bk && (!bk.ok || Date.now() - new Date(bk.letzte_ok || bk.at) > 30 * 3600e3), calErr = bad(d.cal) ? null : d.cal.find(k => k.letzter_fehler);
  return [['Einrichtung', [
    ['Hoteldaten', S.setupComplete ? 'ok' : 'todo', S.setupComplete ? `Check-in ab ${esc(S.setup.checkin)}, Frühstück ${esc(S.setup.breakfast)}` : 'Zeiten und Name eintragen', 'Einrichtung', "go('setup')"],
    ['Zimmer', st(S.rooms.length), n(S.rooms.length, 'Zimmer', 'Zimmer'), 'Einlesen', imp('zimmer')],
    ['Tische', st(S.tables.length), n(S.tables.length, 'Tisch', 'Tische'), 'Einlesen', imp('tische')],
    ['Mitarbeiter mit PIN', st(bad(d.emp) ? d.emp : d.emp.length), bad(d.emp) ? 'Konnte nicht geprüft werden' : n(d.emp.length, 'Mitarbeiter', 'Mitarbeiter'), 'Einlesen', imp('mitarbeiter')],
    ...(!bad(d.emp) && d.emp.length ? [['Team je Mitarbeiter', noTeam ? 'todo' : 'ok', noTeam ? `${noTeam} ohne Team` : 'Alle zugeordnet', 'Zuordnen', "go('team')"]] : []),
    ['Lagerartikel', st(d.items, false), bad(d.items) ? 'Konnte nicht geprüft werden' : n(d.items, 'Artikel', 'Artikel') + (d.items && d.low > 0 ? `, ${d.low} ohne Einkaufspreis` : ''), 'Einlesen', imp('lager')],
    ['Lieferanten', st(d.sup, false), n(d.sup, 'Lieferant', 'Lieferanten'), 'Einlesen', imp('lieferanten')],
    ['Speisekarte', st(d.dish, false), n(d.dish, 'Gericht', 'Gerichte'), 'Öffnen', "go('menu')"],
    ['Prüftermine', st(d.chk, false), n(d.chk, 'Prüfung', 'Prüfungen'), 'Einlesen', imp('pruefungen')],
    ['Regelmäßige Aufgaben', st(S.routines.filter(r => r.active).length, false), n(S.routines.filter(r => r.active).length, 'aktive Aufgabe', 'aktive Aufgaben'), 'Öffnen', "go('routines')"]]],
  ['Verbindungen', [
    ['GuestFlow-Datenbank', d.ms > 1500 ? 'opt' : 'ok', d.ms > 1500 ? `Langsam (${qty(d.ms / 1000)} Sek.), bitte WLAN prüfen` : `Antwort in ${d.ms} ms`, '', ''],
    ['PIN-Anmeldung', bad(d.fn) ? 'bad' : 'ok', bad(d.fn) ? 'Der Dienst antwortet nicht' : 'Dienst antwortet', '', ''],
    ['Fassung für Tablet und Handy', bad(d.web) ? 'bad' : d.web.v >= own ? 'ok' : 'todo', bad(d.web) ? 'Konnte nicht geprüft werden' : !d.web.v ? 'Noch nicht hochgeladen. Im Ordner „NOVA“ auf „HausPilot ins Internet hochladen“ doppelklicken' : d.web.v < own ? `Online ist noch v${d.web.v}. Bitte neu hochladen` : `v${d.web.v} ist online`, '', ''],
    ...(onPc() ? [['Programme auf diesem PC', Local.list?.length ? 'ok' : 'bad', Local.list?.length ? `${Local.list.filter(a => a.group === 'Programme').length} Programme, ${Local.list.filter(a => a.group !== 'Programme').length} Listen` : 'Ordner „Kussmann Übernahme“ nicht gefunden', 'Öffnen', "go('apps')"], ['Speisen-Kalkulator', bad(d.karte) ? 'bad' : 'ok', bad(d.karte) ? 'Datei nicht lesbar' : 'Lesbar', 'Speisekarte', "go('menu')"]] : []),
    ['Kontora', st(bad(d.kon) ? d.kon : d.kon.verbunden, false), bad(d.kon) ? 'Konnte nicht geprüft werden' : d.kon.verbunden ? 'Verbunden' : 'Nicht verbunden', d.kon?.verbunden ? '' : 'Verbinden', "go('links')"],
    ['AzubiHub', bad(d.azu) || d.azu.fehler ? 'bad' : d.azu.verbunden ? 'ok' : 'opt', bad(d.azu) ? 'Konnte nicht geprüft werden' : d.azu.fehler ? esc(d.azu.fehler) : d.azu.verbunden ? 'Verbunden' : 'Nicht verbunden', d.azu?.verbunden ? '' : 'Verbinden', "go('links')"],
    ['Buchungsportale', bad(d.cal) || calErr ? 'bad' : d.cal.length || d.pms > 0 ? 'ok' : 'opt', bad(d.cal) ? 'Konnte nicht geprüft werden' : calErr ? `${esc(calErr.name)}: ${esc(calErr.letzter_fehler)}` : d.cal.length ? n(d.cal.length, 'Kalender verbunden', 'Kalender verbunden') : d.pms > 0 ? 'Hotelsystem verbunden' : 'Kein Kalender verbunden', 'Öffnen', "go('channels')"],
    ['Nachrichten auf diesem Gerät', d.push?.on ? 'ok' : 'opt', bad(d.push) ? 'Konnte nicht geprüft werden' : d.push.no ? 'Hier nicht möglich' : d.push.on ? 'Eingeschaltet' : 'Ausgeschaltet', 'Öffnen', "go('push')"],
    ['Morgenbericht', d.base.tagesbericht_aktiv && d.base.tagesbericht_email ? 'ok' : 'opt', !d.base.tagesbericht_aktiv ? 'Ausgeschaltet' : d.base.tagesbericht_email ? 'Geht an ' + esc(d.base.tagesbericht_email) : 'An, aber ohne E-Mail-Adresse', 'Einstellen', "go('settings')"],
    ...(bk ? [['Nächtliche Sicherung', bkOld ? 'bad' : 'ok', bkOld ? 'Die letzte Sicherung fehlt oder ist fehlgeschlagen' : 'Zuletzt ' + fmt(bk.letzte_ok || bk.at), '', '']] : [])]]];
}
const RTAG = { ok: ['green', 'In Ordnung'], todo: ['red', 'Fehlt noch'], opt: ['amber', 'Wenn gewünscht'], bad: ['red', 'Störung'] };
function readyPage() {
  return head(tr('ready'), esc(S.property), `<button class="btn primary" onclick="delete Lazy.ready;render()">Neu prüfen</button>`) + lazyBox(need('ready'), 'ready', d => { const g = readyList(d), all = g.flatMap(x => x[1]), miss = all.filter(x => ['todo', 'bad'].includes(x[1])).length; return `<div class="notice ${miss ? 'amber' : 'green'}"><b>${miss ? `${miss} ${miss === 1 ? 'Punkt braucht' : 'Punkte brauchen'} dich noch` : 'Alles Nötige ist eingerichtet'}</b>Geprüft ${fmt(d.at)}</div><div class="grid">${g.map(([t, l]) => `<section class="card s6"><h2>${t}</h2>${l.map(([a, s, x, b, run]) => `<div class="row"><div><b>${a}</b><small>${x}</small></div><div class="btnrow"><span class="tag ${RTAG[s][0]}">${RTAG[s][1]}</span>${b && (s !== 'ok' || b === 'Öffnen') ? `<button class="btn" onclick="${esc(run)}">${b}</button>` : ''}</div></div>`).join('')}</section>`).join('')}</div>`; });
}
function readyCard() {
  if (!isCloud() || !canDelete()) return ''; const miss = [!S.setupComplete && 'Hoteldaten', !S.rooms.length && 'Zimmer', !S.tables.length && 'Tische'].filter(Boolean); if (!miss.length) return '';
  return `<section class="card highlight gapb"><h2>Noch nicht startklar</h2><p>Es fehlt noch: ${miss.join(', ')}.</p><button class="btn primary" onclick="go('ready')">Zeig mir, was fehlt</button></section>`;
}

// ---------- Listen direkt vom PC übernehmen
const PCLIST = { lager: [/^speisen-kalkulator/i, 'Waren aus dem Speisen-Kalkulator'], pruefungen: [/^prüftermine/i, 'Prüftermine aus deiner Liste'], mitarbeiter: [/^dienstplan kussmann/i, 'Namen aus dem Dienstplan'] };
const pcList = () => { const p = PCLIST[Imp.kind], a = p && Local.list?.find(x => p[0].test(x.name.normalize('NFC')) && x.hint === 'XLSX'); return a && [a.id, p[1]]; };
async function impPc(b) {
  const p = pcList(); if (!p) return; b.disabled = true; b.textContent = 'Wird gelesen …'; Imp.res = null;
  try { const r = await fetch('/__datei?id=' + encodeURIComponent(p[0]), { headers: { 'X-Hotelbuero': '1' } }); if (!r.ok) throw Error('Die Datei konnte nicht gelesen werden.'); impBest(await readXlsx(await r.arrayBuffer())); } catch (e) { toast(e.message); render(); }
}
const impHits = rows => { const F = IMP[Imp.kind].f; let best = 0; rows.slice(0, 15).forEach(r => { const h = F.filter(f => r.some(c => typeof c === 'string' && c.length < 40 && f[3].test(c.trim()))).length; if (h > best) best = h; }); return best; };
function impBest(sheets) { Imp.sheets = sheets; let b = 0, n = -1; sheets.forEach((s, i) => { const h = impHits(s.rows) + (IMP[Imp.kind].sheet?.test(s.name) ? 5 : 0); if (h > n) { n = h; b = i; } }); impSheet(b); }

// ================================================================
// v14: Die Programme miteinander verbinden (Festwerk, Küchenmonitor, Rechnungen, Unterweisungen, Kontora, AzubiHub)
// ================================================================
const HBH = { 'X-Hotelbuero': '1' };
async function pc(path, body) {
  if (body && S.setup.beispiel && ['/__dp', '/__festwerk', '/__angebot', '/__bon', '/__aus', '/__aushang'].includes(path)) throw new Error('Im Beispielhotel wird nichts in deine anderen Programme geschrieben.');
  let r; try { r = await fetch(path, body === undefined ? { headers: HBH, cache: 'no-store' } : { method: 'POST', headers: { ...HBH, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); } catch { throw Error('HausPilot antwortet nicht. Bitte neu starten.'); }
  const t = await r.text(); if (!r.ok) throw Error(t.trim() || 'Das hat nicht geklappt.'); try { return JSON.parse(t); } catch { throw Error('Dafür bitte HausPilot-Programm neu starten.'); }
}
LOAD.bridge = async () => { if (!onPc()) return { no: true }; const [s, f, u] = await Promise.all([pc('/__bruecke' + (kueAdr() ? '?k=' + kueAdr() : '')), pc('/__festwerk').catch(() => ({ docs: {} })), pc('/__schulung').catch(() => ({ n: [] }))]); return { ...s, docs: f.docs || {}, n: u.n || [], team: u.team || null }; };

// ---------- Festwerk: Feier als Plan anlegen oder aktualisieren
const FWCFG = Object.fromEntries(Object.entries({ rund: [150, 0, 8], eck: [160, 80, 6], tafel: [180, 80, 6], u: [160, 80, 2], karree: [160, 80, 2], parl: [140, 60, 2], kino: [50, 95, 1], steh: [80, 0, 5] }).map(([k, [w, h, n]]) => [k, { w, h, n, op: false }]));
const FWST = { neu: 'angefragt', in_bearbeitung: 'angefragt', angebot: 'angefragt', bestaetigt: 'bestaetigt', abgesagt: 'abgesagt' };
const fwId = p => 'gf-' + p.id, fwDoc = d => { try { return JSON.parse(d?.d) || null; } catch { return null; } };
const fwTime = t => { const m = /(\d{1,2})(?:[:.](\d{2}))?/.exec(t || ''); return m && +m[1] < 24 ? m[1].padStart(2, '0') + ':' + (m[2] || '00') : ''; };
const fwName = p => `${p.anlass || 'Feier'}: ${p.name || ''}`.trim().slice(0, 60);
function fwRoom(docs, name) { const l = Object.entries(docs).filter(([k]) => k.startsWith('raeume/')).map(([, d]) => ({ n: d.n, ...fwDoc(d) })).filter(r => r.poly?.length > 2), x = same(name || ''); return x && (l.find(r => same(r.n) === x) || l.find(r => same(r.n).includes(x) || x.includes(same(r.n)))) || null; }
function fwGuests(rsvp) { // Zusagen von der Einladungsseite werden Gäste ohne Platz
  const out = []; (rsvp || []).filter(a => a.zusage !== false).forEach(a => { for (let i = 0; i < Math.min(20, Math.max(1, a.personen || 1)); i++) out.push({ id: `gf${a.id}-${i}`, n: (i ? `${a.name} (Begleitung ${i})` : a.name).slice(0, 60), g: String(a.name).slice(0, 40), e: !i && /vegan/i.test(a.menue || '') ? 'vegan' : !i && /vegetar/i.test(a.menue || '') ? 'vegetarisch' : 'normal', a: i ? '' : [a.allergien, a.notiz].filter(Boolean).join(', ').slice(0, 200), k: '', t: null, s: 0 }); }); return out;
}
// Baut die Änderungen für Festwerk. Tische, Eindecken und Menü eines vorhandenen Plans bleiben unberührt.
function fwBuild(p, docs, rsvp, now = Date.now()) {
  const key = 'plaene/' + fwId(p), old = docs[key], o = old ? fwDoc(old) : null, sets = [], changed = [], put = (a, b, l) => { if (o[a] !== b) { o[a] = b; changed.push(l); } };
  if (old && !o) throw Error('Der Plan in Festwerk ist nicht lesbar.');
  const n = Math.max(1, Math.min(2000, p.personen || 1)), time = fwTime(p.uhrzeit), room = fwRoom(docs, p.raum), status = FWST[p.status] || 'angefragt'; let kid = o?.kid;
  if (!kid) { const have = Object.entries(docs).find(([k, d]) => k.startsWith('kunden/') && p.name && same(d.n || '') === same(p.name)); kid = have ? have[0].slice(7) : 'k' + fwId(p); if (!have && p.name) sets.push({ p: 'kunden/' + kid, v: { n: p.name.slice(0, 80), u: now, d: JSON.stringify({ t: p.telefon || '', m: p.email || '' }) } }); }
  const guests = fwGuests(rsvp), add = l => { const ids = new Set(l.map(g => g.id)), names = new Set(l.map(g => same(g.n))); const neu = guests.filter(g => !ids.has(g.id) && !names.has(same(g.n))); return neu; };
  let doc;
  if (o) {
    put('name', fwName(p), 'Name'); put('date', p.datum, 'Datum'); if (o.status !== 'erledigt') put('status', status, 'Status'); if (o.n !== n) { put('n', n, 'Personenzahl'); if (!o.man && !o.lay) o.items = (o.items || []).filter(i => i.bk); }
    o.flow = o.flow || {}; if (time && o.flow.s !== time) { o.flow.s = time; changed.push('Uhrzeit'); } const neu = add(o.guests || []); if (neu.length) { o.guests = [...(o.guests || []), ...neu]; changed.push(neu.length + ' Gäste'); }
    if (!changed.length && !sets.length) return { sets: [], changed, neu: false, room: o.flow.o }; o.kid = kid; doc = o;
  } else {
    const any = room || Object.entries(docs).filter(([k]) => k.startsWith('raeume/')).map(([, d]) => ({ n: d.n, ...fwDoc(d) })).find(r => r.poly?.length > 2), hinweis = [p.menue_wunsch && 'Menüwunsch: ' + p.menue_wunsch, p.nachricht, p.kegelbahn && 'Kegelbahn gewünscht', p.raum && !room && 'Gewünschter Raum: ' + p.raum].filter(Boolean).join('\n').slice(0, 1500);
    doc = { pid: fwId(p), tch: 1, status, name: fwName(p), date: p.datum, n, style: 'eck', cfg: FWCFG, items: [], man: false, poly: any?.poly || [[0, 0], [1400, 0], [1400, 950], [0, 950]], fix: any?.fix || [], guests: add([]), kid, flow: { rows: [], o: any?.n || '', w: '', m: '', d: '', h: hinweis, s: time || '18:00' } };
  }
  doc.u = Math.max(now, (old?.u || 0) + 1); const [y, m, d] = p.datum.split('-'); sets.push({ p: key, v: { n: `${doc.name}, ${d}.${m}.${y}, ${n} Pers.`, u: doc.u, d: JSON.stringify(doc) } });
  return { sets, changed, neu: !o, room: doc.flow.o, fits: !!room };
}
function fwState(p) { const b = Lazy.bridge?.data; if (!b || b.no || !b.docs) return null; const d = b.docs['plaene/' + fwId(p)]; if (!d) return { on: false }; try { return { on: true, diff: fwBuild(p, b.docs, []).changed }; } catch { return { on: true, diff: [] }; } }
const PARTYTASK = [['Küche', -14, 'Menü und Einkauf planen'], ['Service', -7, 'Personal einteilen und Getränke bestellen'], ['Service', -1, 'Raum stellen und eindecken'], ['Rezeption', -3, 'Personenzahl und Allergien beim Gast bestätigen']];
const partyMark = p => 'Feier-Nr. ' + p.id.slice(0, 8);
function partyTasks(p) {
  if (S.tasks.some(t => t.desc.includes(partyMark(p))) || S.setup.feierAufgaben?.[p.id.slice(0, 8)]) return 0; let n = 0;
  PARTYTASK.forEach(([team, off, text]) => { let d = plusDays(p.datum, off); if (d < ymd()) d = ymd(); const t = { id: uid('FE'), title: `${p.anlass || 'Feier'} am ${dmy(p.datum)}: ${text}`.slice(0, 150), desc: `${p.personen} Personen${p.raum ? ', ' + p.raum : ''}. ${partyMark(p)}`, team, priority: 'Normal', status: 'offen', room: '', due: new Date(d + 'T10:00').toISOString(), created: nowIso() }; S.tasks.unshift(t); persist('task', t); n++; });
  S.setup.feierAufgaben = { ...(S.setup.feierAufgaben || {}), [p.id.slice(0, 8)]: 1 }; if (canDelete()) persist('settings'); return n;
}
let linkBusy = ''; const linkRes = {};
async function connectParty(id) {
  const p = Lazy.parties?.data?.find(x => x.id === id); if (!p || linkBusy) return; const out = [], bad = []; linkBusy = id; render();
  const fest = p.status === 'bestaetigt'; delete linkRes[id];
  if (fest) try { const n = partyTasks(p); out.push(n ? `${n} Aufgaben für das Team` : 'Aufgaben gab es schon'); } catch (e) { bad.push('Aufgaben: ' + e.message); }
  if (onPc()) try {
    const { data } = await sbClient().from('feier_anmeldungen').select('*').eq('feier_id', p.id).order('created_at'), f = await pc('/__festwerk'), r = fwBuild(p, f.docs || {}, data || []);
    if (r.sets.length) await pc('/__festwerk', { sets: r.sets }); out.push(r.neu ? `Plan in Festwerk${r.room ? ' (' + r.room + (r.fits ? '' : ', bitte Raum prüfen') + ')' : ''}` : r.changed.length ? 'Festwerk aktualisiert: ' + r.changed.join(', ') : 'Festwerk ist schon aktuell');
  } catch (e) { bad.push('Festwerk: ' + e.message); }
  if (fest && canDelete() && p.angebot_betrag > 0) try { const st = must(await sbClient().rpc('kontora_verbindung_status', { p_hotel: S.hotelId })); if (st?.verbunden) { must(await sbClient().rpc('kontora_auftrag_aus_feier', { p_feier: p.id })); out.push('Auftrag für Kontora'); } } catch (e) { if (/schon in Kontora/.test(e.message)) out.push('Kontora hat den Auftrag schon'); else if (/schon eine Rechnung/.test(e.message)) out.push('Rechnung ist schon geschrieben'); else bad.push('Kontora: ' + e.message); }
  { const o = onPc() && !bad.length && fwDoc(((await pc('/__festwerk').catch(() => ({}))).docs || {})['plaene/' + fwId(p)]); if (o) { const b = fwMerk(); b[p.id] = Object.fromEntries(Object.entries(FWF).map(([k, [, h, f]]) => [k, [h(p), f(o)]])); fwMerk(b); delete FwA.offen[p.id]; } }
  linkBusy = ''; if (out.length) addAudit(`Feier übergeben: ${out.join(', ')}`); linkRes[id] = [out, bad]; delete Lazy.bridge; render();
}
// Angebot als Entwurf in „Rechnungen und Gutscheine“
async function offerDraft(id) {
  const p = Lazy.parties?.data?.find(x => x.id === id); if (!p) return; const h = ymd(), store = geraet().angebote || {}, preis = p.angebot_betrag > 0 ? Number(p.angebot_betrag).toFixed(2).replace('.', ',') : '';
  const d = { art: 'angebot', feier: p.id, datum: h, von: p.datum, bis: '', kunde: { name: p.name || '', zusatz: '', str: '', ort: '', firma: false }, betreff: `${p.anlass || 'Feier'} am ${p.datum.split('-').reverse().join('.')}`, vor: 'Vielen Dank für Ihre Anfrage. Gern bieten wir Ihnen an:', nach: 'Wir freuen uns, wenn Ihnen unser Angebot gefällt. Bei Fragen rufen Sie uns gern an.\n\nMit freundlichen Grüßen', pos: [{ t: p.anlass || 'Feier', b: [`${p.personen} Personen`, p.raum, p.menue_wunsch, p.angebot_text].filter(Boolean).join('\n').slice(0, 1500), m: '1', p: preis, s: '7' }], frist: '', bezahlt: '', gueltig: plusDays(h, 14), deck: '' };
  try { const r = await pc('/__angebot', { id: store[id] || '', d: JSON.stringify(d) }); setGeraet({ angebote: { ...store, [id]: r.id } }); toast('Angebot liegt als Entwurf bereit'); window.open('http://localhost:8088/rechnungen', '_blank', 'noopener'); }
  catch (e) { if (/läuft nicht/.test(e.message)) { if (confirm('Dafür muss „Rechnungen und Gutscheine“ laufen. Jetzt starten? Danach bitte noch einmal auf „Angebot schreiben“ tippen.')) openApp('rechnungen'); } else toast(e.message); }
}
const partyResult = p => linkRes[p.id] ? `<p class="msgtext">${linkRes[p.id][0].map(x => '✓ ' + esc(x)).join('<br>')}</p>${linkRes[p.id][1].map(x => `<p class="msgtext bad">✗ ${esc(x)}</p>`).join('')}` : '';
function partyBtns(p) {
  if (!mayBook() || p.status === 'abgesagt' && !fwState(p)?.on) return ''; const s = fwState(p), busy = linkBusy === p.id;
  const tag = !s || !s.on || FwA.offen[p.id] ? '' : s.diff.length ? `<span class="tag amber">Festwerk veraltet: ${esc(s.diff.join(', '))}</span>` : '<span class="tag green">In Festwerk</span>';
  return `${tag}${p.status === 'bestaetigt' || s?.on ? `<button class="btn ${!s?.on || s.diff.length ? 'primary' : ''}" ${linkBusy ? 'disabled' : ''} onclick="connectParty('${esc(p.id)}')">${busy ? 'Wird übergeben …' : s?.on ? 'Aktualisieren' : onPc() ? 'An alle Programme geben' : 'Aufgaben anlegen'}</button>` : ''}${onPc() && canDelete() && hasApp('rechnungen') && p.status !== 'abgesagt' ? `<button class="btn" onclick="offerDraft('${esc(p.id)}')">Angebot schreiben</button>` : ''}`;
}
function fwOnly(list) { // Feiern, die nur in Festwerk stehen
  const b = Lazy.bridge?.data; if (!b?.docs) return ''; const have = new Set(list.map(fwId)), l = Object.entries(b.docs).filter(([k]) => k.startsWith('plaene/') && !have.has(k.slice(7))).map(([, d]) => fwDoc(d)).filter(o => o?.date >= ymd() && !['abgesagt', 'erledigt'].includes(o.status)).sort((a, c) => a.date.localeCompare(c.date));
  return l.length ? `<section class="card gap"><h2>Nur in Festwerk geplant</h2>${l.map(o => `<div class="row"><div><b>${dmy(o.date)} ${esc(o.flow?.s || '')} · ${esc(o.name || 'Ohne Namen')} · ${+o.n || 0} Pers.</b><small>${esc(o.flow?.o || 'ohne Raum')}</small></div><span class="tag ${o.status === 'bestaetigt' ? 'green' : ''}">${o.status === 'bestaetigt' ? 'Bestätigt' : 'Angefragt'}</span></div>`).join('')}</section>` : '';
}

// ---------- Küchenmonitor: Bestellungen aus der Gäste-App als Bon
const Kue = { err: '', busy: false };
function kitchenText(o) { const z = [`${({ room_service: 'ZIMMER ' + (o.zimmer || '?'), table_qr: 'TISCH ' + (o.tisch || '?'), takeaway: 'ABHOLUNG', delivery: 'LIEFERUNG' }[o.art] || 'BESTELLUNG')} - Gäste-App`, '----------------------------']; if (o.geplant) z.push('Für ' + new Date(o.geplant).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr'); o.positionen.forEach(p => { z.push(`${p.menge}x ${p.name}`); if (p.notiz) z.push('   ' + p.notiz); }); if (o.notiz) z.push('Hinweis: ' + o.notiz); return z.join('\n') + '\n'; }
async function sendKitchen() {
  const g = geraet(); if (!g.kueche || !onPc() || !isCloud() || !Cloud.ready || Kue.busy) return; const sent = g.bons || {}, l = newOrders().filter(o => o.zeit >= g.kueche && !sent[o.id]); if (!l.length) { Kue.err = ''; return; } Kue.busy = true;
  for (const o of l) { try { await pc('/__bon', { text: kitchenText(o), adr: kueAdr() }); const b = geraet().bons || {}, alt = Date.now() - 3 * 864e5; setGeraet({ bons: Object.fromEntries([...Object.entries(b).filter(([, t]) => t > alt), [o.id, Date.now()]]) }); if (Kue.err) { Kue.err = ''; safeRender(); } } catch (e) { if (!Kue.err) { Kue.err = e.message; notify(`Achtung: ${l.length} ${l.length === 1 ? 'Bestellung ist' : 'Bestellungen sind'} nicht am Küchenmonitor angekommen. ${e.message}`, 'orders'); safeRender(); } break; } }
  Kue.busy = false;
}
setInterval(sendKitchen, 5000);
function toggleKitchen(on) { setGeraet({ kueche: on ? nowIso() : '' }); Kue.err = ''; toast(on ? 'Neue Bestellungen gehen ab jetzt an den Küchenmonitor' : 'Ausgeschaltet'); render(); }
async function testKitchen() { try { await pc('/__bon', { text: 'TESTBON - HausPilot\n----------------------------\n1x Testgericht (bitte wegklicken)\n', adr: kueAdr() }); toast('Testbon ist angekommen'); } catch (e) { toast(e.message); } refresh('bridge'); }

// ---------- Unterweisungen: Team hin, Nachweise zurück
const SCHULB = { 'Küche': 'Küche', Service: 'Service', 'Frühstück': 'Service', Housekeeping: 'Housekeeping', Wartung: 'Technik', Rezeption: '' };
async function teamToTraining() {
  try { const emp = must(await sbClient().from('employees').select('id, full_name, active').eq('hotel_id', S.hotelId).order('full_name')).filter(e => e.active); if (!emp.length) { toast('Es gibt noch keine Mitarbeiter.'); return; } const r = await pc('/__schulung', { team: emp.map(e => ({ n: e.full_name, b: SCHULB[teamOf(e.id)] || '' })) }); toast(r.neu ? `${r.neu} Mitarbeiter übernommen` : 'Alle standen schon drin'); addAudit('Mitarbeiter an Unterweisungen übergeben'); refresh('bridge'); }
  catch (e) { if (/läuft nicht/.test(e.message) && confirm('Dafür muss „Unterweisungen“ laufen. Jetzt starten? Danach bitte noch einmal übergeben.')) openApp('unterweisungen'); else toast(e.message); }
}
function trainingOf(name) { const pid = Lazy.schulung?.data?.personen.find(p => same(p.name) === same(name))?.id, l = [...(Lazy.bridge?.data?.n || []).filter(x => same(x.person) === same(name)), ...(Lazy.schulung?.data?.stand || []).filter(x => x.e === pid).map(x => ({ thema: x.t, titel: window.SCHULUNG?.TH.find(t => t.id === x.t)?.x.de[0], zeit: x.am }))]; if (!l.length) return null; const t = new Set(l.map(x => x.titel || x.thema)); return { n: t.size, last: l.map(x => x.zeit).sort().at(-1) }; }

// ---------- Schlüssel für Kontora und AzubiHub
let newKey = '';
async function kontoraKey() {
  const st = Lazy.links?.data?.k; if (st?.verbunden && !confirm('Kontora ist schon verbunden. Ein neuer Schlüssel macht den alten sofort ungültig. Weiter?')) return; if (!st?.verbunden && !confirm(`Schlüssel für „${S.property}“ erzeugen? Damit holt Kontora die Einnahmen und Aufträge dieses Hotels ab.`)) return;
  const k = await act((c, H) => c.rpc('kontora_schluessel_erzeugen', { p_hotel: H })); if (typeof k === 'string') { newKey = k; addAudit('Schlüssel für Kontora erzeugt'); await refresh('links'); render(); formTouched = true; }
}
async function copyKey() { try { await navigator.clipboard.writeText(newKey); toast('Kopiert'); } catch { toast('Bitte den Schlüssel von Hand markieren und kopieren.'); } }
async function azubiConnect(e) { const f = formVals(e), done = busyForm(e); if (!/^ahk_[0-9a-f]{48}$/.test(f.key)) { toast('Der Schlüssel sieht nicht richtig aus. Er beginnt mit ahk_.'); return done(); } if (await act((c, H) => c.rpc('azubihub_verbinden', { p_hotel: H, p_key: f.key }))) { addAudit('AzubiHub verbunden'); azubiSync(); } else done(); }
async function azubiSync() { toast('Abgleich läuft …'); const { data, error } = await sbClient().functions.invoke('azubihub-sync', { body: { hotel_id: S.hotelId } }); toast(error || data?.ok === false ? 'Abgleich nicht möglich: ' + (data?.fehler || 'keine Antwort') : `Abgeglichen: ${data?.azubis ?? 0} Azubis`); refresh('links'); }
function roomsToGf() { const l = Object.entries(Lazy.bridge?.data?.docs || {}).filter(([k]) => k.startsWith('raeume/')).map(([, d]) => d.n).filter(Boolean); if (!l.length) return; act(async (c, H) => { const have = must(await c.from('raeume').select('name').eq('hotel_id', H)).map(r => same(r.name)), neu = l.filter(n => !have.includes(same(n))); if (!neu.length) return { data: true }; return c.from('raeume').insert(neu.map(name => ({ hotel_id: H, name }))).select('id'); }, 'Räume sind in GuestFlow'); }

// ---------- Seite „Verbindungen“
const cnt = (n, one, many) => `${n} ${n === 1 ? one : many}`;
function linksPage() {
  fresh('dp');
  const row = (a, st, text, btn = '') => `<div class="row"><div><b>${a}</b><small>${text}</small></div><div class="btnrow"><span class="tag ${{ ok: 'green', off: 'amber', bad: 'red' }[st]}">${{ ok: 'Verbunden', off: 'Noch nicht', bad: 'Gestört' }[st]}</span>${btn}</div></div>`, b = (l, f, c = '') => `<button class="btn ${c}" onclick="${f}">${l}</button>`, own = canDelete(), g = geraet();
  const pcs = onPc() ? lazyBox(need('bridge'), 'bridge', d => {
    if (d.no) return ''; const has = id => hasApp(id), rooms = Object.keys(d.docs).filter(k => k.startsWith('raeume/')).length, plans = Object.keys(d.docs).filter(k => k.startsWith('plaene/')).length, people = new Set(d.n.map(x => x.person)).size;
    return `<section class="card gapb"><h2>Auf diesem PC</h2>
      ${has('bestuhlung') ? row('Feiern und Festwerk', 'ok', `Änderungen an Datum, Uhrzeit, Personen und Status gehen in beide Richtungen. Raum und Menü kommen aus Festwerk zurück. In Festwerk gibt es ${cnt(plans, 'Plan', 'Pläne')} und ${cnt(rooms, 'Raum', 'Räume')}.`, b('Feiern', "go('parties')") + (own && rooms ? b('Räume an GuestFlow', 'roomsToGf()') : '')) : ''}
      ${has('kuechenmonitor') || kueAdr() ? row('Küchenmonitor: Verkauf und „ist aus“', Kum.ok ? 'ok' : 'off', Kum.ok ? 'Verkaufte Gerichte kommen an, und was die Küche als „aus“ antippt, verschwindet überall.' : esc(Kum.err || 'Wird geprüft …'), b('Einrichten', "go('verkauf')", Kum.ok ? '' : 'primary')) : ''}
      ${has('kuechenmonitor') || kueAdr() ? row('Gäste-App und Küchenmonitor', g.kueche ? Kue.err || !d.kueche ? 'bad' : 'ok' : 'off', g.kueche ? Kue.err ? esc(Kue.err) : d.kueche ? 'Neue Bestellungen erscheinen von selbst als Bon. HausPilot muss dafür offen sein.' : 'Der Küchenmonitor läuft gerade nicht.' : 'Neue Bestellungen als Bon anzeigen. Nur an einem PC einschalten, sonst kommen sie doppelt.', (d.kueche ? b('Testbon', 'testKitchen()') : b('Starten', "openApp('kuechenmonitor')")) + b(g.kueche ? 'Ausschalten' : 'Einschalten', `toggleKitchen(${!g.kueche})`, g.kueche ? '' : 'primary')) : ''}
      ${has('dienstplan') ? row('Dienstplan', dp() ? Dps.err ? 'bad' : 'ok' : 'off', dp() ? Dps.err ? esc(Dps.err) : 'Schichten, Krankmeldungen und Kegeltermine sind überall gleich.' : 'Dein eigener Dienstplan aus dem Ordner DPApp.', b(dp() ? 'Dienstplan' : 'Verbinden', "go('roster')", dp() ? '' : 'primary')) : ''}
      ${has('unterweisungen') ? row('Mitarbeiter und Unterweisungen', people || d.team?.length ? 'ok' : 'off', `${cnt(d.n.length, 'Nachweis', 'Nachweise')} von ${cnt(people, 'Person', 'Personen')}. Den Stand siehst du unter „Mitarbeiter“.`, own ? b('Mitarbeiter übergeben', 'teamToTraining()') : '') : ''}
      ${has('rechnungen') ? row('Feiern und Rechnungen', Bel.err ? 'bad' : 'ok', Bel.err ? esc(Bel.err) : '„Angebot schreiben“ legt einen Entwurf an. Ob Angebot, Rechnung und Geld da sind, steht dann bei der Feier.', b('Rechnungen', "go('belege')")) : ''}
      ${has('speisekarten') ? row('Speisekarte, Aushang und GuestFlow', 'ok', 'Du änderst in HausPilot. Karte, Aushang und Gäste-App ziehen von selbst nach.', own ? b('Speisekarte', "go('menu')") : '') : ''}
      ${Local.list?.some(a => PCLIST.pruefungen[0].test(a.name.normalize('NFC'))) && own ? row('Dienstplan und Prüftermine aus Excel', 'ok', 'Namen, Waren und Termine direkt übernehmen.', b('Einlesen', "Imp.kind='pruefungen';Imp.rows=Imp.res=null;go('import')")) : ''}</section>`; }) : '<div class="notice amber">Die Verbindungen zu Festwerk, Küchenmonitor, Rechnungen und Unterweisungen gibt es nur in HausPilot-Programm am PC.</div>';
  const net = own ? `<section class="card"><h2>Über das Internet</h2>${row('GuestFlow', 'ok', 'Buchungen, Reservierungen, Bestellungen, Wartung, Lager, HACCP und Dienstplan laufen gemeinsam.')}${lazyBox(need('links'), 'links', ({ k, a }) => row('Kontora', k.letzter_abruf ? 'ok' : 'off', k.verbunden ? `${k.offene_auftraege === 1 ? '1 Auftrag wartet' : (k.offene_auftraege || 0) + ' Aufträge warten'}${k.letzter_abruf ? ' · zuletzt abgeholt ' + fmt(k.letzter_abruf) : ' · Schlüssel erzeugt, Kontora hat noch nichts abgeholt'}` : 'Tagesabschlüsse, Feiern und Zimmerrechnungen gehen in die Buchhaltung.', b(k.verbunden ? 'Neuer Schlüssel' : 'Verbinden', 'kontoraKey()', k.verbunden ? '' : 'primary')) +
    (newKey ? `<div class="boxed"><p><b>1.</b> Kopiere den Schlüssel. Er wird nur jetzt angezeigt.</p><div class="btnrow"><code class="key">${esc(newKey)}</code>${b('Kopieren', 'copyKey()', 'primary')}</div><p><b>2.</b> Öffne Kontora, gehe auf „Einstellungen“ und dann „GuestFlow“ und füge ihn dort ein.</p><div class="btnrow">${hasApp('kontora') ? b('Kontora öffnen', "openApp('kontora')") : ''}${b('Fertig', "newKey='';render()")}</div></div>` : '') +
    row('AzubiHub', a.verbunden ? a.fehler ? 'bad' : 'ok' : 'off', a.verbunden ? a.fehler ? esc(a.fehler) : `${(a.azubis || []).length} Azubis${a.letzter_sync ? ' · Stand ' + fmt(a.letzter_sync) : ''}` : 'Azubis, Berufsschule und Übergaben laufen zusammen.', a.verbunden ? b('Jetzt abgleichen', 'azubiSync()') : b('AzubiHub öffnen', "openApp('azubihub')")) +
    (a.verbunden ? '' : `<form class="boxed" onsubmit="azubiConnect(event)"><p>In AzubiHub als Leitung anmelden, in der Verwaltung bei „GuestFlow verbinden“ auf „Schlüssel erzeugen“ tippen und hier einfügen.</p>${fld('Schlüssel aus AzubiHub', '<input name="key" type="password" autocomplete="off" required maxlength="60" placeholder="ahk_…">')}<button class="btn primary">Verbinden</button></form>`))}${row('Buchungsportale', 'off', 'Booking.com, Airbnb und andere über Kalender-Links.', b('Öffnen', "go('channels')"))}</section>` : '';
  return head(tr('links'), 'Welche Programme Daten austauschen', b('Neu prüfen', 'delete Lazy.bridge;delete Lazy.links;delete Lazy.auto;watchPc();render()')) + watchCard() + autoCard() + pcs + net;
}

// ================================================================
// v15: Reinigung verteilen, Krankmeldung mit Ersatz, Start mit dem PC und Überwachung
// ================================================================
function fresh(key, ms = 60000) { const z = need(key); if (z.at && Date.now() - Math.max(z.at, z.asked || 0) > ms) { z.asked = Date.now(); refresh(key); } return z; }
const cloudUp = () => isCloud() && Cloud.ready;

// ---------- Zimmerreinigung verteilen (die Verteilung selbst rechnet der Server)
LOAD.crew = async (c, H) => must(await c.rpc('hb_reinigung_stand', { p_hotel: H })) || { leute: [] };
const crew = () => Lazy.crew?.hotel === S.hotelId ? Lazy.crew.data : null;
const whoName = id => id && crew()?.leute.find(e => e.id === id)?.name || '';
const meId = () => isShared() ? Person.now?.id || null : crew()?.mich || null;
const isClean = t => t.team === 'Housekeeping' && t.room && /reinigen$/.test(t.title);
const crewLead = () => cloudUp() && (S.role === 'owner' || ['Rezeption', 'Büro'].includes(S.staffTeam));
const roomSort = (a, b) => String(a.room).localeCompare(String(b.room), 'de', { numeric: true });
let crewEdit = false;
function crewCard() {
  if (!cloudUp()) return ''; const z = fresh('crew'), all = S.tasks.filter(isClean), open = all.filter(isOpen), done = all.filter(t => !isOpen(t) && t.doneAt && ymd(new Date(t.doneAt)) === ymd());
  if (!open.length && !done.length && !crewEdit) return '';
  return `<section class="card gapb noprint" id="crew"><h2>Reinigung heute</h2>${lazyBox(z, 'crew', d => {
    const ids = [...new Set([...d.leute.filter(e => e.dran).map(e => e.id), ...[...open, ...done].map(t => t.who).filter(Boolean)])], tag = t => `<span class="tag ${!isOpen(t) ? 'green' : t.status === 'in Arbeit' ? 'amber' : ''}">${esc(t.room)}${t.desc === 'Abreise' && isOpen(t) ? ' Abreise' : ''}${!isOpen(t) ? ' ✓' : ''}</span>`;
    const line = (name, id) => { const o = open.filter(t => (t.who || null) === id).sort(roomSort), f = done.filter(t => (t.who || null) === id).sort(roomSort); return !o.length && !f.length && !id ? '' : `<div class="row"><div><b>${esc(name)}</b><small>${o.length ? `${f.length} von ${o.length + f.length} fertig` : f.length ? 'Alles fertig' : 'Noch keine Zimmer'}</small></div><div class="btnrow">${[...f, ...o].map(tag).join('')}</div></div>`; };
    const list = ids.map(id => line(whoName(id) || 'Nicht mehr aktiv', id)).join('') + line('Noch niemand', null), none = !d.leute.some(e => e.dran);
    return `${none && open.length ? '<div class="notice amber">Heute ist niemand für die Reinigung eingeteilt oder eingestempelt. Wähle aus, wer da ist.</div>' : ''}${list}${crewLead() ? crewEdit ? crewForm(d, open) : `<button class="btn ${none ? 'primary' : ''}" onclick="crewEdit=true;render()">${none ? 'Team auswählen' : 'Ändern'}</button>` : ''}`; })}</section>`;
}
function crewForm(d, open) {
  const l = [...d.leute].sort((a, b) => b.hk - a.hk); if (!l.length) return '<p class="muted">Es gibt noch keine Mitarbeiter. Lege sie unter „Mitarbeiter“ an.</p>';
  return `<form class="boxed" onsubmit="saveCrew(event)"><b>Wer reinigt heute?</b><div class="checks">${l.map(e => `<label class="check"><input type="checkbox" name="who" value="${esc(e.id)}" ${e.dran ? 'checked' : ''} ${e.weg ? 'disabled' : ''}> ${esc(e.name)}${e.weg ? ' (nicht da)' : ''}</label>`).join('')}</div><div class="btnrow"><button class="btn primary">Neu verteilen</button>${d.auswahl ? '<button type="button" class="btn" onclick="crewAuto()">Wieder nach Dienstplan</button>' : ''}<button type="button" class="btn" onclick="crewEdit=false;formTouched=false;render()">Fertig</button></div></form>
    ${open.length ? `<b>Einzelnes Zimmer umverteilen</b>${[...open].sort(roomSort).map(t => `<div class="row"><div><b>Zimmer ${esc(t.room)}</b><small>${esc(t.desc)}${t.status === 'in Arbeit' ? ' · in Arbeit' : ''}</small></div><select class="mini" aria-label="Zimmer ${esc(t.room)}" onchange="setWho('${esc(t.id)}',this.value)"><option value="">Niemand</option>${l.filter(e => !e.weg || e.id === t.who).map(e => `<option value="${esc(e.id)}" ${e.id === t.who ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</select></div>`).join('')}` : ''}`;
}
async function crewRun(ids, msg) { if (await act((c, H) => c.rpc('hb_reinigung_team', { p_hotel: H, p_personen: ids }), msg, 'crew')) { crewEdit = false; formTouched = false; addAudit('Zimmerreinigung neu verteilt'); scheduleReload(); return true; } return false; }
async function saveCrew(e) { e.preventDefault(); const ids = [...new FormData(e.target).getAll('who')], done = busyForm(e); if (!ids.length) { toast('Bitte mindestens eine Person auswählen.'); return done(); } if (!await crewRun(ids, 'Zimmer sind verteilt')) done(); }
function crewAuto() { crewRun(null, 'Verteilung folgt wieder dem Dienstplan'); }
function setWho(id, who) { const t = S.tasks.find(x => x.id === id); if (!t) return; t.who = who || null; persist('task', t); addAudit(`Zimmer ${t.room}: Reinigung an ${whoName(who) || 'niemanden'}`); render(); }
// Für die Person selbst: nur ihre Zimmer
function myRooms() {
  if (!cloudUp()) return ''; fresh('crew'); const me = meId(); if (!me) return ''; const l = S.tasks.filter(t => isClean(t) && isOpen(t) && t.who === me).sort(roomSort);
  return l.length ? `<section class="card highlight gapb"><h2>Deine Zimmer (${l.length})</h2>${l.map(taskRow).join('')}</section>` : '';
}
function crewSay() {
  const d = crew(); if (!d) { fresh('crew'); return no('Einen Moment, ich lade das gerade. Frag bitte gleich noch einmal.'); } const o = S.tasks.filter(t => isClean(t) && isOpen(t)); if (!o.length) return no('Gerade ist kein Zimmer zu reinigen.');
  const by = [...new Set(o.map(t => t.who || ''))].map(id => `${whoName(id) || 'Noch niemand'}: ${listDe(o.filter(t => (t.who || '') === id).sort(roomSort).map(t => t.room))}`); return { say: by.join('. ') + '.', buttons: [['Ansehen', null, () => { go('rooms'); return null; }]] };
}

// ---------- Krankmeldung und Ersatz
LOAD.duty = async (c, H) => must(await c.rpc('hb_dienst_stand', { p_hotel: H })) || {};
LOAD.subs = async (c, H, id) => must(await c.rpc('hb_ersatz_liste', { p_id: id })) || [];
const duty = () => cloudUp() && Lazy.duty?.hotel === S.hotelId ? Lazy.duty.data : null;
const gaps = () => (duty()?.luecken || []).filter(g => g.status === 'offen');
const wday = s => new Date(s + 'T12:00').toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
const shiftTxt = g => `${wday(g.tag)} · ${g.von} bis ${g.bis} Uhr`;
let gapOpen = '';
function dutyCards() {
  if (!cloudUp()) return ''; const z = fresh('duty'), d = z.data; if (!d) return z.error ? lazyBox(z, 'duty', () => '') : ''; let h = '';
  if (d.meine?.length && !isShared()) h += `<section class="card highlight gapb"><h2>Kannst du einspringen?</h2>${d.meine.map(g => `<div class="row"><div><b>${shiftTxt(g)}</b><small>${esc(g.notiz || '')}</small></div><div class="btnrow"><button class="btn primary" onclick="answerGap('${esc(g.id)}',true)">Ja, ich komme</button><button class="btn" onclick="answerGap('${esc(g.id)}',false)">Geht nicht</button></div></div>`).join('')}</section>`;
  if (d.leitung && (d.krank.length || d.luecken.length)) h += `<section class="card gapb noprint ${gaps().length ? 'highlight' : ''}"><h2>Ausfälle und Ersatz</h2>${d.luecken.map(gapRow).join('')}${d.krank.map(k => `<div class="row"><div><b>${esc(k.name)}</b><small>Krank ${k.von === k.bis ? 'am ' + wday(k.von) : `von ${wday(k.von)} bis ${wday(k.bis)}`}</small></div><button class="btn" onclick="endSick('${esc(k.id)}')">Wieder da</button></div>`).join('')}</section>`;
  return h;
}
function gapRow(g) {
  const st = { gefragt: 'wartet', ja: 'sagt zu', nein: 'kann nicht' }, q = g.fragen.length ? ' · Gefragt: ' + g.fragen.map(f => `${esc(f.name)} (${st[f.status]})`).join(', ') : '';
  if (g.status === 'besetzt') return `<div class="row"><div><b>${shiftTxt(g)}</b><small>${esc(g.ersatz || '')} übernimmt für ${esc(g.name)}</small></div><span class="tag green">Besetzt</span></div>`;
  const on = gapOpen === g.id;
  return `<div class="row"><div><b>${shiftTxt(g)}${g.notiz ? ' · ' + esc(g.notiz) : ''}</b><small>${esc(g.name)} fällt aus${q}</small></div><div class="btnrow"><span class="tag red">Nicht besetzt</span><button class="btn ${on ? '' : 'primary'}" onclick="toggleGap('${esc(g.id)}')">${on ? 'Schließen' : 'Ersatz suchen'}</button><button class="btn" onclick="noSub('${esc(g.id)}')">Kein Ersatz nötig</button></div></div>${on ? `<div class="boxed">${subList(g)}</div>` : ''}`;
}
function toggleGap(id) { if (gapOpen !== id) delete Lazy['subs|' + id]; gapOpen = gapOpen === id ? '' : id; render(); }
const waNum = t => { let n = String(t || '').replace(/[^\d+]/g, ''); n = n.startsWith('+') ? n.slice(1) : n.startsWith('00') ? n.slice(2) : n.startsWith('0') ? '49' + n.slice(1) : n; return /^\d{8,15}$/.test(n) ? n : ''; };
const askText = (g, name) => `Hallo ${name.split(' ')[0]}, kannst du am ${wday(g.tag)} von ${g.von} bis ${g.bis} Uhr einspringen? Bitte antworte kurz mit Ja oder Nein. Danke! ${S.setup.hotel || S.property}`;
const subHint = p => [p.team, `${qty(p.std)}${p.soll ? ' von ' + qty(p.soll) : ''} Std. in der Woche`, p.ruhe != null && p.ruhe < 11 ? `<span class="txt-red">nur ${qty(p.ruhe)} Std. Pause zur nächsten Schicht</span>` : '', p.u18 ? '<span class="txt-red">unter 18, Arbeitszeiten beachten</span>' : ''].filter(Boolean).join(' · ');
function subList(g) {
  const key = 'subs|' + g.id; return lazyBox(need(key), key, l => {
    if (!l.length) return '<p>Niemand ist in dieser Zeit frei.</p>'; const st = Object.fromEntries(g.fragen.map(f => [f.id, f.status])), many = l.filter(p => p.push && p.gleich && !st[p.id] && !(p.ruhe < 11) && !p.u18);
    return `${many.length > 1 ? `<button class="btn primary" onclick="askSubs('${esc(g.id)}',${esc(JSON.stringify(many.map(p => p.id)))})">Alle ${many.length} aus dem Team anfragen</button>` : ''}${l.map(p => { const n = waNum(p.telefon); return `<div class="row"><div><b>${esc(p.name)}</b><small>${subHint(p)}</small></div><div class="btnrow">${st[p.id] ? `<span class="tag ${st[p.id] === 'nein' ? 'red' : 'amber'}">${st[p.id] === 'nein' ? 'Kann nicht' : 'Gefragt'}</span>` : ''}${p.push && !st[p.id] ? `<button class="btn primary" onclick="askSubs('${esc(g.id)}',['${esc(p.id)}'])">Anfragen</button>` : ''}${n ? `<a class="btn" href="https://wa.me/${n}?text=${encodeURIComponent(askText(g, p.name))}" target="_blank" rel="noopener" onclick="askSubs('${esc(g.id)}',['${esc(p.id)}'],true)">WhatsApp</a><a class="btn" href="tel:+${n}">Anrufen</a>` : ''}<button class="btn" onclick="setSub('${esc(g.id)}','${esc(p.id)}',true)">Übernimmt</button>${st[p.id] === 'gefragt' ? `<button class="btn" onclick="setSub('${esc(g.id)}','${esc(p.id)}',false)">Kann nicht</button>` : ''}</div></div>`; }).join('')}<p class="muted">„Anfragen“ schickt eine Nachricht aufs Handy. Das geht bei allen, die unter „Nachrichten“ das Einspringen eingeschaltet haben. Bei den anderen öffnet sich WhatsApp mit fertigem Text, und du trägst die Antwort ein.</p>`; });
}
const dutyKeys = () => ['duty', 'crew', ...Object.keys(Lazy).filter(k => /^(roster|subs)\|/.test(k)), ...(Lazy.myshifts ? ['myshifts'] : [])];
function askSubs(id, ids, wa) { act(async c => ({ ...await c.rpc('hb_ersatz_fragen', { p_id: id, p_personen: ids }), data: true }), wa ? '' : 'Anfrage ist raus', 'duty'); }
async function answerGap(id, ja, emp) {
  const r = await act(c => c.rpc('hb_ersatz_antwort', { p_id: id, p_ja: ja, ...(emp ? { p_employee: emp } : {}) }), '', ...dutyKeys()); if (!r) return;
  if (r.ok === false) toast(r.grund); else { toast(ja ? emp ? 'Schicht ist besetzt' : 'Danke! Die Schicht steht jetzt in deinem Plan.' : 'Gespeichert'); if (ja) gapOpen = ''; if (emp && ja) addAudit('Ersatz für eine Schicht eingetragen'); }
}
const setSub = (id, emp, ja) => answerGap(id, ja, emp);
function noSub(id) { if (confirm('Die Schicht bleibt ohne Ersatz. In Ordnung?')) act(c => c.rpc('hb_ersatz_ohne', { p_id: id }), 'Gespeichert', 'duty'); }
async function endSick(id) { if (confirm('Ist die Person ab heute wieder da? Schon vergebene Schichten bleiben beim Ersatz.') && await act(c => c.rpc('hb_krank_ende', { p_id: id }), 'Gespeichert', ...dutyKeys())) scheduleReload(); }
const canSick = () => { const d = duty(); return !!d && (d.leitung || (d.mich && !isShared())); };
const sickBtn = () => canSick() ? `<button class="btn" onclick="showSick()">${duty().leitung ? 'Krankmeldung' : 'Ich bin krank'}</button>` : '';
async function showSick(name = '') {
  if (S.page !== 'roster') go('roster'); if (!duty()) await refresh('duty'); const d = duty(); if (!canSick()) { toast('Krankmeldungen trägt die Leitung ein.'); return; }
  const hit = name && d.leute.filter(p => same(p.name) === same(name) || same(p.name.split(' ')[0]) === same(name)); if (d.leitung && !d.leute.length) { toast('Es gibt noch keine Mitarbeiter.'); return; }
  openForm((d.leitung ? fld('Wer ist krank?', `<select name="who" required><option value="">Bitte wählen</option>${d.leute.map(p => `<option value="${esc(p.id)}" ${hit?.length === 1 && hit[0].id === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select>`) : `<input type="hidden" name="who" value="${esc(d.mich)}">`) + fld('Ab', `<input type="date" name="from" required value="${ymd()}">`) + fld('Voraussichtlich bis', `<input type="date" name="to" required value="${ymd()}">`) + '<p class="muted wide">Bitte keinen Grund angeben. Verlängern geht jederzeit mit einer neuen Meldung.</p>', 'saveSick(event)');
}
async function saveSick(e) {
  const f = formVals(e); if (f.to < f.from) { toast('Das Ende liegt vor dem Anfang.'); return; } const done = busyForm(e), r = await act((c, H) => c.rpc('hb_krank_melden', { p_hotel: H, p_employee: f.who, p_von: f.from, p_bis: f.to }), '', ...dutyKeys()); if (!r) return done();
  toast(!duty()?.leitung ? 'Danke, die Leitung weiß Bescheid. Gute Besserung!' : r.schichten ? `${r.schichten === 1 ? 'Eine Schicht braucht' : r.schichten + ' Schichten brauchen'} Ersatz` : 'Gespeichert. Im Dienstplan ist keine Schicht betroffen.'); addAudit('Krankmeldung eingetragen'); scheduleReload();
}
function linkAcc(emp, acc) { act(c => c.from('employees').update({ profile_id: acc || null }).eq('id', emp).select('id'), tr('saved_'), 'team', 'crew'); }
// Regelmäßig nachsehen; neu gezeichnet wird nur, wenn sich etwas geändert hat
async function dutyWatch() {
  if (!cloudUp() || document.hidden && !onPc()) return; const H = S.hotelId, old = Lazy.duty;
  try { const data = await LOAD.duty(sbClient(), H); if (H !== S.hotelId) return; const neu = JSON.stringify(data) !== JSON.stringify(old?.data); Lazy.duty = { hotel: H, data, at: Date.now() }; if (neu) safeRender(); } catch {}
}
setInterval(dutyWatch, 60000); setTimeout(dutyWatch, 4000);
function dutyAlerts() {
  const d = duty(); if (!d) return Watch.list; return [...gaps().map(g => ({ level: 'red', title: `Schicht nicht besetzt: ${shiftTxt(g)}`, text: g.notiz || g.team || 'Ersatz suchen', go: 'roster', key: g.id })), ...(isShared() ? [] : d.meine || []).map(g => ({ level: 'amber', title: `Kannst du einspringen? ${shiftTxt(g)}`, text: g.notiz || 'Bitte antworten', go: 'roster', key: g.id })), ...Watch.list];
}

// ---------- Start mit dem PC und Überwachung der Verbindungen
const Watch = { list: [], fail: {}, net: [], auto: null, at: Date.now() };
const AUTOAPPS = { kuechenmonitor: ['Küchenmonitor', 'kueche'], rechnungen: ['Rechnungen und Unterweisungen (unsichtbar im Hintergrund)', 'schirm'], bestuhlung: ['Festwerk', ''] };
const watchName = { kuechenmonitor: 'Der Küchenmonitor', rechnungen: 'Das Programm für Rechnungen und Unterweisungen' };
LOAD.auto = async () => { const a = onPc() ? await pc('/__autostart') : { no: true }; Watch.auto = a; return a; };
async function saveAuto(an, apps) { try { const a = await pc('/__autostart', { an, apps: apps ?? Watch.auto?.apps ?? [] }); Watch.auto = a; Lazy.auto = { hotel: S.hotelId, data: a, at: Date.now() }; toast(an ? 'Startet ab jetzt mit dem PC' : 'Ausgeschaltet'); } catch (e) { toast(e.message); } render(); }
function toggleAutoApp(id, on) { const s = new Set(Watch.auto?.apps || []); on ? s.add(id) : s.delete(id); saveAuto(true, [...s]); }
function autoCard() {
  if (!onPc()) return ''; return `<section class="card gapb"><h2>Start mit dem PC</h2>${lazyBox(need('auto'), 'auto', a => `<label class="check"><input type="checkbox" ${a.an ? 'checked' : ''} onchange="saveAuto(this.checked,this.checked&&!Watch.auto.apps.length?['kuechenmonitor','rechnungen'].filter(hasApp):null)"> HausPilot beim Einschalten des PCs öffnen</label>${a.an ? Object.entries(AUTOAPPS).filter(([id]) => hasApp(id)).map(([id, [n]]) => `<label class="check"><input type="checkbox" ${a.apps.includes(id) ? 'checked' : ''} onchange="toggleAutoApp('${id}',this.checked)"> ${n}</label>`).join('') : ''}<p class="muted">${a.an ? 'Küchenmonitor und Rechnungen werden jede Minute geprüft. Fällt etwas aus, meldet sich HausPilot.' : 'Dann musst du morgens nichts mehr von Hand öffnen.'}</p>`)}</section>`;
}
function autoAsk() {
  if (!onPc() || !canDelete() || geraet().autoNein) return ''; const a = need('auto').data; if (!a || a.no || a.an) return '';
  return `<section class="card highlight gapb"><h2>Soll alles mit dem PC starten?</h2><p>HausPilot, Küchenmonitor und Rechnungen öffnen sich dann von selbst, sobald der PC an ist.</p><div class="btnrow"><button class="btn primary" onclick="saveAuto(true,['kuechenmonitor','rechnungen'].filter(hasApp))">Einschalten</button><button class="btn" onclick="setGeraet({autoNein:1});render()">Nein danke</button></div></section>`;
}
async function restartApp(id) { try { await pc('/__starten', { apps: [id] }); toast('Wird gestartet …'); setTimeout(watchPc, 9000); } catch (e) { toast(e.message); } }
async function watchPc() {
  if (!onPc() || Watch.busy) return; Watch.busy = true;
  try {
    if (!Watch.auto) Watch.auto = await pc('/__autostart'); const want = new Set([...(Watch.auto.an ? Watch.auto.apps : []), ...(geraet().kueche ? ['kuechenmonitor'] : [])].filter(id => watchName[id] && hasApp(id))), s = await pc('/__bruecke');
    for (const id of Object.keys(watchName)) {
      const bad = want.has(id) && !s[AUTOAPPS[id][1]]; Watch.fail[id] = bad ? (Watch.fail[id] || 0) + 1 : 0;
      if (bad && id === 'rechnungen' && Watch.fail[id] === 1) await pc('/__starten', { apps: [id] }).catch(() => {}); // hat kein eigenes Fenster, also von selbst neu starten
    }
  } catch { } finally { Watch.busy = false; }
  watchDraw();
}
function watchDraw() {
  const l = Object.keys(watchName).filter(id => Watch.fail[id] >= 2).map(id => ({ level: 'red', title: `${watchName[id]} läuft nicht`, text: 'Unter „Verbindungen“ wieder starten', go: 'links', key: id })).concat(Watch.net), was = Watch.list; if (JSON.stringify(l) === JSON.stringify(was)) return;
  Watch.list = l; was.filter(x => !l.some(y => y.key === x.key)).forEach(x => toast(x.ok || 'Läuft wieder')); safeRender();
}
async function watchNet() {
  if (!cloudUp() || !canDelete()) { Watch.net = []; return; } const c = sbClient(), H = S.hotelId, l = [];
  try {
    const [k, a, cal] = await Promise.all([c.rpc('kontora_verbindung_status', { p_hotel: H }), c.rpc('azubihub_status', { p_hotel: H }), c.from('externe_kalender').select('name, letzter_fehler').eq('hotel_id', H)]); if (H !== S.hotelId || k.error || a.error || cal.error) return;
    if (k.data?.verbunden && k.data.letzter_abruf && Date.now() - new Date(k.data.letzter_abruf) > 3 * 864e5) l.push({ level: 'amber', title: 'Kontora hat länger nichts abgeholt', text: 'Zuletzt ' + fmt(k.data.letzter_abruf), go: 'links', key: 'kontora' });
    if (a.data?.verbunden && a.data.fehler) l.push({ level: 'amber', title: 'AzubiHub gleicht nicht ab', text: a.data.fehler, go: 'links', key: 'azubihub' });
    (cal.data || []).filter(x => x.letzter_fehler).forEach(x => l.push({ level: 'red', title: `Kalender gestört: ${x.name}`, text: x.letzter_fehler, go: 'channels', key: 'cal' + x.name }));
    Watch.net = l; watchDraw();
  } catch {}
}
setInterval(watchPc, 60000); setTimeout(watchPc, 90000); setInterval(watchNet, 30 * 60000); setTimeout(watchNet, 20000);
function watchCard() { const l = Object.keys(watchName).filter(id => Watch.fail[id] >= 2); return l.length ? `<section class="card highlight gapb"><h2>Gerade ausgefallen</h2>${l.map(id => `<div class="row"><div><b>${watchName[id]} läuft nicht</b></div><button class="btn primary" onclick="restartApp('${id}')">Wieder starten</button></div>`).join('')}</section>` : ''; }
// Nach dem Einschalten ist das Internet oft noch nicht da: von selbst weiter versuchen
setInterval(() => { if (Cloud.retryLogin && navigator.onLine && !Cloud.retrying) { Cloud.retrying = true; Promise.resolve(cloudInit()).then(render).finally(() => { Cloud.retrying = false; }); } }, 10000);

// ================================================================
// v16: Eigener Dienstplan (DPApp) verbunden, Kegelbahn, Kegelclubs, Belegungsplan
// ================================================================
const canon = x => x && typeof x === 'object' ? Array.isArray(x) ? x.map(canon) : Object.fromEntries(Object.keys(x).sort().map(k => [k, canon(x[k])])) : x;
const eqv = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
const noFn = e => e?.code === 'PGRST202' || /could not find the function/i.test(e?.message || '');

// ---------- Dienstplan
const demoHotel = () => !!S.setup.beispiel;
LOAD.dp = async (c, H) => { const r = await c.rpc('hb_dp_lesen', { p_hotel: H }); if (noFn(r.error)) return { version: 0, fehlt: true }; const d = must(r) || { version: 0 }, k = S.hotelId === H && demoHotel() && S.setup.dp_parken; if (!d.version && d.leitung && k?.stand) { const n = await c.rpc('hb_dp_speichern', { p_hotel: H, p_stand: k.stand, p_version: 0 }); if (n.data?.ok) return n.data; } return d; };
const dp = () => cloudUp() && Lazy.dp?.hotel === S.hotelId && Lazy.dp.data?.version ? Lazy.dp.data : null;
const dpKey = (tag, id) => { const [y, m, d] = tag.split('-').map(Number); return `${y}-${m - 1}-${id}-${d}`; };
const dpArt = (d, tag, id) => d.stand.shifts[dpKey(tag, id)] || 'X';
const DPN = { F: 'Früh', S: 'Spät', K: 'Krank', U: 'Urlaub', A: 'Nicht da', X: '–' };
const isoWeek = tag => { const d = new Date(tag + 'T12:00Z'), n = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - n); return Math.ceil(((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7); };
const dpMe = d => { const me = meId(); return d.mich || Object.keys(d.zuordnung || {}).find(k => d.zuordnung[k] === me) || ''; };
const dpOn = tag => { const d = dp(); if (!d) return null; const l = a => d.stand.employees.filter(e => dpArt(d, tag, e.id) === a).map(e => e.name); return { F: l('F'), S: l('S'), weg: [...l('K'), ...l('U'), ...l('A')] }; };
function setDp(data) { Lazy.dp = { hotel: S.hotelId, data, at: Date.now() }; }
function dpPage(d) {
  const mo = monday(week), days = [0, 1, 2, 3, 4, 5, 6].map(i => plusDays(mo, i)), me = String(dpMe(d)), t = d.stand.times || {}, miss = d.leitung ? d.stand.employees.filter(e => !d.zuordnung[e.id]) : [], noTeam = d.leitung ? Object.values(d.zuordnung).filter(id => !teamOf(id)).length : 0, b = (l, f, c = '') => `<button class="btn ${c}" onclick="${f}">${l}</button>`;
  const cell = (e, x) => { const a = dpArt(d, x, e.id); return d.leitung ? `<select class="dp dp-${a}" aria-label="${esc(e.name)} am ${dmy(x)}" onchange="setDpShift(${Number(e.id)},'${x}',this.value)">${['X', 'F', 'S', 'K', 'U'].map(k => `<option value="${k}" ${k === a ? 'selected' : ''}>${DPN[k]}</option>`).join('')}</select>` : `<span class="dp dp-${a}">${DPN[a]}</span>`; };
  return head(tr('roster'), `Kalenderwoche ${isoWeek(mo)} · ab ${dmy(mo)}`, `<div class="btnrow noprint">${b('Vorige', 'week--;render()')}${b('Diese Woche', 'week=0;render()')}${b('Nächste', 'week++;render()')}${b(tr('print'), 'window.print()')}${d.leitung && may('team') ? b('Handykalender', "go('kalender')") : ''}${sickBtn()}</div>`) + `<div id="entryForm"></div>${dutyCards()}` +
    (miss.length ? `<div class="notice amber noprint"><b>Noch nicht als Mitarbeiter angelegt</b>${esc(listDe(miss.map(e => e.name)))}. Erst dann kann die App ihnen Zimmer zuteilen und Ersatz suchen.${canDelete() ? ` <button class="linkbtn" onclick="dpCreate()">Mit PIN anlegen</button>` : ''}</div>` : '') +
    (noTeam && canDelete() ? `<div class="notice amber noprint">${noTeam === 1 ? 'Eine Person hat' : noTeam + ' Personen haben'} noch kein Team. <button class="linkbtn" onclick="go('team')">Zuordnen</button></div>` : '') +
    `<section class="card">${hasApp('dienstplan') ? `<div class="btnrow noprint gapb">${b('Dienstplan-Programm öffnen', "openApp('dienstplan')", 'primary')}<span class="muted">Dort kannst du die Woche als PDF per WhatsApp schicken. Beide sind immer auf demselben Stand.</span></div>` : ''}
    <div class="scroll"><table class="roster dpt"><thead><tr><th>Name</th>${days.map(x => `<th class="${x === ymd() ? 'now' : ''}">${dmy(x)}${(d.stand.kegelTermine || []).filter(k => k.date === x).map(k => `<small class="kg">${esc(k.title)}</small>`).join('')}</th>`).join('')}</tr></thead><tbody>${d.stand.employees.map(e => `<tr class="${String(e.id) === me ? 'mine' : ''}"><th>${esc(e.name)}</th>${days.map(x => `<td>${cell(e, x)}</td>`).join('')}</tr>`).join('') || '<tr><td colspan="8">Noch niemand im Dienstplan.</td></tr>'}</tbody></table></div>
    <p class="muted">Früh ${esc(t.F || '')} · Spät ${esc(t.S || '')}</p>${canDelete() ? '<p class="noprint"><button class="linkbtn" onclick="dpCut()">Verbindung zum Dienstplan trennen</button> · <label class="linkbtn filebtn">Alte Sicherung einlesen<input type="file" accept=".json,application/json" onchange="dpImport(this)"></label></p>' : ''}</section>` + dkCard(d, mo);
}
async function setDpShift(id, tag, art) { const r = await act((c, H) => c.rpc('hb_dp_setzen', { p_hotel: H, p_id: id, p_tag: tag, p_art: art }), tr('saved_')); if (!r) { render(); return; } setDp(r); dpPing(); addAudit('Dienstplan geändert'); refresh('duty'); refresh('crew'); scheduleReload(); dpSync(); }
async function dpCut() { if (await loeschOk('Verbindung trennen? Dein Dienstplan-Programm behält alle Daten. In HausPilot und auf den Tablets verschwindet der Plan.') && await act((c, H) => c.rpc('hb_dp_trennen', { p_hotel: H }), 'Getrennt')) { try { localStorage.removeItem('hb-dp-base'); } catch {} S.setup.dp_aus = true; persist('settings'); setDp({ version: 0, leitung: true }); dpPing(); render(); } }
function dpConnect(d) {
  if (!isAdmin() || S.role !== 'owner' || !d || d.version) return ''; if (d.fehlt) return '<div class="notice amber">Die Verbindung zu deinem Dienstplan ist vorbereitet, aber in der Datenbank noch nicht freigeschaltet.</div>';
  return `<section class="card highlight gapb noprint"><h2>Deinen Dienstplan verbinden</h2><p>Danach arbeitet HausPilot mit deinem eigenen Dienstplan. Schichten, Krankmeldungen und Kegeltermine stehen dann überall gleich.</p><p><b>1.</b> Öffne deinen bisherigen Dienstplan wie gewohnt und tippe dort bei „Datensicherung“ auf „Exportieren“.</p><p><b>2.</b> Wähle die gespeicherte Datei hier aus (dienstplan_backup_….json).</p><div class="btnrow"><label class="btn primary filebtn">Datei auswählen<input type="file" accept=".json,application/json" onchange="dpImport(this)"></label><button class="btn" onclick="dpEmpty()">Ohne alte Daten beginnen</button></div></section>`;
}
const dpNorm = s => ({ employees: s.employees.filter(e => e && /^\d{1,15}$/.test(e.id) && String(e.name || '').trim()).map(e => ({ id: Number(e.id), name: String(e.name).trim().slice(0, 80), sollWoche: Number(e.sollWoche) || 0 })), shifts: s.shifts || {}, comments: s.comments || {}, times: { F: '06:00 - 14:30', S: '14:00 - 22:30', ...(s.times || {}) }, kegelTermine: (Array.isArray(s.kegelTermine) ? s.kegelTermine : []).filter(k => k && /^\d{1,15}$/.test(k.id)).map(k => ({ id: Number(k.id), date: String(k.date), title: String(k.title || 'Kegelbahn').slice(0, 120) })) });
async function dpImport(inp) {
  let s; try { s = JSON.parse(await inp.files[0].text()); } catch {} inp.value = ''; if (!Array.isArray(s?.employees)) { toast('Das ist keine Sicherung aus deinem Dienstplan.'); return; } s = dpNorm(s);
  const n = Object.values(s.shifts).filter(x => 'FSKU'.includes(x)).length; if (confirm(`${s.employees.length} Mitarbeiter, ${n} Einträge und ${s.kegelTermine.length} Kegeltermine für „${S.property}“ übernehmen?${dp() ? '\n\nDer jetzige Dienstplan wird dadurch ersetzt.' : ''}`)) dpStart(s);
}
async function dpEmpty() { const l = await act((c, H) => c.from('employees').select('full_name, active, wochenstunden').eq('hotel_id', H).order('full_name').then(r => ({ ...r, data: { l: r.data || [] } }))); if (l) dpStart(dpNorm({ employees: l.l.filter(e => e.active).map((e, i) => ({ id: i + 1, name: e.full_name, sollWoche: e.wochenstunden || 40 })) })); }
async function dpStart(s) {
  if (dp()) { const t = await sbClient().rpc('hb_dp_trennen', { p_hotel: S.hotelId }); if (t.error) { toast('Der alte Plan konnte nicht ersetzt werden.'); return; } }
  if (S.setup.dp_aus) { delete S.setup.dp_aus; persist('settings'); }
  const r = await act((c, H) => c.rpc('hb_dp_speichern', { p_hotel: H, p_stand: s, p_version: 0 })); if (!r) return; if (!r.ok) { toast('Es gibt schon einen verbundenen Dienstplan.'); refresh('dp'); return; }
  if (onPc() && !demoHotel() && hasApp('dienstplan')) try { const l = await pc('/__dp'), w = await pc('/__dp', { v: l.v, hotel: S.hotelId, state: r.stand }); if (w.ok) dpBase(r.stand); } catch (e) { toast(e.message); }
  setDp(r); dpPing(); addAudit('Dienstplan verbunden'); toast('Dienstplan ist verbunden'); ['duty', 'crew', 'kegel'].forEach(refresh); scheduleReload(); render();
}
async function dpCreate() {
  const d = dp(), miss = d.stand.employees.filter(e => !d.zuordnung[e.id]).map(e => e.name); if (!confirm(`${miss.length === 1 ? 'Eine Person' : miss.length + ' Personen'} mit eigener PIN anlegen? Die Liste mit den PINs siehst du nur einmal.`)) return;
  const { data, error } = await sbClient().functions.invoke('hb-person', { body: { action: 'anlegen', hotelId: S.hotelId, personen: miss } }); if (error) { let m = ''; try { m = (await error.context.json()).error; } catch {} toast(m || 'Keine Verbindung. Es wurde niemand angelegt.'); return; }
  const r = await sbClient().rpc('hb_dp_speichern', { p_hotel: S.hotelId, p_stand: d.stand, p_version: d.version }); if (r.data?.ok) setDp(r.data); else refresh('dp');
  addAudit(`${data.neu.length} Mitarbeiter aus dem Dienstplan angelegt`); Imp.kind = 'mitarbeiter'; Imp.rows = Imp.sheets = null; Imp.res = { neu: data.neu.length, vorhanden: data.vorhanden, pins: data.neu }; delete Lazy.team; delete Lazy.crew; go('import'); formTouched = data.neu.length > 0;
}
// Abgleich am PC: Änderungen aus dem Dienstplan-Programm und aus HausPilot zusammenführen
function dpMerge(b, l, r) {
  const o = structuredClone(r); b = b || {}; for (const k of ['shifts', 'comments', 'times']) { o[k] ||= {}; const B = b[k] || {}, L = l[k] || {}; for (const q of new Set([...Object.keys(B), ...Object.keys(L)])) if (!eqv(B[q], L[q])) { if (q in L) o[k][q] = L[q]; else delete o[k][q]; } }
  for (const k of ['employees', 'kegelTermine']) { const m = a => new Map((a || []).map(x => [x.id, x])), B = m(b[k]), L = m(l[k]), R = m(o[k]); for (const q of new Set([...B.keys(), ...L.keys()])) if (!eqv(B.get(q), L.get(q))) { if (L.has(q)) R.set(q, L.get(q)); else R.delete(q); } o[k] = [...R.values()]; } return o;
}
const dpBase = s => { try { if (s) localStorage.setItem('hb-dp-base', JSON.stringify({ hotel: S.hotelId, state: s })); const b = JSON.parse(localStorage.getItem('hb-dp-base')); return b?.hotel === S.hotelId ? b.state : null; } catch { return null; } };
const Dps = { busy: false, err: '' };
async function dpSync() {
  const d = dp(); if (!onPc() || demoHotel() || !d?.leitung || !d.stand || !hasApp('dienstplan')) return; if (Dps.busy) { Dps.noch = true; return; } Dps.busy = true; const H = S.hotelId;
  try { await dpAllein(async () => {
    const L = await pc('/__dp'); if (L.hotel && L.hotel !== H) { Dps.err = 'Der Dienstplan auf diesem PC gehört zu einem anderen Hotel.'; return; }
    let C = must(await sbClient().rpc('hb_dp_lesen', { p_hotel: H, p_version: d.version })); if (H !== S.hotelId) return; if (!C.version) { setDp(C); return; } if (C.stand) { setDp(C); safeRender(); } else C = d;
    let M = C.stand; if (L.state && L.hotel) { M = dpMerge(dpBase() || L.state, L.state, C.stand); if (!eqv(M, C.stand)) { const r = must(await sbClient().rpc('hb_dp_speichern', { p_hotel: H, p_stand: M, p_version: C.version })); if (!r.ok) { Dps.noch = true; return; } setDp(r); M = r.stand; dpPing(); await dpNamen(dpBase(), L.state, r); if (!ABGLEICH) { ['duty', 'crew', 'kegel'].forEach(refresh); scheduleReload(); } } }
    if (!eqv(M, L.state) || !L.hotel) { const w = await pc('/__dp', { v: L.v, hotel: H, state: M }); if (!w.ok) { Dps.noch = true; return; } } dpBase(M); Dps.err = '';
  }); } catch (e) { Dps.err = e.message || 'Abgleich nicht möglich'; } finally { Dps.busy = false; if (Dps.noch) { Dps.noch = false; setTimeout(dpSync, 150); } }
}
// ---------- v31: Dienstplan in Echtzeit
// Am PC meldet das Windows-Programm jede Änderung sofort (?warte=1), andere Geräte rufen sich über den Kanal „dp-…“ zu.
// Der Zuruf enthält keine Daten, gelesen wird immer neu vom Server.
const dpAllein = fn => navigator.locks ? navigator.locks.request('hb-dp', fn) : fn();
const dpSchlaf = ms => new Promise(r => setTimeout(r, ms));
let dpKan = null, dpFernT = 0;
function dpKanal() { dpKanalZu(); dpKan = sbClient().channel('dp-' + S.hotelId); dpKan.on('broadcast', { event: 'neu' }, () => { clearTimeout(dpFernT); dpFernT = setTimeout(() => { if (onPc() && dp()) dpSync(); else if (Lazy.dp) refresh('dp'); }, 250); }); dpKan.subscribe(); }
function dpKanalZu() { if (dpKan) { try { sbClient()?.removeChannel(dpKan); } catch {} dpKan = null; } }
function dpPing() { try { dpKan?.send?.({ type: 'broadcast', event: 'neu', payload: {} })?.catch?.(() => {}); } catch {} }
const dpStatus = () => { const z = Lazy.dp?.hotel === S.hotelId ? Lazy.dp.data : null; return demoHotel() ? 'Im Beispielhotel wird nichts abgeglichen.' : !z ? 'Wird verbunden …' : Dps.err || (!z.version ? 'Der Dienstplan ist in HausPilot noch nicht verbunden.' : !z.leitung ? 'Dieses Konto darf den Dienstplan nicht ändern.' : 'ok'); };
async function dpLoop() {
  let v = -1;
  for (;;) {
    if (ABGLEICH) { let s = null; try { s = (await sbClient().auth.getSession()).data.session; } catch {} if (!s) { Cloud.user = null; Cloud.ready = false; await dpSchlaf(5000); continue; } if (!Cloud.user) try { await cloudInit(); } catch {} }
    if (!cloudUp() || Cloud.kiosk || !hasApp('dienstplan')) { await dpSchlaf(1500); continue; }
    if (Lazy.dp?.hotel !== S.hotelId || Lazy.dp.error && !Lazy.dp.data) { Lazy.dp = { hotel: S.hotelId }; await refresh('dp'); }
    await dpAuto(); const st = dpStatus(), ok = st === 'ok';
    try { const r = await pc(`/__dp?v=${v}&s=${encodeURIComponent(st)}${ok ? '&warte=1' : ''}`); if (r.v !== v) { v = r.v; if (ok) await dpSync(); } } catch { await dpSchlaf(3000); }
    if (!ok) await dpSchlaf(2000);
  }
}
(function dpTakt() { setTimeout(async () => { try { await dpSync(); } catch {} dpTakt(); }, 5000); })();
if (onPc()) setTimeout(dpLoop, 1500);
// Beim ersten Mal von selbst verbinden: mit dem Plan aus dem Programm oder, wenn dort nichts steht, mit den Mitarbeitern.
const dpVersucht = new Set();
async function dpAuto() {
  const z = Lazy.dp?.data, H = S.hotelId; if (ABGLEICH || !z || z.version || z.fehlt || !z.leitung || !isAdmin() || demoHotel() || S.setup.dp_aus || dpVersucht.has(H)) return; dpVersucht.add(H);
  try {
    const L = await pc('/__dp'); if (L.hotel && L.hotel !== H) { Dps.err = 'Der Dienstplan auf diesem PC gehört zu einem anderen Hotel.'; return; }
    let s = L.state?.employees?.length ? dpNorm(L.state) : null;
    if (!s) { const e = must(await sbClient().from('employees').select('full_name, active, wochenstunden').eq('hotel_id', H)).filter(x => x.active).sort((a, b) => a.full_name.localeCompare(b.full_name, 'de', { numeric: true })); if (!e.length) { dpVersucht.delete(H); return; } s = dpNorm({ ...(L.state || {}), employees: e.map((x, i) => ({ id: i + 1, name: x.full_name, sollWoche: x.wochenstunden || 40 })) }); }
    if (H === S.hotelId) await dpStart(s);
  } catch (e) { console.warn('Dienstplan verbinden', e); dpVersucht.delete(H); }
}
// Mitarbeiter umbenannt, neu oder gelöscht: gleich im Dienstplan nachziehen
async function dpTeam(fn) {
  const H = S.hotelId; for (let i = 0; i < 3; i++) {
    let c; try { c = await LOAD.dp(sbClient(), H); } catch { return; } if (H !== S.hotelId || !c?.version || !c.leitung || !c.stand) return; const s = structuredClone(c.stand); if (fn(s, id => Object.keys(c.zuordnung || {}).find(k => c.zuordnung[k] === id)) === false) return;
    const r = await sbClient().rpc('hb_dp_speichern', { p_hotel: H, p_stand: s, p_version: c.version }); if (r.error) return console.warn(r.error); if (r.data?.ok) { setDp(r.data); dpPing(); dpSync(); return; }
  }
}
const dpName = (id, n) => dpTeam((s, k) => { const e = s.employees.find(x => String(x.id) === k(id)); if (!e || e.name === n) return false; e.name = n; });
const dpDazu = namen => dpTeam(s => { let id = Math.max(0, ...s.employees.map(e => +e.id || 0)); const neu = namen.filter(n => !s.employees.some(e => same(e.name) === same(n))); if (!neu.length) return false; neu.forEach(n => s.employees.push({ id: ++id, name: n, sollWoche: 40 })); });
const dpWeg = id => dpTeam((s, k) => { const x = k(id); if (!x) return false; s.employees = s.employees.filter(e => String(e.id) !== x); });
// Im Dienstplan-Programm umbenannt: auch bei Stempeluhr und Mitarbeitern
async function dpNamen(alt, neu, d) { if (!alt || !isAdmin()) return; for (const e of neu.employees) { const a = alt.employees?.find(x => x.id === e.id), id = d.zuordnung?.[e.id]; if (a && id && a.name !== e.name && e.name.trim()) { await sbClient().from('employees').update({ full_name: e.name.trim().slice(0, 80) }).eq('id', id); ['team', 'times'].forEach(k => delete Lazy[k]); } } }
// Läuft unsichtbar im Dienstplan-Fenster mit, damit der Abgleich auch ohne offenes HausPilot-Fenster geht
async function abgleichStart() { S = { ...seed(), ...loadPrefs(), mode: 'cloud' }; await loadLocal(); await cloudInit(); }
async function abgleichBereit() { const { data } = await sbClient().from('hb_einstellungen').select('setup').eq('hotel_id', S.hotelId).maybeSingle(); S.setup = { ...S.setup, ...(data?.setup || {}) }; Cloud.ready = true; dpKanal(); }

// ================================================================
// v32: Festwerk, Rechnungen und Küchenmonitor melden zurück
// ================================================================
const merk = (k, v) => { try { if (v !== undefined) localStorage.setItem(k, JSON.stringify(v)); return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const takt = (ms, fn) => { let an = false; setInterval(async () => { if (an || ABGLEICH || Hin_ruht() || !cloudUp() || Cloud.kiosk || !onPc() || demoHotel()) return; an = true; try { await fn(); } catch (e) { console.warn(e); } an = false; }, ms); };

// ---------- Festwerk zurück zur Feier
// Je Feld merkt sich der PC den letzten gemeinsamen Stand [HausPilot, Festwerk]. Wer davon abweicht, hat geändert.
// Haben beide geändert, entscheidet ein Mensch.
const FWF = {
  datum: ['Datum', p => p.datum || '', o => o.date || '', v => dmy(v)], uhrzeit: ['Uhrzeit', p => fwTime(p.uhrzeit), o => o.flow?.s || '', v => v || 'offen'], personen: ['Personen', p => +p.personen || 0, o => +o.n || 0, v => v],
  raum: ['Raum', p => p.raum || '', o => o.flow?.o || '', v => v || 'offen'], status: ['Status', p => FWST[p.status] || 'angefragt', o => o.status === 'erledigt' ? 'bestaetigt' : o.status || 'angefragt', v => ({ bestaetigt: 'Bestätigt', abgesagt: 'Abgesagt' }[v] || 'Angefragt')]
};
const fwOkay = { datum: v => /^20\d\d-\d\d-\d\d$/.test(v), uhrzeit: v => !!v, personen: v => v >= 1 && v <= 1000, raum: v => !!v, status: v => v === 'bestaetigt' };
function fwVergleich(p, o, base = {}) {
  const nimm = {}, gib = [], offen = [], neu = {};
  for (const [k, [, hp, fw]] of Object.entries(FWF)) {
    const h = hp(p), f = fw(o), b = base[k]; if (same(String(h)) === same(String(f)) || (!b && !h)) { neu[k] = [h, f]; continue; }
    const hd = !b || h !== b[0], fd = !b || f !== b[1]; if (!hd && !fd) { neu[k] = b; continue; }
    if (b && fd && !hd && fwOkay[k](f)) { nimm[k] = f; neu[k] = [f, f]; } else if (b && hd && !fd && k !== 'raum') { gib.push(k); neu[k] = b; } else { offen.push({ k, h, f }); if (b) neu[k] = b; }
  }
  return { nimm, gib, offen, neu };
}
const FwA = { offen: {}, laeuft: false }, fwMerk = v => merk('hb-fw-' + S.hotelId, v);
const fwGaenge = ['Vorspeise', 'Suppe', 'Salat', 'Fischgang', 'Hauptgang', 'Beilage', 'Käse', 'Dessert', 'Kuchen und Gebäck', 'Frühstück', 'Sonstiges'];
// Menü und Kostformen für die Küche. Allergien ohne Namen der Gäste.
function fwPlan(o) {
  let m = (o.menu || []).map(e => ({ c: e.c || 'Sonstiges', n: String(e.n || '').trim(), d: e.d || '', t: e.t || '', al: (e.al || []).filter(a => a !== '-') }));
  if (!o.menu) m = [...(o.buf?.st || []).flatMap(b => (b.it || []).flatMap(i => i.f || [])).map(f => ({ c: 'Sonstiges', n: String(f.n || '').trim(), d: f.d || '', t: f.t || '', al: (f.al || []).filter(a => a !== '-') })), ...String(o.flow?.m || '').split('\n').filter(l => l.trim()).map(l => ({ c: 'Sonstiges', n: l.split(',')[0].trim(), d: l.split(',').slice(1).join(',').trim(), t: '', al: [] }))];
  const da = new Set(); m = m.filter(e => e.n && !da.has(same(e.n)) && da.add(same(e.n))).sort((a, b) => fwGaenge.indexOf(a.c) - fwGaenge.indexOf(b.c)).slice(0, 80);
  const G = o.guests || [], z = {}; G.forEach(g => { if (g.a?.trim()) { const a = g.a.trim().slice(0, 80); z[a] = (z[a] || 0) + 1; } });
  return { n: +o.n || 0, raum: o.flow?.o || '', menue: m, vegan: G.filter(g => g.e === 'vegan').length, veg: G.filter(g => g.e === 'vegetarisch').length, allergien: Object.entries(z).slice(0, 40), hinweis: String(o.flow?.h || '').slice(0, 1500) };
}
const portionen = pl => { const g = {}; pl.menue.forEach(e => g[e.c] = (g[e.c] || 0) + 1); return pl.menue.map(e => [e, Math.ceil(pl.n / g[e.c])]); };
function planEinkauf(pl) { const x = {}; if (!Lazy.rez?.data) return []; portionen(pl).forEach(([e, n]) => rezVon(e.n)?.zutaten.forEach(z => x[z.i] = (x[z.i] || 0) + z.m * n)); return Object.entries(x).map(([i, m]) => [artikel(i), m]).filter(y => y[0]).sort((a, b) => a[0].name.localeCompare(b[0].name, 'de')); }
const planKost = pl => [pl.vegan && `${pl.vegan}× vegan`, pl.veg && `${pl.veg}× vegetarisch`, ...pl.allergien.map(([a, n]) => `${n}× ${a}`)].filter(Boolean);
function kuecheText(p, pl) {
  const k = planKost(pl), e = planEinkauf(pl).map(([i, m]) => `${i.name} ${menge(m, i.einheit)}`); let t = `${pl.n} Personen${pl.raum ? ', ' + pl.raum : ''}. ${partyMark(p)}\n` + portionen(pl).map(([d, n]) => `${n}× ${d.n}`).join('\n') + (k.length ? `\nBeachten: ${k.join(', ')}` : '');
  if (e.length) t += `\nZutaten: ${e.join(', ')}`; return t.length > 990 ? t.slice(0, 960) + ' … Rest unter „Feiern“' : t;
}
LOAD.fplan = async (c, H) => Object.fromEntries(must(await c.from('hb_feier_plan').select('feier_id, plan').eq('hotel_id', H).limit(500)).map(x => [x.feier_id, x.plan]));
async function fwAbgleich() {
  if (!hasApp('bestuhlung') || !mayBook()) return; const H = S.hotelId, c = sbClient(), docs = (await pc('/__festwerk')).docs || {}; if (!Object.keys(docs).some(k => k.startsWith('plaene/gf-'))) return;
  const L = await LOAD.parties(c, H), plaene = await LOAD.fplan(c, H), base = fwMerk(), offen = {}; let neu = false, laeuft = null; if (H !== S.hotelId) return;
  if (!Lazy.rez?.data && may('verkauf')) await refresh('rez');
  for (const p of L) {
    const o = fwDoc(docs['plaene/' + fwId(p)]); if (!o) continue; const v = fwVergleich(p, o, base[p.id]);
    if (Object.keys(v.nimm).length) {
      const x = must(await c.from('feier_anfragen').update({ ...v.nimm }).eq('id', p.id).select('id')); if (!x.length) continue; Object.assign(p, v.nimm); neu = true;
      const was = Object.entries(v.nimm).map(([k, f]) => `${FWF[k][0]} ${FWF[k][3](f)}`).join(', '); addAudit(`Aus Festwerk übernommen: ${p.anlass || 'Feier'} am ${dmy(p.datum)}, ${was}`); toast(`Aus Festwerk übernommen: ${p.name || p.anlass}, ${was}`);
    }
    base[p.id] = v.neu; if (v.offen.length) offen[p.id] = v.offen;
    if (v.gib.length && !v.offen.length && o.status !== 'erledigt') {
      laeuft ??= !!(await pc('/__bruecke')).festwerk; if (laeuft) { const { data } = await c.from('feier_anmeldungen').select('*').eq('feier_id', p.id).order('created_at'), r = fwBuild(p, docs, data || []); if (r.sets.length) await pc('/__festwerk', { sets: r.sets }); for (const k of v.gib) base[p.id][k] = [FWF[k][1](p), FWF[k][1](p)]; neu = true; }
    }
    const pl = fwPlan(o), alt = plaene[p.id], { kt, ...ohne } = alt || {}; let t = kt; const dran = p.status === 'bestaetigt' && p.datum >= ymd() && pl.menue.length > 0;
    if (dran) { const text = kuecheText(p, pl); t = text.length + '-' + [...text].reduce((h, x) => (h * 33 ^ x.codePointAt(0)) >>> 0, 5381).toString(36); if (t !== kt) kuecheAufgabe(p, text, !!kt); }
    if (t !== kt || !eqv(pl, ohne)) { must(await c.from('hb_feier_plan').upsert({ feier_id: p.id, hotel_id: H, plan: t ? { ...pl, kt: t } : pl, updated_at: nowIso() }, { onConflict: 'feier_id' }).select('feier_id')); neu = true; }
  }
  fwMerk(base); const vor = JSON.stringify(FwA.offen); FwA.offen = offen; if (neu) { delete Lazy.bridge; delete Lazy.fplan; if (Lazy.parties) refresh('parties'); } if (neu || vor !== JSON.stringify(offen)) safeRender();
}
function kuecheAufgabe(p, text, wieder) {
  let d = plusDays(p.datum, -2); if (d < ymd()) d = ymd(); const alt = S.tasks.find(t => t.id === p.id), neu = { id: p.id, title: `${wieder ? 'Geändert: ' : ''}Küche für ${p.anlass || 'Feier'} am ${dmy(p.datum)}`.slice(0, 150), desc: text, team: 'Küche', priority: 'Normal', status: 'offen', room: '', due: new Date(d + 'T10:00').toISOString(), created: alt?.created || nowIso() };
  if (alt) { Object.assign(alt, neu); delete alt.doneAt; persist('task', alt); } else { S.tasks.unshift(neu); persist('task', neu); }
}
takt(15000, fwAbgleich);
async function fwEntscheiden(id, von) {
  const p = Lazy.parties?.data?.find(x => x.id === id), l = FwA.offen[id]; if (!p || !l) return; const base = fwMerk(), b = base[id] ||= {};
  try {
    if (von === 'fw') {
      const x = {}; for (const { k, f } of l) if (k === 'status' ? f === 'bestaetigt' || f === 'abgesagt' : fwOkay[k](f)) x[k] = f; if (x.status === 'abgesagt' && !confirm('Die Feier in HausPilot auch absagen?')) return;
      if (Object.keys(x).length) must(await sbClient().from('feier_anfragen').update(x).eq('id', id).select('id')); for (const { k, h, f } of l) b[k] = k in x ? [f, f] : [h, f];
    } else {
      const docs = (await pc('/__festwerk')).docs || {}, r = fwBuild(p, docs, []); if (r.sets.length) await pc('/__festwerk', { sets: r.sets }); for (const { k, h, f } of l) b[k] = k === 'raum' ? [h, f] : [h, h];
    }
    fwMerk(base); delete FwA.offen[id]; addAudit(`Feier abgeglichen: ${p.anlass || 'Feier'} am ${dmy(p.datum)}, Stand aus ${von === 'fw' ? 'Festwerk' : 'HausPilot'}`); toast('Beide sind wieder gleich'); refresh('parties'); delete Lazy.bridge; render();
  } catch (e) { toast(e.message || 'Das hat nicht geklappt.'); }
}
const fwOffenBox = p => { const l = FwA.offen[p.id]; return l && mayBook() ? `<div class="notice amber gap"><b>In Festwerk steht etwas anderes</b>${l.map(({ k, h, f }) => `${FWF[k][0]}: hier ${esc(FWF[k][3](h))}, in Festwerk ${esc(FWF[k][3](f))}`).join('<br>')}${l.some(x => x.k === 'raum') ? '<br><small>Den Raum in Festwerk änderst du dort, weil die Tische dazugehören.</small>' : ''}<div class="btnrow gap"><button class="btn primary" onclick="fwEntscheiden('${esc(p.id)}','fw')">Festwerk stimmt</button><button class="btn" onclick="fwEntscheiden('${esc(p.id)}','hp')">HausPilot stimmt</button></div></div>` : ''; };
function planBox(p) {
  const pl = Lazy.fplan?.data?.[p.id]; if (!pl?.menue?.length) return ''; const k = planKost(pl), e = planEinkauf(pl);
  return `<details class="fplan"><summary>Menü aus Festwerk: ${cnt(pl.menue.length, 'Gericht', 'Gerichte')}${k.length ? ', Kostformen beachten' : ''}</summary>${portionen(pl).map(([d, n]) => `<div>${n}× <b>${esc(d.n)}</b>${d.d ? ' ' + esc(d.d) : ''}${d.t ? ` <span class="tag green">${esc(d.t)}</span>` : ''}${d.al.length ? ` <span class="muted">Allergene: ${esc(d.al.join(', '))}</span>` : ''}</div>`).join('')}${k.length ? `<p><b>Beachten:</b> ${esc(k.join(', '))}</p>` : ''}${e.length ? `<p><b>Zutaten:</b> ${e.map(([i, m]) => `${esc(i.name)} ${menge(m, i.einheit)}`).join(', ')}</p>` : ''}<p class="muted">Bei ${pl.n} Personen, je Gang gleichmäßig auf die Gerichte verteilt.</p></details>`;
}

// ---------- Rechnungen zurück zur Feier
const cent = s => { if (typeof s === 'number') return Math.round(s); let x = String(s || '').replace(/[€\s]/g, ''); if (!x) return 0; if (x.includes(',')) x = x.replace(/\./g, '').replace(',', '.'); else if (/^-?\d{1,3}(\.\d{3})+$/.test(x)) x = x.replace(/\./g, ''); const n = Number(x); return Number.isFinite(n) ? Math.round(n * 100 + Math.sign(n) * 1e-6) : 0; };
// Gleiche Rechnung wie im Programm „Rechnungen und Gutscheine“: Pauschalen zu 85 % mit 7 % und zu 15 % mit 19 %
function belegSumme(d) {
  const r = {}; let ges = 0; (d.pos || []).forEach(p => { const m = Number(String(p.m == null || p.m === '' ? 1 : p.m).replace(',', '.')) || 0, x = Math.round(m * cent(p.p) + Math.sign(m * cent(p.p)) * 1e-6); ges += x; if (p.s === 'p') { const s = Math.round(x * .85); r[7] = (r[7] || 0) + s; r[19] = (r[19] || 0) + x - s; } else r[+p.s] = (r[+p.s] || 0) + x; });
  const z = d.klein ? [{ satz: 0, brutto: ges / 100, art: 'gastro' }] : Object.entries(r).filter(x => x[1]).map(([s, b]) => ({ satz: +s, brutto: b / 100, art: 'gastro' })); return { ges, z };
}
function belegZeile(b, alle, feiern, H) {
  const d = b.d, s = belegSumme(d), rech = d.art === 'rechnung', offen = rech ? s.ges - cent(d.bezahlt) : 0, bez = rech && b.fertig ? b.bez || (offen <= 0 ? d.datum : null) : null;
  const f = feiern.find(x => x.id === d.feier) || feiern.find(x => d.von && x.datum === d.von && d.kunde && same(x.name || '') === same(d.kunde));
  return { hotel_id: H, nr: b.nr, feier_id: f?.id || null, art: d.art, fertig: b.fertig, datum: d.datum || null, kunde: String(d.kunde || '').slice(0, 200), betreff: String(d.betreff || '').slice(0, 200), cent: s.ges, offen: bez ? 0 : Math.max(0, offen), faellig: rech && d.datum ? plusDays(d.datum, +d.frist || 0) : null, bezahlt_am: bez || null, storniert: alle.some(x => x.fertig && x.d.storno === b.nr), zeilen: s.z };
}
const BELF = 'hotel_id, nr, feier_id, art, fertig, datum, kunde, betreff, cent, offen, faellig, bezahlt_am, storniert, zeilen';
LOAD.belege = async (c, H) => must(await c.from('hb_belege').select(BELF).eq('hotel_id', H).order('datum', { ascending: false }).limit(2000));
const Bel = { err: '' };
async function belegAbgleich() {
  if (!isAdmin() || !hasApp('rechnungen')) return; const H = S.hotelId, c = sbClient();
  try {
    const l = (await pc('/__belege')).b || [], sig = H + JSON.stringify(l); if (sig === Bel.sig && !Bel.err && Date.now() - Bel.at < 300000) return; if (!l.length && !Lazy.belege?.data?.length) { Bel.err = ''; return; }
    const da = await LOAD.belege(c, H), feiern = must(await c.from('feier_anfragen').select('id, name, datum, status').eq('hotel_id', H).limit(3000)); if (H !== S.hotelId) return;
    const soll = l.filter(b => ['angebot', 'bestaetigung', 'rechnung', 'storno'].includes(b.d.art)).map(b => belegZeile(b, l, feiern, H)), alt = new Map(da.map(x => [x.nr, x])), neu = soll.filter(x => !eqv(x, alt.get(x.nr))), nrn = new Set(soll.map(x => x.nr)), weg = da.filter(x => !x.fertig && !nrn.has(x.nr)).map(x => x.nr);
    for (let i = 0; i < neu.length; i += 100) must(await c.from('hb_belege').upsert(neu.slice(i, i + 100).map(x => ({ ...x, updated_at: nowIso() })), { onConflict: 'hotel_id,nr' }).select('nr')); if (weg.length) must(await c.from('hb_belege').delete().eq('hotel_id', H).in('nr', weg).select('nr'));
    for (const x of neu) { const f = x.fertig && x.art === 'angebot' && !alt.get(x.nr)?.fertig && feiern.find(y => y.id === x.feier_id); if (f && ['neu', 'in_bearbeitung'].includes(f.status)) { must(await c.from('feier_anfragen').update({ status: 'angebot' }).eq('id', f.id).select('id')); f.status = 'angebot'; } }
    const err = Bel.err; Bel.err = ''; Bel.sig = sig; Bel.at = Date.now(); if (neu.length || weg.length || err) { await refresh('belege'); if (Lazy.parties) refresh('parties'); safeRender(); }
  } catch (e) { Bel.err = e.message || 'Abgleich nicht möglich'; }
}
takt(12000, belegAbgleich);
const beWert = c => eur(c / 100), beUeber = x => x.art === 'rechnung' && x.fertig && !x.storniert && !x.bezahlt_am && x.faellig && x.faellig < ymd();
const beStand = x => x.art === 'rechnung' ? !x.fertig ? ['', 'Rechnung im Entwurf'] : x.storniert ? ['', `Rechnung ${x.nr} storniert`] : x.bezahlt_am ? ['green', `Bezahlt am ${dmy(x.bezahlt_am)}`] : beUeber(x) ? ['red', `Überfällig seit ${dmy(x.faellig)}: ${beWert(x.offen)}`] : ['amber', `Rechnung offen: ${beWert(x.offen)}`] : x.art === 'angebot' ? [x.fertig ? 'amber' : '', x.fertig ? `Angebot ${x.nr} geschrieben` : 'Angebot im Entwurf'] : ['green', x.fertig ? `Bestätigung ${x.nr}` : 'Bestätigung im Entwurf'];
function belegTag(p) {
  if (!canDelete() || !hatBelege()) return ''; const l = (Lazy.belege?.data || []).filter(x => x.feier_id === p.id && x.art !== 'storno'); if (!l.length) return '';
  const g = x => (x.art === 'rechnung' ? x.storniert ? 0 : 10 : x.art === 'bestaetigung' ? 4 : 2) + (x.fertig ? 1 : 0), x = [...l].sort((a, b) => g(b) - g(a) || (b.nr > a.nr ? 1 : -1))[0], [c, t] = beStand(x); return `<button class="tag ${c} linktag" onclick="go('belege')">${esc(t)}</button>`;
}
const hatBelege = () => isCloud() && isAdmin() && may('belege') && !!need('belege');
function belegePage() {
  const kon = S.setup.belege_kontora === 'an';
  return head(tr('belege'), 'Aus „Rechnungen und Gutscheine“', onPc() && hasApp('rechnungen') ? `<button class="btn primary" onclick="openApp('rechnungen')">Rechnung schreiben</button>` : '') + (Bel.err ? `<div class="notice red">${esc(Bel.err)}</div>` : '') + lazyBox(fresh('belege'), 'belege', d => {
    const R = d.filter(x => x.art === 'rechnung' && x.fertig && !x.storniert), of = R.filter(x => !x.bezahlt_am).sort((a, b) => (a.faellig || '').localeCompare(b.faellig || '')), bz = R.filter(x => x.bezahlt_am).sort((a, b) => b.bezahlt_am.localeCompare(a.bezahlt_am)), an = d.filter(x => x.art === 'angebot' && !d.some(y => y.feier_id && y.feier_id === x.feier_id && y.art === 'rechnung' && !y.storniert)), sum = l => beWert(l.reduce((n, x) => n + x.offen, 0));
    const row = (x, btn = '') => { const [c, t] = beStand(x); return `<div class="row"><div><b>${esc(x.kunde || 'Ohne Namen')} · ${beWert(x.cent)}</b><small>${[x.fertig && esc(x.nr), esc(x.betreff || ''), x.datum && 'vom ' + dmy(x.datum)].filter(Boolean).join(' · ')}</small></div><div class="btnrow"><span class="tag ${c}">${esc(t)}</span>${btn}</div></div>`; };
    return `<section class="card"><h2>${of.length ? `Offen: ${sum(of)}` : 'Offene Rechnungen'}</h2>${of.map(x => row(x, onPc() ? `<button class="btn" onclick="belegBez('${esc(x.nr)}')">Bezahlt</button>` : '')).join('') || '<div class="empty">Keine offenen Rechnungen</div>'}</section>
    <section class="card gap"><h2>Angebote ohne Rechnung</h2>${an.slice(0, 40).map(x => row(x)).join('') || '<div class="empty">Keine</div>'}</section>
    <section class="card gap"><h2>Zuletzt bezahlt</h2>${bz.slice(0, 20).map(x => row(x)).join('') || '<div class="empty">Noch keine</div>'}</section>`; })
    + `<section class="card gap"><h2>Kontora</h2><label class="check"><input type="checkbox" ${kon ? 'checked' : ''} onchange="belegKontora(this)"> Bezahlte Rechnungen als Einnahme an Kontora geben</label><p class="muted">Nur einschalten, wenn diese Rechnungen nicht auch über die Kasse laufen. Sonst zählt Kontora das Geld doppelt.</p></section>`;
}
function belegKontora(el) { if (el.checked && !confirm('Laufen diese Rechnungen wirklich nicht auch über die Kasse oder den Tagesabschluss? Sonst stehen sie in Kontora doppelt.')) { el.checked = false; return; } S.setup.belege_kontora = el.checked ? 'an' : ''; persist('settings'); addAudit('Rechnungen an Kontora ' + (el.checked ? 'eingeschaltet' : 'ausgeschaltet')); toast(tr('saved_')); render(); }
async function belegBez(nr) { const x = Lazy.belege.data.find(y => y.nr === nr); if (!x || !confirm(`Rechnung ${nr} über ${beWert(x.offen)} ist heute bezahlt?`)) return; try { await pc('/__belege', { nr, datum: ymd() }); addAudit(`Rechnung ${nr} bezahlt`); toast('Eingetragen'); await belegAbgleich(); } catch (e) { toast(/läuft nicht/.test(e.message) ? '„Rechnungen und Gutscheine“ läuft nicht. Bitte einmal öffnen.' : e.message); } }

// ---------- Küchenmonitor: Verkauf rein, „ist aus“ rein, Speisekarte raus
const Kum = { ok: null, err: '', wunschOk: [], menu: null, at: 0, version: '' };
const kueAn = () => onPc() && !demoHotel() && (hasApp('kuechenmonitor') || !!geraet().kueIp), kueAdr = () => geraet().kueIp || '';
async function kueMenue(neu) {
  if (!neu && Kum.menu && Kum.H === S.hotelId && Date.now() - Kum.at < 15000) return Kum.menu; const H = S.hotelId, m = must(await sbClient().from('menu_items').select(KCOLS).eq('hotel_id', H).limit(2000)), st = new Map(), heute = kJetzt();
  kSort(m).filter(x => kDrauf(x.id, heute)).forEach(x => { const n = kStamm(x), s = same(n); if (!st.has(s)) st.set(s, { n, g: x.menu_categories?.name || 'Sonstiges', l: [] }); st.get(s).l.push(x); }); Kum.at = Date.now(); Kum.H = H; return Kum.menu = st;
}
async function kueAbgleich() {
  if (!kueAn()) return; const H = S.hotelId, vor = Kum.ok + Kum.err; try {
    const st = await kueMenue(), seit = merk('hb-kue-' + H), adr = kueAdr(), key = adr || 'hier', karte = [...st.values()].map(x => ({ n: x.n, g: x.g, aus: x.l.every(m => !m.is_available) }));
    const r = await pc('/__kueche', { adr, karte, ok: Kum.wunschOk, ...(seit[key] ? { seit: seit[key] } : {}) }); Kum.wunschOk = []; Kum.version = r.version || ''; if (H !== S.hotelId) return;
    if (r.bons?.length) { const x = must(await sbClient().rpc('hb_verkauf_buchen', { p_hotel: H, p_bons: r.bons })); merk('hb-kue-' + H, { ...seit, [key]: r.bons.at(-1).zeit }); if (x?.neu) { if (Lazy.verkauf) refresh('verkauf'); if (x.artikel && Lazy.stock) refresh('stock'); } }
    if (r.wunsch?.length) {
      for (const w of r.wunsch) { const x = st.get(same(w.n)); if (x) for (const m of x.l) if (m.is_available === w.aus) { must(await sbClient().from('menu_items').update({ is_available: !w.aus }).eq('id', m.id).select('id')); m.is_available = !w.aus; } if (x) addAudit(`Küche: ${x.n} ${w.aus ? 'ist aus' : 'wieder da'}`); Kum.wunschOk.push(w.id); if (x) notify(`Küche meldet: ${x.n} ${w.aus ? 'ist aus' : 'ist wieder da'}.`, 'menu'); }
      if (Lazy.menu) refresh('menu'); karteSync(); setTimeout(() => kueAbgleich().catch(() => {}), 300);
    }
    Kum.ok = true; Kum.err = '';
  } catch (e) { Kum.ok = false; Kum.err = e.message || 'Keine Verbindung'; } if (vor !== Kum.ok + Kum.err) safeRender();
}
takt(5000, kueAbgleich);

// ---------- Verkauf, Rezepte und Bestellvorschlag
LOAD.verkauf = async (c, H) => must(await c.rpc('hb_verkauf_stand', { p_hotel: H, p_tage: 28 })) || { liste: [] };
LOAD.rez = async (c, H) => { const [r, i] = await Promise.all([c.from('hb_rezepte').select('schluessel, name, zutaten, wie, geprueft').eq('hotel_id', H).order('name').limit(1000), c.rpc('inventur_liste', { p_hotel: H })]); return { r: must(r), i: must(i) || [] }; };
const artikel = id => Lazy.rez?.data?.i.find(x => x.id === id);
function rezVon(name) { const l = Lazy.rez?.data?.r || [], n = same(name), z = l.find(x => x.schluessel === n) || l.filter(x => n.startsWith(x.schluessel + ' ')).sort((a, b) => b.schluessel.length - a.schluessel.length)[0]; return z?.wie ? l.find(x => x.schluessel === z.wie) : z; }
const EINH = { g: ['kg', .001], gramm: ['kg', .001], kg: ['kg', 1], kilo: ['kg', 1], ml: ['l', .001], cl: ['l', .01], l: ['l', 1], liter: ['l', 1], 'stück': ['st', 1], stk: ['st', 1], st: ['st', 1], 'scheibe': ['st', 1], scheiben: ['st', 1] };
const einh = u => EINH[same(String(u || 'Stück')).replace(/\.$/, '')] || [same(String(u)), 1];
const zahlTxt = n => Number(n).toLocaleString('de-DE', { maximumFractionDigits: 3 });
const menge = (m, u) => { const [b] = einh(u); return b === 'kg' && einh(u)[1] === 1 && m < 1 ? zahlTxt(Math.round(m * 1000)) + ' g' : b === 'l' && einh(u)[1] === 1 && m < 1 ? zahlTxt(Math.round(m * 1000)) + ' ml' : `${zahlTxt(m)} ${u}`; };
// „250 g Kartoffeln“ → Menge in der Einheit des Artikels
function zutatLesen(z, items) {
  const m = /^([\d.,]+)\s*([a-zäöüß]+\.?)?\s+(.+)$/i.exec(z.trim()); if (!m) return { fehler: `„${z.trim()}“ verstehe ich nicht. Bitte so: 250 g Kartoffeln` }; let u = m[2] || 'Stück', n = m[3].trim(); if (m[2] && !EINH[same(m[2]).replace(/\.$/, '')]) { n = m[2] + ' ' + n; u = 'Stück'; }
  const w = num(m[1]), [b, f] = einh(u); if (!(w > 0)) return { fehler: `Bei „${n}“ fehlt die Menge.` }; const i = items.find(x => same(x.name) === same(n)); if (!i) return { neu: { name: n.slice(0, 100), unit: { kg: 'kg', l: 'Liter', st: 'Stück' }[b] }, m: +(w * f).toFixed(5) };
  const [ib, jf] = einh(i.einheit); if (ib !== b) return { fehler: `„${i.name}“ wird im Lager in ${i.einheit} gezählt. Bitte die Menge so angeben.` }; return { i: i.id, m: +(w * f / jf).toFixed(5) };
}
const rezText = r => r.zutaten.map(z => { const i = artikel(z.i); return i ? `${menge(z.m, i.einheit)} ${i.name}` : ''; }).filter(Boolean).join('\n');
function rezForm(name) { const r = (Lazy.rez?.data?.r || []).find(x => x.schluessel === same(name)); openForm(`<input type="hidden" name="alt" value="${esc(r?.schluessel || '')}">` + fld('Gericht', `<input name="name" required maxlength="120" value="${esc(r?.name || name || '')}" ${r ? 'readonly' : ''}>`) + fld('Zutaten für eine Portion, jede in eine eigene Zeile', `<textarea name="z" rows="8" placeholder="250 g Rumpsteak\n200 g Pommes\n1 Stück Zitrone">${esc(r ? rezText(r) : '')}</textarea>`, 'wide'), 'rezSpeichern(event)'); }
async function rezSpeichern(e) {
  const f = formVals(e), items = Lazy.rez.data.i, l = String(f.z || '').split('\n').filter(x => x.trim()).map(x => zutatLesen(x, items)), bad = l.find(x => x.fehler), neu = [...new Map(l.filter(x => x.neu).map(x => [same(x.neu.name), x.neu])).values()]; if (bad) { toast(bad.fehler); return; } if (!l.length) { toast('Bitte mindestens eine Zutat eintragen.'); return; }
  if (neu.length && !confirm(`Im Lager gibt es noch nicht: ${neu.map(x => x.name).join(', ')}. Jetzt mit Bestand 0 anlegen?`)) return; const done = busyForm(e), H = S.hotelId;
  try {
    const da = await artAnlegen(neu, H), z = {}; l.forEach(x => { const i = x.i || da.get(same(x.neu.name)); z[i] = +((z[i] || 0) + x.m).toFixed(5); });
    must(await sbClient().from('hb_rezepte').upsert({ hotel_id: H, schluessel: f.alt || same(f.name), name: f.name.trim(), zutaten: Object.entries(z).map(([i, m]) => ({ i, m })), wie: null, geprueft: true, updated_at: nowIso() }, { onConflict: 'hotel_id,schluessel' }).select('schluessel')); formTouched = false; document.querySelector('#entryForm form')?.remove(); toast('Rezept gespeichert'); delete Lazy.stock; await refresh('rez'); refresh('verkauf'); render();
  } catch (x) { toast('Nicht gespeichert: ' + (x.message || '')); done(); }
}
async function artAnlegen(l, H) { if (!l.length) return new Map(); return new Map(must(await sbClient().from('inventory_items').insert(l.map(x => ({ hotel_id: H, name: x.name, unit: x.unit, category: 'sonstiges', current_stock: 0, min_stock: 0 }))).select('id, name')).map(x => [same(x.name), x.id])); }
async function rezOk(k) { await act((c, H) => c.from('hb_rezepte').update({ geprueft: true }).eq('hotel_id', H).eq('schluessel', k).select('schluessel'), 'Als geprüft markiert', 'rez'); }
async function rezWeg(k) { if (await loeschOk('Dieses Rezept löschen? Vom Lager wird dafür nichts mehr abgezogen.')) act((c, H) => c.from('hb_rezepte').delete().eq('hotel_id', H).eq('schluessel', k).select('schluessel'), 'Gelöscht', 'rez', 'verkauf'); }
async function rezWie(name, k) { if (!k) return; await act((c, H) => c.from('hb_rezepte').upsert({ hotel_id: H, schluessel: same(name), name: name.slice(0, 120), zutaten: [], wie: k, geprueft: true, updated_at: nowIso() }, { onConflict: 'hotel_id,schluessel' }).select('schluessel'), 'Zugeordnet', 'rez', 'verkauf'); }
function rezLesen(d) { // Zellen aus dem Speisen-Kalkulator
  const W = new Map(), R = new Map(), zl = c => Object.keys(c).filter(k => /^A\d+$/.test(k)).map(k => +k.slice(1)).filter(n => n > 4).sort((a, b) => a - b); for (const n of zl(d.waren)) W.set(same(String(d.waren['A' + n])), { v: Math.min(.8, Math.max(0, +d.waren['E' + n] || 0)) });
  for (const n of zl(d.rezepte)) { const g = String(d.rezepte['A' + n]).trim(), z = String(d.rezepte['B' + n] || '').trim(), m = +d.rezepte['C' + n], u = String(d.rezepte['D' + n] || 'Stück'); if (!g || !z || !(m > 0)) continue; const [b, f] = einh(u); if (!R.has(same(g))) R.set(same(g), { name: g, z: [] }); R.get(same(g)).z.push({ n: z, b, m: m * f / (1 - (W.get(same(z))?.v || 0)) }); } return R;
}
async function rezHolen(el) {
  el.disabled = true; try {
    const H = S.hotelId, R = rezLesen(await pc('/__rezepte')); await refresh('rez'); const da = Lazy.rez.data, hat = new Set(da.r.map(x => x.schluessel)), neu = [...R].filter(([k]) => !hat.has(k)); if (!neu.length) { toast('Alle Rezepte sind schon da.'); return; }
    const id = new Map(), fehlt = new Map(); for (const [, r] of neu) for (const z of r.z) { const i = da.i.find(x => same(x.name) === same(z.n) && einh(x.einheit)[0] === z.b); if (i) id.set(same(z.n), [i.id, einh(i.einheit)[1]]); else if (!da.i.some(x => same(x.name) === same(z.n))) fehlt.set(same(z.n), { name: z.n.slice(0, 100), unit: { kg: 'kg', l: 'Liter' }[z.b] || 'Stück' }); }
    if (!confirm(`${neu.length} Rezepte aus dem Speisen-Kalkulator übernehmen?${fehlt.size ? ` Dabei werden ${fehlt.size} Zutaten im Lager mit Bestand 0 angelegt.` : ''}`)) return; (await artAnlegen([...fehlt.values()], H)).forEach((i, k) => id.set(k, [i, 1]));
    must(await sbClient().from('hb_rezepte').upsert(neu.map(([k, r]) => { const z = {}; r.z.forEach(x => { const i = id.get(same(x.n)); if (i) z[i[0]] = +((z[i[0]] || 0) + x.m / i[1]).toFixed(5); }); return { hotel_id: H, schluessel: k, name: r.name.slice(0, 120), zutaten: Object.entries(z).map(([i, m]) => ({ i, m })), geprueft: false }; }), { onConflict: 'hotel_id,schluessel', ignoreDuplicates: true }).select('schluessel'));
    addAudit(`${neu.length} Rezepte übernommen`); toast(`${neu.length} Rezepte übernommen`); delete Lazy.stock; await refresh('rez'); refresh('verkauf'); render();
  } catch (e) { toast(e.message || 'Das hat nicht geklappt.'); } finally { el.disabled = false; }
}
function abzugAn(an) { if (an && !confirm('Ab jetzt zieht jeder neue Bon seine Zutaten vom Bestand ab. Am besten vorher einmal zählen. Einschalten?')) { render(); return; } S.setup.lagerabzug = an ? nowIso() : ''; persist('settings'); addAudit('Lagerabzug ' + (an ? 'eingeschaltet' : 'ausgeschaltet')); toast(an ? 'Eingeschaltet' : 'Ausgeschaltet'); render(); }
// Verbrauch der letzten 4 Wochen → reicht der Bestand für die nächsten Tage?
const vorTage = () => +S.setup.bestelltage || 7;
function bestellVorschlag(v, rz, orders, jetzt = Date.now()) {
  const tage = v.erster ? (jetzt - new Date(v.erster)) / 864e5 : 0; if (tage < 3) return { tage, l: [] }; const ver = {};
  v.liste.forEach(x => { const r = x.r && rz.r.find(y => y.schluessel === x.r); if (r) r.zutaten.forEach(z => ver[z.i] = (ver[z.i] || 0) + z.m * x.m); }); const best = {}; (orders || []).forEach(o => o.positionen.forEach(p => { if (p.inventory_item_id) best[p.inventory_item_id] = (best[p.inventory_item_id] || 0) + +p.menge; }));
  const l = []; for (const [id, m] of Object.entries(ver)) { const i = rz.i.find(x => x.id === id); if (!i || !(m > 0)) continue; const tag = m / Math.min(28, Math.max(1, tage)), fehlt = tag * vorTage() + (+i.mindest || 0) - i.bestand - (best[id] || 0); if (fehlt <= 0) continue; const st = einh(i.einheit)[0] === 'st' ? 1 : .5; l.push({ i, tag, n: Math.ceil(fehlt / st - 1e-9) * st, reicht: Math.floor(i.bestand / tag) }); } return { tage, l: l.sort((a, b) => a.reicht - b.reicht || a.i.name.localeCompare(b.i.name, 'de')) };
}
async function vorBestellen(id, alle) { const { l } = bestellVorschlag(Lazy.verkauf.data, Lazy.rez.data, Lazy.stock?.data?.orders), w = alle ? l : l.filter(x => x.i.id === id); if (!w.length || alle && !confirm(`${cnt(w.length, 'Artikel', 'Artikel')} auf die Bestellliste setzen? Bestellt wird erst, wenn du es dort abschickst.`)) return; await act(async c => { let r; for (const x of w) { r = await c.rpc('bestellentwurf_hinzufuegen', { p_item: x.i.id, p_menge: x.n }); if (r.error) return r; } return r; }, 'Auf der Bestellliste', 'stock'); }
let rezQ = '';
function verkaufPage() {
  const zv = fresh('verkauf'), zr = need('rez'), zs = need('stock'), own = canDelete(), an = !!S.setup.lagerabzug, g = geraet(), warte = !zr.data || !zs.data && !zs.error;
  const kue = onPc() ? `<section class="card gapb"><h2>Küchenmonitor</h2><div class="row"><div><b>${Kum.ok ? 'Verbunden' : kueAn() ? 'Nicht verbunden' : 'Noch nicht eingerichtet'}</b><small>${Kum.ok ? 'Verkaufte Gerichte und „ist aus“ kommen von selbst.' : kueAn() ? esc(Kum.err || 'Wird geprüft …') : 'Trag die Adresse vom Küchen-PC ein.'}</small></div><span class="tag ${Kum.ok ? 'green' : 'amber'}">${g.kueIp ? esc(g.kueIp) : 'Dieser PC'}</span></div>${own ? `<form class="btnrow gap" onsubmit="kueIpSpeichern(event)"><input name="ip" inputmode="decimal" placeholder="Adresse vom Küchen-PC, z. B. 192.168.2.40" value="${esc(g.kueIp || '')}" aria-label="Adresse vom Küchen-PC"><button class="btn">Speichern</button></form><p class="muted">Die Adresse steht im Küchenmonitor unter Einstellungen. Läuft er an diesem PC, bleibt das Feld leer.</p>` : ''}</section>` : '';
  return head(tr('verkauf'), 'Was geht raus, was muss nachbestellt werden', `<div class="btnrow"><button class="btn" onclick="go('stock')">Lager</button>${own ? `<button class="btn primary" onclick="rezForm('')">+ Rezept</button>` : ''}</div>`) + '<div id="entryForm"></div>' + kue + lazyBox(zv, 'verkauf', v => {
    if (warte) return '<section class="card"><div class="empty">Wird geladen …</div></section>'; const rz = zr.data, vor = bestellVorschlag(v, rz, zs.data?.orders), heute = v.liste.filter(x => x.h && !x.b), ohne = v.liste.filter(x => !x.b && !x.r && x.m > 0), echte = rz.r.filter(x => !x.wie), pruef = echte.filter(x => !x.geprueft).length;
    return `<section class="card gapb"><h2>Bestellvorschlag für ${cnt(vorTage(), 'Tag', 'Tage')}</h2>${!echte.length ? '<div class="empty">Dafür fehlen noch die Rezepte.</div>' : vor.tage < 3 ? '<div class="empty">Kommt, sobald drei Tage lang Bons angekommen sind.</div>' : vor.l.map(x => `<div class="row"><div><b>${esc(x.i.name)}: ${zahlTxt(x.n)} ${esc(x.i.einheit)}</b><small>Bestand ${zahlTxt(x.i.bestand)} ${esc(x.i.einheit)}, reicht ${x.reicht < 1 ? 'keinen Tag' : cnt(x.reicht, 'Tag', 'Tage')} · am Tag etwa ${menge(x.tag, x.i.einheit)}${x.i.lieferant ? ' · ' + esc(x.i.lieferant) : ''}</small></div><button class="btn" onclick="vorBestellen('${esc(x.i.id)}')">Auf die Liste</button></div>`).join('') + (vor.l.length > 1 ? '<button class="btn primary gap" onclick="vorBestellen(null,true)">Alle auf die Bestellliste</button>' : '') || '<div class="empty">Es ist genug da.</div>'}
      ${own ? `<label class="check gap"><input type="checkbox" ${an ? 'checked' : ''} onchange="abzugAn(this.checked)"> Verkaufte Gerichte vom Bestand abziehen</label><div class="btnrow"><label>Vorrat für <select class="mini" onchange="S.setup.bestelltage=+this.value;persist('settings');render()">${[3, 5, 7, 10, 14].map(n => `<option value="${n}" ${n === vorTage() ? 'selected' : ''}>${n} Tage</option>`).join('')}</select></label></div>` : ''}${an && pruef ? `<div class="notice amber gap">${cnt(pruef, 'Rezept ist', 'Rezepte sind')} noch nicht geprüft. Die Mengen aus dem Kalkulator sind Platzhalter, der Bestand wird dadurch ungenau.</div>` : ''}</section>
    <div class="grid"><section class="card s6"><h2>Heute verkauft</h2>${heute.sort((a, b) => b.h - a.h).map(x => `<div class="row"><b>${esc(x.n)}</b><span>${zahlTxt(x.h)}×</span></div>`).join('') || '<div class="empty">Noch nichts</div>'}</section><section class="card s6"><h2>Verkauft, aber ohne Rezept</h2>${ohne.slice(0, 30).map(x => `<div class="row"><div><b>${esc(x.n)}</b><small>${zahlTxt(x.m)}× in 4 Wochen</small></div>${own ? `<div class="btnrow"><button class="btn" data-n="${esc(x.n)}" onclick="rezForm(this.dataset.n)">Rezept</button>${echte.length ? `<select class="mini" data-n="${esc(x.n)}" aria-label="Ist dasselbe wie" onchange="rezWie(this.dataset.n,this.value)"><option value="">Ist dasselbe wie …</option>${echte.map(r => `<option value="${esc(r.schluessel)}">${esc(r.name)}</option>`).join('')}</select>` : ''}</div>` : ''}</div>`).join('') || '<div class="empty">Alles zugeordnet</div>'}</section></div>
    <section class="card gap"><h2>Rezepte: ${echte.length}${pruef ? `, davon ${pruef} zu prüfen` : ''}</h2>${own && onPc() ? '<div class="btnrow gapb"><button class="btn" onclick="rezHolen(this)">Aus dem Speisen-Kalkulator übernehmen</button></div>' : ''}${echte.length ? `<input class="search" id="rezq" placeholder="Gericht suchen" value="${esc(rezQ)}" oninput="rezQ=this.value;filterRows(this,'#rezrows .row')"><div id="rezrows">${[...echte].sort((a, b) => a.geprueft - b.geprueft || a.name.localeCompare(b.name, 'de')).map(r => `<div class="row" data-q="${esc(r.name.toLowerCase())}" ${rezQ && !r.name.toLowerCase().includes(rezQ.toLowerCase()) ? 'hidden' : ''}><div><b>${esc(r.name)}</b><small>${esc(rezText(r).replace(/\n/g, ', ')) || 'ohne Zutaten'}</small></div>${own ? `<div class="btnrow">${r.geprueft ? '' : `<button class="btn primary" data-k="${esc(r.schluessel)}" onclick="rezOk(this.dataset.k)">Stimmt so</button>`}<button class="btn" data-k="${esc(r.schluessel)}" onclick="rezForm(this.dataset.k)">Ändern</button><button class="btn danger" data-k="${esc(r.schluessel)}" onclick="rezWeg(this.dataset.k)">Löschen</button></div>` : ''}</div>`).join('')}</div>` : `<div class="empty">${own ? onPc() ? 'Im Speisen-Kalkulator stehen schon Rezepte. Übernimm sie und lass die Küche die Mengen prüfen.' : 'Am PC kannst du sie aus dem Speisen-Kalkulator übernehmen.' : 'Noch keine'}</div>`}</section>`; });
}
function kueIpSpeichern(e) { e.preventDefault(); const ip = e.target.ip.value.trim(); if (ip && !/^(10|127|192\.168|172\.(1[6-9]|2\d|3[01]))(\.\d{1,3}){1,3}$/.test(ip)) { toast('Das ist keine Adresse aus dem Hausnetz. Sie beginnt meist mit 192.168.'); return; } setGeraet({ kueIp: ip }); formTouched = false; Kum.ok = null; Kum.err = ''; toast(tr('saved_')); render(); kueAbgleich(); }
function v32Alerts() {
  const out = []; if (hatBelege()) { const l = (Lazy.belege?.data || []).filter(beUeber); if (l.length) out.push({ level: 'amber', title: `${cnt(l.length, 'Rechnung', 'Rechnungen')} überfällig`, text: `Zusammen ${beWert(l.reduce((n, x) => n + x.offen, 0))}`, go: 'belege', key: 'belege' }); }
  const n = Object.keys(FwA.offen).length; if (n && may('parties')) out.push({ level: 'amber', title: 'Festwerk und HausPilot sind verschieden', text: `Bei ${cnt(n, 'Feier', 'Feiern')} bitte entscheiden, was stimmt.`, go: 'parties', key: 'fwoffen' }); return out;
}

// ================================================================
// v33: Hintergrund, Sicherung außer Haus, Ausfallmeldung, kurzes Menü
// ================================================================

// ---------- Hintergrund: unsichtbares Fenster im gleichen Browser-Profil. Es ruht, solange ein sichtbares offen ist (Sperre „hb-vorn“).
const Hin = { vorn: true, seit: 0 };
if (!HINTERGRUND && !ABGLEICH && navigator.locks) navigator.locks.request('hb-vorn', { mode: 'shared' }, () => new Promise(() => {}));
async function hinTakt() {
  const l = await navigator.locks.query(), vorn = l.held.some(x => x.name === 'hb-vorn');
  if (vorn) { Hin.vorn = true; Hin.war = true; return; } if (Hin.war) return location.reload(); // frisch anfangen: Hotel, Anmeldung und Stand können sich geändert haben
  if (!Hin.seit) { Hin.seit = Date.now(); return; } if (Date.now() - Hin.seit < 6000) return; // kurz warten, beim Neuladen ist das sichtbare Fenster gleich wieder da
  let s = null; try { s = (await sbClient()?.auth.getSession())?.data?.session; } catch {} if (!s) { Cloud.user = null; Cloud.ready = false; Hin.vorn = true; return; } if (!Cloud.user && !Hin.an) { Hin.an = true; try { await cloudInit(); } catch {} Hin.an = false; } Hin.vorn = !Cloud.ready;
}
async function hinUpdate() {
  if (Hin.vorn && !Hin.war) return; try { const own = parseInt(document.querySelector('.ver').textContent.slice(1)), v = parseInt((await fetch('/__hb').then(r => r.text())).split(' ')[1]); if (v > own) return location.reload(); if (!Hin.vorn && !Outbox.jobs.length && await fetch('/__update', { headers: HBH }).then(r => r.text()) === '1') await fetch('/__restart', { method: 'POST', headers: HBH }); } catch {}
}
if (HINTERGRUND) { document.title = 'HausPilot Hintergrund'; ECHTTAKT(() => hinTakt().catch(() => {}), 2000); ECHTTAKT(hinUpdate, 10 * 60000); }
if (onPc() && !ABGLEICH) { const puls = () => { if (HINTERGRUND) fetch('/__puls', { method: 'POST', headers: HBH }).catch(() => {}); }; ECHTTAKT(puls, 30000); puls(); }

// ---------- Sicherung: Der PC packt, hier wird verschlüsselt (AES-GCM) und in den privaten Speicher gelegt.
const Sich = { err: '', laeuft: false }, SBK = 'hb-sicherung', b64 = b => { let s = ''; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s); }, vb64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function sichSchluessel(neu) {
  const c = sbClient(), H = S.hotelId, lies = async () => must(await c.from('hb_sicherung_schluessel').select('schluessel').eq('hotel_id', H).maybeSingle())?.schluessel; let k = await lies();
  if (!k && neu) { await c.from('hb_sicherung_schluessel').insert({ hotel_id: H, schluessel: b64(crypto.getRandomValues(new Uint8Array(32))) }); k = await lies(); } if (!k) throw Error('Der Schlüssel zur Sicherung fehlt.'); return crypto.subtle.importKey('raw', vb64(k), 'AES-GCM', false, ['encrypt', 'decrypt']);
}
async function verschluesseln(k, buf) { const iv = crypto.getRandomValues(new Uint8Array(12)), z = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, buf), o = new Uint8Array(16 + z.byteLength); o.set([72, 66, 83, 49]); o.set(iv, 4); o.set(new Uint8Array(z), 16); return o; }
async function entschluesseln(k, buf) { const b = new Uint8Array(buf); if (String.fromCharCode(...b.slice(0, 4)) !== 'HBS1') throw Error('Die Datei ist keine Sicherung.'); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(4, 16) }, k, b.slice(16)); }
LOAD.sicher = async (c, H) => must(await c.from('hb_sicherung').select('id, tag, pfad, bytes, dateien, hash, created_at, geprueft_at').eq('hotel_id', H).order('created_at', { ascending: false }).limit(60));
async function sichern(hand) {
  if (Sich.laeuft || !onPc() || !cloudUp() || !isAdmin() || demoHotel() || !kHaus()) return; Sich.laeuft = true; if (hand) render(); const c = sbClient(), H = S.hotelId;
  try {
    const l = await LOAD.sicher(c, H), st = await pc('/__sicherung?nur=stand');
    if (l[0]?.hash === st.hash) must(await c.from('hb_sicherung').update({ geprueft_at: nowIso() }).eq('id', l[0].id).select('id'));
    else {
      const r = await fetch('/__sicherung', { headers: HBH, cache: 'no-store' }); if (!r.ok) throw Error((await r.text()).trim()); const hash = r.headers.get('X-Hash'), roh = await r.arrayBuffer(), k = await sichSchluessel(true), zu = await verschluesseln(k, roh), id = crypto.randomUUID(), pfad = `${H}/${ymd()}-${id.slice(0, 8)}.hbs`;
      const u = await c.storage.from(SBK).upload(pfad, new Blob([zu], { type: 'application/octet-stream' })); if (u.error) throw Error('Die Sicherung ließ sich nicht hochladen.');
      const z = await c.storage.from(SBK).download(pfad); if (z.error || !eqBytes(await entschluesseln(k, await z.data.arrayBuffer()), roh)) throw Error('Die Sicherung ist nicht richtig angekommen.'); // zur Probe zurückgeholt
      must(await c.from('hb_sicherung').insert({ id, hotel_id: H, tag: ymd(), pfad, bytes: zu.byteLength, dateien: st.dateien, hash }).select('id')); await sichAufraeumen(c, H);
    }
    Sich.err = ''; merk('hb-sich-' + H, { am: ymd() }); if (hand) toast('Sicherung ist fertig'); await refresh('sicher');
  } catch (e) { Sich.err = e.message || 'Sicherung nicht möglich'; if (hand) toast(Sich.err); } finally { Sich.laeuft = false; safeRender(); }
}
const eqBytes = (a, b) => { const x = new Uint8Array(a), y = new Uint8Array(b); if (x.length !== y.length) return false; for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; };
// Es bleiben: alles aus den letzten 30 Tagen und die letzte Sicherung jedes Monats für ein Jahr. Die neueste nie löschen.
function sichWeg(l, heute = ymd()) { const alt = plusDays(heute, -30), jahr = plusDays(heute, -366), mon = new Set(); return l.filter((x, i) => { const m = x.tag.slice(0, 7), erste = !mon.has(m); mon.add(m); return i > 0 && x.tag < alt && !(erste && x.tag > jahr); }); }
async function sichAufraeumen(c, H) { const w = sichWeg(await LOAD.sicher(c, H)); if (!w.length) return; const r = await c.storage.from(SBK).remove(w.map(x => x.pfad)), da = new Set((r.data || []).map(x => x.name)), ids = w.filter(x => da.has(x.pfad)).map(x => x.id); if (ids.length) await c.from('hb_sicherung').delete().in('id', ids); }
async function sichHolen(id, el) {
  const x = Lazy.sicher.data.find(y => y.id === id); if (!x) return; el.disabled = true; try { const r = await sbClient().storage.from(SBK).download(x.pfad); if (r.error) throw Error('Die Sicherung ließ sich nicht laden.'); const roh = await entschluesseln(await sichSchluessel(false), await r.data.arrayBuffer()), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([roh], { type: 'application/zip' })); a.download = `HausPilot-Sicherung ${x.tag}.zip`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); addAudit(`Sicherung vom ${dmy(x.tag)} heruntergeladen`); }
  catch (e) { toast(e.message || 'Das hat nicht geklappt.'); } el.disabled = false;
}
takt(10 * 60000, async () => { if (new Date().getHours() >= 3 && merk('hb-sich-' + S.hotelId).am !== ymd()) await sichern(); });
setTimeout(() => { if (onPc() && cloudUp() && !Hin_ruht() && merk('hb-sich-' + S.hotelId).am !== ymd() && new Date().getHours() >= 3) sichern(); }, 120000);

// ---------- Lebenszeichen für die Ausfallmeldung: nur von dem PC, an dem es eingeschaltet wurde
takt(60000, async () => { if (geraet().wache !== S.hotelId || !S.setup.wache?.an) return; must(await sbClient().rpc('hb_puls_melden', { p_hotel: S.hotelId, p_kueche: Kum.ok === true })); });
LOAD.puls = async (c, H) => must(await c.from('hb_puls').select('teil, zuletzt, gemeldet_at').eq('hotel_id', H));
LOAD.hinter = async () => onPc() ? pc('/__hintergrund') : { no: true };
async function hinSetzen(an) { try { await pc('/__hintergrund', { an }); toast(an ? 'Eingeschaltet' : 'Ausgeschaltet. HausPilot muss jetzt offen bleiben.'); addAudit('Abgleich im Hintergrund ' + (an ? 'eingeschaltet' : 'ausgeschaltet')); } catch (e) { toast(e.message); } refresh('hinter'); }
async function wacheSpeichern(e) {
  const f = new FormData(e.target); e.preventDefault(); const tage = f.getAll('tag').map(Number), an = !!f.get('an'); if (an && !tage.length) { toast('Bitte mindestens einen Tag ankreuzen.'); return; } if (an && f.get('von') === f.get('bis')) { toast('Bitte Anfang und Ende verschieden eintragen.'); return; }
  S.setup.wache = { an, von: f.get('von'), bis: f.get('bis'), tage }; formTouched = false; persist('settings'); if (onPc() && an) { setGeraet({ wache: S.hotelId }); if (cloudUp()) await sbClient().rpc('hb_puls_melden', { p_hotel: S.hotelId, p_kueche: Kum.ok === true }).then(r => r.error && toast('Noch nicht verbunden. Es wird gleich noch einmal versucht.')); }
  addAudit('Ausfallmeldung ' + (an ? 'eingeschaltet' : 'ausgeschaltet')); toast(tr('saved_')); refresh('puls'); render();
}
function betriebPage() {
  const w = S.setup.wache || { an: false, von: '10:00', bis: '22:00', tage: [1, 2, 3, 4, 5, 6, 7] }, z = fresh('sicher'), hier = geraet().wache === S.hotelId, mb = b => b < 1e6 ? Math.max(1, Math.round(b / 1000)) + ' KB' : zahlTxt(Math.round(b / 1e5) / 10) + ' MB';
  return head(tr('betrieb'), 'Damit nichts verloren geht und nichts stehen bleibt') + `<section class="card gapb"><h2>Sicherung außer Haus</h2><p>Rechnungen, Festwerk, Unterweisungen, Dienstplan und deine Excel-Listen werden einmal am Tag verschlüsselt online abgelegt.</p>${Sich.err ? `<div class="notice red">${esc(Sich.err)}</div>` : ''}${onPc() ? `<div class="btnrow gap"><button class="btn primary" ${Sich.laeuft ? 'disabled' : ''} onclick="sichern(true)">${Sich.laeuft ? 'Wird gesichert …' : 'Jetzt sichern'}</button></div>` : ''}${lazyBox(z, 'sicher', l => l.slice(0, 8).map((x, i) => `<div class="row"><div><b>${longDate(x.tag)}</b><small>${cnt(x.dateien, 'Datei', 'Dateien')}, ${mb(x.bytes)}${i ? '' : ` · zuletzt geprüft ${fmt(x.geprueft_at)}`}</small></div><button class="btn" onclick="sichHolen('${esc(x.id)}',this)">Herunterladen</button></div>`).join('') || '<div class="empty">Noch keine Sicherung</div>')}<p class="muted">Lesen kannst nur du mit deinem Inhaber-Konto. Merk dir das Passwort gut, ohne das Konto kommt niemand an die Sicherung.</p></section>
  ${onPc() ? `<section class="card gapb"><h2>Abgleich im Hintergrund</h2>${lazyBox(fresh('hinter', 15000), 'hinter', h => `<label class="check"><input type="checkbox" ${h.an ? 'checked' : ''} onchange="hinSetzen(this.checked)"> Startet mit dem PC und läuft ohne offenes Fenster</label><p class="muted">${!h.an ? 'Dienstplan, Festwerk, Rechnungen und Küchenmonitor gleichen sich nur ab, solange HausPilot offen ist.' : h.lebt ? 'Läuft. Du kannst HausPilot schließen, solange du angemeldet bleibst.' : 'Wird gerade gestartet …'}</p>`)}</section>` : ''}
  ${neuKarte()}${fernKarte()}<section class="card gapb"><h2>Nachricht aufs Handy bei Ausfall</h2><form onsubmit="wacheSpeichern(event)"><label class="check"><input type="checkbox" name="an" ${w.an ? 'checked' : ''}> Melden, wenn Büro-PC oder Küchenmonitor länger als 10 Minuten weg ist</label><div class="formgrid">${fld('Von', `<input type="time" name="von" required value="${esc(w.von)}">`)}${fld('Bis', `<input type="time" name="bis" required value="${esc(w.bis)}">`)}</div><div class="wtage">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((t, i) => `<label><input type="checkbox" name="tag" value="${i + 1}" ${(w.tage || []).includes(i + 1) ? 'checked' : ''}> ${t}</label>`).join('')}</div><button class="btn primary gap">Speichern</button></form>
  ${w.an ? lazyBox(fresh('puls', 30000), 'puls', l => l.map(x => { const da = Date.now() - new Date(x.zuletzt) < 10 * 60000; return `<div class="row"><div><b>${x.teil === 'pc' ? 'Büro-PC' : 'Küchenmonitor'}</b><small>zuletzt ${fmt(x.zuletzt)}</small></div><span class="tag ${da ? 'green' : 'red'}">${da ? 'Da' : 'Meldet sich nicht'}</span></div>`; }).join('') || '<div class="notice amber gap">Es hat sich noch kein PC gemeldet. Öffne diese Seite einmal am Büro-PC und tippe auf „Speichern“.</div>') : ''}<p class="muted">${w.an && onPc() && !hier ? 'Dieser PC wird nicht überwacht. Ist es der Büro-PC, tippe hier auf „Speichern“. ' : ''}Am Handy musst du unter „Nachrichten einstellen“ die Meldung „Büro-PC oder Küchenmonitor ausgefallen“ angehakt haben.</p></section>`;
}
function v33Alerts() { if (!canDelete() || demoHotel() || !kHaus() || !may('betrieb')) return []; const l = need('sicher').data; if (!l) return []; const t = l[0] ? Math.floor((Date.now() - new Date(l[0].geprueft_at)) / 864e5) : null; return t === null || t > 3 ? [{ level: 'amber', title: t === null ? 'Noch keine Sicherung' : `Seit ${t} Tagen keine Sicherung`, text: 'Bitte HausPilot am Büro-PC einschalten.', go: 'betrieb', key: 'sicher' }] : []; }

// ---------- Kurzes Menü: Wichtiges vorn, der Rest unter „Mehr“
const MENUE0 = { owner: ['overview', 'day_', 'resto', 'tasks', 'parties', 'roster', 'clock', 'belege'], 'Büro': ['overview', 'day_', 'resto', 'inbox', 'parties', 'tasks', 'roster', 'clock'], Rezeption: ['overview', 'day_', 'rooms', 'resto', 'inbox', 'tasks', 'handover', 'clock'], Housekeeping: ['overview', 'rooms', 'tasks', 'service', 'lost', 'clock'], Wartung: ['overview', 'service', 'tasks', 'checks', 'rooms', 'clock'], 'Frühstück': ['overview', 'day_', 'orders', 'haccp', 'tasks', 'clock'], Service: ['overview', 'resto', 'orders', 'menu', 'parties', 'tasks', 'reinigung', 'clock'], 'Küche': ['overview', 'orders', 'menu', 'parties', 'haccp', 'reinigung', 'stock', 'clock'] };
const menueKey = () => S.role === 'owner' ? 'owner' : S.staffTeam, menueVon = k => { const l = S.setup.menue?.[k]; return Array.isArray(l) && l.length ? l : MENUE0[k] || MENUE0.Rezeption; };
let NavAuf = false, MenueTeam = 'owner';
function navVorn(nav) { const l = menueVon(menueKey()).filter(k => nav.includes(k)); return nav.length <= 9 ? nav : l.length ? l : nav.slice(0, 6); }
function menueKarte() {
  if (!isCloud() || !canDelete()) return ''; const k = MenueTeam, l = menueVon(k), alle = k === 'owner' ? NAVGROUPS.flatMap(g => g[1]) : STAFFNAV[k] || [];
  return `<section class="card s12" id="menue"><h2>Menü</h2><p>Was hier angehakt ist, steht vorn. Alles andere liegt unter „Mehr“.</p><select aria-label="Team" onchange="MenueTeam=this.value;render()">${Object.keys(MENUE0).map(x => `<option value="${x}" ${x === k ? 'selected' : ''}>${x === 'owner' ? tr('roleOwner') : x}</option>`).join('')}</select><div class="mwahl gap">${alle.map(p => `<label class="check"><input type="checkbox" ${l.includes(p) ? 'checked' : ''} onchange="menueSetzen('${p}',this.checked)"> ${tr(p)}</label>`).join('')}</div>${S.setup.menue?.[k] ? '<button class="btn gap" onclick="menueZurueck()">Vorschlag wiederherstellen</button>' : ''}</section>`;
}
function menueSetzen(p, an) { const k = MenueTeam, l = menueVon(k).filter(x => x !== p); if (an) l.push(p); if (l.length > 10) { toast('Höchstens 10, sonst wird es wieder unübersichtlich.'); return render(); } if (!l.length) { toast('Mindestens eine Seite muss vorn stehen.'); return render(); } S.setup.menue = { ...(S.setup.menue || {}), [k]: l }; persist('settings'); render(); }
function menueZurueck() { S.setup.menue = { ...(S.setup.menue || {}) }; delete S.setup.menue[MenueTeam]; persist('settings'); toast(tr('saved_')); render(); }

// ================================================================
// v34: Handykalender, Reinigungsplan, Einarbeitung, Zugriff von zu Hause
// ================================================================
const qrSvg = t => { const q = qrcode(0, 'M'); q.addData(t); q.make(); return q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); }, istLeitung = () => ['admin', 'reception'].includes(Cloud.profile?.role);

// ---------- Dienstplan im Handykalender: je Mitarbeiter ein geheimer Link (Edge Function hb-kalender)
const KALURL = 'https://novaworks-it.de/guestflow/buero/kalender.html#';
let kalDruck = '';
LOAD.kalender = async (c, H) => { const [e, k] = await Promise.all([c.from('employees').select('id, full_name, active').eq('hotel_id', H).eq('active', true).limit(500), c.from('hb_kalender').select('employee_id, token, created_at, abruf_at').eq('hotel_id', H)]), m = new Map((must(k) || []).map(x => [x.employee_id, x])); return must(e).map(x => ({ ...x, k: m.get(x.id) })).sort((a, b) => a.full_name.localeCompare(b.full_name, 'de', { numeric: true })); };
const kalNeu = ids => act((c, H) => c.from('hb_kalender').insert(ids.map(employee_id => ({ employee_id, hotel_id: H }))).select('employee_id'), ids.length === 1 ? 'Link ist fertig' : `${ids.length} Links sind fertig`, 'kalender');
async function kalWeg(id) { const e = Lazy.kalender.data.find(x => x.id === id); if (!e || !await loeschOk(`Kalender-Link von ${e.full_name} sperren? Die Schichten verschwinden dann vom Handy. Für einen neuen Link muss die Person noch einmal scannen.`)) return; await act((c, H) => c.from('hb_kalender').delete().eq('hotel_id', H).eq('employee_id', id).select('employee_id'), 'Link ist gesperrt', 'kalender'); addAudit(`Kalender-Link gesperrt: ${e.full_name}`); }
function kalZettel(e) {
  return `<section class="card papersheet kalz"><div class="kalqr">${qrSvg(KALURL + e.k.token)}</div><div><h2>Dein Dienstplan im Handy</h2><p><b>${esc(e.full_name)}</b> · ${esc(S.property)}</p><ol><li>Kamera öffnen und den Code scannen.</li><li><b>iPhone:</b> „Kalender abonnieren“ antippen und bestätigen.</li><li><b>Android:</b> „Link kopieren“ antippen. Danach an einem Computer calendar.google.com öffnen, bei „Weitere Kalender“ auf + und „Per URL“ gehen und den Link einfügen. Er erscheint dann auch am Handy.</li></ol><p>Änderungen kommen von selbst, bei Google kann das bis zu einem Tag dauern. Wird eine Schicht kurzfristig geändert, sagen wir dir Bescheid.</p><p class="muted">Der Code gilt nur für dich. Bitte nicht weitergeben.</p></div></section>`;
}
function kalenderPage() {
  const z = fresh('kalender');
  return head('Dienstplan im Handykalender', 'Jeder sieht nur seine eigenen Schichten', `<div class="btnrow noprint">${kalDruck ? `<button class="btn primary" onclick="window.print()">${tr('print')}</button><button class="btn" onclick="kalDruck='';render()">Fertig</button>` : `<button class="btn" onclick="go('roster')">Dienstplan</button>`}</div>`) + lazyBox(z, 'kalender', d => {
    const mit = d.filter(e => e.k), ohne = d.filter(e => !e.k); if (kalDruck) return mit.filter(e => kalDruck === 'alle' || e.id === kalDruck).map(kalZettel).join('') || emptyBox();
    return `${!dp() ? '<div class="notice amber">Der Dienstplan ist noch nicht verbunden. Die Kalender bleiben leer, bis dort Schichten stehen.</div>' : ''}<section class="card"><p>Jede Person bekommt einen Zettel mit einem Code. Einmal scannen, dann stehen die Schichten im eigenen Handykalender. Krank und Urlaub erscheinen dort nicht.</p><div class="btnrow gapb">${ohne.length ? `<button class="btn primary" onclick="kalNeu(Lazy.kalender.data.filter(e=>!e.k).map(e=>e.id))">${mit.length ? `Für ${cnt(ohne.length, 'weitere Person', 'weitere Personen')} anlegen` : 'Für alle anlegen'}</button>` : ''}${mit.length ? `<button class="btn ${ohne.length ? '' : 'primary'}" onclick="kalDruck='alle';render()">Alle Zettel drucken</button>` : ''}</div>
    ${d.map(e => `<div class="row"><div><b>${esc(e.full_name)}</b><small>${!e.k ? 'Noch kein Link' : e.k.abruf_at ? 'Zuletzt abgeholt ' + fmt(e.k.abruf_at) : 'Noch nicht eingerichtet'}</small></div><div class="btnrow">${e.k ? `<span class="tag ${e.k.abruf_at ? 'green' : 'amber'}">${e.k.abruf_at ? 'Verbunden' : 'Wartet'}</span><button class="btn" onclick="kalDruck='${esc(e.id)}';render()">Zettel</button><button class="btn danger" onclick="kalWeg('${esc(e.id)}')">Sperren</button>` : `<button class="btn" onclick="kalNeu(['${esc(e.id)}'])">Anlegen</button>`}</div></div>`).join('') || '<div class="empty">Noch keine Mitarbeiter</div>'}</section>`; });
}

// ---------- Reinigungsplan: abhaken mit Namen, Monatsblatt für die Kontrolle
const TAKT = { taeglich: 'Täglich', woechentlich: 'Wöchentlich', monatlich: 'Monatlich' };
const REINV = [['Küche', 'Küche', [['Arbeitsflächen und Schneidebretter', 'Reinigen und desinfizieren', 'taeglich'], ['Herd, Grill und Fritteuse außen', 'Fett entfernen, nachwischen', 'taeglich'], ['Boden und Abläufe', 'Kehren, nass wischen, Siebe leeren', 'taeglich'], ['Spülbecken und Armaturen', '', 'taeglich'], ['Mülleimer', 'Leeren und auswischen', 'taeglich'], ['Spülmaschine', 'Siebe reinigen, Innenraum ausspülen', 'taeglich'], ['Kühlschränke und Kühlhaus', 'Ausräumen, auswischen, Dichtungen prüfen', 'woechentlich'], ['Regale und Trockenlager', '', 'woechentlich'], ['Dunstabzug und Fettfilter', 'Filter reinigen', 'woechentlich'], ['Tiefkühler', 'Abtauen, wenn sich Eis gebildet hat, und auswischen', 'monatlich'], ['Wände, Türen und Lichtschalter', '', 'monatlich']]],
  ['Theke und Gastraum', 'Service', [['Theke und Zapfanlage außen', '', 'taeglich'], ['Kaffeemaschine', 'Reinigungsprogramm nach Anleitung des Herstellers', 'taeglich'], ['Tische, Stühle und Speisekarten', '', 'taeglich'], ['Boden im Gastraum', '', 'taeglich'], ['Getränkekühlung', 'Auswischen, Dichtungen prüfen', 'woechentlich'], ['Kegelbahn', '', 'woechentlich']]],
  ['Toiletten', 'Service', [['WC, Urinale und Waschbecken', 'Reinigen und desinfizieren', 'taeglich'], ['Seife, Papier und Handtücher', 'Auffüllen', 'taeglich'], ['Boden, Türgriffe und Spiegel', '', 'taeglich']]],
  ['Frühstück', 'Frühstück', [['Buffet und Spuckschutz', '', 'taeglich'], ['Saft- und Milchspender', 'Zerlegen und reinigen', 'taeglich']]],
  ['Haus', 'Housekeeping', [['Flure und Treppen', '', 'taeglich'], ['Wäscheraum', 'Flusensieb leeren, Boden wischen', 'woechentlich'], ['Wenig genutzte Duschen und Waschbecken', 'Heiß und kalt einige Minuten laufen lassen', 'woechentlich']]]];
const Rei = { wer: '', mon: '' };
LOAD.rein = async (c, H) => { const [p, n] = await Promise.all([c.from('hb_reinigung').select('id, bereich, name, wie, takt, team').eq('hotel_id', H).eq('aktiv', true).order('sortierung').order('name').limit(300), c.from('hb_reinigung_nachweis').select('id, punkt_id, tag, person, notiz, created_at').eq('hotel_id', H).gte('tag', plusDays(ymd(), -35)).order('created_at', { ascending: false }).limit(5000)]); return { p: must(p), n: must(n) }; };
LOAD.reinblatt = async (c, H, m) => { const e = new Date(+m.slice(0, 4), +m.slice(5), 0).getDate(); return must(await c.from('hb_reinigung_nachweis').select('punkt_id, tag, person, notiz, hb_reinigung(bereich, name, takt)').eq('hotel_id', H).gte('tag', m + '-01').lte('tag', `${m}-${e}`).order('tag').limit(8000)); };
const reinSeit = (t, h = ymd()) => t === 'monatlich' ? h.slice(0, 8) + '01' : t === 'woechentlich' ? plusDays(h, -((new Date(h + 'T12:00').getDay() + 6) % 7)) : h;
const reinDone = (p, n) => n.find(x => x.punkt_id === p.id && x.tag >= reinSeit(p.takt)), reinMein = p => S.role === 'owner' || buero() || p.team === S.staffTeam || S.staffTeam === 'Rezeption';
const reinWer = () => Person.now?.name || Rei.wer || (/@/.test(Cloud.profile?.full_name || '') || geraet().tablet ? '' : Cloud.profile?.full_name) || '';
async function reinHaken(id, el) {
  const w = reinWer().trim(); if (!w) { toast('Bitte zuerst oben deinen Namen eintragen.'); document.getElementById('reinwer')?.focus(); return; } el.disabled = true; const nid = newRef();
  const r = await sbClient().from('hb_reinigung_nachweis').insert({ id: nid, hotel_id: S.hotelId, punkt_id: id, person: w.slice(0, 80) }).then(x => x, e => ({ error: e })); if (r.error) { el.disabled = false; toast('Nicht gespeichert. Bitte die Verbindung prüfen und noch einmal tippen.'); return; }
  Lazy.rein.data.n.unshift({ id: nid, punkt_id: id, tag: ymd(), person: w, created_at: nowIso() }); render();
}
async function reinZurueck(id) { const r = await sbClient().from('hb_reinigung_nachweis').delete().eq('id', id).select('id'); if (r.error || !r.data?.length) { toast('Zurücknehmen geht nur in den ersten 15 Minuten.'); return; } Lazy.rein.data.n = Lazy.rein.data.n.filter(x => x.id !== id); toast('Zurückgenommen'); render(); }
const reinIdeen = d => { const da = new Set(d.p.map(x => same(x.bereich + '|' + x.name))); return REINV.map(([b, t, l]) => [b, t, l.filter(x => !da.has(same(b + '|' + x[0])))]).filter(x => x[2].length); };
function reinVorschlag() { const l = reinIdeen(Lazy.rein.data); if (!l.length) { toast('Alle Vorschläge sind schon drin.'); return; } openForm(`<div class="wide"><h2>Womit fangen wir an?</h2><p class="muted">Haken weg, was es bei euch nicht gibt. Vergleiche die Liste bitte mit eurem HACCP-Konzept.</p>${l.map(([b, , p], i) => `<h3>${esc(b)}</h3>${p.map((x, j) => `<label class="check"><input type="checkbox" name="v" value="${i}|${j}" checked> ${esc(x[0])} <span class="muted">${TAKT[x[2]].toLowerCase()}</span></label>`).join('')}`).join('')}</div>`, 'reinIdeenOk(event)'); }
async function reinIdeenOk(e) { e.preventDefault(); const l = reinIdeen(Lazy.rein.data), w = [...new FormData(e.target).getAll('v')].map(x => x.split('|').map(Number)), done = busyForm(e); if (!w.length) { toast('Bitte mindestens einen Punkt ankreuzen.'); return done(); } if (!await act((c, H) => c.from('hb_reinigung').insert(w.map(([i, j], n) => ({ hotel_id: H, bereich: l[i][0], team: l[i][1], name: l[i][2][j][0], wie: l[i][2][j][1] || null, takt: l[i][2][j][2], sortierung: n }))).select('id'), `${w.length} Punkte angelegt`, 'rein')) done(); }
function reinForm(id) { const p = Lazy.rein.data.p.find(x => x.id === id) || {}, opt = (l, v) => l.map(([k, t]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(t)}</option>`).join(''); openForm(`<input type="hidden" name="id" value="${esc(id || '')}">` + fld('Was wird gereinigt?', `<input name="name" required maxlength="120" value="${esc(p.name || '')}">`) + fld('Bereich', `<input name="bereich" required maxlength="40" list="reinb" value="${esc(p.bereich || '')}"><datalist id="reinb">${[...new Set([...Lazy.rein.data.p.map(x => x.bereich), ...REINV.map(x => x[0])])].map(b => `<option value="${esc(b)}">`).join('')}</datalist>`) + fld('Wie oft?', `<select name="takt">${opt(Object.entries(TAKT), p.takt)}</select>`) + fld('Wer?', `<select name="team">${opt(TEAMS.map(t => [t, t]), p.team || 'Küche')}</select>`) + fld('Womit und wie? (freiwillig)', `<input name="wie" maxlength="300" value="${esc(p.wie || '')}" placeholder="Mittel, Dosierung, Einwirkzeit">`, 'wide'), 'reinSpeichern(event)'); }
async function reinSpeichern(e) { const f = formVals(e), done = busyForm(e), x = { name: f.name, bereich: f.bereich, takt: f.takt, team: f.team, wie: f.wie || null }; if (!await act((c, H) => f.id ? c.from('hb_reinigung').update(x).eq('id', f.id).select('id') : c.from('hb_reinigung').insert({ ...x, hotel_id: H }).select('id'), tr('saved_'), 'rein')) done(); }
async function reinWeg(id) { const p = Lazy.rein.data.p.find(x => x.id === id); if (await loeschOk(`„${p.name}“ aus dem Reinigungsplan nehmen? Die alten Nachweise bleiben im Monatsblatt.`)) act(c => c.from('hb_reinigung').update({ aktiv: false }).eq('id', id).select('id'), 'Entfernt', 'rein'); }
let reinAendern = false;
function reinigungPage() {
  return head(tr('reinigung'), 'Antippen, wenn es sauber ist', `<div class="btnrow"><button class="btn" onclick="go('reinblatt')">Monatsblatt</button>${canDelete() ? `<button class="btn" onclick="reinAendern=!reinAendern;render()">${reinAendern ? 'Fertig' : 'Plan ändern'}</button><button class="btn primary" onclick="reinForm('')">+ Punkt</button>` : ''}</div>`) + '<div id="entryForm"></div>' + lazyBox(fresh('rein'), 'rein', d => {
    if (!d.p.length) return `<section class="card"><div class="empty">${canDelete() ? 'Noch kein Plan. Ich habe die üblichen Punkte für Küche, Gastraum, Toiletten, Frühstück und Haus vorbereitet.' : 'Die Leitung hat noch keinen Plan angelegt.'}</div>${canDelete() ? '<button class="btn primary" onclick="reinVorschlag()">Vorschlag ansehen</button>' : ''}</section>`;
    const P = d.p.filter(reinMein), offen = P.filter(p => !reinDone(p, d.n)).length, bs = [...new Set(P.map(p => p.bereich))]; if (!P.length) return '<section class="card"><div class="empty">Für dein Team steht nichts im Plan.</div></section>';
    return `${Person.now ? '' : `<section class="card gapb"><div class="field"><label for="reinwer">Dein Name</label><input id="reinwer" maxlength="80" value="${esc(reinWer())}" oninput="Rei.wer=this.value" placeholder="Steht nachher im Nachweis"></div></section>`}<div class="notice ${offen ? 'amber' : 'green'} gapb">${offen ? `Noch offen: ${offen} von ${P.length}` : 'Alles sauber. Für heute ist nichts mehr offen.'}</div>
    ${bs.map(b => `<section class="card gapb"><h2>${esc(b)}</h2>${P.filter(p => p.bereich === b).map(p => { const n = reinDone(p, d.n), jung = n && Date.now() - new Date(n.created_at) < 14 * 60000; return `<div class="row"><div><b>${esc(p.name)}</b><small>${TAKT[p.takt]}${p.wie ? ' · ' + esc(p.wie) : ''}${S.role === 'owner' ? ' · ' + esc(p.team) : ''}</small></div><div class="btnrow">${reinAendern && canDelete() ? `<button class="btn" onclick="reinForm('${esc(p.id)}')">Ändern</button><button class="btn danger" onclick="reinWeg('${esc(p.id)}')">Entfernen</button>` : n ? `<span class="tag green">✓ ${esc(n.person)}, ${n.tag === ymd() ? reinUhr(n.created_at) : dmy(n.tag)}</span>${jung ? `<button class="linkbtn" onclick="reinZurueck('${esc(n.id)}')">Zurück</button>` : ''}` : `<button class="btn primary" onclick="reinHaken('${esc(p.id)}',this)">Erledigt</button>`}</div></div>`; }).join('')}</section>`).join('')}${canDelete() && reinIdeen(d).length ? '<button class="linkbtn" onclick="reinVorschlag()">Weitere Vorschläge ansehen</button>' : ''}`; });
}
const reinUhr = t => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' });
function reinblattPage() {
  const m = Rei.mon || ymd().slice(0, 7), key = 'reinblatt|' + m, n = new Date(+m.slice(0, 4), +m.slice(5), 0).getDate(), pz = need('rein');
  return head('Reinigungsnachweis', `${esc(S.property)} · ${new Date(m + '-15').toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}`, `<div class="btnrow noprint"><input type="month" class="mini" aria-label="Monat" value="${m}" max="${ymd().slice(0, 7)}" onchange="Rei.mon=this.value;render()"><button class="btn primary" onclick="window.print()">${tr('print')}</button><button class="btn" onclick="go('reinigung')">Zurück</button></div>`) + lazyBox(need(key), key, d => {
    const g = new Map(); (pz.data?.p || []).forEach(p => g.set(p.id, { ...p, t: {} })); d.forEach(x => { if (!g.has(x.punkt_id)) g.set(x.punkt_id, { ...(x.hb_reinigung || {}), t: {} }); (g.get(x.punkt_id).t[+x.tag.slice(8)] ||= new Set()).add(x.person); }); if (!d.length) return '<section class="card"><div class="empty">In diesem Monat gibt es keine Einträge.</div></section>';
    const leute = [...new Set(d.map(x => x.person))].sort((a, b) => a.localeCompare(b, 'de')), kz = new Map(), be = new Set(); leute.forEach(p => { const b = initials(p) || '?'; let k = b, i = 2; while (be.has(k)) k = b + i++; be.add(k); kz.set(p, k); }); // zwei gleiche Kürzel bekommen eine Nummer
    return [...new Set([...g.values()].map(p => p.bereich))].map(b => `<section class="card gapb papersheet"><h2>${esc(b || '')}</h2><div class="scroll"><table class="paper reinb"><thead><tr><th>Was</th>${Array.from({ length: n }, (_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody>${[...g.values()].filter(p => p.bereich === b).map(p => `<tr><td>${esc(p.name)} <small>${(TAKT[p.takt] || '').toLowerCase()}</small></td>${Array.from({ length: n }, (_, i) => `<td>${[...(p.t[i + 1] || [])].map(x => esc(kz.get(x))).join(' ')}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`).join('') + `<section class="card papersheet"><p><b>Kürzel:</b> ${leute.map(p => `${esc(kz.get(p))} = ${esc(p)}`).join(', ')}</p><p class="signline">Geprüft: ______________________________</p></section>`; });
}
function v34Alerts() { if (!may('reinigung')) return []; const d = fresh('rein', 300000).data; if (!d?.p.length) return []; const h = new Date().getHours(), P = d.p.filter(p => reinMein(p) && !reinDone(p, d.n)), t = P.filter(p => p.takt === 'taeglich').length, wt = new Date().getDay(), w = P.filter(p => p.takt === 'woechentlich').length, out = []; if (t && h >= 21) out.push({ level: 'amber', title: `Reinigung offen: ${cnt(t, 'Punkt', 'Punkte')}`, text: 'Vor Feierabend noch abhaken', go: 'reinigung', key: 'rein' }); if (w && (wt === 0 || wt === 6)) out.push({ level: 'amber', title: `Wochenreinigung offen: ${cnt(w, 'Punkt', 'Punkte')}`, text: 'Bis Sonntag erledigen', go: 'reinigung', key: 'reinw' }); return out; }

// ---------- Einarbeitung: kurze Anleitung je Team, die Leitung hakt ab
const EIN = [
  ['Erster Tag', null, [['hygiene', 'Gesundheitszeugnis', 'Wer mit offenen Lebensmitteln arbeitet, braucht vor dem ersten Tag die Belehrung vom Gesundheitsamt. Beim ersten Antritt darf sie höchstens 3 Monate alt sein. Bescheinigung kopieren und ablegen.'], ['rundgang', 'Rundgang', 'Umkleide, Pausenraum, Lager, Kühlhaus, Müll, Notausgänge, Feuerlöscher und Verbandkasten zeigen.'], ['notfall', 'Notfall', 'Wer wird angerufen, wo hängt das Notfallblatt, wo ist der Sammelplatz?', 'sheet'], ['stempeln', 'Stempeln', 'Beim Kommen und Gehen am Stempel-Tablet den eigenen Code eintippen. Den Code nicht weitergeben. Vergessen? Sofort der Leitung sagen.', 'clock'], ['plan', 'Dienstplan', 'Schichten stehen im Dienstplan. Mit dem Zettel für den Handykalender hat man sie auch am eigenen Handy.', 'roster'], ['krank', 'Krank melden', 'Vor Schichtbeginn anrufen, nicht nur schreiben. Dann bleibt Zeit, Ersatz zu suchen.'], ['unterweisung', 'Unterweisungen', 'Arbeitsschutz, Brandschutz und Hygiene ansehen, Fragen beantworten und unterschreiben.', 'schulung']]],
  ['Küche', 'Küche', [['k_monitor', 'Küchenmonitor', 'Bons kommen von selbst. „Fertig“ erst antippen, wenn der Teller rausgeht. Versehentlich getippt? Unten auf „Rückgängig“.'], ['k_aus', 'Gericht ist aus', 'Am Küchenmonitor „Ist aus“ öffnen und das Gericht antippen. Es verschwindet auf der Karte draußen und in der Gäste-App. Trotzdem dem Service zurufen.'], ['k_allergie', 'Allergien', 'Steht „Allergie“ auf dem Bon, immer nachfragen und mit sauberem Brett und Messer arbeiten.', 'menu'], ['k_temp', 'Temperaturen', 'Jeden Tag alle Kühlgeräte messen und eintragen. Zu warm? Maßnahme dazuschreiben und nachmessen.', 'haccp'], ['k_mhd', 'Haltbarkeit', 'Zuerst verbrauchen, was zuerst abläuft. Weggeworfenes eintragen.', 'mhd'], ['k_ware', 'Ware annehmen', 'Temperatur, Verpackung und Datum prüfen, dann mit dem Scanner einbuchen.', 'scanner'], ['k_rein', 'Reinigen', 'Punkte vom Reinigungsplan mit dem eigenen Namen abhaken.', 'reinigung']]],
  ['Service', 'Service', [['s_reserv', 'Reservierungen', 'Vor Schichtbeginn die Tische des Tages ansehen.', 'resto'], ['s_karte', 'Speisekarte', 'Karte, Allergene und Empfehlung des Tages kennen. Was aus ist, steht rot dabei.', 'menu'], ['s_kasse', 'Kasse', 'Bestellen, umbuchen, stornieren und kassieren einmal zusammen üben.'], ['s_app', 'Bestellungen aus der App', 'Gäste können am Tisch über den QR-Code bestellen. Die Bestellung steht unter „Bestellungen“.', 'orders'], ['s_feier', 'Feiern', 'Menü, Personenzahl und Allergien stehen bei der Feier.', 'parties'], ['s_jugend', 'Jugendschutz', 'Bier und Wein ab 16, Schnaps und Mixgetränke mit Schnaps ab 18. Im Zweifel Ausweis zeigen lassen.'], ['s_rein', 'Reinigen', 'Theke, Gastraum und Toiletten nach Plan abhaken.', 'reinigung']]],
  ['Rezeption', 'Rezeption', [['r_tag', 'Tagesliste', 'Anreisen, Abreisen und Frühstück von heute.', 'day_'], ['r_checkin', 'Anreise', 'Name prüfen, Schlüssel geben, Frühstückszeit und WLAN nennen.', 'day_'], ['r_post', 'Gästepostfach', 'Anfragen beantworten und auf „Erledigt“ setzen.', 'inbox'], ['r_wunsch', 'Wünsche und Beschwerden', 'Immer eintragen, dann geht nichts verloren.', 'complaints'], ['r_ueber', 'Übergabe', 'Am Schichtende schreiben, was die nächste Schicht wissen muss.', 'handover']]],
  ['Housekeeping', 'Housekeeping', [['h_zimmer', 'Zimmer', 'QR-Code im Zimmer scannen und den Status setzen: schmutzig, in Arbeit, sauber.', 'rooms'], ['h_ablauf', 'Reihenfolge', 'Lüften, Müll, Bett, Staub, Bad, Boden, Kontrolle.'], ['h_mangel', 'Mangel melden', 'Kaputtes gleich mit Foto unter „Wartung“ melden.', 'service'], ['h_fund', 'Fundsachen', 'Eintragen, mit Zimmer und Datum beschriften und abgeben.', 'lost'], ['h_chemie', 'Reinigungsmittel', 'Nie mischen, Handschuhe tragen, Dosierung vom Etikett nehmen.']]],
  ['Frühstück', 'Frühstück', [['f_zahl', 'Wie viele Gäste?', 'Die Zahl für morgen steht auf der Übersicht.', 'overview'], ['f_buffet', 'Buffet', 'Kaltes kalt halten, Allergene beschriften, laufend auffüllen.'], ['f_temp', 'Temperaturen', 'Kühlung und warme Speisen messen und eintragen.', 'haccp'], ['f_rein', 'Reinigen', 'Buffet und Spender nach Plan abhaken.', 'reinigung']]],
  ['Wartung', 'Wartung', [['w_liste', 'Mängel', 'Offene Meldungen ansehen, erledigen und abhaken.', 'service'], ['w_pruef', 'Prüftermine', 'Nachweis hochladen, wenn eine Prüfung gemacht wurde.', 'checks'], ['w_strom', 'Absperren', 'Hauptschalter, Wasser und Gas zeigen.']]]
];
const Ein = { wer: '', team: '' };
LOAD.einarb = async (c, H) => { const [e, h] = await Promise.all([c.from('employees').select('id, full_name').eq('hotel_id', H).eq('active', true).limit(500), c.from('hb_einarbeitung').select('employee_id, punkt, von, am').eq('hotel_id', H).limit(5000)]); return { e: must(e).sort((a, b) => a.full_name.localeCompare(b.full_name, 'de', { numeric: true })), h: must(h) }; };
const einListe = t => EIN.filter(([, x]) => !x || x === t);
async function einHaken(p, el) { const an = el.checked, id = Ein.wer; el.disabled = true; const r = await (an ? sbClient().from('hb_einarbeitung').insert({ employee_id: id, punkt: p, hotel_id: S.hotelId, von: (Person.now?.name || Cloud.profile?.full_name || '').slice(0, 80) }) : sbClient().from('hb_einarbeitung').delete().eq('employee_id', id).eq('punkt', p)).then(x => x, e => ({ error: e })); if (r.error) toast('Nicht gespeichert. Bitte noch einmal versuchen.'); else { const h = Lazy.einarb.data.h; Lazy.einarb.data.h = an ? [...h, { employee_id: id, punkt: p, von: Cloud.profile?.full_name, am: nowIso() }] : h.filter(x => !(x.employee_id === id && x.punkt === p)); } render(); }
function einarbPage() {
  const L = istLeitung() && S.role === 'owner' || istLeitung() && buero(), z = L ? need('einarb') : null, d = z?.data, team = Ein.team || (S.role === 'owner' || buero() ? (Ein.wer && teamOf(Ein.wer)) || 'Küche' : S.staffTeam), l = einListe(team), n = l.flatMap(x => x[2]).length, hat = p => d?.h.find(x => x.employee_id === Ein.wer && x.punkt === p), wer = d?.e.find(e => e.id === Ein.wer);
  const pro = e => { const t = teamOf(e.id) || 'Küche', q = einListe(t).flatMap(x => x[2]).map(x => x[0]), k = d.h.filter(x => x.employee_id === e.id && q.includes(x.punkt)).length; return [k, q.length]; };
  return head(tr('einarb'), wer ? esc(wer.full_name) : 'Das Wichtigste für neue Leute, kurz erklärt', `<div class="btnrow noprint">${wer ? `<button class="btn" onclick="Ein.wer='';Ein.team='';render()">Zurück</button>` : ''}<button class="btn" onclick="window.print()">${tr('print')}</button></div>`) + (L || S.role === 'owner' || buero() ? `<div class="filters noprint">${TEAMS.map(t => `<button class="btn ${t === team ? 'primary' : ''}" onclick="Ein.team='${t}';render()">${t}</button>`).join('')}</div>` : '') +
    (wer ? `<div class="notice ${l.flatMap(x => x[2]).every(x => hat(x[0])) ? 'green' : ''} gapb">${l.flatMap(x => x[2]).filter(x => hat(x[0])).length} von ${n} gezeigt</div>` : '') + l.map(([t, , p]) => `<section class="card gapb papersheet"><h2>${esc(t)}</h2>${p.map(([k, a, b, s]) => { const h = wer && hat(k); return `<div class="row"><div>${wer ? `<label class="check"><input type="checkbox" ${h ? 'checked' : ''} onchange="einHaken('${k}',this)"> <b>${esc(a)}</b></label>` : `<b>${esc(a)}</b>`}<p class="msgtext">${esc(b)}</p>${h ? `<small>${esc(h.von || '')} · ${fmt(h.am)}</small>` : ''}</div>${s && may(s) ? `<button class="btn noprint" onclick="go('${s}')">Öffnen</button>` : ''}</div>`; }).join('')}</section>`).join('') +
    (L && !wer ? `<section class="card noprint"><h2>Wer ist wie weit?</h2>${lazyBox(z, 'einarb', x => x.e.map(e => { const [k, q] = pro(e); return `<div class="row"><div><b>${esc(e.full_name)}</b><small>${esc(teamOf(e.id) || 'Team noch nicht festgelegt')}</small></div><div class="btnrow"><span class="tag ${k === q ? 'green' : k ? 'amber' : ''}">${k} von ${q}</span><button class="btn" onclick="Ein.wer='${esc(e.id)}';Ein.team='';render();scrollTo(0,0)">Abhaken</button></div></div>`; }).join('') || '<div class="empty">Noch keine Mitarbeiter</div>')}</section>` : '');
}

// ---------- Zugriff von zu Hause
const fernKarte = () => `<section class="card gapb"><h2>Zugriff von zu Hause</h2><p>HausPilot geht schon überall: <b>novaworks-it.de/guestflow/buero</b>. Für Festwerk und Rechnungen holst du dir den Bildschirm vom Büro-PC nach Hause. Das geht kostenlos mit Chrome Remote Desktop.</p><details><summary>So richtest du es am Büro-PC ein, etwa 10 Minuten</summary><ol><li>In Chrome mit deinem Google-Konto anmelden. Schalte dort vorher die Bestätigung in zwei Schritten ein.</li><li><b>remotedesktop.google.com/access</b> öffnen, „Fernzugriff einrichten“ wählen und das Programm installieren.</li><li>Dem PC einen Namen geben und eine PIN mit mindestens 6 Ziffern festlegen. Nimm nicht die Stempel-PIN.</li><li>In Windows unter Einstellungen → System → Netzbetrieb den Standby bei Netzstrom auf „Nie“ stellen. Ein schlafender PC ist nicht erreichbar.</li><li>Zu Hause die gleiche Seite öffnen, den PC antippen und die PIN eingeben. Am Handy geht es mit der App „Chrome Remote Desktop“.</li></ol></details><div class="btnrow gap"><a class="btn primary" href="https://remotedesktop.google.com/access" target="_blank" rel="noopener">Seite öffnen</a></div><p class="muted">Ruft jemand an und will Zugriff auf deinen PC, leg auf. Das macht keine echte Firma.</p></section>`;

// ================================================================
// v35: Neue Versionen von selbst (PC und Tablets). Gilt nur mit gültiger Unterschrift, siehe hb_version und Bucket hb-version.
// Der PC mit der neuesten Fassung legt sie online ab, alle anderen Geräte holen sie und wechseln nachts oder beim Einschalten.
// ================================================================
const PRUEF = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEefSUOitPnPr/JwlJEJkmGsTCPOsNNDY6NoPvzFkxQk5jjl5hHA7NJ61ckfrgJDKslCIMZn3zkBuO8zz/FYHG3g==';
const Neu = { laeuft: false, err: '', beruehrt: 0, start: Date.now(), weg: 0 }, eigeneV = () => parseInt((document.querySelector('.ver')?.textContent || '').slice(1)) || 0, NEUKEY = 'hb-neu-versuch';
['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => { Neu.beruehrt = Date.now(); }, { passive: true, capture: true }));
const hexSha = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
async function paketEcht(paket, unterschrift) {
  try { const k = await crypto.subtle.importKey('spki', vb64(PRUEF), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']); return await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, vb64(unterschrift), new TextEncoder().encode('HausPilot-Paket\n' + paket)) ? JSON.parse(paket) : null; } catch { return null; }
}
const neuHotel = () => Cloud.kiosk ? geraet().kiosk?.hotelId : S.hotelId, neuUrl = (H, v, n) => `${SB_URL}/storage/v1/object/public/hb-version/${H}/${v}/${n}`;
LOAD.version = async (c, H) => must(await c.from('hb_version').select('version, paket, unterschrift, exe, auto, created_at').eq('hotel_id', H).maybeSingle());
// PC mit der neueren Fassung: online ablegen. Die Zeile kommt zuletzt, vorher sieht niemand etwas davon.
async function neuAblegen(H, war) {
  const p = await fetch('paket.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null); if (!p) return; const m = await paketEcht(p.paket, p.unterschrift); if (!m || m.version !== eigeneV()) return; const c = sbClient(), lager = c.storage.from('hb-version');
  const hoch = async (n, b) => { const { error } = await lager.upload(`${H}/${m.version}/${n}`, b, { contentType: b.type || 'application/octet-stream', cacheControl: '31536000' }); if (error && !/exist|duplicate/i.test(error.message)) throw error; };
  for (const [n, h] of Object.entries(m.dateien)) { const b = await fetch(n, { cache: 'no-store' }).then(r => r.blob()); if (await hexSha(await b.arrayBuffer()) !== h) throw Error('Datei verändert: ' + n); await hoch(n, b); }
  const e = await fetch('/__selbst', { headers: HBH }); if (e.ok) await hoch('HausPilot.exe', new Blob([await e.arrayBuffer()], { type: 'application/octet-stream' }));
  must(await c.from('hb_version').upsert({ hotel_id: H, version: m.version, paket: p.paket, unterschrift: p.unterschrift, exe: e.ok, created_at: nowIso() }, { onConflict: 'hotel_id' })); addAudit(`Version ${m.version} für alle Geräte bereitgestellt`);
  if (war && war < m.version) try { const alt = [...Object.keys(m.dateien), 'HausPilot.exe'].map(n => `${H}/${war - 1}/${n}`); await lager.remove(alt); } catch {} // die vorige bleibt liegen, die davor kommt weg
}
// Tablet: Dateien holen, einzeln prüfen und in den Zwischenspeicher legen. Den Wechsel macht sw.js beim nächsten Laden.
async function neuHolen(H, z) {
  const m = await paketEcht(z.paket, z.unterschrift); if (!m || m.version !== z.version) throw Error('Unterschrift stimmt nicht'); const name = 'hb-neu-' + m.version, fertig = new URL('__fertig', location.href).href; if (await caches.has(name) && await (await caches.open(name)).match(fertig)) return m.version;
  await caches.delete(name); const ca = await caches.open(name);
  for (const [n, h] of Object.entries(m.dateien)) { const r = await fetch(neuUrl(H, m.version, n)); if (!r.ok) throw Error('Datei fehlt: ' + n); const b = await r.arrayBuffer(); if (await hexSha(b) !== h) throw Error('Datei beschädigt: ' + n); await ca.put(new URL(n, location.href).href, new Response(b, { headers: { 'Content-Type': { js: 'text/javascript; charset=utf-8', html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', webmanifest: 'application/manifest+json' }[n.split('.').pop()] || 'application/octet-stream' } })); }
  await ca.put(fertig, new Response(String(m.version))); return m.version;
}
async function neuSchauen() {
  if (Neu.laeuft || ABGLEICH || S.mode === 'local' || !Cloud.user || !(Cloud.kiosk || cloudUp()) || Hin_ruht() || demoHotel() || !(Cloud.kiosk || kHaus())) return; const H = neuHotel(), own = eigeneV(); if (!H || !own) return; Neu.laeuft = true;
  try {
    const z = await LOAD.version(sbClient(), H); Neu.err = ''; Neu.auto = z ? z.auto : false;
    if (onPc() && isAdmin() && (!z || z.version < own)) await neuAblegen(H, z?.version);
    else if (z && z.version > own && z.auto) {
      if (onPc()) { if (z.exe && !Upd.state && await fetch('/__update', { headers: HBH }).then(r => r.text()) === '0') { const r = await fetch(neuUrl(H, z.version, 'HausPilot.exe')); if (!r.ok) throw Error('Programm fehlt'); const a = await fetch('/__neu', { method: 'POST', headers: { ...HBH, 'Content-Type': 'application/octet-stream' }, body: await r.arrayBuffer() }); if (!a.ok) throw Error((await a.text()).trim()); await new Promise(r => setTimeout(r, 4000)); } if (z.exe && !HINTERGRUND) { Upd.state = 'neu starten'; } }
      else if (navigator.serviceWorker?.controller && window.caches && !Upd.state) { await neuHolen(H, z); if (merk(NEUKEY).v !== z.version) { Upd.state = 'neu laden'; Upd.v = z.version; } }
    }
  } catch (e) { if (!noFn(e) && !['PGRST205', '42P01'].includes(e?.code)) { Neu.err = e.message || 'Verbindung'; console.warn('Version', Neu.err); } }
  Neu.laeuft = false; if (Upd.state && !HINTERGRUND) { drawUpdate(); neuWechseln(); }
}
// Von selbst nur, wenn es niemanden stört: gleich nach dem Einschalten oder nachts zwischen 2 und 5 Uhr
const neuRuhig = () => { const h = new Date().getHours(), t = Date.now(); return !Outbox.jobs.length && !scWait().length && !editing() && !Pin.da && !Asst.busy && ((t - Neu.start < 90000 && Neu.beruehrt < Neu.start) || (h >= 2 && h < 5 && t - Math.max(Neu.beruehrt, Neu.start) > 10 * 60000)); };
function neuWechseln() { if (!Upd.state || Upd.geht || HINTERGRUND || !Neu.auto || !neuRuhig()) return; if (Upd.v) merk(NEUKEY, { v: Upd.v }); Upd.geht = true; const b = document.querySelector('#upd .primary'); if (b) doUpdate(b).finally(() => { Upd.geht = false; }); else Upd.geht = false; }
document.addEventListener('visibilitychange', () => { if (document.hidden) { Neu.weg = Date.now(); return; } if (Neu.weg && Date.now() - Neu.weg > 30 * 60000) { Neu.start = Date.now(); Neu.beruehrt = 0; neuSchauen(); } });
if (!ABGLEICH) { ECHTTAKT(neuSchauen, 10 * 60000); setTimeout(neuSchauen, 5000); ECHTTAKT(neuWechseln, 60000); }
async function neuAutoSetzen(an) { if (await act(c => c.from('hb_version').update({ auto: an }).eq('hotel_id', S.hotelId).select('hotel_id'), an ? 'Eingeschaltet' : 'Ausgeschaltet', 'version')) addAudit('Neue Versionen von selbst ' + (an ? 'eingeschaltet' : 'ausgeschaltet')); }
function neuKarte() {
  return `<section class="card gapb" id="neuv"><h2>Neue Versionen</h2>${lazyBox(fresh('version', 30000), 'version', z => z ? `<p>Dieses Gerät hat Version ${eigeneV()}${z.version > eigeneV() ? `, bereit steht Version ${z.version}` : '. Das ist die neueste'}.</p><label class="check"><input type="checkbox" ${z.auto ? 'checked' : ''} onchange="neuAutoSetzen(this.checked)"> PC und Tablets holen neue Versionen von selbst</label><p class="muted">Gewechselt wird gleich nach dem Einschalten oder nachts zwischen 2 und 5 Uhr, nie während jemand arbeitet. Startet eine neue Version am Tablet nicht, kommt die alte von selbst zurück.</p>` : `<div class="empty">${onPc() ? 'Die Version wird gleich für alle Geräte bereitgestellt.' : 'Öffne HausPilot einmal am PC, dann wird die Version für alle Geräte bereitgestellt.'}</div>`)}${Neu.err ? `<div class="notice amber">Der letzte Versuch hat nicht geklappt: ${esc(Neu.err)}</div>` : ''}</section>`;
}

// ---------- v31: kleine Programme als eigene Apps auf den Desktop
const EIGENE = ['dienstplan', 'speisekarten', 'rechnungen', 'unterweisungen', 'werbung'];
async function appsDesktop(b) { b.disabled = true; try { const r = await pc('/__verknuepfung', { ids: EIGENE.filter(hasApp) }); toast(`Auf dem Desktop: ${listDe(r.namen)}`); addAudit('Programme als Apps auf den Desktop gelegt'); } catch (e) { toast(e.message || 'Das hat nicht geklappt.'); } b.disabled = false; }
const appsKarte = () => onPc() && canDelete() && EIGENE.some(hasApp) ? `<section class="card gap"><h2>Als eigene Apps</h2><p>Ein Symbol auf dem Desktop und ein eigenes Fenster für: ${listDe(EIGENE.filter(hasApp).map(id => allApps().find(a => a.id === id).name))}. Du kannst mehrere gleichzeitig offen haben, auch ohne HausPilot-Fenster.</p><button class="btn primary" onclick="appsDesktop(this)">Auf den Desktop legen</button></section>` : '';


// ---------- Kegelbahn
LOAD.kegel = async (c, H) => { const r = await c.rpc('hb_kegel_stand', { p_hotel: H }); if (noFn(r.error)) return { fehlt: true, termine: [], gaeste: [], sperren: [], clubs: [] }; return must(r); };
const kegel = () => cloudUp() && Lazy.kegel?.hotel === S.hotelId ? Lazy.kegel.data : null;
const KART = { anruf: 'Telefon', club: 'Kegelclub', feier: 'Feier', sperre: 'Gesperrt' }, NTH = { 1: 'ersten', 2: 'zweiten', 3: 'dritten', 4: 'vierten', 5: 'letzten' };
const rhythm = c => { const w = new Date(c.start + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long' }); return c.rhythmus === 'woche' ? c.alle === 1 ? `jeden ${w}` : `alle ${c.alle} Wochen am ${w}` : `jeden ${NTH[c.alle] || NTH[5]} ${w} im Monat`; };
let kegelAll = false;
function kegelPage() {
  const ed = mayBook(), b = (l, f, c = '') => `<button class="btn ${c}" onclick="${f}">${l}</button>`;
  return head(tr('kegel'), 'Buchungen aus der Gäste-App, Anrufe, Clubs und Feiern', ed ? `<div class="btnrow noprint">${b('Zeit sperren', "showKegel('','sperre')")}${b('+ Kegelclub', 'showClub()')}${b('+ Termin', 'showKegel()', 'primary')}</div>` : '') + '<div id="entryForm"></div>' + lazyBox(fresh('kegel'), 'kegel', d => {
    if (d.fehlt) return '<div class="notice amber">Die Kegelbahn ist vorbereitet, aber in der Datenbank noch nicht freigeschaltet.</div>';
    const neu = d.gaeste.filter(g => g.status === 'pending'), bis = plusDays(ymd(), 45), list = [...d.termine.map(x => ({ ...x, src: 'own' })), ...d.gaeste.filter(g => g.status !== 'pending').map(x => ({ ...x, src: 'gast', art: 'gast' })), ...d.sperren.map(x => ({ ...x, src: 'gf', art: 'sperre', name: x.grund || 'In GuestFlow gesperrt', status: 'fest' }))].sort((a, c) => (a.tag + a.von).localeCompare(c.tag + c.von)), shown = kegelAll ? list : list.filter(x => x.tag <= bis), open = d.termine.filter(x => x.zeit_offen);
    return (neu.length ? `<section class="card highlight gapb"><h2>Anfragen aus der Gäste-App</h2>${neu.map(g => `<div class="row"><div><b>${wday(g.tag)} · ${g.von} bis ${g.bis} Uhr</b><small>${esc(g.name)} · ${g.personen} Personen${g.notiz ? ' · ' + esc(g.notiz) : ''}</small></div>${ed ? `<div class="btnrow">${b('Zusagen', `answerBowl('${esc(g.id)}',true)`, 'primary')}${b('Absagen', `answerBowl('${esc(g.id)}',false)`)}</div>` : ''}</div>`).join('')}</section>` : '') +
      (open.length ? `<div class="notice amber"><b>${open.length === 1 ? 'Ein Termin' : open.length + ' Termine'} aus dem Dienstplan ohne Uhrzeit</b>Angenommen sind 19 bis 22 Uhr. Legst du ${esc([...new Set(open.map(x => x.name))].slice(0, 2).map(x => '„' + x + '“').join(' oder '))} als Kegelclub an, stimmen alle Uhrzeiten von selbst.</div>` : '') +
      `<section class="card gapb"><h2>Termine</h2>${shown.map(x => `<div class="row"><div><b>${wday(x.tag)} · ${x.von} bis ${x.bis} Uhr</b><small>${esc(x.name)}${x.personen ? ' · ' + x.personen + ' Personen' : ''}${x.telefon && ed ? ' · ' + esc(x.telefon) : ''}${x.notiz ? ' · ' + esc(x.notiz) : ''}</small></div><div class="btnrow">${x.status === 'konflikt' ? '<span class="tag red">Überschneidung</span>' : x.zeit_offen ? '<span class="tag amber">Uhrzeit prüfen</span>' : ''}<span class="tag ${x.art === 'gast' ? 'green' : ''}">${x.art === 'gast' ? 'Gäste-App' : KART[x.art]}</span>${ed && x.src === 'own' ? b('Ändern', `showKegel('${esc(x.id)}')`) + b(x.art === 'sperre' ? 'Freigeben' : 'Absagen', `cancelKegel('${esc(x.id)}')`) : ed && x.src === 'gast' ? b('Absagen', `answerBowl('${esc(x.id)}',false)`) : ''}</div></div>`).join('') || '<div class="empty">Keine Termine</div>'}${list.length > shown.length ? b(`${list.length - shown.length} spätere anzeigen`, 'kegelAll=true;render()') : ''}</section>` +
      `<section class="card"><h2>Kegelclubs</h2>${d.clubs.map(c => `<div class="row"><div><b>${esc(c.name)}</b><small>${rhythm(c)}, ${c.von} bis ${c.bis} Uhr${c.personen ? ' · ' + c.personen + ' Personen' : ''}${c.ende ? ' · bis ' + longDate(c.ende) : ''}${c.telefon && ed ? ' · ' + esc(c.telefon) : ''}</small></div>${ed ? `<div class="btnrow">${b('Ändern', `showClub('${esc(c.id)}')`)}${b('Beenden', `endClub('${esc(c.id)}')`)}</div>` : ''}</div>`).join('') || '<div class="empty">Noch keine festen Clubs</div>'}</section>`; });
}
const tf = (n, v) => `<input type="time" name="${n}" required value="${v}">`;
function showKegel(id = '', art = 'anruf') {
  const x = kegel()?.termine.find(t => t.id === id) || { art, name: art === 'sperre' ? 'Gesperrt' : '', tag: ymd(), von: art === 'sperre' ? '10:00' : '19:00', bis: art === 'sperre' ? '23:00' : '22:00' }, sp = x.art === 'sperre';
  openForm(`<input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="art" value="${x.art}">` + fld(sp ? 'Grund' : 'Name', `<input name="name" required maxlength="120" value="${esc(x.name)}">`) + (sp ? '' : fld('Telefon', `<input name="telefon" type="tel" maxlength="40" value="${esc(x.telefon || '')}">`)) + fld('Tag', `<input type="date" name="tag" required min="${ymd()}" value="${x.tag}">`) + fld('Von', tf('von', x.von)) + fld('Bis', tf('bis', x.bis)) + (sp ? '' : fld('Personen', `<input type="number" name="personen" min="1" max="200" value="${x.personen || ''}">`)) + fld('Notiz', `<input name="notiz" maxlength="300" value="${esc(x.notiz || '')}">`, 'wide') + (x.serie ? '<p class="muted wide">Geändert wird nur dieser eine Termin, nicht der ganze Club.</p>' : ''), 'saveKegel(event)');
}
const kegelKeys = () => ['kegel', ...(dp() ? ['dp'] : [])];
async function saveKegel(e) { const f = formVals(e), done = busyForm(e); if (await act((c, H) => c.rpc('hb_kegel_speichern', { p_hotel: H, p: f }), 'Gespeichert. In der Gäste-App ist die Zeit gesperrt.', ...kegelKeys())) addAudit('Kegelbahn: Termin gespeichert'); else done(); }
async function cancelKegel(id) { if (await stornoOk('Diesen Termin absagen? Die Kegelbahn ist dann wieder frei.') && await act(c => c.rpc('hb_kegel_absagen', { p_id: id }), 'Abgesagt', ...kegelKeys())) addAudit('Kegelbahn: Termin abgesagt'); }
async function answerBowl(id, ja) {
  const g = kegel()?.gaeste.find(x => x.id === id); if (!g || (!ja && !await stornoOk(`Buchung von ${g.name} absagen?`))) return; const st = ja ? 'confirmed' : 'cancelled';
  if (!await act(c => c.from('bowling_bookings').update({ status: st }).eq('id', id).select('id'), ja ? 'Zugesagt' : 'Abgesagt', 'kegel')) return; addAudit(`Kegelbahn: Gästebuchung ${ja ? 'zugesagt' : 'abgesagt'}`);
  sbClient().functions.invoke('send-push-notification', { body: { guestId: g.gast_id, title: 'Kegelbahn', body: ja ? 'Deine Kegelbahn-Buchung wurde bestätigt.' : 'Deine Kegelbahn-Buchung wurde leider abgesagt.', data: { route: '/bowling' } } }).catch(() => {});
}
function showClub(id = '') {
  const c = kegel()?.clubs.find(x => x.id === id) || { name: '', rhythmus: 'woche', alle: 2, start: ymd(), von: '19:00', bis: '22:00' }, o = `${c.rhythmus}|${c.alle}`;
  openForm(`<input type="hidden" name="id" value="${esc(id)}">` + fld('Name des Clubs', `<input name="name" required maxlength="80" list="clubnames" value="${esc(c.name)}"><datalist id="clubnames">${[...new Set((kegel()?.termine || []).filter(x => x.zeit_offen).map(x => x.name))].map(n => `<option>${esc(n)}</option>`).join('')}</datalist>`) + fld('Telefon', `<input name="telefon" type="tel" maxlength="40" value="${esc(c.telefon || '')}">`) + fld('Wie oft?', `<select name="wie">${[['woche|1', 'Jede Woche'], ['woche|2', 'Alle 2 Wochen'], ['woche|3', 'Alle 3 Wochen'], ['woche|4', 'Alle 4 Wochen'], ['monat|1', 'Jeden 1. im Monat'], ['monat|2', 'Jeden 2. im Monat'], ['monat|3', 'Jeden 3. im Monat'], ['monat|4', 'Jeden 4. im Monat'], ['monat|5', 'Jeden letzten im Monat']].map(([v, l]) => `<option value="${v}" ${v === o ? 'selected' : ''}>${l}</option>`).join('')}</select>`) + fld('Erster Termin (bestimmt den Wochentag)', `<input type="date" name="start" required value="${c.start}">`) + fld('Von', tf('von', c.von)) + fld('Bis', tf('bis', c.bis)) + fld('Personen', `<input type="number" name="personen" min="1" max="200" value="${c.personen || ''}">`) + fld('Letzter Termin (leer = ohne Ende)', `<input type="date" name="ende" value="${c.ende || ''}">`), 'saveClub(event)');
}
async function saveClub(e) { const { wie, ...f } = formVals(e), done = busyForm(e), [rhythmus, alle] = wie.split('|'), r = await act((c, H) => c.rpc('hb_kegelclub_speichern', { p_hotel: H, p: { ...f, rhythmus, alle } }), '', ...kegelKeys()); if (!r) return done(); toast(`${r.termine} Termine eingetragen${r.konflikte ? `, ${r.konflikte} überschneiden sich` : ''}`); addAudit('Kegelclub gespeichert'); }
async function endClub(id) { const c = kegel()?.clubs.find(x => x.id === id); if (await loeschOk(`„${c.name}“ beenden? Alle kommenden Termine werden gelöscht.`) && await act(x => x.rpc('hb_kegelclub_ende', { p_id: id }), 'Club beendet', ...kegelKeys())) addAudit('Kegelclub beendet'); }

// ---------- Belegungsplan: ein Tag auf einer Seite
LOAD.belegung = async (c, H) => ({ raeume: must(await c.from('raeume').select('name').eq('hotel_id', H).eq('aktiv', true).order('sortierung')).map(r => r.name) });
let belDay = '';
const toMin = t => +t.slice(0, 2) * 60 + +t.slice(3, 5), fromMin = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const partiesOn = day => { const own = (Lazy.parties?.data || []).filter(p => p.datum === day && p.status !== 'abgesagt').map(p => ({ name: fwName(p), raum: p.raum || '', von: fwTime(p.uhrzeit), pers: p.personen, fest: p.status === 'bestaetigt' })), have = new Set((Lazy.parties?.data || []).map(fwId)), fw = Object.entries(Lazy.bridge?.data?.docs || {}).filter(([k]) => k.startsWith('plaene/') && !have.has(k.slice(7))).map(([, d]) => fwDoc(d)).filter(o => o?.date === day && o.status !== 'abgesagt').map(o => ({ name: o.name || 'Feier', raum: o.flow?.o || '', von: fwTime(o.flow?.s), pers: +o.n || 0, fest: o.status === 'bestaetigt' })); return [...own, ...fw]; };
function belConflicts(day) {
  const out = [], k = kegel(), f = partiesOn(day), late = [];
  (k?.termine || []).filter(x => x.tag === day && x.status === 'konflikt').forEach(x => out.push(['red', `Kegelbahn doppelt belegt: ${x.name}, ${x.von} Uhr`, 'kegel']));
  f.forEach((a, i) => f.slice(i + 1).forEach(b => { if (a.raum && same(a.raum) === same(b.raum)) out.push([a.fest && b.fest ? 'red' : 'amber', `${a.raum}: ${a.name} und ${b.name} am selben Tag`, 'parties']); }));
  const r = S.resv.filter(x => x.date === day && x.table && liveResv(x)); r.forEach((a, i) => r.slice(i + 1).forEach(b => { if (a.table === b.table && overlaps(a, b)) out.push(['red', `Tisch ${tableNo(a.table)} doppelt: ${a.time} und ${b.time} Uhr`, 'resto']); }));
  r.filter(a => /^saal/i.test(tableNo(a.table))).forEach(a => f.filter(x => /saal/i.test(x.raum)).forEach(x => out.push([x.fest ? 'red' : 'amber', `Saal doppelt: ${x.name} und die Reservierung für ${tableNo(a.table)} um ${a.time} Uhr`, 'resto'])));
  const s = dpOn(day); if (s && s.F.length + s.S.length > 0 && !s.S.length) { if (f.some(x => x.fest)) late.push('Feier'); if ((k?.termine || []).some(x => x.tag === day && x.status === 'fest' && x.art !== 'sperre' && x.bis > '17:00')) late.push('Kegeln'); if (late.length) out.push(['amber', `${listDe(late)} am Abend, aber niemand hat Spätdienst`, 'roster']); }
  return out;
}
function belegungPage() {
  const day = belDay || ymd(), z = fresh('kegel'), pz = fresh('parties', 120000), rz = need('belegung'); fresh('dp'); if (onPc()) need('bridge'); const k = kegel() || { termine: [], gaeste: [], sperren: [] }, f = partiesOn(day), A = 600, E = 1440;
  const bar = (von, bis, text, cls) => { const a = Math.max(A, von ? toMin(von) : A), e = Math.min(E, bis ? toMin(bis) : E); return e <= A ? [] : [{ a, e: Math.max(e, a + 30), html: y => `<span class="occ ${cls}" style="top:${y * 36 + 4}px;left:${(a - A) / (E - A) * 100}%;width:${Math.max(4, (Math.max(e, a + 30) - a) / (E - A) * 100)}%" title="${esc(text)}">${esc(text)}</span>` }]; };
  const line = (name, bars) => { const ends = [], h = bars.sort((x, y) => x.a - y.a).map(x => { let y = ends.findIndex(t => t <= x.a); if (y < 0) y = ends.length; ends[y] = x.e; return x.html(y); }).join(''); return `<div class="lane"><b>${esc(name)}</b><div class="track" style="height:${Math.max(1, ends.length) * 36 + 4}px">${h}</div></div>`; }, kb = [...k.termine.filter(x => x.tag === day).flatMap(x => bar(x.von, x.bis, `${x.von} ${x.name}`, x.status === 'konflikt' ? 'red' : x.art === 'sperre' ? 'grey' : '')), ...k.gaeste.filter(x => x.tag === day).flatMap(x => bar(x.von, x.bis, `${x.von} ${x.name}`, x.status === 'pending' ? 'amber' : '')), ...k.sperren.filter(x => x.tag === day).flatMap(x => bar(x.von, x.bis, 'Gesperrt', 'grey'))];
  const rooms = [...new Map([...(rz.data?.raeume || []), ...f.map(x => x.raum).filter(Boolean)].map(n => [same(n), n])).values()], resv = S.resv.filter(x => x.date === day && liveResv(x)), rl = [...new Set(resv.filter(x => x.table).map(x => x.table))].sort((a, b) => String(tableNo(a)).localeCompare(String(tableNo(b)), 'de', { numeric: true })), noT = resv.filter(x => !x.table), fb = x => bar(x.von, '', `${x.von ? x.von + ' ' : ''}${x.name}, ${x.pers} Pers.`, x.fest ? 'blue' : 'amber'), c = belConflicts(day), s = dpOn(day), wait = [z, pz, rz].some(x => x.data === undefined && !x.error), err = [z, pz, rz].some(x => x.error);
  return head(tr('belegung'), dmy(day), `<div class="btnrow noprint"><input type="date" class="mini" aria-label="Tag" value="${day}" onchange="belDay=this.value;render()"><button class="btn" onclick="window.print()">${tr('print')}</button></div>`) + `<div class="btnrow noprint daybar">${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = plusDays(ymd(), i), w = belConflicts(x).some(q => q[0] === 'red'); return `<button class="btn ${x === day ? 'primary' : ''}" onclick="belDay='${x}';render()">${i ? i === 1 ? 'Morgen' : dmy(x) : tr('today')}${w ? ' ⚠' : ''}</button>`; }).join('')}</div>` +
    (err ? '<div class="notice red">Ein Teil konnte nicht geladen werden. Der Plan ist vielleicht nicht vollständig.</div>' : wait ? '<div class="notice">Wird geladen …</div>' : '') + c.map(([l, t, p]) => `<button class="notice ${l} clickable" onclick="go('${p}')"><b>${l === 'red' ? 'Überschneidung' : 'Bitte prüfen'}</b>${esc(t)}</button>`).join('') +
    `<section class="card"><div class="scroll"><div class="plan"><div class="lane hours"><b></b><div class="track">${[10, 12, 14, 16, 18, 20, 22].map(h => `<i style="left:${(h * 60 - A) / (E - A) * 100}%">${h}</i>`).join('')}</div></div>${line('Kegelbahn', kb)}${rooms.map(n => line(n, f.filter(x => same(x.raum) === same(n)).flatMap(fb))).join('')}${f.some(x => !x.raum) ? line('Ohne Raum', f.filter(x => !x.raum).flatMap(fb)) : ''}${rl.map(t => line('Tisch ' + tableNo(t), resv.filter(x => x.table === t).flatMap(x => bar(x.time, fromMin(Math.min(1439, toMin(x.time) + x.dur)), `${x.time} ${x.guest}, ${x.persons}`, x.status === 'angefragt' ? 'amber' : '')))).join('')}</div></div>
    ${noT.length ? `<p><b>Reservierungen ohne Tisch:</b> ${esc(noT.map(x => `${x.time} ${x.guest} (${x.persons})`).join(', '))}</p>` : ''}${s ? `<p><b>Dienst:</b> Früh ${esc(listDe(s.F) || 'niemand')} · Spät ${esc(listDe(s.S) || 'niemand')}${s.weg.length ? ' · nicht da: ' + esc(listDe(s.weg)) : ''}</p>` : ''}<p class="muted">Feiern gelten bis Mitternacht, weil kein Ende eingetragen ist. Gelb ist noch nicht bestätigt.</p></section>`;
}
// Meldungen für die nächsten 14 Tage
function planAlerts() {
  const k = kegel(), out = []; if (!k) return out; k.gaeste.filter(g => g.status === 'pending').forEach(g => out.push({ level: 'amber', title: `Kegelbahn-Anfrage: ${wday(g.tag)}, ${g.von} Uhr`, text: `${g.personen} Personen`, go: 'kegel', key: g.id }));
  for (let i = 0; i < 14; i++) { const day = plusDays(ymd(), i); belConflicts(day).forEach(([level, t]) => out.push({ level, title: `${wday(day)}: ${t}`, text: 'Im Belegungsplan ansehen', go: 'belegung', key: day + t })); } return out;
}
async function planWatch() {
  if (!cloudUp() || !may('belegung') || document.hidden && !onPc()) return; const H = S.hotelId; let neu = false;
  for (const key of ['kegel', 'dp', 'parties']) try { if (key === 'parties' && Date.now() - (Lazy.parties?.at || 0) < 240000) continue; const data = await LOAD[key](sbClient(), H); if (H !== S.hotelId) return; neu ||= !eqv(data, Lazy[key]?.data); Lazy[key] = { hotel: H, data, at: Date.now() }; } catch {}
  if (neu) safeRender(); dpSync();
}
setInterval(planWatch, 60000); setTimeout(planWatch, 6000);

// ---------- v17: Scanner (Funkscanner arbeitet wie eine Tastatur, deshalb gibt es hier ein eigenes Zahlenfeld)
const Sc = { mode: 'inventur', platz: '', item: null, val: '', preset: false, dazu: false, neu: '', q: '', buf: '', alt: '', t: 0, tm: 0, last: 0, cam: null };
const SCMODE = { inventur: ['Inventur', 'Gezählt', 'Wie viel ist da?'], bestellen: ['Bestellen', 'Auf die Bestellliste', 'Wie viel bestellen?'], eingang: ['Wareneingang', 'Eingang buchen', 'Wie viel ist gekommen?'], entnahme: ['Entnehmen', 'Entnahme buchen', 'Wie viel nimmst du?'] };
const SCKEY = 'hotelbuero-scan';
const newRef = () => crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16));
// Eigene Etiketten: 97 = Lagerplatz, 98 = Temperaturpunkt, 99 = Artikel ohne Barcode
const ownCode = (art, key) => { let h = 2166136261; for (const c of String(key).toLowerCase().trim()) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return { platz: '97', punkt: '98', artikel: '99' }[art] + String(h % 1e8).padStart(8, '0'); };
const codeNorm = s => { s = String(s || '').trim(); return /^\d+$/.test(s) ? s.replace(/^0+/, '') : s.toUpperCase(); };
LOAD.plaetze = async (c, H) => must(await c.from('lagerplaetze').select('id, code').eq('hotel_id', H).order('code')) || [];
LOAD.lieferanten = async (c, H) => must(await c.from('lieferanten').select('id, name').eq('hotel_id', H).order('name')) || [];
const scItems = () => Lazy.stock?.hotel === S.hotelId ? Lazy.stock.data?.items || [] : [];
const uniq17 = l => l.filter((n, i) => n && l.findIndex(x => x && same(x) === same(n)) === i);
const scPlaces = () => uniq17([...(Lazy.plaetze?.data || []).map(p => p.code), ...scItems().map(i => i.lagerplatz)]).sort((a, b) => a.localeCompare(b, 'de', { numeric: true }));
const scItem = () => scItems().find(i => i.id === Sc.item);
const findItem = c => scItems().find(i => (i.barcode && codeNorm(i.barcode) === c) || (i.lagercode && codeNorm(i.lagercode) === c) || ownCode('artikel', i.id) === c);
function beep(ok = true) { try { const a = beep.a ||= new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = ok ? 1250 : 260; g.gain.value = .08; o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + (ok ? .07 : .28)); } catch {} }

// ---- Warteschlange: ohne Netz geht nichts verloren, jede Buchung hat eine eigene Nummer und zählt nur einmal
const ScQ = { list: (() => { try { return JSON.parse(localStorage.getItem(SCKEY)) || []; } catch { return []; } })(), busy: false };
const scqSave = () => { const wait = ScQ.list.filter(j => j.st !== 'ok'), done = ScQ.list.filter(j => j.st === 'ok').slice(0, 30); ScQ.list = ScQ.list.filter(j => wait.includes(j) || done.includes(j)); try { localStorage.setItem(SCKEY, JSON.stringify(ScQ.list)); } catch { toast('Der Speicher dieses Geräts ist voll. Bitte erst weiterarbeiten, wenn alles übertragen ist.'); } };
const scWait = () => ScQ.list.filter(j => j.st === 'wartet' && j.hotel === S.hotelId);
function scPush(j) { ScQ.list.unshift({ ref: newRef(), hotel: S.hotelId, at: nowIso(), who: Person.now?.name || '', st: 'wartet', ...j }); scqSave(); scFlush(); }
async function scFlush() {
  if (ScQ.busy || !cloudUp()) return; ScQ.busy = true; let got = false;
  try {
    for (let j; (j = scWait().at(-1));) {
      let r; try { r = await Promise.race([j.k === 'mhd' ? sbClient().from('hb_mhd').insert({ ...j.row, id: j.ref, hotel_id: j.hotel }) : j.k === 'temp' ? sbClient().from('haccp_eintraege').insert({ ...j.row, id: j.ref, hotel_id: j.hotel, created_at: j.at }) : sbClient().rpc('hb_scan_buchen', { p_hotel: j.hotel, p_ref: j.ref, p_art: j.art, p_item: j.item, p_menge: j.menge, p_barcode: j.code || null, p_platz: j.platz || null }), new Promise((_, n) => setTimeout(() => n(Error('network timeout')), 12000))]); } catch (e) { r = { error: e }; }
      const m = r.error?.message || '';
      if (r.error && (/fetch|network|load failed|jwt/i.test(m) || !navigator.onLine)) break;
      if (r.error && r.error.code !== '23505') { j.st = 'fehler'; j.err = /row-level|permission/i.test(m) ? 'Dafür fehlt die Berechtigung.' : m; beep(false); toast(`${j.name}: ${j.err}`); }
      else { j.st = 'ok'; j.res = r.data?.lieferant ? { lieferant: r.data.lieferant, komplett: r.data.komplett } : undefined; const i = scItems().find(x => x.id === j.item); if (i && r.data?.bestand != null) i.bestand = +r.data.bestand; }
      got = true; scqSave();
    }
  } finally { ScQ.busy = false; }
  if (got && !scWait().length) { ['stock', 'haccp', 'mhd'].forEach(k => { if (Lazy[k]?.data) refresh(k); }); }
  if (['scanner', 'haccp'].includes(S.page) && !document.querySelector('#entryForm form') && document.activeElement?.id !== 'scanq') render();
}
addEventListener('online', () => scFlush()); setInterval(() => { if (scWait().length) scFlush(); }, 15000);
function scRetry(ref) { const j = ScQ.list.find(x => x.ref === ref); if (j) { j.st = 'wartet'; scqSave(); scFlush(); render(); } }
function scDrop(ref) { if (!confirm('Diese Buchung verwerfen? Sie wird dann nicht gespeichert.')) return; ScQ.list = ScQ.list.filter(x => x.ref !== ref); scqSave(); render(); }
const scNote = () => { const w = scWait().length, f = ScQ.list.filter(j => j.st === 'fehler' && j.hotel === S.hotelId); return (w ? `<div class="notice amber">${w === 1 ? 'Eine Buchung wartet' : w + ' Buchungen warten'} auf das Netz. Du kannst weiterarbeiten, bitte nur nicht abmelden.</div>` : '') + f.map(j => `<div class="notice red">${esc(j.name)}: ${esc(j.err)} <button class="linkbtn" onclick="scRetry('${j.ref}')">Noch einmal</button> <button class="linkbtn" onclick="scDrop('${j.ref}')">Verwerfen</button></div>`).join(''); };

// ---- Scan erkennen
const keyChar = e => { const c = e.code || ''; return /^(Digit|Numpad)\d$/.test(c) ? c.slice(-1) : /^Key[A-Z]$/.test(c) ? c[3] : { Minus: '-', NumpadSubtract: '-', Slash: '/', Period: '.', Space: ' ' }[c] || ''; };
const padOn = () => (S.page === 'scanner' && !!Sc.item) || (S.page === 'haccp' && !!Ms.id);
document.addEventListener('keydown', e => {
  if (!cloudUp() || document.getElementById('lock') || e.ctrlKey || e.metaKey || e.altKey || !(may('scanner') || may('haccp'))) return;
  if (e.target.matches?.('input,textarea,select,[contenteditable]')) return;
  const now = Date.now();
  if (e.key.length === 1) { if (now - Sc.t > 400) Sc.buf = Sc.alt = ''; Sc.buf += e.key; Sc.alt += keyChar(e); Sc.t = now; clearTimeout(Sc.tm); Sc.tm = setTimeout(() => burst(false), 180); if (e.key === ' ' && Sc.buf.length > 1) e.preventDefault(); return; }
  if (e.key === 'Enter' || e.key === 'Tab') {
    if (Sc.buf.length >= 4) { e.preventDefault(); e.stopPropagation(); clearTimeout(Sc.tm); burst(true); return; }
    if (now - Sc.last < 700) { e.preventDefault(); e.stopPropagation(); return; }
    if (e.key === 'Enter' && padOn() && e.target.tagName !== 'BUTTON') { e.preventDefault(); clearTimeout(Sc.tm); burst(false); S.page === 'haccp' ? msSave() : scSave(); }
  } else if (e.key === 'Backspace' && padOn()) { e.preventDefault(); numKey('⌫'); }
}, true);
function burst(enter) {
  const a = Sc.buf, b = Sc.alt; Sc.buf = Sc.alt = ''; if (!a) return;
  if (enter ? a.length >= 4 : a.length >= 8) { Sc.last = Date.now(); scanned(a, b); } else if (padOn()) for (const c of a) if (/[\d,.\-]/.test(c)) numKey(c === '.' ? ',' : c === '-' ? '±' : c);
}
const scReady = async () => { for (let i = 0; i < 40 && !(Lazy.stock?.data && Lazy.plaetze?.data); i++) { need('stock'); need('plaetze'); await new Promise(r => setTimeout(r, 150)); } };
async function scanned(raw, alt = '') {
  const z = /zimmer=([\w-]{2,40})/.exec(raw); if (z && may('rooms')) { Scan.wait = z[1]; openScan(); return; }
  if (document.querySelector('#entryForm form') && S.page === 'scanner') { beep(false); toast('Bitte erst das Formular speichern oder abbrechen.'); return; }
  const cs = [...new Set([codeNorm(raw), codeNorm(alt)])].filter(Boolean);
  if (may('haccp') && cs.some(c => /^98\d{8}$/.test(c))) { if (!Lazy.haccp?.data) { need('haccp'); for (let i = 0; i < 30 && !Lazy.haccp?.data; i++) await new Promise(r => setTimeout(r, 150)); } const p = (Lazy.haccp?.data || []).find(x => cs.includes(ownCode('punkt', x.id))); if (p) { beep(); S.page = 'haccp'; messen(p.id); } else { beep(false); toast('Diesen Kontrollpunkt gibt es nicht mehr.'); } return; }
  if (!may('scanner')) return; if (S.page !== 'scanner') { if (S.page === 'haccp' && Ms.id) return; go('scanner'); } await scReady();
  const pl = scPlaces().find(p => cs.includes(ownCode('platz', p)));
  if (pl) { if (!scLeave()) return; Sc.platz = pl; Sc.item = null; Sc.neu = ''; beep(); render(); return; }
  const i = cs.map(findItem).find(Boolean);
  if (i) { if (Sc.item === i.id) { Sc.val = qty((num(Sc.val) || 0) + 1).replace(/\./g, ''); Sc.preset = false; beep(); render(); return; } if (!scLeave()) return; beep(); scPick(i.id); return; }
  if (!scLeave()) return; beep(false); Sc.item = null; Sc.neu = /^[\x20-\x7e]{4,60}$/.test(raw.trim()) ? raw.trim() : ''; Sc.q = ''; if (!Sc.neu) toast('Dieser Code ist nicht lesbar.'); render();
}
// Beim nächsten Scan wird der vorige Artikel mitgespeichert
function scLeave() { const i = scItem(); if (!i) return true; if (Sc.val === '' || Sc.val === '-') { toast(`${i.name}: nicht gespeichert, weil keine Menge da steht.`); Sc.item = null; return true; } return scSave(true); }
const cntToday = i => i.zuletzt_gezaehlt && Date.now() - new Date(i.zuletzt_gezaehlt) < 12 * 3600e3;
function scPick(id) { const i = scItems().find(x => x.id === id); if (!i) return; Sc.item = id; Sc.mhd = ''; Sc.neu = ''; Sc.q = ''; Sc.dazu = Sc.mode === 'inventur' && cntToday(i) && !!Sc.platz && same(i.lagerplatz || '') !== same(Sc.platz); Sc.val = Sc.mode === 'inventur' ? '' : Sc.mode === 'bestellen' ? qty(i.bestellmenge ?? Math.max(i.mindest * 2 - i.bestand, 1)).replace(/\./g, '') : '1'; Sc.preset = true; render(); document.getElementById('scmain')?.scrollIntoView({ block: 'nearest' }); }
function scMode(m) { if (!scLeave()) return; Sc.mode = m; Sc.item = null; Sc.neu = ''; render(); }
function numKey(k) {
  const o = S.page === 'haccp' ? Ms : Sc; let v = o.preset && k !== '±' && k !== '⌫' ? '' : o.val; o.preset = false;
  if (k === 'C') v = ''; else if (k === '⌫') v = v.slice(0, -1); else if (k === '±') v = S.page !== 'haccp' ? v : v[0] === '-' ? v.slice(1) : '-' + v; else if (k === ',') v = v.includes(',') ? v : (v === '' || v === '-' ? v + '0' : v) + ','; else if (v.replace(/\D/g, '').length < 7) v += k;
  o.val = v; const el = document.getElementById('numval'); if (el) el.textContent = v || '–'; if (S.page === 'haccp') msHint();
}
const numPad = (neg, unit) => `<div class="numval"><b id="numval">${esc((S.page === 'haccp' ? Ms : Sc).val || '–')}</b> ${esc(unit)}</div><div class="pad big">${[1, 2, 3, 4, 5, 6, 7, 8, 9, neg ? '±' : 'C', 0, ','].map(k => `<button type="button" class="btn" onclick="numKey('${k}')" ${k === '±' ? 'aria-label="Plus oder Minus"' : k === 'C' ? 'aria-label="Alles löschen"' : k === ',' ? 'aria-label="Komma"' : ''}>${k}</button>`).join('')}<button type="button" class="btn padwide" onclick="numKey('⌫')">⌫ Löschen</button></div>`;
function scSave(quiet) {
  const i = scItem(), n = num(Sc.val); if (!i) return true;
  if (n === null || n < 0 || (n === 0 && Sc.mode !== 'inventur')) { beep(false); toast('Bitte eine gültige Menge eingeben.'); return false; }
  if (Sc.mode === 'entnahme' && n > i.bestand && navigator.onLine) { beep(false); toast(`Laut Bestand sind nur ${qty(i.bestand)} ${i.einheit} da. Bitte zuerst zählen.`); return false; }
  const add = Sc.mode === 'inventur' && Sc.dazu, menge = Math.round((add ? i.bestand + n : n) * 100) / 100;
  scPush({ art: Sc.mode, item: i.id, name: i.name, einheit: i.einheit, menge, platz: Sc.mode === 'inventur' && !add ? Sc.platz : '' });
  if (Sc.mode === 'eingang' && Sc.mhd) { scPush({ k: 'mhd', name: i.name, row: { item_id: i.id, name: i.name.slice(0, 100), menge: n, einheit: i.einheit.slice(0, 20), mhd: Sc.mhd } }); Sc.mhd = ''; }
  if (Sc.mode === 'inventur') { i.bestand = menge; i.zuletzt_gezaehlt = nowIso(); if (Sc.platz && !add) i.lagerplatz = Sc.platz; } else if (Sc.mode === 'eingang') i.bestand += n; else if (Sc.mode === 'entnahme') i.bestand = Math.max(0, i.bestand - n);
  Sc.item = null; Sc.val = ''; if (!quiet) { beep(); render(); } return true;
}
function scannerPage() {
  const z = need('stock'), pz = need('plaetze'), i = scItem(), m = SCMODE[Sc.mode], d = z.data;
  const log = ScQ.list.filter(j => !j.k && j.art !== 'code' && j.hotel === S.hotelId).slice(0, 12);
  const main = () => {
    if (i) return `<section class="card scmain" id="scmain"><h2>${esc(i.name)}</h2><p class="muted">Bestand ${qty(i.bestand)} ${esc(i.einheit)}${i.mindest > 0 ? ` · mindestens ${qty(i.mindest)}` : ''}${i.lagerplatz ? ' · ' + esc(i.lagerplatz) : ''}${i.lieferant ? ' · ' + esc(i.lieferant) : ''}</p>${Sc.mode === 'inventur' && cntToday(i) ? `<div class="notice amber">Heute schon gezählt: ${qty(i.bestand)} ${esc(i.einheit)}.<div class="btnrow"><button class="btn ${Sc.dazu ? 'primary' : ''}" onclick="Sc.dazu=true;render()">Dazuzählen</button><button class="btn ${Sc.dazu ? '' : 'primary'}" onclick="Sc.dazu=false;render()">Ersetzen</button></div></div>` : ''}<p><b>${m[2]}</b></p>${numPad(false, i.einheit)}${Sc.mode === 'eingang' ? `<div class="field mhdin"><label>Haltbar bis (freiwillig)</label><input type="date" value="${esc(Sc.mhd || '')}" onchange="Sc.mhd=this.value;this.blur()"></div>` : ''}<div class="btnrow scbtns"><button class="btn primary big" onclick="scSave()">${m[1]}</button><button class="btn big" onclick="Sc.item=null;render()">Abbrechen</button></div><p class="muted">Du kannst auch gleich den nächsten Artikel scannen, dann wird dieser gespeichert. Denselben noch einmal scannen zählt eins dazu.</p></section>`;
    if (Sc.neu) return `<section class="card scmain highlight" id="scmain"><h2>Neuer Barcode</h2><p>${esc(Sc.neu)}</p><p class="muted">Zu welchem Artikel gehört er? Das musst du nur einmal machen.</p>${scSearch(x => `scAssign('${esc(x.id)}')`, 'Zuordnen')}<div class="btnrow"><button class="btn primary" onclick="scNew()">Neuen Artikel anlegen</button><button class="btn" onclick="Sc.neu='';render()">Abbrechen</button></div></section>`;
    return `<section class="card scmain" id="scmain"><div class="scready"><span class="scdot"></span><div><h2>Bereit zum Scannen</h2><p class="muted">${Sc.mode === 'inventur' ? 'Zuerst den Lagerplatz scannen, dann die Artikel.' : 'Einfach den Artikel scannen.'} Kein Feld antippen.</p></div></div>${'BarcodeDetector' in window ? `<button class="btn" onclick="camScan()">${Sc.cam ? 'Kamera aus' : 'Mit der Kamera scannen'}</button><video id="camv" class="cam" playsinline muted ${Sc.cam ? '' : 'hidden'}></video>` : ''}${scSearch(x => `scPick('${esc(x.id)}')`, 'Auswählen')}</section>`;
  };
  return head(tr('scanner'), 'Inventur, Bestellung und Ware mit dem Funkscanner', `<div class="btnrow"><button class="btn" onclick="go('etiketten')">Etiketten drucken</button><button class="btn" onclick="Sc.help=!Sc.help;render()">Hilfe</button></div>`) + (Sc.help ? scHelp() : '') + `<div class="sctabs" role="tablist">${Object.entries(SCMODE).map(([k, l]) => `<button class="btn big ${k === Sc.mode ? 'primary' : ''}" role="tab" aria-selected="${k === Sc.mode}" onclick="scMode('${k}')">${l[0]}</button>`).join('')}</div>` + scNote() + `<div id="entryForm"></div>` + lazyBox(z, 'stock', d => {
    const place = Sc.mode === 'inventur' ? `<div class="scplace"><span>Lagerplatz: <b>${esc(Sc.platz || 'noch keiner')}</b></span><select class="mini" aria-label="Lagerplatz wählen" onchange="Sc.platz=this.value;this.blur();render()"><option value="">Kein Platz</option>${scPlaces().map(p => `<option ${p === Sc.platz ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></div>` : '';
    const done = d.items.filter(x => x.zuletzt_gezaehlt && Date.now() - new Date(x.zuletzt_gezaehlt) < 14 * 864e5), open = d.items.filter(x => !done.includes(x)).sort((a, b) => (Sc.platz ? (same(b.lagerplatz || '') === same(Sc.platz)) - (same(a.lagerplatz || '') === same(Sc.platz)) : 0) || a.name.localeCompare(b.name));
    const draft = d.orders.filter(o => o.status === 'entwurf');
    return (d.items.length ? '' : `<div class="notice amber">Noch sind keine Artikel angelegt. Scanne einfach den ersten, dann legst du ihn an. ${canDelete() ? `Oder lies eine Liste ein: <button class="linkbtn" onclick="Imp.kind='lager';Imp.rows=Imp.res=null;go('import')">Liste einlesen</button>` : ''}</div>`) + place + `<div class="grid"><div class="s7">${main()}</div><div class="s5"><section class="card"><h2>Zuletzt gebucht</h2>${log.map(j => `<div class="row"><div><b>${esc(j.name)}</b><small>${SCMODE[j.art]?.[0] || ''}: ${qty(j.menge)} ${esc(j.einheit || '')}${j.res?.lieferant ? ' · ' + esc(j.res.lieferant) + (j.res.komplett ? ', Lieferung vollständig' : '') : ''}${j.who ? ' · ' + esc(j.who.split(' ')[0]) : ''}</small></div><span class="tag ${j.st === 'ok' ? 'green' : j.st === 'fehler' ? 'red' : 'amber'}">${j.st === 'ok' ? 'Gespeichert' : j.st === 'fehler' ? 'Fehler' : 'Wartet'}</span></div>`).join('') || '<div class="empty">Noch nichts gescannt</div>'}</section>
      ${Sc.mode === 'inventur' && d.items.length ? `<section class="card gap"><h2>Gezählt: ${done.length} von ${d.items.length}</h2><div class="bar17"><i style="width:${done.length / d.items.length * 100}%"></i></div>${open.length ? `<details><summary>Noch offen (${open.length})</summary>${open.slice(0, 200).map(x => `<div class="row"><div><b>${esc(x.name)}</b><small>${esc(x.lagerplatz || 'ohne Lagerplatz')}</small></div><button class="btn" onclick="scPick('${esc(x.id)}')">Zählen</button></div>`).join('')}</details>` : '<div class="notice green">Alles ist gezählt.</div>'}<p class="muted">Es zählen die letzten 14 Tage.</p><button class="btn" onclick="go('invliste')">Inventurliste ansehen</button></section>` : ''}${Sc.mode === 'bestellen' ? `<section class="card gap"><h2>Bestellliste</h2>${draft.map(o => `<div class="row"><div><b>${esc(o.lieferanten?.name || 'Ohne Lieferant')}</b><small>${o.positionen.map(p => `${qty(p.menge)} ${esc(p.einheit || '')} ${esc(p.name)}`).join(', ')}</small></div></div>`).join('') || '<div class="empty">Noch leer</div>'}<button class="btn primary" onclick="go('stock')">Prüfen und bestellen</button><p class="muted">Bestellt wird erst, wenn jemand die Liste abschickt.</p></section>` : ''}</div></div>`;
  });
}
function scSearch(act17, label) { const q = Sc.q.toLowerCase(), l = q ? scItems().filter(x => (x.name + ' ' + (x.lagerplatz || '')).toLowerCase().includes(q)).slice(0, 12) : []; return `<input class="search" id="scanq" placeholder="Oder Artikel suchen" value="${esc(Sc.q)}" oninput="Sc.q=this.value;scList()" onkeydown="scQKey(event)" autocomplete="off"><div id="scres" data-l="${label}">${l.map(x => scRow(x, act17(x), label)).join('')}</div>`; }
const scRow = (x, a, label) => `<div class="row"><div><b>${esc(x.name)}</b><small>${qty(x.bestand)} ${esc(x.einheit)}${x.barcode ? '' : ' · noch ohne Barcode'}</small></div><button class="btn" onclick="${a}">${label}</button></div>`;
function scList() { const el = document.getElementById('scres'); if (!el) return; const q = Sc.q.toLowerCase().trim(); el.innerHTML = q ? scItems().filter(x => (x.name + ' ' + (x.lagerplatz || '')).toLowerCase().includes(q)).slice(0, 12).map(x => scRow(x, `${Sc.neu ? 'scAssign' : 'scPick'}('${esc(x.id)}')`, el.dataset.l)).join('') || '<div class="empty">Nichts gefunden</div>' : ''; }
function scQKey(e) { if (e.key !== 'Enter') return; e.preventDefault(); const v = e.target.value.trim(); if (/^\d{6,}$/.test(v)) { e.target.blur(); Sc.q = ''; scanned(v); } }
function scAssign(id) { const i = scItems().find(x => x.id === id), code = Sc.neu; if (!i || !code) return; if (i.barcode && codeNorm(i.barcode) !== codeNorm(code) && !confirm(`„${i.name}“ hat schon einen anderen Barcode. Ersetzen?`)) return; scPush({ art: 'code', item: id, name: i.name, menge: null, code }); i.barcode = code; scPick(id); }
const UNITS = ['Stück', 'Flasche', 'Kiste', 'Karton', 'Packung', 'kg', 'g', 'Liter', 'Dose', 'Glas', 'Beutel', 'Fass', 'Rolle'];
async function scNew() {
  if (!Lazy.lieferanten?.data) { need('lieferanten'); for (let i = 0; i < 20 && Lazy.lieferanten?.data === undefined && !Lazy.lieferanten?.error; i++) await new Promise(r => setTimeout(r, 120)); }
  openForm(`<input type="hidden" name="code" value="${esc(Sc.neu)}">` + fld('Artikel', '<input name="name" required maxlength="100" placeholder="z. B. Apfelsaft 1 l">') + fld('Einheit, in der gezählt wird', `<select name="unit">${UNITS.map(u => `<option>${u}</option>`).join('')}</select>`) + fld('Wie viel ist jetzt da?', '<input name="stock" inputmode="decimal" required>') + fld('Mindestbestand (darunter kommt er auf die Bestellliste)', '<input name="min" inputmode="decimal" value="0">') + fld('Einkaufspreis je Einheit', '<input name="price" inputmode="decimal">') + fld('Lieferant', `<select name="lief"><option value="">Noch offen</option>${(Lazy.lieferanten?.data || []).map(l => `<option value="${esc(l.id)}">${esc(l.name)}</option>`).join('')}</select>`) + fld('Bereich', '<select name="cat"><option value="sonstiges">Küche / Sonstiges</option><option value="minibar">Minibar</option><option value="reinigung">Reinigung</option></select>'), 'scNewSave(event)');
}
async function scNewSave(e) {
  const f = formVals(e), done = busyForm(e); const n = num(f.stock); if (n === null || n < 0 || num(f.min) < 0 || num(f.price) < 0) { toast('Bitte Bestand, Mindestbestand und Preis prüfen.'); return done(); }
  const r = await act((c, H) => c.from('inventory_items').insert({ hotel_id: H, name: f.name, unit: f.unit, category: f.cat, current_stock: n, min_stock: num(f.min) ?? 0, einkaufspreis: num(f.price), lieferant_id: f.lief || null, barcode: f.code || null, lagerplatz: Sc.platz || null }).select('id'), 'Artikel angelegt'); if (!r) return done();
  Sc.neu = ''; await refresh('stock'); if (!r[0]?.id) return; if (Sc.mode !== 'inventur') return scPick(r[0].id); Sc.item = r[0].id; Sc.val = qty(n).replace(/\./g, ''); Sc.dazu = false; if (scItem()) scSave();
}
const scHelp = () => `<section class="card gapb"><h2>So richtest du den Funkscanner ein</h2><ol class="steps17"><li>Am Tablet Bluetooth einschalten und den Scanner koppeln. Er muss auf „Tastatur“ oder „HID“ stehen, das steht in seiner Anleitung.</li><li>Diese Seite öffnen und einen Artikel scannen. Es piept, und der Artikel erscheint.</li><li>Lagerplätze und Artikel ohne Barcode bekommen eigene Etiketten: „Etiketten drucken“.</li></ol><p class="muted">Solange der Scanner verbunden ist, blenden viele Tablets die Bildschirmtastatur aus. Mengen und Temperaturen gibst du deshalb über das Zahlenfeld ein. Brauchst du die Tastatur für einen Namen: bei Android in den Einstellungen „Bildschirmtastatur anzeigen“ einschalten, am iPad den Scanner kurz ausschalten.</p></section>`;
async function camScan() {
  if (Sc.cam) { Sc.cam.getTracks().forEach(t => t.stop()); Sc.cam = null; render(); return; }
  try {
    Sc.cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); render(); const det = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'itf', 'qr_code'] }), s = Sc.cam; let lastCode = '', lastAt = 0;
    const loop = async () => { if (Sc.cam !== s) return; const v = document.getElementById('camv'); if (S.page !== 'scanner') { s.getTracks().forEach(t => t.stop()); Sc.cam = null; return; } if (v) { if (v.srcObject !== s) { v.srcObject = s; v.play().catch(() => {}); } try { const r = v.readyState > 1 ? await det.detect(v) : []; if (r[0] && (r[0].rawValue !== lastCode || Date.now() - lastAt > 2500)) { lastCode = r[0].rawValue; lastAt = Date.now(); scanned(lastCode); } } catch {} } setTimeout(loop, 200); }; loop();
  } catch { Sc.cam = null; toast('Die Kamera ist nicht freigegeben.'); render(); }
}

// ---- Inventurliste
LOAD.invliste = async (c, H) => must(await c.from('inventory_items').select('id, einkaufspreis').eq('hotel_id', H).limit(5000));
function invlistePage() {
  const z = fresh('stock'), own = canDelete(), pz = own ? need('invliste') : null, pr = id => pz?.data?.find(x => x.id === id)?.einkaufspreis;
  return head('Inventurliste', `${esc(S.property)}, ${new Date().toLocaleDateString('de-DE')}`, `<div class="btnrow noprint"><button class="btn primary" onclick="window.print()">${tr('print')}</button><button class="btn" onclick="go('scanner')">Zurück</button></div>`) + `<section class="card">${lazyBox(z, 'stock', d => {
    let sum = 0, miss = 0; const l = [...d.items].sort((a, b) => (a.lagerplatz || '~').localeCompare(b.lagerplatz || '~', 'de', { numeric: true }) || a.name.localeCompare(b.name));
    const rows = l.map(i => { const p = pr(i.id), w = p == null ? null : p * i.bestand; if (w == null) miss++; else sum += w; return `<tr><td>${esc(i.lagerplatz || '')}</td><td>${esc(i.name)}</td><td class="r">${qty(i.bestand)} ${esc(i.einheit)}</td>${own ? `<td class="r">${p == null ? 'fehlt' : eur(p)}</td><td class="r">${w == null ? '' : eur(w)}</td>` : ''}<td>${i.zuletzt_gezaehlt ? new Date(i.zuletzt_gezaehlt).toLocaleDateString('de-DE') : 'noch nie'}</td></tr>`; }).join('');
    return `<div class="scroll"><table class="paper"><thead><tr><th>Lagerplatz</th><th>Artikel</th><th>Bestand</th>${own ? '<th>Einkaufspreis</th><th>Wert</th>' : ''}<th>Gezählt am</th></tr></thead><tbody>${rows}</tbody>${own ? `<tfoot><tr><th colspan="4">Warenwert${miss ? ` (bei ${miss} Artikeln fehlt der Preis)` : ''}</th><th class="r">${eur(sum)}</th><th></th></tr></tfoot>` : ''}</table></div><p class="signline">Gezählt von: ______________________ &nbsp; Datum: ______________ &nbsp; Unterschrift: ______________________</p>`; })}</section>`;
}

// ---- Etiketten
const C128 = '212222222122222221121223121322131222122213122312132212221213221312231212112232122132122231113222123122123221223211221132221231213212223112312131311222321122321221312212322112322211212123212321232121111323131123131321112313132113132311211313231113231311112133112331132131113123113321133121313121211331231131213113213311213131311123311321331121312113312311332111314111221411431111111224111422121124121421141122141221112214112412122114122411142112142211241211221114413111241112134111111242121142121241114212124112124211411212421112421211212141214121412121111143111341131141114113114311411113411311113141114131311141411131211412211214211232'.match(/.{6}/g);
function bar128(num10) { const v = num10.match(/\d\d/g).map(Number), sum = v.reduce((a, x, i) => a + x * (i + 1), 105) % 103, seq = [105, ...v, sum].map(x => C128[x]).join('') + '2331112'; let x = 10, out = ''; [...seq].forEach((w, i) => { if (!(i % 2)) out += `<rect x="${x}" y="0" width="${w}" height="46"/>`; x += +w; }); return `<svg viewBox="0 0 ${x + 10} 46" preserveAspectRatio="none" role="img" aria-label="Barcode ${num10}">${out}</svg>`; }
const Et = { off: {} };
function etikettenPage() {
  const z = need('stock'), pz = need('plaetze'), hz = may('haccp') ? need('haccp') : null, wait = [z, pz, hz].some(x => x && x.data === undefined && !x.error);
  const own = scItems().filter(i => !i.barcode && !i.lagercode), sets = [['platz', 'Lagerplätze', scPlaces().map(p => [ownCode('platz', p), p])], ['punkt', 'Temperaturen', (hz?.data || []).map(p => [ownCode('punkt', p.id), p.name])], ['artikel', 'Artikel ohne Barcode', own.map(i => [ownCode('artikel', i.id), i.name])]];
  return head('Etiketten drucken', 'Für Regale, Kühlgeräte und Artikel ohne Barcode', `<div class="btnrow noprint"><button class="btn primary" onclick="window.print()">${tr('print')}</button><button class="btn" onclick="go('scanner')">Zurück</button></div>`) + `<div class="noprint"><section class="card gapb"><h2>Was drucken?</h2>${wait ? '<div class="empty">Wird geladen …</div>' : ''}${sets.map(([k, l, a]) => `<label class="check"><input type="checkbox" ${Et.off[k] ? '' : 'checked'} onchange="Et.off['${k}']=!this.checked;render()"> ${l} (${a.length})</label>`).join('')}<h3>Lagerplätze anlegen</h3><form class="btnrow" onsubmit="addPlaces(event)"><input name="p" required maxlength="400" placeholder="z. B. Keller Regal 1, Kühlhaus, Getränkelager" style="flex:1;min-width:220px"><button class="btn primary">Anlegen</button></form><p class="muted">Mehrere mit Komma trennen. Beim Drucken auf „100 %“ stellen, nicht verkleinern.</p></section></div><div class="labels">${sets.filter(s => !Et.off[s[0]]).flatMap(s => s[2].map(([c, n]) => `<div class="label17"><b>${esc(n)}</b>${bar128(c)}<small>${c}</small></div>`)).join('') || '<div class="empty noprint">Noch keine Etiketten. Lege zuerst Lagerplätze an.</div>'}</div>`;
}
async function addPlaces(e) { const f = formVals(e), have = new Set(scPlaces().map(same)), l = uniq17(f.p.split(/[,;\n]/).map(x => x.trim().slice(0, 60))).filter(n => !have.has(same(n))), done = busyForm(e); if (!l.length) { toast('Diese Plätze gibt es schon.'); return done(); } if (!await act((c, H) => c.from('lagerplaetze').insert(l.map(code => ({ hotel_id: H, code }))).select('id'), cnt(l.length, 'Lagerplatz angelegt', 'Lagerplätze angelegt'), 'plaetze')) done(); }

// ---------- v17: Temperaturen als Rundgang
const Ms = { id: null, val: '', preset: false, mass: '', okay: null };
const msP = () => (Lazy.haccp?.data || []).find(p => p.id === Ms.id);
const initials = n => String(n || '').split(/\s+/).filter(Boolean).map(x => x[0]).join('').slice(0, 4).toUpperCase();
const sollText = p => `${p.min != null ? 'mindestens ' + qty(p.min) : ''}${p.min != null && p.max != null ? ', ' : ''}${p.max != null ? 'höchstens ' + qty(p.max) : ''} ${p.einheit || '°C'}`;
const myKz = () => Person.now ? initials(Person.now.name) : geraet().kz || initials(Cloud.profile?.full_name?.includes('@') ? '' : Cloud.profile?.full_name);
function messen(id) { const p = (Lazy.haccp?.data || []).find(x => x.id === id); if (!p) return; Object.assign(Ms, { id, val: p.art === 'temperatur' && p.max != null && p.max < 0 ? '-' : '', preset: false, mass: '', okay: null }); render(); scrollTo(0, 0); }
const msBad = () => { const p = msP(); if (!p) return false; if (p.art !== 'temperatur') return Ms.okay === false; const w = num(Ms.val); return w !== null && ((p.min != null && w < p.min) || (p.max != null && w > p.max)); };
const MASS = ['Tür geschlossen, wird nachgemessen', 'Ware umgelagert', 'Ware entsorgt', 'Gerät gemeldet', 'Nachgekocht, wieder heiß genug'];
const msHintHtml = () => msBad() ? `<div class="notice red"><b>Das weicht ab.</b> Was hast du gemacht?<div class="btnrow">${MASS.map((m, i) => `<button type="button" class="btn ${Ms.mass === m ? 'primary' : ''}" onclick="Ms.mass=MASS[${i}];msHint()">${m}</button>`).join('')}</div><input id="msmass" maxlength="500" placeholder="Oder selbst schreiben" value="${esc(MASS.includes(Ms.mass) ? '' : Ms.mass)}" oninput="Ms.mass=this.value"></div>` : '';
function msHint() { const el = document.getElementById('mshint'); if (el) el.innerHTML = msHintHtml(); }
function msSave() {
  const p = msP(), t = p?.art === 'temperatur', w = t ? num(Ms.val) : null, k = (document.getElementById('mskz')?.value || myKz()).trim().toUpperCase().slice(0, 6); if (!p) return;
  if (t ? w === null || w < -60 || w > 250 : Ms.okay === null) { beep(false); toast(t ? 'Bitte die Temperatur eingeben.' : 'Bitte auswählen, ob alles in Ordnung ist.'); return; }
  if (!k) { toast('Bitte dein Kürzel eintragen.'); document.getElementById('mskz')?.focus(); return; } const bad = msBad(), mass = Ms.mass.trim(); if (bad && !mass) { beep(false); toast('Bitte antippen, was du gemacht hast.'); return; }
  if (!Person.now) setGeraet({ kz: k }); scPush({ k: 'temp', name: p.name, row: { punkt_id: p.id, wert: w, ok: !bad, massnahme: bad ? mass : null, kuerzel: k, erfasst_von: Cloud.user.id } });
  p.erledigt++; p.offen = p.erledigt < p.soll; p.letzter = nowIso(); if (bad) { newTask({ title: `Nachmessen: ${p.name}`, desc: `Gemessen ${t ? qty(w) + ' ' + (p.einheit || '°C') : 'nicht in Ordnung'}, erlaubt ${t ? sollText(p) : 'in Ordnung'}. ${mass}`, team: S.role === 'staff' && !buero() ? S.staffTeam : 'Küche', urgent: true, due: new Date(Date.now() + 3600e3).toISOString() }); addAudit(`Temperatur-Abweichung: ${p.name}`); }
  const next = Lazy.haccp.data.find(x => x.offen && x.id !== p.id && !x.erledigt); beep(!bad); toast(bad ? 'Abweichung gespeichert. In einer Stunde bitte nachmessen, die Aufgabe steht in der Liste.' : `${p.name}: gespeichert`); Ms.id = null; if (next) messen(next.id); else render();
}
function haccpPage() {
  const z = need('haccp'), p = msP(), left = (z.data || []).filter(x => x.offen).length;
  const card = p ? `<section class="card scmain"><h2>${esc(p.name)}</h2><p class="muted">${p.art === 'temperatur' ? 'Erlaubt: ' + esc(sollText(p)) : 'Kontrolle'}${p.hinweis ? ' · ' + esc(p.hinweis) : ''}</p>${p.art === 'temperatur' ? numPad(true, p.einheit || '°C') : `<div class="btnrow scbtns"><button class="btn big ${Ms.okay === true ? 'primary' : ''}" onclick="Ms.okay=true;Ms.mass='';render()">In Ordnung</button><button class="btn big ${Ms.okay === false ? 'danger' : ''}" onclick="Ms.okay=false;render()">Nicht in Ordnung</button></div>`}<div id="mshint">${msHintHtml()}</div>${Person.now ? '' : fld('Dein Kürzel', `<input id="mskz" maxlength="6" value="${esc(myKz())}" autocapitalize="characters">`)}<div class="btnrow scbtns"><button class="btn primary big" onclick="msSave()">Speichern</button><button class="btn big" onclick="Ms.id=null;render()">Abbrechen</button></div></section>` : '';
  return head(tr('haccp'), 'Temperaturen und Kontrollen von heute', `<div class="btnrow"><button class="btn" onclick="go('tempblatt')">Monatsblatt</button><button class="btn" onclick="go('etiketten')">Etiketten</button>${canDelete() ? '<button class="btn primary" onclick="showHaccpPoint()">+ Kontrollpunkt</button>' : ''}</div>`) + scNote() + `<div id="entryForm"></div>${card}<section class="card ${p ? 'gap' : ''}">${lazyBox(z, 'haccp', d => (d.length && !p ? `<div class="btnrow gapb">${left ? `<button class="btn primary big" onclick="messen(Lazy.haccp.data.find(x=>x.offen).id)">Rundgang starten (${left} offen)</button>` : '<div class="notice green">Für heute ist alles gemessen.</div>'}</div>` : '') + d.map((x, i) => `<div class="row"><div><b>${esc(x.name)}</b><small>${x.art === 'temperatur' ? esc(sollText(x)) : 'Kontrolle'} · ${{ taeglich: 'täglich', '2x_taeglich': 'zweimal täglich', woechentlich: 'wöchentlich' }[x.intervall]}${x.letzter ? ' · zuletzt ' + fmt(x.letzter) : ''}</small></div><div class="btnrow"><span class="tag ${x.offen ? 'red' : 'green'}">${x.erledigt} von ${x.soll}</span><button class="btn ${x.offen ? 'primary' : ''}" onclick="messen('${esc(x.id)}')">Messen</button>${canDelete() ? `<button class="btn danger" aria-label="${esc(x.name)} entfernen" onclick="dropPoint('${esc(x.id)}')">✕</button>` : ''}</div></div>`).join('') || (canDelete() ? pointIdeas() : '<div class="empty">Noch keine Kontrollpunkte angelegt. Das macht die Leitung.</div>'))}</section><p class="muted">Tipp: Hänge an jedes Kühlgerät ein Etikett. Ein Scan öffnet dann gleich das richtige Gerät.</p>`;
}
const IDEAS = [['Kühlhaus', null, 7], ['Kühlschrank Geflügel und Hackfleisch', null, 4], ['Kühlung Fisch', null, 2], ['Tiefkühler', null, -18], ['Warmhaltung Speisen', 65, null], ['Kühlung Frühstücksbuffet', null, 7]];
const pointIdeas = () => `<h2>Womit fangen wir an?</h2><p class="muted">Übliche Punkte und Grenzwerte als Vorschlag. Vergleiche sie bitte mit eurem HACCP-Konzept. Danach kannst du sie ändern oder ergänzen.</p><form onsubmit="addIdeas(event)">${IDEAS.map(([n, a, b], i) => `<label class="check"><input type="checkbox" name="i" value="${i}"> ${n}: ${a != null ? 'mindestens ' + a : 'höchstens ' + qty(b)} °C</label>`).join('')}<button class="btn primary">Ausgewählte anlegen</button></form>`;
async function addIdeas(e) { e.preventDefault(); const l = [...new FormData(e.target).getAll('i')].map(i => IDEAS[i]), done = busyForm(e); if (!l.length) { toast('Bitte mindestens einen Punkt ankreuzen.'); return done(); } if (!await act((c, H) => c.from('haccp_punkte').insert(l.map(([name, a, b], i) => ({ hotel_id: H, name, art: 'temperatur', min_wert: a, max_wert: b, intervall: 'taeglich', sortierung: i + 1 }))).select('id'), 'Kontrollpunkte angelegt', 'haccp')) done(); }
async function dropPoint(id) { const p = Lazy.haccp.data.find(x => x.id === id); if (await loeschOk(`„${p.name}“ nicht mehr messen? Die alten Einträge bleiben im Monatsblatt.`)) { if (Ms.id === id) Ms.id = null; act(c => c.from('haccp_punkte').update({ aktiv: false }).eq('id', id).select('id'), 'Entfernt', 'haccp'); } }
let tempMon = '';
LOAD.tempblatt = async (c, H, m) => { const a = new Date(m + '-01T00:00'), b = new Date(a); b.setMonth(b.getMonth() + 1); return must(await c.from('haccp_eintraege').select('id, punkt_id, wert, ok, massnahme, kuerzel, created_at, haccp_punkte(name, art, min_wert, max_wert, einheit)').eq('hotel_id', H).gte('created_at', a.toISOString()).lt('created_at', b.toISOString()).order('created_at').limit(5000)); };
function tempblattPage() {
  const m = tempMon || ymd().slice(0, 7), key = 'tempblatt|' + m, z = need(key);
  return head('Temperaturen im Monat', `${esc(S.property)} · ${new Date(m + '-15').toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}`, `<div class="btnrow noprint"><input type="month" class="mini" aria-label="Monat" value="${m}" max="${ymd().slice(0, 7)}" onchange="tempMon=this.value;render()"><button class="btn primary" onclick="window.print()">${tr('print')}</button><button class="btn" onclick="go('haccp')">Zurück</button></div>`) + lazyBox(z, key, d => { const g = new Map(); d.forEach(x => g.set(x.punkt_id, [...(g.get(x.punkt_id) || []), x])); return [...g.values()].map(l => { const p = l[0].haccp_punkte || {}; return `<section class="card gapb papersheet"><h2>${esc(p.name || 'Kontrollpunkt')}</h2><p class="muted">${p.art === 'temperatur' ? 'Erlaubt: ' + esc(sollText({ min: p.min_wert, max: p.max_wert, einheit: p.einheit })) : 'Kontrolle'} · ${cnt(l.filter(x => !x.ok).length, 'Abweichung', 'Abweichungen')}</p><div class="scroll"><table class="paper"><thead><tr><th>Datum</th><th>Uhrzeit</th><th>Ergebnis</th><th>Maßnahme</th><th>Kürzel</th></tr></thead><tbody>${l.map(x => { const t = new Date(x.created_at); return `<tr class="${x.ok ? '' : 'badrow'}"><td>${t.toLocaleDateString('de-DE')}</td><td>${t.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</td><td>${x.wert != null ? qty(x.wert) + ' ' + esc(p.einheit || '°C') : x.ok ? 'In Ordnung' : 'Nicht in Ordnung'}${x.ok ? '' : ' (Abweichung)'}</td><td>${esc(x.massnahme || '')}</td><td>${esc(x.kuerzel)}</td></tr>`; }).join('')}</tbody></table></div></section>`; }).join('') || '<section class="card"><div class="empty">In diesem Monat ist noch nichts eingetragen.</div></section>'; });
}

// ---------- v17: Schulungen am Tablet
const Tr = { p: null, t: null, step: 'liste', lang: '', ans: [], ord: [], bad: [], ver: 0, erst: 0, wahl0: [], start: 0, ref: '', tab: 'stand', open: null };
LOAD.schulung = async (c, H) => { const d = must(await c.rpc('hb_schulung_stand', { p_hotel: H })); return { personen: d?.personen || [], stand: d?.stand || [] }; };
LOAD.nachweise = async (c, H) => must(await c.from('hb_schulungen').select('id, person, titel, zeit, gueltig_bis, gegen_at').eq('hotel_id', H).order('zeit', { ascending: false }).limit(500));
LOAD.nachweis = async (c, H, id) => must(await c.from('hb_schulungen').select('*').eq('id', id).eq('hotel_id', H).single());
const TRTEAM = { Rezeption: ['Rezeption'], Housekeeping: ['Housekeeping'], Wartung: ['Technik'], 'Frühstück': ['Küche', 'Service'], Service: ['Service'], 'Küche': ['Küche'] };
function trData() { if (window.SCHULUNG) return window.SCHULUNG; if (!trData.on) { trData.on = true; const s = document.createElement('script'); s.src = 'schulung.js'; s.onload = safeRender; s.onerror = () => { trData.on = false; s.remove(); toast('Die Schulungen konnten nicht geladen werden.'); }; document.head.append(s); } return null; }
const trTh = id => window.SCHULUNG.TH.find(t => t.id === id), trLang = () => Tr.lang || (window.SCHULUNG.SPR[S.lang] ? S.lang : 'de'), trU = k => (window.SCHULUNG.UI[trLang()] || window.SCHULUNG.UI.de)[k], trX = (t, l = trLang()) => t.x[l] || t.x.de;
const trFor = id => { const g = TRTEAM[teamOf(id)]; return window.SCHULUNG.TH.filter(t => !t.fuer?.length || !g || t.fuer.some(f => g.includes(f))); };
const trStand = (e, t) => { const x = (Lazy.schulung?.data?.stand || []).find(s => s.e === e && s.t === t); if (!x) return { c: 'red', text: 'offen' }; const c = x.bis < ymd() ? 'red' : x.bis <= plusDays(ymd(), 30) ? 'amber' : 'green'; return { c, x, text: c === 'red' ? 'abgelaufen' : 'bis ' + longDate(x.bis) }; };
function trGo(step, x = {}) { formTouched = ['test', 'sign'].includes(step); try { speechSynthesis.cancel(); } catch {} Object.assign(Tr, { step }, x); render(); scrollTo(0, 0); }
function trStart(id) { const t = trTh(id), mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }; trGo('lernen', { t: id, ans: t.x.de[2].map(() => 0), ord: t.x.de[2].map(() => mix([1, 2, 3])), bad: [], ver: 0, erst: 0, wahl0: [], start: Date.now(), ref: newRef() }); }
function schulungPage() {
  const D = trData(), z = need('schulung'); if (!D || z.data === undefined) return head(tr('schulung')) + (z.error ? lazyBox(z, 'schulung', () => '') : '<div class="empty">Wird geladen …</div>');
  if (isShared()) { if (Person.now && Tr.p !== Person.now.id) Object.assign(Tr, { p: Person.now.id, step: 'liste', t: null, lang: '' }); }
  const ps = z.data.personen, me = ps.find(p => p.id === Tr.p), l = trLang(), dir = l === 'ar' ? 'rtl' : 'ltr';
  if (!me && canDelete()) return trBoss(D, z.data);
  if (!me) return head(tr('schulung'), trU('name')) + `<section class="card"><div class="tiles big">${ps.map(p => `<button class="tile" onclick="Tr.p='${esc(p.id)}';trGo('liste')">${esc(p.name)}</button>`).join('') || '<div class="empty">Du bist noch nicht als Mitarbeiter angelegt. Das macht die Leitung unter „Mitarbeiter“.</div>'}</div></section>`;
  const langs = `<select class="mini" aria-label="Sprache / Language" onchange="Tr.lang=this.value;render()">${Object.entries(D.SPR).map(([k, n]) => `<option value="${k}" ${k === l ? 'selected' : ''}>${n}</option>`).join('')}</select>`, back = isShared() ? '' : `<button class="btn" onclick="Tr.p=null;trGo('liste')">${trU('fertig')}</button>`;
  const t = Tr.t && trTh(Tr.t), x = t && trX(t), wrap = (sub, h) => head(esc(t && Tr.step !== 'liste' ? x[0] : trU('wahl')), sub, `<div class="btnrow">${langs}${Tr.step === 'liste' ? back : ''}</div>`) + `<div class="trbox" lang="${l}" dir="${dir}">${h}</div>`;
  if (!t || Tr.step === 'liste') return wrap(esc(me.name), `<section class="card">${trFor(me.id).map(q => ({ q, s: trStand(me.id, q.id) })).sort((a, b) => 'rag'.indexOf(a.s.c[0]) - 'rag'.indexOf(b.s.c[0])).map(({ q, s }) => `<button class="trrow" onclick="trStart('${q.id}')"><span class="em">${q.e[0]}</span><span><b>${esc(trX(q)[0])}</b>${s.x ? `<small>${trU('bis')} ${longDate(s.x.bis)}</small>` : ''}</span><span class="tag ${s.c}">${s.c === 'green' ? '✓ ' + trU('ok') : trU('offen')}</span></button>`).join('')}</section>`);
  const btns = (...b) => `<div class="btnrow scbtns">${b.join('')}</div>`;
  if (Tr.step === 'lernen') { const v = [...(t.v['*'] || []), ...(t.v[l] || t.v.en || [])], p = t.p?.[l] || t.p?.['*'], haus = S.setup.schulHaus?.[t.id]; return wrap(esc(me.name), `<section class="card">${t.id === 'ifsg' ? '<div class="notice amber" lang="de" dir="ltr">Das hier ist die Folgebelehrung. Die allererste Belehrung macht das Gesundheitsamt, und zwar vor dem ersten Arbeitstag.</div>' : ''}${v.length || p ? `<div class="btnrow">${v.map((o, i) => `<a class="btn" target="_blank" rel="noopener" href="${esc(o.u)}">▶ ${trU('video')}${v.length > 1 ? ' ' + (i + 1) : ''}</a>`).join('')}${p ? `<a class="btn" target="_blank" rel="noopener" href="${esc(p)}">📄 ${trU('merk')}</a>` : ''}</div>` : ''}<h2>${trU('regeln')}</h2><ol class="trrules">${x[1].map((r, i) => `<li><span class="em">${t.e[i] || i + 1}</span><span>${esc(r)}</span></li>`).join('')}</ol>${haus ? `<h2>${trU('haus')}</h2><p class="notice" lang="de" dir="auto">${esc(haus)}</p>` : ''}${btns(`<button class="btn big" onclick="trGo('liste')">${trU('zur')}</button>`, 'speechSynthesis' in window ? `<button class="btn big" onclick="trSay()">🔊 ${trU('vor')}</button>` : '', `<button class="btn big primary" onclick="trGo('test')">${trU('test')}</button>`)}</section>`); }
  if (Tr.step === 'test') return wrap(esc(me.name), `<section class="card">${x[2].map((q, i) => `<fieldset class="trq ${Tr.bad.includes(i) ? 'x' : Tr.ver && Tr.ans[i] === 1 ? 'g' : ''}"><legend>${i + 1}. ${esc(q[0])}</legend>${Tr.ord[i].map(k => `<label><input type="radio" name="q${i}" ${Tr.ans[i] === k ? 'checked' : ''} ${Tr.ver && Tr.ans[i] === 1 && !Tr.bad.includes(i) ? 'disabled' : ''} onchange="Tr.ans[${i}]=${k}"><span>${esc(q[k])}</span></label>`).join('')}${Tr.bad.includes(i) ? `<p class="hint">${esc(x[1][t.i[i]] || '')}</p>` : ''}</fieldset>`).join('')}<div id="trmsg" role="status">${Tr.bad.length ? `<div class="notice red">${trU('falsch')}</div>` : ''}</div>${btns(`<button class="btn big" onclick="trGo('lernen')">${trU('zur')}</button>`, `<button class="btn big primary" onclick="trCheck()">${trU('pr')}</button>`)}</section>`);
  if (Tr.step === 'sign') { setTimeout(() => padInit('trpad', trSignOk), 0); return wrap(esc(me.name), `<section class="card"><div class="notice green">✓ ${trU('gut')}</div><p class="trbig">${trU('frag')}</p><label class="check trbig"><input type="checkbox" id="trok" onchange="trSignOk()"> <span>${trU('best')}</span></label><h2>${trU('unt')}</h2><canvas id="trpad" class="signpad" aria-label="${trU('unt')}"></canvas>${btns(`<button class="btn big" onclick="padInit('trpad',trSignOk)">${trU('weg')}</button>`, `<button class="btn big primary" id="trsend" disabled onclick="trSend()">${trU('ab')}</button>`)}<div id="trmsg" role="status"></div></section>`); }
  return wrap(esc(me.name), `<section class="card"><div class="notice green trbig">✓ ${trU('danke')}</div>${btns(`<button class="btn big primary" onclick="trGo('liste')">${trU('wahl')}</button>`, isShared() ? `<button class="btn big" onclick="trGo('liste');lockNow()">${trU('fertig')}</button>` : `<button class="btn big" onclick="Tr.p=null;trGo('liste')">${trU('fertig')}</button>`)}</section>`);
}
function trSay() { const t = trTh(Tr.t), x = trX(t); try { speechSynthesis.cancel(); const s = new SpeechSynthesisUtterance(x[0] + '. ' + x[1].join(' ')); s.lang = trLang(); s.rate = .92; const v = speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(trLang())); if (v) s.voice = v; else if (speechSynthesis.getVoices().length) { toast('Für diese Sprache hat das Gerät keine Stimme.'); return; } speechSynthesis.speak(s); } catch {} }
function trCheck() { const n = Tr.ans; if (n.includes(0)) { document.getElementById('trmsg').innerHTML = `<div class="notice red">${trU('alle')}</div>`; return; } Tr.ver++; if (Tr.ver === 1) { Tr.erst = n.filter(k => k === 1).length; Tr.wahl0 = [...n]; } Tr.bad = n.map((k, i) => k === 1 ? -1 : i).filter(i => i >= 0); if (Tr.bad.length) { Tr.bad.forEach(i => { Tr.ans[i] = 0; }); render(); document.querySelector('.trq.x')?.scrollIntoView({ block: 'center' }); } else trGo('sign'); }
// Unterschriftenfeld
function padInit(id, cb) {
  const c = document.getElementById(id); if (!c) return; const r = c.getBoundingClientRect(), k = c.getContext('2d'); c.width = r.width * 2; c.height = r.height * 2; k.scale(2, 2); k.lineWidth = 2.6; k.lineCap = k.lineJoin = 'round'; k.strokeStyle = '#10243a'; c.weg = 0; let l = null;
  const o = e => { const q = c.getBoundingClientRect(); return [e.clientX - q.left, e.clientY - q.top]; };
  c.onpointerdown = e => { e.preventDefault(); try { c.setPointerCapture(e.pointerId); } catch {} l = o(e); formTouched = true; }; c.onpointermove = e => { if (!l) return; const p = o(e); k.beginPath(); k.moveTo(...l); k.lineTo(...p); k.stroke(); c.weg += Math.hypot(p[0] - l[0], p[1] - l[1]); l = p; cb(); }; c.onpointerup = c.onpointercancel = () => { l = null; }; cb();
}
const padOk = id => (document.getElementById(id)?.weg || 0) > 60;
function padPng(id) { const c = document.getElementById(id), z = document.createElement('canvas'); z.width = 600; z.height = Math.round(600 * c.height / c.width); z.getContext('2d').drawImage(c, 0, 0, z.width, z.height); return z.toDataURL('image/png'); }
function trSignOk() { const b = document.getElementById('trsend'); if (b) b.disabled = !(document.getElementById('trok')?.checked && padOk('trpad')); }
async function trSend() {
  const t = trTh(Tr.t), de = t.x.de, D = window.SCHULUNG, l = trLang(), b = document.getElementById('trsend'), v = [...(t.v['*'] || []), ...(t.v[l] || t.v.en || [])]; b.disabled = true;
  const prot = { grundlage: t.g, spracheName: D.SPR[l], regeln: de[1], haus: S.setup.schulHaus?.[t.id] || '', fragen: de[2].map((q, i) => ({ f: q[0], r: q[1], erst: q[Tr.wahl0[i]] })), erst: Tr.erst, von: de[2].length, versuche: Tr.ver, minuten: Math.max(1, Math.round((Date.now() - Tr.start) / 6e4)), bestaetigung: D.UI.de.best, bestSprache: trU('best'), videos: v.map(o => o.u) };
  let r; try { r = await Promise.race([sbClient().rpc('hb_schulung_speichern', { p_hotel: S.hotelId, p_ref: Tr.ref, p_employee: Tr.p, p_thema: t.id, p_titel: de[0], p_sprache: l, p_monate: t.m || 12, p_protokoll: prot, p_unterschrift: padPng('trpad') }), new Promise((_, n) => setTimeout(() => n(Error('timeout')), 15000))]); } catch (e) { r = { error: e }; }
  if (r.error) { console.warn(r.error); b.disabled = false; document.getElementById('trmsg').innerHTML = `<div class="notice red">${trU('fehl')}</div>`; return; }
  addAudit(`Schulung abgeschlossen: ${de[0]}`); refresh('schulung'); delete Lazy.nachweise; trGo('fertig');
}
// ---- Leitung
function trBoss(D, d) {
  const nz = need('nachweise'), T = D.TH, wait = (nz.data || []).filter(n => !n.gegen_at), all = d.personen.flatMap(p => trFor(p.id).map(t => trStand(p.id, t.id).c));
  return head(tr('schulung'), 'Wer hat was gemacht, und was ist fällig?', `<div class="btnrow noprint"><button class="btn" onclick="showHaus()">Regeln für unser Haus</button><button class="btn" onclick="window.print()">${tr('print')}</button></div>`) + `<div id="entryForm"></div>` + (d.personen.length ? `<div class="kpis"><div class="kpi"><small>Offen oder abgelaufen</small><b>${all.filter(c => c === 'red').length}</b></div><div class="kpi"><small>Laufen in 30 Tagen ab</small><b>${all.filter(c => c === 'amber').length}</b></div><div class="kpi"><small>Erledigt</small><b>${all.filter(c => c === 'green').length}</b></div></div>` : '') + (wait.length ? `<section class="card highlight gapb noprint"><h2>${wait.length === 1 ? 'Ein Nachweis wartet' : wait.length + ' Nachweise warten'} auf deine Unterschrift</h2><p>${esc(wait.slice(0, 8).map(n => `${n.person}: ${n.titel}`).join(', '))}${wait.length > 8 ? ' …' : ''}</p><button class="btn primary" onclick="showGegen()">Alle gegenzeichnen</button></section>` : '') +
    `<section class="card"><h2>Übersicht</h2>${d.personen.length ? `<div class="scroll"><table class="roster trt"><thead><tr><th>Name</th>${T.map(t => `<th>${esc(t.x.de[0])}</th>`).join('')}<th class="noprint"></th></tr></thead><tbody>${d.personen.map(p => { const f = trFor(p.id); return `<tr><th>${esc(p.name)}<small>${esc(teamOf(p.id) || 'noch kein Team')}</small></th>${T.map(t => { if (!f.includes(t)) return '<td class="muted">–</td>'; const s = trStand(p.id, t.id); return `<td><span class="tag ${s.c}">${s.text}</span></td>`; }).join('')}<td class="noprint"><button class="btn" onclick="Tr.p='${esc(p.id)}';trGo('liste')">Starten</button></td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty">Zuerst Mitarbeiter anlegen. <button class="linkbtn" onclick="go('team')">Mitarbeiter</button></div>`}<p class="muted">Am gemeinsamen Tablet meldet sich jeder mit seiner PIN an und sieht nur seine eigenen Schulungen. Du oder ein Vorgesetzter muss dabei für Fragen da sein.</p></section>
    <section class="card gap noprint"><h2>Nachweise</h2>${lazyBox(nz, 'nachweise', l => l.map(n => `<div class="row"><div><b>${esc(n.person)}: ${esc(n.titel)}</b><small>${fmt(n.zeit)} · gültig bis ${longDate(n.gueltig_bis)}</small></div><div class="btnrow"><span class="tag ${n.gegen_at ? 'green' : 'amber'}">${n.gegen_at ? 'Gegengezeichnet' : 'Wartet'}</span><button class="btn" onclick="Tr.open='${esc(n.id)}';go('nachweis')">Ansehen</button></div></div>`).join('') || '<div class="empty">Noch keine Nachweise</div>')}</section>`;
}
function showHaus() { openForm(fld('Thema', `<select name="t" onchange="this.form.x.value=S.setup.schulHaus?.[this.value]||''">${window.SCHULUNG.TH.map(t => `<option value="${t.id}">${esc(t.x.de[0])}</option>`).join('')}</select>`) + fld('Was gilt bei uns im Haus? Zum Beispiel Sammelplatz, Feuerlöscher, Ansprechpartner', `<textarea name="x" rows="4" maxlength="1500">${esc(S.setup.schulHaus?.[window.SCHULUNG.TH[0].id] || '')}</textarea>`, 'wide'), 'saveHaus(event)'); }
function saveHaus(e) { const f = formVals(e); S.setup.schulHaus = { ...(S.setup.schulHaus || {}), [f.t]: f.x }; persist('settings'); addAudit('Hausregeln für Schulungen geändert'); formTouched = false; toast(tr('saved_')); render(); }
function showGegen() { openForm(fld('Dein Name', `<input name="name" required maxlength="80" value="${esc(S.setup.schulLeiter || '')}">`) + fld('Unterschrift. Damit bestätigst du, dass Fragen gestellt werden konnten und alles verstanden wurde.', '<canvas id="ggpad" class="signpad"></canvas>', 'wide'), 'saveGegen(event)'); padInit('ggpad', () => {}); }
async function saveGegen(e) { const f = formVals(e), done = busyForm(e), ids = (Lazy.nachweise.data || []).filter(n => !n.gegen_at).map(n => n.id); if (!padOk('ggpad')) { toast('Bitte unterschreiben.'); return done(); } const png = padPng('ggpad'); if (S.setup.schulLeiter !== f.name) { S.setup.schulLeiter = f.name; persist('settings'); } if (await act((c, H) => c.rpc('hb_schulung_gegen', { p_hotel: H, p_ids: ids, p_name: f.name, p_unterschrift: png }), 'Gegengezeichnet', 'nachweise', 'schulung')) addAudit(`${ids.length} Schulungsnachweise gegengezeichnet`); else done(); }
const fullAt = d => new Date(d).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr';
function nachweisPage() {
  const key = 'nachweis|' + Tr.open, z = need(key), img = s => /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(s || '') ? `<img src="${s}" alt="Unterschrift">` : '';
  return head('Schulungsnachweis', esc(S.setup.hotel || S.property), `<div class="btnrow noprint"><button class="btn primary" onclick="window.print()">${tr('print')}</button><button class="btn" onclick="go('schulung')">Zurück</button></div>`) + `<section class="card papersheet">${lazyBox(z, key, n => { const p = n.protokoll || {}; return `<h2>${esc(n.titel)}</h2><table class="paper"><tbody>${[['Teilnehmer', n.person], ['Grundlage', p.grundlage], ['Datum', fullAt(n.zeit)], ['Gültig bis', longDate(n.gueltig_bis)], ['Sprache', p.spracheName], ['Dauer', p.minuten ? cnt(p.minuten, 'Minute', 'Minuten') : ''], ['Test', `${p.erst} von ${p.von} beim ersten Versuch richtig, am Ende alles richtig (${cnt(p.versuche, 'Versuch', 'Versuche')})`]].filter(x => x[1]).map(([a, b]) => `<tr><th>${a}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table><h2>Inhalt</h2><ol>${(p.regeln || []).map(r => `<li>${esc(r)}</li>`).join('')}</ol>${p.haus ? `<p><b>Bei uns im Haus:</b> ${esc(p.haus)}</p>` : ''}<h2>Test</h2><ol>${(p.fragen || []).map(q => `<li>${esc(q.f)}<br><b>${esc(q.r)}</b>${q.erst !== q.r ? `<small> · zuerst geantwortet: ${esc(q.erst)}</small>` : ''}</li>`).join('')}</ol><p>${esc(p.bestaetigung || '')}</p><div class="signs"><div>${img(n.unterschrift)}<small>${esc(n.person)}, ${fullAt(n.zeit)}</small></div><div>${img(n.gegen_unterschrift)}<small>${n.gegen_at ? `${esc(n.gegen_name)}, ${fullAt(n.gegen_at)}` : 'Noch nicht gegengezeichnet'}</small></div></div>`; })}</section>`;
}
// Erinnerungen in der Übersicht
function v17Alerts() {
  const out = [], h = new Date().getHours();
  if (may('haccp') && h >= 11) { const n = (fresh('haccp', 300000).data || []).filter(p => p.offen && (!p.erledigt || h >= 18)).length; if (n) out.push({ level: h >= 15 ? 'red' : 'amber', title: `Temperaturen offen: ${cnt(n, 'Messung', 'Messungen')}`, text: 'Heute noch eintragen', go: 'haccp' }); }
  if (canDelete() && may('schulung')) { const d = fresh('schulung', 600000).data; trData(); if (d && window.SCHULUNG) { const p = d.personen.filter(x => trFor(x.id).some(t => trStand(x.id, t.id).c === 'red')); if (p.length) out.push({ level: 'amber', title: `Schulungen fällig bei ${cnt(p.length, 'Person', 'Personen')}`, text: listDe(p.slice(0, 4).map(x => x.name)) + (p.length > 4 ? ' …' : ''), go: 'schulung' }); } }
  return out;
}

// ================================================================
// v30: Stundenzettel, Wochenbericht, Alarm „nicht da“, Haltbarkeit und Verlust
// ================================================================
const hStd = m => (m / 60).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), uhr = d => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), tagLang = s => new Date(s + 'T12:00').toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
// ---------- Stundenzettel
const Zt = { mon: '', wer: '', alle: false };
const zPause = () => { try { return localStorage.getItem('hb-zettel-pause') === '1'; } catch { return false; } };
LOAD.zettel = async (c, H, m) => must(await c.rpc('hb_stundenzettel', { p_hotel: H, p_monat: m + '-01' }));
// Eine Schicht zählt zu dem Tag, an dem sie beginnt. Fehlt das Ausstempeln, zählt sie nicht und wird rot angezeigt.
function zettelRechnen(d, abzug) {
  const mon = d.von.slice(0, 7), ft = new Set(d.feiertage);
  return d.leute.map(p => {
    const l = d.stempel.filter(x => x[1] === p.id), tage = new Map(), T = k => { if (!tage.has(k)) tage.set(k, { tag: k, teile: [], offen: [], min: 0, pause: 0, auto: 0, nacht: 0, so: 0, ft: 0 }); return tage.get(k); }; let vor = null;
    l.forEach((x, i) => {
      if (x[2] !== 'in') return; const a = new Date(x[3]), n = l[i + 1], b = n?.[2] === 'out' ? new Date(n[3]) : null; let k = ymd(a);
      if (!b || b - a >= 16 * 3600e3) { if (Date.now() - a > 16 * 3600e3 || n) T(k).offen.push({ id: x[0], von: a }); else T(k).laeuft = a; vor = null; return; }
      if (vor && vor.k !== k && a - vor.b < 3 * 3600e3) k = vor.k; const t = T(k); if (vor?.k === k) t.pause += Math.round((a - vor.b) / 6e4); t.teile.push([a, b]); vor = { k, b };
      const min = Math.round((b - a) / 6e4); t.min += min; for (let j = 0; j < min; j++) { const z = new Date(+a + j * 6e4), h = z.getHours(); if (h >= 20 || h < 6) t.nacht++; if (ft.has(ymd(z))) t.ft++; else if (z.getDay() === 0) t.so++; }
    });
    d.abw.filter(x => x[0] === p.id).forEach(x => { T(x[1]).abw = x[2]; T(x[1]).halb = x[3]; });
    const L = [...tage.values()].filter(t => t.tag.startsWith(mon)).sort((a, b) => a.tag.localeCompare(b.tag)); L.forEach(t => { const soll = t.min > 540 ? 45 : t.min > 360 ? 30 : 0; t.fehlt = Math.max(0, soll - t.pause); if (abzug) { t.auto = t.fehlt; t.min -= t.auto; } });
    const s = k => L.reduce((n, t) => n + t[k], 0), ab = a => L.reduce((n, t) => n + (t.abw === a ? t.halb ? .5 : 1 : 0), 0);
    return { ...p, tage: L, n: L.filter(t => t.teile.length).length, min: s('min'), nacht: s('nacht'), so: s('so'), ft: s('ft'), urlaub: ab('urlaub'), krank: ab('krank'), offen: L.reduce((n, t) => n + t.offen.length, 0), ohnePause: L.filter(t => t.fehlt && !abzug).length };
  });
}
const zMon = () => Zt.mon || ymd().slice(0, 7), zName = m => new Date(m + '-15T12:00').toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
function zettelPage() {
  if (!isAdmin()) return nurChef(); const m = zMon(), key = 'zettel|' + m;
  return head(tr('zettel'), `${esc(S.property)} · ${zName(m)}`, `<div class="btnrow noprint"><input type="month" class="mini" aria-label="Monat" value="${m}" max="${ymd().slice(0, 7)}" onchange="if(this.value){Zt.mon=this.value;render()}"><button class="btn" onclick="zCsv()">Liste fürs Lohnbüro</button><button class="btn" onclick="zCsv(true)">Alle Tage</button><button class="btn primary" onclick="zDruck()">Alle drucken</button></div>`) + `<div id="entryForm"></div>` + lazyBox(need(key), key, d => {
    const ab = zPause(), L = zettelRechnen(d, ab), off = L.reduce((n, p) => n + p.offen, 0), one = L.find(p => p.id === Zt.wer), op = L.filter(p => p.ohnePause);
    if (!L.length) return '<div class="empty">Noch keine Mitarbeiter. Lege sie unter „Stempeluhr“ an.</div>';
    return `${m === ymd().slice(0, 7) ? '<div class="notice amber noprint">Der Monat läuft noch. Gib die Liste erst nach dem letzten Tag weiter.</div>' : ''}${off ? `<div class="notice red noprint">${off}× wurde nicht ausgestempelt. Diese Schichten zählen erst, wenn du das Ende nachträgst.</div>` : ''}${op.length ? `<div class="notice amber noprint">Bei ${cnt(op.length, 'Person', 'Personen')} fehlt an manchen Tagen die gestempelte Pause: ${esc(listDe(op.slice(0, 4).map(p => p.name)))}.</div>` : ''}
    <section class="card"><h2>Übersicht ${zName(m)}</h2><div class="scroll"><table class="paper"><thead><tr><th>Name</th><th class="r">Tage</th><th class="r">Stunden</th><th class="r">Nacht 20–6</th><th class="r">Sonntag</th><th class="r">Feiertag</th><th class="r">Urlaub</th><th class="r">Krank</th></tr></thead><tbody>${L.map(p => `<tr class="${p.offen ? 'badrow' : ''}"><td><button class="linkbtn" onclick="Zt.wer='${esc(p.id)}';render()">${esc(p.name)}</button></td><td class="r">${p.n}</td><td class="r"><b>${hStd(p.min)}</b></td><td class="r">${hStd(p.nacht)}</td><td class="r">${hStd(p.so)}</td><td class="r">${hStd(p.ft)}</td><td class="r">${qty(p.urlaub)}</td><td class="r">${qty(p.krank)}</td></tr>`).join('')}</tbody></table></div><label class="check noprint"><input type="checkbox" ${ab ? 'checked' : ''} onchange="zPauseAn(this.checked)"> Gesetzliche Pause abziehen, wenn keine gestempelt wurde (30 Minuten über 6 Stunden, 45 über 9)</label><p class="muted">${ab ? 'Fehlende Pausen sind abgezogen. Das ist nur richtig, wenn die Pause wirklich genommen wurde.' : 'Es zählt genau, was gestempelt wurde.'} Nacht, Sonntag und Feiertag stecken schon in den Stunden und sind ohne Pausenabzug. Feiertage in Hessen.</p></section>
    ${(Zt.alle ? L.filter(p => p.tage.length) : one ? [one] : []).map(p => zBlatt(p, m)).join('') || (Zt.alle ? '' : '<p class="muted noprint">Tippe auf einen Namen, um die einzelnen Tage zu sehen.</p>')}`; });
}
function zBlatt(p, m) {
  return `<section class="card gap zblatt"><h2>${esc(p.name)} · ${zName(m)}</h2><div class="btnrow noprint gapb"><button class="btn" onclick="zNeu('${esc(p.id)}')">+ Zeit nachtragen</button></div><div class="scroll"><table class="paper"><thead><tr><th>Tag</th><th>Beginn</th><th>Ende</th><th class="r">Pause</th><th class="r">Stunden</th><th>Bemerkung</th></tr></thead><tbody>${p.tage.map(t => `<tr class="${t.offen.length ? 'badrow' : ''}"><td>${tagLang(t.tag)}</td><td>${t.teile.length ? uhr(t.teile[0][0]) : t.offen.length ? uhr(t.offen[0].von) : t.laeuft ? uhr(t.laeuft) : ''}</td><td>${t.teile.length ? uhr(t.teile.at(-1)[1]) : ''}</td><td class="r">${t.teile.length ? t.pause + t.auto + ' Min.' + (t.auto ? '*' : '') : ''}</td><td class="r">${t.teile.length ? hStd(t.min) : ''}</td><td>${[t.abw && cap(t.abw) + (t.halb ? ' (halber Tag)' : ''), t.laeuft && 'arbeitet gerade'].filter(Boolean).map(esc).join(', ')}${t.offen.map(o => `<span class="txt-red">Ende fehlt (Beginn ${uhr(o.von)})</span> <button class="linkbtn noprint" onclick="zEnde('${esc(p.id)}','${esc(o.id)}','${o.von.toISOString()}')">Nachtragen</button>`).join(' ')}</td></tr>`).join('') || '<tr><td colspan="6">Nichts gestempelt</td></tr>'}</tbody><tfoot><tr><th colspan="4">Summe an ${cnt(p.n, 'Tag', 'Tagen')}</th><th class="r">${hStd(p.min)}</th><th></th></tr></tfoot></table></div>${p.tage.some(t => t.auto) ? '<p class="muted">* gesetzliche Pause abgezogen</p>' : ''}<p class="zsign">Datum, Unterschrift Mitarbeiter: ______________________ &nbsp; Leitung: ______________________</p></section>`;
}
function zPauseAn(an) { try { localStorage.setItem('hb-zettel-pause', an ? '1' : '0'); } catch {} render(); }
function zDruck() { Zt.alle = true; render(); setTimeout(() => { window.print(); Zt.alle = false; render(); }, 60); }
function zCsv(tage) {
  const m = zMon(), d = Lazy['zettel|' + m]?.data; if (!d) return; const L = zettelRechnen(d, zPause()), off = L.reduce((n, p) => n + p.offen, 0); if (off && !confirm(`${off}× fehlt das Ausstempeln. Diese Stunden fehlen in der Liste. Trotzdem speichern?`)) return;
  csvDownload(tage ? [['Name', 'Datum', 'Beginn', 'Ende', 'Pause Minuten', 'Stunden', 'Bemerkung'], ...L.flatMap(p => p.tage.map(t => [p.name, longDate(t.tag), t.teile.length ? uhr(t.teile[0][0]) : '', t.teile.length ? uhr(t.teile.at(-1)[1]) : '', t.teile.length ? t.pause + t.auto : '', t.teile.length ? hStd(t.min) : '', [t.abw && cap(t.abw), t.offen.length && 'Ende fehlt'].filter(Boolean).join(', ')]))] : [['Name', 'Monat', 'Arbeitstage', 'Stunden', 'davon Nacht 20-6 Uhr', 'davon Sonntag', 'davon Feiertag', 'Urlaubstage', 'Krankheitstage'], ...L.map(p => [p.name, m, p.n, hStd(p.min), hStd(p.nacht), hStd(p.so), hStd(p.ft), qty(p.urlaub), qty(p.krank)])], `stunden-${m}${tage ? '-tage' : ''}.csv`); addAudit(`Stundenliste ${m} gespeichert`);
}
const dtl = d => { const x = new Date(d); return ymd(x) + 'T' + x.toTimeString().slice(0, 5); };
function zEnde(emp, id, von) { openForm(`<input type="hidden" name="emp" value="${emp}"><input type="hidden" name="in" value="${id}">` + fld(`Beginn war ${uhr(new Date(von))} Uhr. Wann war Schluss?`, `<input type="datetime-local" name="bis" required min="${dtl(von)}" max="${dtl(Date.now())}" value="${ymd(new Date(von))}T">`, 'wide'), 'zSave(event)'); }
function zNeu(emp) { const p = (Lazy['zettel|' + zMon()]?.data?.leute || []).find(x => x.id === emp); openForm(`<input type="hidden" name="emp" value="${emp}">` + fld(`${esc(p?.name || '')}: gekommen`, `<input type="datetime-local" name="von" required max="${dtl(Date.now())}">`) + fld('Gegangen', `<input type="datetime-local" name="bis" required max="${dtl(Date.now())}">`), 'zSave(event)'); }
async function zSave(e) {
  const f = formVals(e), done = busyForm(e), m = zMon(), iso = v => v ? new Date(v).toISOString() : null, n = (Lazy['zettel|' + m]?.data?.leute || []).find(x => x.id === f.emp)?.name || '';
  if (await act(async (c, H) => { const r = await c.rpc('hb_zeit_nachtragen', { p_hotel: H, p_emp: f.emp, p_bis: iso(f.bis), p_von: iso(f.von), p_in: f.in || null }); return r.error ? r : { data: true }; }, 'Zeit nachgetragen', 'zettel|' + m)) { addAudit(`Arbeitszeit nachgetragen: ${n}, ${f.von ? f.von.replace('T', ' ') + ' bis ' : 'Ende '}${f.bis.replace('T', ' ')}`); delete Lazy.times; } else done();
}

// ---------- Wochenbericht
let wocheOff = -1;
LOAD.woche = async (c, H, mo) => { const [a, b] = await Promise.all([c.rpc('hb_bericht', { p_hotel: H, p_von: mo, p_bis: plusDays(mo, 6) }), c.rpc('hb_bericht', { p_hotel: H, p_von: plusDays(mo, -7), p_bis: plusDays(mo, -1) })]); return { a: must(a), b: must(b) }; };
function wochePage() {
  if (!isAdmin()) return nurChef(); const mo = monday(wocheOff), key = 'woche|' + mo, z1 = n => (+n).toLocaleString('de-DE', { maximumFractionDigits: 1 });
  return head(tr('woche'), `${esc(S.property)} · ${longDate(mo)} bis ${longDate(plusDays(mo, 6))}`, `<div class="btnrow noprint"><button class="btn" onclick="wocheOff--;render()">Vorige</button><button class="btn" ${wocheOff >= 0 ? 'disabled' : ''} onclick="wocheOff++;render()">Nächste</button><button class="btn" onclick="window.print()">${tr('print')}</button></div>`) + lazyBox(need(key), key, ({ a, b }) => {
    const std = x => x.stunden.reduce((n, s) => n + +s.stunden, 0), occ = x => x.zimmer ? x.zimmernaechte / (x.zimmer * x.tage) * 100 : null, pc = x => x === null ? '—' : z1(x) + ' %', k = (l, v, w) => `<div class="kpi"><b>${v}</b><small>${l}</small><small>Vorwoche ${w}</small></div>`, row = (l, v, page, rot) => `<div class="row"><b>${page ? `<button class="linkbtn" onclick="go('${page}')">${l}</button>` : l}</b><span class="${rot ? 'txt-red' : ''}">${v}</span></div>`;
    const kurz = [], v = (l, x, y) => { if (+y > 0 && +x > 0 && wocheOff < 0) { const p = Math.round((x / y - 1) * 100); if (Math.abs(p) >= 5) kurz.push(`${l} ${Math.abs(p)} % ${p > 0 ? 'höher' : 'niedriger'} als in der Vorwoche`); } };
    if (a.abschluesse === b.abschluesse) v('Kasse', a.kasse, b.kasse); v('Arbeitsstunden', std(a), std(b)); if (a.abschluesse < a.tage) kurz.push(a.abschluesse ? `Tagesabschluss fehlt an ${cnt(a.tage - a.abschluesse, 'Tag', 'Tagen')}` : 'In dieser Woche gibt es keinen Tagesabschluss'); if (a.stempel_offen) kurz.push(`${a.stempel_offen}× nicht ausgestempelt`); if (+a.verlust > 0) kurz.push(`Ware für ${eur(a.verlust)} weggeworfen`);
    const max = Math.max(1, ...a.kasse_tage.map(x => +x[1]));
    return `${wocheOff >= 0 ? '<div class="notice amber">Die Woche läuft noch. Gezählt wird bis heute.</div>' : ''}<section class="card gapb highlight"><h2>Kurz gesagt</h2>${kurz.length ? `<ul>${kurz.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p>Nichts Auffälliges.</p>'}</section>
    <div class="kpis six">${k('Kasse', eur(a.kasse), eur(b.kasse))}${k('Gestempelte Stunden', z1(std(a)), z1(std(b)))}${k('Auslastung Zimmer', pc(occ(a)), pc(occ(b)))}${k('Gästenächte', a.gaestenaechte, b.gaestenaechte)}${k('Gäste im Restaurant', a.restaurant, b.restaurant)}${k('Wareneinsatz', eur(a.waren), eur(b.waren))}</div>
    <div class="grid"><section class="card s6"><h2>Kasse je Tag</h2>${a.kasse_tage.map(x => `<div class="row wbar"><b>${tagLang(x[0])}</b><i style="width:${Math.round(x[1] / max * 45)}%"></i><span>${eur(x[1])}</span></div>`).join('') || '<div class="empty">Keine Tagesabschlüsse</div>'}</section>
    <section class="card s6"><h2>Stunden je Mitarbeiter</h2>${a.stunden.map(x => row(esc(x.name), `${z1(x.stunden)}${x.soll ? ' von ' + z1(x.soll) : ''} Std.`)).join('') || '<div class="empty">Nichts gestempelt</div>'}<button class="btn noprint" onclick="go('zettel')">Stundenzettel öffnen</button></section>
    <section class="card s6"><h2>Personal und Ware</h2>${row('Nicht zum Dienst eingestempelt', a.nicht_da + '×')}${row('Krankgemeldet', cnt(a.krank, 'Person', 'Personen'))}${row('Weggeworfene Ware', `${a.verlust_n}×, ${eur(a.verlust)}`, 'mhd')}${row('Läuft in 7 Tagen ab oder ist abgelaufen', cnt(a.mhd, 'Artikel', 'Artikel'), 'mhd', a.mhd)}</section>
    <section class="card s6"><h2>Offen</h2>${row('Aufgaben', `${a.aufgaben_fertig} erledigt, ${a.aufgaben_offen} jetzt offen`, 'tasks')}${row('Mängel', `${a.maengel} neu, ${a.maengel_offen} jetzt offen`, 'service')}${row('Beschwerden', a.beschwerden + ' neu', 'complaints')}</section></div><p class="muted">Die Kasse kommt aus euren Tagesabschlüssen. Eine Nachricht am Montag schaltest du unter „Nachrichten“ ein.</p>`; });
}

// ---------- Alarm: jemand hat Dienst, ist aber nicht eingestempelt. Der Server prüft alle 5 Minuten.
const nLeit = () => cloudUp() && !Cloud.kiosk && ['admin', 'reception'].includes(Cloud.profile?.role);
LOAD.nichtda = async (c, H) => must(await c.rpc('hb_nicht_da_stand', { p_hotel: H })) || { liste: [] };
const nichtDa = () => nLeit() ? fresh('nichtda', 90000).data?.liste || [] : [];
async function nichtWatch() { if (!nLeit() || document.hidden && !onPc()) return; const H = S.hotelId, alt = JSON.stringify(Lazy.nichtda?.data); try { const data = await LOAD.nichtda(sbClient(), H); if (H !== S.hotelId) return; Lazy.nichtda = { hotel: H, data, at: Date.now() }; if (JSON.stringify(data) !== alt && ['overview', 'clock'].includes(S.page)) safeRender(); } catch {} }
setInterval(nichtWatch, 60000);
function nichtDaKarte() {
  if (!nLeit()) return ''; const l = nichtDa(), d = Lazy.nichtda?.data; let h = '';
  if (l.length) h += `<section class="card highlight gapb noprint"><h2>Hat Dienst, ist aber nicht eingestempelt</h2>${l.map(p => { const n = waNum(p.telefon); return `<div class="row"><div><b>${esc(p.name)}</b><small>Dienst ${esc(p.von)} bis ${esc(p.bis)} Uhr</small></div><div class="btnrow">${n ? `<a class="btn primary" href="tel:+${n}">Anrufen</a>` : ''}<button class="btn" onclick="showSick(${esc(JSON.stringify(p.name))})">Krankmelden</button><button class="btn" onclick="nichtOk('${esc(p.id)}','${esc(p.schluessel)}')">Erledigt</button></div></div>`; }).join('')}</section>`;
  if (canDelete() && d?.leitung) {
    const m = /^\d+$/.test(S.setup.nichtda ?? '') ? +S.setup.nichtda : 10, f = [!d.plan && ['Im Dienstplan steht noch keine Schicht.', 'roster', 'Zum Dienstplan'], !d.stempelt && ['In den letzten 14 Tagen hat niemand gestempelt. Der Alarm beginnt mit dem ersten Stempeln.', '', ''], !d.push && ['Noch kein Handy bekommt die Nachricht. Öffne HausPilot auf deinem Handy und schalte dort die Nachrichten ein.', 'push', 'Nachrichten']].filter(Boolean);
    h += `<section class="card gap noprint" id="nichtda"><h2>Alarm „nicht da“</h2><p>Wer laut Dienstplan arbeitet, aber nicht eingestempelt ist, wird der Leitung gemeldet.</p>${fld('Melden nach', `<select onchange="nichtMin(this.value)">${[[5, '5 Minuten'], [10, '10 Minuten'], [15, '15 Minuten'], [30, '30 Minuten'], [0, 'Aus']].map(([v, t]) => `<option value="${v}" ${v === m ? 'selected' : ''}>${t}</option>`).join('')}</select>`)}${m ? f.map(x => `<div class="notice amber">${x[0]}${x[1] ? ` <button class="linkbtn" onclick="go('${x[1]}')">${x[2]}</button>` : ''}</div>`).join('') || '<div class="notice green">Der Alarm ist aktiv.</div>' : ''}</section>`;
  }
  return h;
}
function nichtMin(v) { S.setup.nichtda = String(v); persist('settings'); addAudit(v === '0' ? 'Alarm „nicht da“ ausgeschaltet' : `Alarm „nicht da“ nach ${v} Minuten`); toast(tr('saved_')); render(); }
async function nichtOk(id, k) { if (await act(async (c, H) => { const r = await c.rpc('hb_nicht_da_ok', { p_hotel: H, p_emp: id, p_beginn: k }); return r.error ? r : { data: true }; }, 'Erledigt', 'nichtda')) addAudit('Meldung „nicht da“ erledigt'); }

// ---------- Haltbarkeit und Verlust
const GRUND = { abgelaufen: 'Abgelaufen', verdorben: 'Verdorben', bruch: 'Kaputt oder heruntergefallen', zuviel: 'Zu viel gekocht oder übrig', sonstiges: 'Anderer Grund' };
LOAD.mhd = async (c, H) => { const ab = ymd().slice(0, 8) + '01', vor = plusDays(ab, -1).slice(0, 8) + '01', [a, b] = await Promise.all([c.from('hb_mhd').select('*').eq('hotel_id', H).eq('status', 'da').order('mhd').limit(500), c.from('hb_verlust').select('*').eq('hotel_id', H).gte('tag', vor).order('created_at', { ascending: false }).limit(1000)]); return { da: must(a), weg: must(b) }; };
const mhdTage = d => Math.round((new Date(d + 'T12:00Z') - new Date(ymd() + 'T12:00Z')) / 864e5), mhdText = n => n < -1 ? `seit ${-n} Tagen abgelaufen` : n === -1 ? 'gestern abgelaufen' : n === 0 ? 'läuft heute ab' : n === 1 ? 'läuft morgen ab' : `noch ${n} Tage`;
function mhdPage() {
  need('stock');
  return head(tr('mhd'), 'Zuerst verbrauchen, was zuerst abläuft', `<div class="btnrow noprint"><button class="btn" onclick="showVerlust()">Weggeworfen eintragen</button><button class="btn primary" onclick="showMhd()">+ Haltbarkeit</button></div>`) + scNote() + `<div id="entryForm"></div>` + lazyBox(fresh('mhd'), 'mhd', d => {
    const mon = ymd().slice(0, 7), W = d.weg.filter(x => x.tag.startsWith(mon)), V = d.weg.filter(x => !x.tag.startsWith(mon)), sum = l => l.reduce((n, x) => n + +(x.wert || 0), 0), ohne = W.filter(x => x.wert == null).length, top = Object.entries(W.reduce((o, x) => { (o[x.name] ||= [0, 0]); o[x.name][0]++; o[x.name][1] += +(x.wert || 0); return o; }, {})).sort((a, b) => b[1][1] - a[1][1] || b[1][0] - a[1][0]).slice(0, 5);
    return `<section class="card"><h2>Haltbarkeit</h2>${d.da.map(x => { const n = mhdTage(x.mhd); return `<div class="row"><div><b>${esc(x.name)}</b><small>${qty(x.menge)} ${esc(x.einheit)} · bis ${longDate(x.mhd)}</small></div><div class="btnrow"><span class="tag ${n < 0 ? 'red' : n <= 3 ? 'amber' : 'green'}">${mhdText(n)}</span><button class="btn" onclick="mhdFertig('${esc(x.id)}')">Aufgebraucht</button><button class="btn" onclick="showVerlust('${esc(x.id)}')">Wegwerfen</button></div></div>`; }).join('') || '<div class="empty">Noch nichts eingetragen. Am schnellsten geht es beim Wareneingang im Scanner, dort gibt es das Feld „Haltbar bis“.</div>'}</section>
    <div class="grid gap"><section class="card s6"><h2>Diesen Monat weggeworfen: ${W.length}×${isAdmin() ? ', ' + eur(sum(W)) : ''}</h2>${isAdmin() ? `<p class="muted">Vormonat ${V.length}×, ${eur(sum(V))}${ohne ? ` · ${ohne}× ohne Preis, das fehlt in der Summe` : ''}</p>` : ''}${top.map(([n, x]) => `<div class="row"><b>${esc(n)}</b><span>${x[0]}×${isAdmin() && x[1] ? ', ' + eur(x[1]) : ''}</span></div>`).join('') || '<div class="empty">Nichts</div>'}</section>
    <section class="card s6"><h2>Zuletzt eingetragen</h2>${d.weg.slice(0, 20).map(x => `<div class="row"><div><b>${esc(x.name)}</b><small>${tagLang(x.tag)} · ${qty(x.menge)} ${esc(x.einheit)} · ${GRUND[x.grund] || ''}${x.notiz ? ' · ' + esc(x.notiz) : ''}</small></div>${canDelete() ? `<button class="btn" onclick="verlustZurueck('${esc(x.id)}')">Zurücknehmen</button>` : ''}</div>`).join('') || '<div class="empty">Nichts</div>'}</section></div>`; });
}
const artListe = () => `<datalist id="artl">${scItems().map(i => `<option value="${esc(i.name)}">`).join('')}</datalist>`, artFind = n => scItems().find(i => same(i.name) === same(n));
function artEinheit(el) { const i = artFind(el.value), u = el.form.elements.einheit; if (i) { u.value = i.einheit; u.readOnly = true; } else u.readOnly = false; }
const artFelder = (n = 'Artikel') => fld(n, `<input name="name" required maxlength="100" list="artl" autocomplete="off" oninput="artEinheit(this)">${artListe()}`) + fld('Menge', '<input name="menge" inputmode="decimal" required value="1">') + fld('Einheit', '<input name="einheit" required maxlength="20" value="Stück">');
function showMhd() { openForm(artFelder() + fld('Haltbar bis', '<input type="date" name="mhd" required>'), 'saveMhd(event)'); }
async function saveMhd(e) { const f = formVals(e), n = num(f.menge), i = artFind(f.name); if (!(n > 0)) { toast('Bitte eine gültige Menge eingeben.'); return; } const done = busyForm(e); if (!await act((c, H) => c.from('hb_mhd').insert({ hotel_id: H, item_id: i?.id || null, name: i?.name || f.name, menge: n, einheit: i?.einheit || f.einheit, mhd: f.mhd }), 'Haltbarkeit eingetragen', 'mhd')) done(); }
function mhdFertig(id) { act(c => c.from('hb_mhd').update({ status: 'verbraucht', erledigt_at: nowIso() }).eq('id', id).eq('status', 'da').select('id'), 'Aufgebraucht', 'mhd'); }
function showVerlust(id) {
  const x = id && Lazy.mhd?.data?.da.find(y => y.id === id), g = fld('Warum?', `<select name="grund">${Object.entries(GRUND).map(([k, t]) => `<option value="${k}" ${x && mhdTage(x.mhd) < 0 && k === 'abgelaufen' ? 'selected' : !x && k === 'zuviel' ? 'selected' : ''}>${t}</option>`).join('')}</select>`) + fld('Notiz (freiwillig)', '<input name="notiz" maxlength="200">'), r = `<input type="hidden" name="ref" value="${newRef()}">`;
  openForm(r + (x ? `<input type="hidden" name="mhd" value="${esc(x.id)}">` + fld(`${esc(x.name)}: wie viel wird weggeworfen? (${esc(x.einheit)})`, `<input name="menge" inputmode="decimal" required value="${qty(x.menge).replace(/\./g, '')}">`) : artFelder('Was wurde weggeworfen?')) + g, 'saveVerlust(event)');
}
async function saveVerlust(e) {
  const f = formVals(e), x = f.mhd && Lazy.mhd?.data?.da.find(y => y.id === f.mhd), n = num(f.menge), i = x ? null : artFind(f.name); if (!(n > 0)) { toast('Bitte eine gültige Menge eingeben.'); return; } if (x && n > +x.menge) { toast(`Eingetragen sind nur ${qty(x.menge)} ${x.einheit}.`); return; } const done = busyForm(e);
  if (await act((c, H) => c.rpc('hb_verlust_buchen', { p_hotel: H, p_ref: f.ref, p_item: x ? x.item_id : i?.id || null, p_name: x ? x.name : f.name, p_menge: n, p_einheit: x ? x.einheit : f.einheit, p_grund: f.grund, p_notiz: f.notiz || null, p_mhd: x ? x.id : null }), 'Eingetragen und vom Bestand abgezogen', 'mhd', 'stock')) addAudit(`Weggeworfen: ${x ? x.name : f.name}`); else done();
}
async function verlustZurueck(id) { if (await loeschOk('Diesen Eintrag zurücknehmen? Die Menge kommt wieder in den Bestand.')) act(async c => { const r = await c.rpc('hb_verlust_zurueck', { p_id: id }); return r.error ? r : { data: true }; }, 'Zurückgenommen', 'mhd', 'stock'); }
function v30Alerts() {
  const out = nichtDa().map(p => ({ level: 'red', title: `Nicht eingestempelt: ${p.name}`, text: `Dienst seit ${p.von} Uhr`, go: 'clock', key: 'nd' + p.id + p.schluessel }));
  if (may('mhd')) { const l = fresh('mhd', 300000).data?.da || [], a = l.filter(x => mhdTage(x.mhd) < 0), b = l.filter(x => { const n = mhdTage(x.mhd); return n >= 0 && n <= 3; }), t = q => listDe(q.slice(0, 3).map(x => x.name)) + (q.length > 3 ? ' …' : ''); if (a.length) out.push({ level: 'red', title: `Abgelaufen: ${cnt(a.length, 'Artikel', 'Artikel')}`, text: t(a), go: 'mhd' }); if (b.length) out.push({ level: 'amber', title: `Läuft bald ab: ${cnt(b.length, 'Artikel', 'Artikel')}`, text: t(b), go: 'mhd' }); }
  return out;
}

// ---------- v19: Die Speisekarte wird hier gepflegt
// HausPilot → GuestFlow (menu_items) → über den PC an Speisekarten-App und Aushang (karte-hotelbuero.json, liest server.ps1).
// Der Speisen-Kalkulator liefert nur noch Preisvorschläge. Karten, Reihenfolge und Texte stehen in setup.karte.
const KB = {"gruppen": ["Vorspeisen", "Suppen", "Vegetarisch", "Hauptgerichte", "Fischgerichte", "Für Kinder", "Kleine Gerichte", "Nachspeisen"], "saison": [{"n": "Spargelzeit", "ti": "Spargelkarte", "da": true, "z": [15, 4, 24, 6], "t": "Frischer Spargel, jeden Tag geschält. Solange die Saison läuft."}, {"n": "Weihnachten", "ti": "Weihnachtskarte", "da": true, "z": [26, 11, 26, 12], "t": "Festlich essen in der Adventszeit. Wir wünschen Ihnen frohe Weihnachten."}, {"n": "Frühling", "ti": "Frühlingskarte", "da": true, "z": [1, 3, 31, 5], "t": "Das erste Grün des Jahres: Bärlauch, junge Kräuter und leichte Küche."}, {"n": "Sommer", "ti": "Sommerkarte", "da": true, "z": [1, 6, 31, 8], "t": "Leicht, frisch und gern draußen auf der Terrasse."}, {"n": "Herbst", "ti": "Herbstkarte", "da": true, "z": [1, 9, 30, 11], "t": "Kürbis, Pilze und Wild: Jetzt schmeckt es kräftig."}, {"n": "Winter", "ti": "Winterkarte", "da": true, "z": [1, 12, 29, 2], "t": "Warme Küche für kalte Tage."}, {"n": "Heringskarte", "ti": "Heringskarte", "da": false, "z": [18, 2, 4, 4], "t": "Hering und Matjes, von mild bis würzig."}, {"n": "Wildkarte", "ti": "Wildkarte", "da": false, "z": [1, 10, 30, 11], "t": "Hirsch, Reh und Wildschwein aus dem Wald auf den Teller."}, {"n": "Gans und Ente", "ti": "Gans und Ente", "da": false, "z": [1, 11, 25, 12], "t": "Knusprig gebraten, mit Rotkohl und Klößen."}, {"n": "Karneval", "ti": "Karnevalskarte", "da": false, "z": [12, 2, 17, 2], "t": "Herzhaftes für lange Nächte. Helau und Alaaf!"}, {"n": "Schützenfest", "ti": "Schützenfestkarte", "da": false, "z": [0, 0, 0, 0], "t": "Herzlich willkommen, liebe Schützen und Gäste!"}], "allergene": {"1": "mit Farbstoff", "2": "mit Konservierungsstoff", "3": "mit Antioxidationsmittel", "4": "mit Geschmacksverstärker", "5": "mit Phosphat", "6": "mit Süßungsmittel", "7": "koffeinhaltig", "8": "chininhaltig", "9": "taurinhaltig", "a": "Glutenhaltiges Getreide", "b": "Krebstiere", "c": "Eier", "d": "Fisch", "e": "Erdnüsse", "f": "Soja", "g": "Milch und Laktose", "h": "Schalenfrüchte (Nüsse)", "i": "Sellerie", "j": "Senf", "k": "Sesam", "l": "Schwefeldioxid und Sulfite", "m": "Lupinen", "n": "Weichtiere"}, "ggr": ["Wasser und Softdrinks", "Säfte und Schorlen", "Bier vom Fass", "Flaschenbier", "Offene Weine", "Sekt und Spritz", "Heiße Getränke", "Spirituosen"], "name": "Landhotel Kussmann", "unter": "", "fuss": "Alle Preise in Euro inklusive Umsatzsteuer. Bei Allergien sprechen Sie uns bitte an.", "reihe": ["Rinderkraftbrühe", "Knackiger gemischter Salatteller", "Tomatensuppe", "Tagliatelle", "Argentinisches Rumpsteak", "Champignonrahmschnitzel", "Champignonrahmschnitzel, kleine Portion", "Chef Spezial", "Geschnetzeltes von der Putenbrust", "Gulasch vom Wild", "Gulasch vom Wild, kleine Portion", "Madagaskar Filetspitzen", "Schlemmerpfanne", "Seniorenteller", "Diemel-Forelle Müllerin Art", "Zanderfilet", "Apfelstrudel", "Crêpes"]};
const KSAI = ['Frühling', 'Spargelzeit', 'Sommer', 'Herbst', 'Weihnachten', 'Winter'], KAKT = ['Heringskarte', 'Wildkarte', 'Gans und Ente', 'Karneval', 'Schützenfest'], KALL = [...KSAI, ...KAKT];
const kSet = () => S.setup.karte || {}, kM = id => kSet().m?.[id] || {}, kTxt = k => kSet().t?.[k] ?? KB[k];
const kSaison = () => KB.saison.map(s => ({ ...s, ...(kSet().z?.[s.n] || {}) }));
const kCode = k => (ALLERG.find(x => x[0].test(KB.allergene[k])) || [0, KB.allergene[k]])[1];
const kKurz = codes => Object.keys(KB.allergene).filter(k => (codes || []).includes(kCode(k)));
const kDrink = g => KB.ggr.some(x => same(x) === same(g)) || /getränk|wein|bier|\bsaft|säfte|sekt|cocktail|spirituos|kaffee|softdrink|wasser/i.test(g);
const kSize = n => { const m = /^(.*\S)\s+(\d+(?:[.,]\d+)?\s?(?:l|cl|ml)|Glas|Tasse|Kännchen|Flasche|Karaffe|Portion)$/i.exec(n); return m ? [m[1], m[2]] : [n, '']; };
const kStamm = m => kDrink(m.menu_categories?.name || '') ? kSize(m.name)[0] : m.name;
function kJetzt(d = new Date()) {
  const x = (d.getMonth() + 1) * 100 + d.getDate(), inn = z => { if (!z.every(n => n > 0)) return false; const a = z[1] * 100 + z[0], e = z[3] * 100 + z[2]; return a <= e ? x >= a && x <= e : x >= a || x <= e; }, l = kSaison();
  return [(l.find(s => KSAI.includes(s.n) && inn(s.z)) || { n: 'Winter' }).n, ...l.filter(s => KAKT.includes(s.n) && inn(s.z)).map(s => s.n)];
}
const kSais = id => kM(id).s?.length ? kM(id).s : ['*'];
const kDrauf = (id, on = kJetzt()) => !kM(id).raus && (kSais(id).includes('*') || kSais(id).some(s => on.includes(s)));
const kPos = m => { if (kM(m.id).o != null) return kM(m.id).o; const i = KB.reihe.indexOf(m.name); return i < 0 ? 900 : i; };
const kSort = l => [...l].sort((a, b) => (a.menu_categories?.sort_order ?? 99) - (b.menu_categories?.sort_order ?? 99) || String(a.menu_categories?.name).localeCompare(b.menu_categories?.name, 'de') || kPos(a) - kPos(b) || a.name.localeCompare(b.name, 'de', { numeric: true }));
// Vor jeder Änderung den neuesten Stand holen, damit ein zweites Gerät nichts überschreibt.
async function kSave(fn) {
  const H = S.hotelId, c = sbClient(), r = must(await c.from('hb_einstellungen').select('*').eq('hotel_id', H).maybeSingle()); if (H !== S.hotelId) throw Error('Hotel gewechselt');
  if (r?.setup) S.setup = { ...S.setup, ...r.setup }; const k = S.setup.karte = { m: {}, ...(S.setup.karte || {}) }; k.m = { ...k.m }; fn(k); persist('settings');
}
const KCOLS = 'id, category_id, name, description, price, allergens, is_vegetarian, is_vegan, is_available, menu_categories(name, sort_order)';
LOAD.menu = async (c, H) => must(await c.from('menu_items').select(KCOLS).eq('hotel_id', H).limit(2000));
LOAD.menucats = async (c, H) => must(await c.from('menu_categories').select('id, name, sort_order').eq('hotel_id', H).limit(200));

// Preisvorschläge und Vorlagen aus dem Kalkulator, nur zum Ansehen
const KV = { l: null, at: 0 };
async function kVorschlag() {
  if (!onPc() || !Local.list || Date.now() - KV.at < 20000) return; KV.at = Date.now();
  try {
    const r = await fetch('/__karte', { headers: HBH, cache: 'no-store' }); if (!r.ok) throw 0; const b = (await r.json()).blatt, v = (s, a) => b[s]?.[a] ?? '', t = (s, a) => String(v(s, a)).trim(), l = [];
    for (let i = 9; i <= 108; i++) if (t('Preise', 'B' + i)) l.push({ name: t('Preise', 'B' + i), v: +v('Preise', 'I' + i) || 0 });
    for (let i = 5; i <= 104; i++) { const x = l.find(y => y.name === t('Karte', 'B' + i)); if (x) Object.assign(x, { g: t('Karte', 'A' + i), text: t('Karte', 'C' + i), a: t('Karte', 'E' + i).split(/[,;.\s]+/).filter(Boolean) }); }
    for (let i = 8; i <= 107; i++) if (t('Getränke', 'B' + i)) l.push({ name: (t('Getränke', 'B' + i) + ' ' + t('Getränke', 'G' + i)).trim(), v: +v('Getränke', 'N' + i) || 0, g: t('Getränke', 'C' + i), text: t('Getränke', 'D' + i), a: t('Getränke', 'E' + i).split(/[,;.\s]+/).filter(Boolean) });
    KV.l = l;
  } catch { KV.l = null; }
}
const kFind = n => KV.l?.find(x => same(x.name) === same(n));

let menuSearch = '';
function menuPage() {
  const z = need('menu'), own = canDelete(); need('menucats'); if (own) kVorschlag(); const on = kJetzt();
  return head(tr('menu'), own ? 'Hier ändern, dann stimmt es überall: Gäste-App, gedruckte Karte und Aushang draußen.' : 'Was aus ist, können Gäste nicht mehr bestellen.', `<div class="btnrow">${own ? '<button class="btn primary" onclick="kForm()">+ Gericht oder Getränk</button>' : ''}${hasApp('speisekarten') ? `<button class="btn" onclick="openApp('speisekarten')">Karte drucken</button>` : ''}</div>`) + kHinweis() + karteCard() + `<div id="entryForm"></div><section class="card"><input class="search" type="search" placeholder="Gericht suchen" aria-label="Gericht suchen" value="${esc(menuSearch)}" oninput="menuSearch=this.value;kFilter()">${lazyBox(z, 'menu', d => {
    const groups = {}; kSort(d).forEach(m => (groups[m.menu_categories?.name || 'Sonstiges'] ??= []).push(m));
    return Object.entries(groups).map(([g, l]) => `<div class="kgrp"><h2 class="sub">${esc(g)}</h2>${l.map(m => {
      const da = kDrauf(m.id, on), s = kSais(m.id), tag = kM(m.id).raus ? 'nicht auf der Karte' : !da ? 'nur ' + s.join(', ') : s.includes('*') ? '' : s.join(', ');
      return `<div class="row krow ${da ? '' : 'faded'}" data-n="${esc(same(m.name))}"><div><b>${esc(m.name)}</b> <b class="kpreis">${eur(m.price)}</b>${tag ? ` <span class="tag">${esc(tag)}</span>` : ''}<small>${esc(m.description || '')}${m.allergens?.length ? `${m.description ? '<br>' : ''}Allergene: ${esc(m.allergens.map(a => ALLERGDE[a] || a).join(', '))}` : ''}</small></div><div class="btnrow">${own ? `<button class="btn" onclick="kForm('${esc(m.id)}')">Ändern</button>` : ''}${da ? `<button class="btn ${m.is_available ? '' : 'danger'}" onclick="toggleDish('${esc(m.id)}',${!m.is_available})">${m.is_available ? 'Verfügbar' : 'Ist aus'}</button>` : ''}</div></div>`;
    }).join('')}</div>`).join('') || '<div class="empty">Noch keine Gerichte angelegt.</div>';
  })}</section>${own ? kTexte() : ''}`;
}
function kFilter() { const q = same(menuSearch); document.querySelectorAll('.krow').forEach(r => r.hidden = !!q && !r.dataset.n.includes(q)); document.querySelectorAll('.kgrp').forEach(g => g.hidden = ![...g.querySelectorAll('.krow')].some(r => !r.hidden)); }
function toggleDish(id, on) { act(c => c.from('menu_items').update({ is_available: on }).eq('id', id).select('id'), on ? 'Wieder verfügbar' : 'Als „aus“ markiert', 'menu').then(() => karteSync()); }

function kForm(id) {
  const all = Lazy.menu?.data || [], m = all.find(x => x.id === id), cats = Lazy.menucats?.data || [], g = m?.menu_categories?.name || '', s = m ? kSais(id) : ['*'], a = kKurz(m?.allergens);
  const names = [...new Set([...cats.map(c => c.name), ...KB.gruppen, ...KB.ggr])], opt = l => l.map(n => `<option ${n === g ? 'selected' : ''}>${esc(n)}</option>`).join(''), gl = m ? kSort(all.filter(x => x.category_id === m.category_id)) : [];
  const ck = (n, v, on, l) => `<label class="check"><input type="checkbox" name="${n}" value="${esc(v)}" ${on ? 'checked' : ''}> ${esc(l)}</label>`;
  openForm(`<h2 class="wide">${m ? esc(m.name) + ' ändern' : 'Neu auf die Karte'}</h2><input type="hidden" name="id" value="${esc(id || '')}">` +
    fld('Name', `<input name="name" required maxlength="120" value="${esc(m?.name)}" list="kvor" oninput="kHint()" ${m ? '' : 'onchange="kVorlage()"'}><datalist id="kvor">${m ? '' : (KV.l || []).map(x => `<option value="${esc(x.name)}">`).join('')}</datalist><small class="muted">Bei Getränken die Größe dahinter, z. B. Pils 0,3 l</small>`) +
    fld('Preis in Euro', `<input name="price" required inputmode="decimal" maxlength="10" value="${m ? (+m.price).toFixed(2).replace('.', ',') : ''}"><small class="muted" id="khint"></small>`) +
    fld('Gruppe', `<select name="group" required>${m ? '' : '<option value="">Bitte wählen</option>'}<optgroup label="Speisen">${opt(names.filter(n => !kDrink(n)))}</optgroup><optgroup label="Getränke">${opt(names.filter(kDrink))}</optgroup></select>`) +
    fld('Auf der Karte', `<select name="raus"><option value="">Ja</option><option value="1" ${kM(id).raus ? 'selected' : ''}>Nein, nur aufheben</option></select>`) +
    fld('Beschreibung', `<textarea name="text" rows="2" maxlength="400">${esc(m?.description)}</textarea>`, 'wide') +
    `<fieldset class="wide kbox"><legend>Allergene</legend><div class="checks">${Object.entries(KB.allergene).filter(([k]) => isNaN(k)).map(([k, l]) => ck('a', k, a.includes(k), l)).join('')}</div></fieldset>
    <details class="wide" ${a.some(k => !isNaN(k)) ? 'open' : ''}><summary>Zusatzstoffe</summary><div class="checks">${Object.entries(KB.allergene).filter(([k]) => !isNaN(k)).map(([k, l]) => ck('a', k, a.includes(k), l)).join('')}</div></details>
    <div class="wide checks">${ck('veg', '1', m?.is_vegetarian, 'Vegetarisch')}${ck('vegan', '1', m?.is_vegan, 'Vegan')}</div>
    <details class="wide" ${s.includes('*') ? '' : 'open'}><summary>Saison: ${s.includes('*') ? 'das ganze Jahr' : esc(s.join(', '))}</summary><div class="checks">${ck('s', '*', s.includes('*'), 'Ganzes Jahr')}${KALL.map(n => ck('s', n, s.includes(n), n)).join('')}</div></details>` +
    (gl.length > 1 ? fld('Platz in der Gruppe', `<input type="number" name="pos" min="1" max="${gl.length}" value="${gl.indexOf(m) + 1}">`) : '') +
    (m ? `<div class="field"><label>Löschen</label><button type="button" class="btn danger" onclick="kDel('${esc(id)}')">Ganz löschen</button></div>` : ''), 'kSubmit(event)');
  kHint(); document.getElementById('entryForm').scrollIntoView({ block: 'start' });
}
function kHint() { const f = document.querySelector('#entryForm form'), h = document.getElementById('khint'); if (!f || !h) return; const v = kFind(f.elements.name.value); h.innerHTML = v ? v.v ? `Vorschlag aus dem Kalkulator: ${eur(v.v)} <button type="button" class="linkbtn" onclick="this.form.elements.price.value='${v.v.toFixed(2).replace('.', ',')}';formTouched=true">Übernehmen</button>` : 'Kein Vorschlag: Im Kalkulator fehlt das Rezept.' : ''; }
function kVorlage() {
  const f = document.querySelector('#entryForm form'), v = f && kFind(f.elements.name.value); if (!v || !v.g || f.elements.text.value) return;
  f.elements.text.value = v.text || ''; if ([...f.elements.group.options].some(o => o.value === v.g)) f.elements.group.value = v.g;
  f.querySelectorAll('[name=a]').forEach(x => x.checked = v.a?.includes(x.value)); toast('Aus dem Kalkulator ausgefüllt. Bitte Allergene prüfen.');
}
async function kSubmit(e) {
  e.preventDefault(); const f = new FormData(e.target), t = k => String(f.get(k) || '').trim(), id = t('id'), all = Lazy.menu?.data || [], old = all.find(x => x.id === id), name = t('name').replace(/\s+/g, ' '), g = t('group'), pt = t('price').replace(/\s*€$/, ''), p = /^\d{1,4}([.,]\d{1,2})?$/.test(pt) ? +pt.replace(',', '.') : null;
  if (!p) return toast('Bitte den Preis wie 12,90 eintragen.');
  if (all.some(x => x.id !== id && same(x.name) === same(name))) return toast(`„${name}“ gibt es schon.`);
  if (old && Math.abs(p - old.price) > old.price * .4 && !confirm(`Der Preis ändert sich stark: ${eur(old.price)} → ${eur(p)}. Stimmt das?`)) return;
  let s = f.getAll('s'); if (!s.length || s.includes('*')) s = ['*']; const raus = !!t('raus'), pos = Math.max(1, parseInt(t('pos')) || 0), done = busyForm(e), H = S.hotelId, c = sbClient();
  const vegan = !!t('vegan'), bekannt = Object.keys(KB.allergene).map(kCode), al = [...f.getAll('a').map(kCode), ...(old?.allergens || []).filter(x => !bekannt.includes(x))];
  const row = { name, description: t('text') || null, price: Math.round(p * 100) / 100, allergens: al, is_vegetarian: vegan || !!t('veg'), is_vegan: vegan };
  if (old && old.name !== name) Object.assign(row, { name_en: null, name_nl: null, name_ru: null }); if (old && (old.description || null) !== row.description) Object.assign(row, { description_en: null, description_nl: null, description_ru: null }); // alte Übersetzung passt nicht mehr
  try {
    let cat = (Lazy.menucats?.data || []).find(x => same(x.name) === same(g));
    if (!cat) cat = must(await c.from('menu_categories').insert({ hotel_id: H, name: g, sort_order: 10 + ([...KB.gruppen, ...KB.ggr].indexOf(g) + 1 || 90) }).select('id, name'))[0];
    row.category_id = cat.id; const da = !raus && (s.includes('*') || s.some(x => kJetzt().includes(x))), weg = kM(id).weg;
    if (!old) row.is_available = da; else if (!da && old.is_available) row.is_available = false; else if (da && weg) row.is_available = true;
    const r = must(old ? await c.from('menu_items').update(row).eq('id', id).select('id') : await c.from('menu_items').insert({ hotel_id: H, ...row }).select('id')); if (!r?.length) throw Error('Der Eintrag ist nicht mehr da oder gesperrt.');
    const nid = r[0].id, gl = kSort(all.filter(x => x.id !== nid && x.category_id === cat.id)).map(x => x.id); gl.splice(old && old.category_id === cat.id && t('pos') ? pos - 1 : gl.length, 0, nid);
    await kSave(k => { gl.forEach((x, i) => k.m[x] = { ...k.m[x], o: i }); const n = { ...k.m[nid], s }; raus ? n.raus = 1 : delete n.raus; !da && (weg || !old || old.is_available) ? n.weg = 1 : delete n.weg; k.m[nid] = n; });
    addAudit(old ? `Speisekarte: ${name} geändert${+old.price !== row.price ? ` (${eur(old.price)} → ${eur(row.price)})` : ''}` : `Speisekarte: ${name} neu für ${eur(row.price)}`);
    formTouched = false; e.target.remove(); toast('Gespeichert. Karte und Aushang werden angepasst.'); await Promise.all([refresh('menu'), refresh('menucats')]); render(); karteSync();
  } catch (x) { done(); toast(/fetch|network|load failed/i.test(x.message) ? 'Keine Verbindung. Bitte noch einmal versuchen.' : /row-level|permission/i.test(x.message) ? 'Dafür fehlt die Berechtigung.' : 'Nicht gespeichert: ' + x.message); }
}
async function kDel(id) {
  const m = Lazy.menu?.data?.find(x => x.id === id); if (!m || !await loeschOk(`„${m.name}“ ganz löschen? Das lässt sich nicht rückgängig machen.`)) return;
  const { data, error } = await sbClient().from('menu_items').delete().eq('id', id).select('id');
  if (error || !data?.length) return toast(error && /foreign key|violates/i.test(error.message) ? 'Das wurde schon bestellt und lässt sich nicht löschen. Bitte „Auf der Karte: Nein“ wählen.' : 'Nicht gelöscht. Bitte noch einmal versuchen.');
  addAudit(`Speisekarte: ${m.name} gelöscht`); formTouched = false; try { await kSave(k => { delete k.m[id]; }); } catch {} document.querySelector('#entryForm form')?.remove(); toast('Gelöscht'); await refresh('menu'); render(); karteSync();
}

// Überschriften, Saisonzeiten und Fußzeile
const kDat = (d, m) => d && m ? `${d}.${m}.` : '';
function kTexte() {
  return `<section class="card gap"><details><summary>Kartentexte und Saisonzeiten</summary><form onsubmit="kTexteSave(event)"><div class="formgrid">${fld('Zeile unter dem Namen', `<input name="unter" maxlength="80" value="${esc(kTxt('unter'))}">`)}${fld('Fußzeile', `<input name="fuss" maxlength="200" value="${esc(kTxt('fuss'))}">`)}</div>
    <div class="scroll"><table class="roster"><thead><tr><th>Karte</th><th>Von</th><th>Bis</th><th>Text auf der Karte</th></tr></thead><tbody>${kSaison().map((s, i) => `<tr><th>${esc(s.n)}</th><td><input class="mini" name="v${i}" size="6" value="${kDat(s.z[0], s.z[1])}" placeholder="1.6." aria-label="${esc(s.n)} von"></td><td><input class="mini" name="b${i}" size="6" value="${kDat(s.z[2], s.z[3])}" placeholder="31.8." aria-label="${esc(s.n)} bis"></td><td><input class="mini kbreit" name="t${i}" maxlength="150" value="${esc(s.t)}" aria-label="${esc(s.n)} Text"></td></tr>`).join('')}</tbody></table></div><button class="btn primary">Speichern</button></form></details></section>`;
}
async function kTexteSave(e) {
  const f = formVals(e), z = {}, tage = [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], dat = x => { if (!x) return [0, 0]; const m = /^(\d{1,2})\.\s*(\d{1,2})\.?$/.exec(x); return m && +m[2] >= 1 && +m[2] <= 12 && +m[1] >= 1 && +m[1] <= tage[+m[2]] ? [+m[1], +m[2]] : null; };
  for (const [i, s] of KB.saison.entries()) { const v = dat(f['v' + i]), b = dat(f['b' + i]); if (!v || !b || !v[0] !== !b[0]) return toast(`${s.n}: Bitte Von und Bis wie „1.6.“ eintragen.`); z[s.n] = { z: [...v, ...b], t: f['t' + i] }; }
  try { await kSave(k => { k.t = { unter: f.unter, fuss: f.fuss }; k.z = z; }); formTouched = false; addAudit('Kartentexte und Saisonzeiten geändert'); toast(tr('saved_')); render(); karteSync(); } catch { toast('Nicht gespeichert. Bitte noch einmal versuchen.'); }
}

// ---------- Abgleich: alle 15 Sekunden am PC
const KS = { busy: false, err: '', at: 0, da: null, laeuft: null, k: '' };
const ksList = a => [...(a || [])].sort().join('|');
const ksBase = (H, v) => { const n = 'hb-karte19-' + H; try { if (v) { localStorage.setItem(n, JSON.stringify(v)); return v; } return JSON.parse(localStorage.getItem(n)) || {}; } catch { return {}; } };
const kHaus = () => same(S.property) === same(KB.name); // nur dieses Hotel hängt draußen
const ksOn = () => onPc() && isCloud() && Cloud.ready && isAdmin() && !demoHotel() && kHaus() && (Local.list || []).some(a => a.id === 'speisekarten');
function kBlatt(menu) {
  const ger = [], getr = []; kSort(menu).filter(m => !kM(m.id).raus && +m.price > 0).forEach(m => {
    const g = m.menu_categories?.name || 'Sonstiges', a = kKurz(m.allergens), s = kSais(m.id), p = Math.round(m.price * 100) / 100;
    if (!kDrink(g)) return ger.push({ g, n: m.name, b: m.description || '', p, a, v: !!(m.is_vegetarian || m.is_vegan), s });
    const [n, mg] = kSize(m.name), nur = s.includes('*') ? [] : s, alt = getr.find(x => x.n === n && x.g === g && x.nur.join() === nur.join()); if (alt) { alt.sz.push({ m: mg, p }); alt.a = [...new Set([...alt.a, ...a])]; alt.b ||= m.description || ''; } else getr.push({ n, g, b: m.description || '', a, sz: [{ m: mg, p }], nur });
  });
  const gr = l => [...new Set(l.map(x => x.g))], d = { gerichte: ger, gruppen: [...KB.gruppen.filter(g => gr(ger).includes(g)), ...gr(ger).filter(g => !KB.gruppen.includes(g))], saison: kSaison(), allergene: KB.allergene, getr, ggr: [...KB.ggr.filter(g => gr(getr).includes(g)), ...gr(getr).filter(g => !KB.ggr.includes(g))], name: S.property, unter: kTxt('unter'), fuss: kTxt('fuss') };
  let h = 5381; for (const x of JSON.stringify(d)) h = (h * 33 ^ x.codePointAt(0)) >>> 0; return { k: h.toString(36) + '-' + (ger.length + getr.length), ...d };
}
async function karteSync() {
  if (Hin_ruht() || !isCloud() || !Cloud.ready || !isAdmin() || KS.busy || (KS.at && !ksOn() && Date.now() - KS.at < 300000 && KS.H === S.hotelId && KS.tag === ymd())) return;
  KS.busy = true; const H = S.hotelId, vor = [KS.err, KS.da, KS.laeuft, !!KS.at].join();
  try {
    const c = sbClient(), menu = must(await c.from('menu_items').select(KCOLS).eq('hotel_id', H).limit(2000)); if (H !== S.hotelId) return; let neu = 0;
    const setz = async (m, on, txt) => { const r = must(await c.from('menu_items').update({ is_available: on }).eq('id', m.id).select('id')); if (!r?.length) throw Error(`„${m.name}“ ließ sich nicht ändern.`); m.is_available = on; neu++; addAudit(`Speisekarte: ${m.name} ${txt}`); };
    // Saison: Was gerade nicht auf der Karte steht, ist auch in der Gäste-App aus und kommt von selbst wieder.
    const heute = kJetzt(), wegNeu = [], wegWeg = []; for (const m of menu) { const da = kDrauf(m.id, heute); if (!da && m.is_available) { await setz(m, false, 'nicht mehr auf der Karte'); wegNeu.push(m.id); } else if (da && kM(m.id).weg) { if (!m.is_available) await setz(m, true, 'wieder auf der Karte'); wegWeg.push(m.id); } }
    if (wegNeu.length || wegWeg.length) await kSave(k => { wegNeu.forEach(i => k.m[i] = { ...k.m[i], weg: 1 }); wegWeg.forEach(i => { k.m[i] = { ...k.m[i] }; delete k.m[i].weg; }); });
    if (ksOn()) {
      // „Ist aus“: Wer zuletzt geändert hat, gilt. Beim allerersten Mal gilt „aus“.
      const a = await pc('/__aus'), base = ksBase(H), P = new Map((a.off || []).map(n => [same(n), n])), B = base.off ? new Set(base.off) : null, soll = new Map(P), st = new Map(), jetzt = [];
      menu.filter(m => kDrauf(m.id, heute)).forEach(m => { const n = kStamm(m), s = same(n); if (!st.has(s)) st.set(s, { n, l: [] }); st.get(s).l.push(m); });
      for (const [s, x] of st) {
        const p = P.has(s), g = x.l.every(m => !m.is_available), w = p === g ? p : !B ? true : p !== B.has(s) ? p : g; if (w) jetzt.push(s);
        if (w !== g) for (const m of x.l) if (m.is_available === w) await setz(m, !w, w ? 'ist aus' : 'wieder da'); if (w && !p) soll.set(s, x.n); if (!w && p) soll.delete(s);
      }
      if (ksList(soll.keys()) !== ksList(P.keys())) await pc('/__aus', { off: [...soll.values()] }); ksBase(H, { off: jetzt });
      if (H !== S.hotelId || !ksOn()) return; const d = kBlatt(menu); if (d.gerichte.length || d.getr.length) { let q = a; if (a.datei !== d.k) { await pc('/__aushang', d); await new Promise(r => setTimeout(r, 2500)); q = await pc('/__aus'); } KS.k = d.k; KS.laeuft = !!q.laeuft; KS.da = q.k === d.k; }
    }
    if (neu) { delete Lazy.menu; if (S.page === 'menu') safeRender(); } KS.err = ''; KS.at = Date.now(); KS.H = H; KS.tag = ymd();
  } catch (e) { KS.err = /fetch/i.test(e.message) ? 'Keine Verbindung zum Internet.' : e.message; } finally { KS.busy = false; if (S.page === 'menu' && vor !== [KS.err, KS.da, KS.laeuft, !!KS.at].join()) safeRender(); }
}
setInterval(() => karteSync(), 15000); setTimeout(() => karteSync(), 6000);
function karteCard() {
  if (!isCloud() || !canDelete() || demoHotel()) return ''; const box = (c, t) => `<div class="notice ${c} gapb">${t}</div>`;
  if (!kHaus()) return onPc() ? box('', `Änderungen gehen an die Gäste-App. Auf dem Aushang draußen steht nur die Karte vom ${esc(KB.name)}.`) : '';
  if (!onPc()) return box('', 'Die Gäste-App ist sofort aktuell. Karte und Aushang folgen, sobald HausPilot am PC offen ist.');
  if (!hasApp('speisekarten')) return ''; if (KS.err) return box('red', esc(KS.err)); if (!KS.at || KS.laeuft === null) return box('', 'Karte und Aushang werden geprüft …');
  if (KS.da) return box('green', 'Gäste-App, Speisekarten-App und Aushang draußen sind auf dem gleichen Stand.');
  return KS.laeuft ? box('amber', '<b>Der Aushang läuft noch mit dem alten Programm</b>Bitte das schwarze Fenster „Speisekarte“ schließen und die Karte neu öffnen. Ist kein Fenster zu sehen, den PC einmal neu starten.') : box('amber', '<b>Der Aushang ist nicht gestartet</b>Die neue Karte liegt bereit und erscheint, sobald er läuft. <button class="btn" onclick="openApp(\'speisekarten\')">Jetzt starten</button>');
}
const karteAlerts = () => canDelete() && ksOn() && KS.at && KS.laeuft && !KS.da ? [{ level: 'amber', title: 'Aushang bitte neu starten', text: 'Er zeigt noch die alte Speisekarte.', go: 'menu', key: 'karte' }] : [];

// ---------- v19: Recht aktuell
// Tabelle hb_recht: wird wöchentlich aus dem Netz abgeglichen (hb_recht_setzen). Ohne Tabelle gilt die mitgelieferte Fassung.
const RECHT0 = [{"id": "mindestlohn", "bereich": "Löhne", "titel": "Mindestlohn", "wert": "14,60 € je Stunde", "text": "Gilt für alle ab 18, auch für Minijobber. Für Azubis gelten eigene Sätze.", "todo": "Alle Stundenlöhne unter 14,60 € anheben und die Stunden der Minijobber neu rechnen.", "ab": "2027-01-01", "status": "gilt", "quellen": [{"n": "DEHOGA Berlin", "u": "https://dehoga-berlin.de/2026/11/23/was-sich-2027-fuer-unternehmen-aendert/"}], "zahl": 14.6, "alt": "13,90 € je Stunde (2026)", "stand": "2026-12-27"}, {"id": "minijob", "bereich": "Löhne", "titel": "Minijob-Grenze", "wert": "633 € im Monat", "text": "Beim Mindestlohn sind das rund 43 Stunden im Monat. Mehrere Minijobs einer Person werden zusammengezählt.", "todo": "Bei jedem Minijobber nach weiteren Jobs fragen und die Antwort aufheben.", "ab": "2027-01-01", "status": "gilt", "quellen": [{"n": "IHK Hannover", "u": "https://www.ihk.de/hannover/hauptnavigation/recht/aktuell3/minijobverdienstgrenze-steigt-zum-1-januar-2027-7253226"}], "zahl": 633, "alt": "603 € im Monat (2026)", "stand": "2026-12-27"}, {"id": "minijob-abgaben", "bereich": "Löhne", "titel": "Abgaben für Minijobs", "wert": "35,64 %", "text": "Der Beitrag zur Krankenversicherung steigt von 13 auf 17,5 %. Dazu kommen 15 % Rente, 2 % Steuer und die Umlagen (Stand 2026).", "todo": "Personalkosten mit dem neuen Satz rechnen.", "ab": "2027-01-01", "status": "gilt", "quellen": [{"n": "Minijob-Zentrale", "u": "https://magazin.minijob-zentrale.de/minijob-pauschalbeitrag-zur-krankenversicherung-2027/"}, {"n": "finanz.de", "u": "https://www.finanz.de/news/minijob-teurer-2027-pauschsteuer-kosten-10994/"}, {"n": "AOK", "u": "https://www.aok.de/fk/jahreswechsel/aenderungen-bei-minijobs/"}], "zahl": 35.64, "alt": "rund 31,17 % (2026)", "stand": "2026-12-27"}, {"id": "minijob-reform", "bereich": "Löhne", "titel": "Minijob: weitere Änderungen", "wert": "noch nicht beschlossen", "text": "Geplant sind 5 statt 2 % Pauschsteuer. Außerdem wird überlegt, die Grenze bei 633 € festzuschreiben und die Befreiung von der Rente fast ganz zu streichen.", "todo": "Abwarten, noch nichts ändern.", "ab": null, "status": "geplant", "quellen": [{"n": "finanz.de", "u": "https://www.finanz.de/news/minijob-teurer-2027-pauschsteuer-kosten-10994/"}, {"n": "Tophotel", "u": "https://www.tophotel.de/diese-aenderungen-kommen-2027-auf-das-gastgewerbe-zu-392026/"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "azubi-lohn", "bereich": "Azubis und Personal", "titel": "Mindestvergütung für Azubis", "wert": "764 € / 902 € / 1.031 €", "text": "Erstes, zweites und drittes Lehrjahr, wenn die Ausbildung 2027 beginnt. Der Betrag muss jedes Jahr steigen.", "todo": "In neue Ausbildungsverträge mindestens diese Sätze schreiben.", "ab": "2027-01-01", "status": "gilt", "quellen": [{"n": "BIBB", "u": "https://www.bibb.de/de/pressemitteilung_229684.php"}], "zahl": 764, "alt": "724 € / 854 € / 977 € (Beginn 2026)", "stand": "2026-12-27"}, {"id": "sachbezug", "bereich": "Löhne", "titel": "Freies Essen und Zimmer für Personal", "wert": "2,43 € Frühstück, 4,70 € Mittag oder Abend", "text": "Ein kostenloses Zimmer zählt mit 289 € im Monat, bei Azubis gilt ein Abschlag von 15 %. Beides gehört zum Lohn, darauf können Steuer und Abgaben anfallen.", "todo": "Dem Lohnbüro melden, wer kostenlos isst oder wohnt.", "ab": "2027-01-01", "status": "gilt", "quellen": [{"n": "DAK", "u": "https://www.dak.de/arbeitgeber-portal/sozialversicherung/beitragssaetze-rechengroessen/sachbezugswerte-2027_62830"}], "zahl": null, "alt": "2,37 € und 4,57 €, Zimmer 285 € (2026)", "stand": "2026-12-27"}, {"id": "zuschlaege", "bereich": "Löhne", "titel": "Sonntags-, Feiertags- und Nachtzuschläge", "wert": "freiwillig, bis 50 € Grundlohn steuerfrei", "text": "Steuerfrei sind bis zu 25 % nachts, 50 % sonntags und 125 % an Feiertagen. Es ist geplant, die Grenze für Sonntag und Feiertag auf 75 € anzuheben.", "todo": "Zuschläge im Lohn getrennt ausweisen und die Stunden aufschreiben.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 3b EStG", "u": "https://www.gesetze-im-internet.de/estg/__3b.html"}, {"n": "Tophotel", "u": "https://www.tophotel.de/diese-aenderungen-kommen-2027-auf-das-gastgewerbe-zu-392026/"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "zeiterfassung", "bereich": "Arbeitszeit", "titel": "Stunden aufschreiben", "wert": "spätestens nach 7 Tagen, 2 Jahre aufheben", "text": "In der Gastronomie müssen Beginn, Ende und Dauer jeder Schicht aufgeschrieben werden. Eine Pflicht zur elektronischen Form gibt es noch nicht.", "todo": "Alle über die Stempeluhr in HausPilot buchen lassen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 17 MiLoG", "u": "https://www.gesetze-im-internet.de/milog/__17.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "arbeitszeit", "bereich": "Arbeitszeit", "titel": "Höchstarbeitszeit, Pausen und Ruhezeit", "wert": "8 Stunden am Tag, höchstens 10", "text": "Über 6 Stunden: 30 Minuten Pause, über 9 Stunden: 45 Minuten. Zwischen zwei Diensten 11 Stunden Ruhe. In der Gastronomie sind 10 Stunden erlaubt, wenn das innerhalb von vier Wochen ausgeglichen wird.", "todo": "Im Dienstplan auf späte und frühe Dienste hintereinander achten.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: Arbeitszeitgesetz", "u": "https://www.gesetze-im-internet.de/arbzg/BJNR117100994.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "arbeitszeit-reform", "bereich": "Arbeitszeit", "titel": "Wochenarbeitszeit statt 8-Stunden-Tag", "wert": "noch nicht beschlossen", "text": "Der Entwurf vom Juni 2026 sieht eine Wochengrenze und elektronische Zeiterfassung vor. Im Arbeitsrechtspaket vom 18.11.2026 steht beides nicht.", "todo": "Weiter nach den heutigen Regeln planen.", "ab": null, "status": "geplant", "quellen": [{"n": "Dienstplankompass", "u": "https://dienstplankompass.de/ratgeber/arbeitszeitgesetz/"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "sonntag", "bereich": "Arbeitszeit", "titel": "Arbeit an Sonn- und Feiertagen", "wert": "15 freie Sonntage im Jahr", "text": "Für einen Sonntag gibt es innerhalb von zwei Wochen einen freien Tag, für einen Feiertag innerhalb von acht Wochen.", "todo": "Freie Sonntage je Mitarbeiter im Dienstplan mitzählen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 11 ArbZG", "u": "https://www.gesetze-im-internet.de/arbzg/__11.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "urlaub", "bereich": "Arbeitszeit", "titel": "Mindesturlaub", "wert": "20 Tage bei einer 5-Tage-Woche", "text": "Das gilt auch für Minijobber, je nach Arbeitstagen pro Woche. Beispiel: 2 Tage pro Woche sind 8 Urlaubstage im Jahr.", "todo": "Urlaub auch für Minijobber eintragen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 3 BUrlG", "u": "https://www.gesetze-im-internet.de/burlg/__3.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "jugendliche", "bereich": "Azubis und Personal", "titel": "Mitarbeiter unter 18", "wert": "höchstens 8 Stunden, bis 22 Uhr", "text": "Ab 16 darf in Gaststätten bis 22 Uhr gearbeitet werden. Höchstens 40 Stunden und 5 Tage pro Woche. Mindestens zwei Sonntage im Monat müssen frei sein.", "todo": "Vor dem ersten Tag die ärztliche Erstuntersuchung zeigen lassen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: Jugendarbeitsschutz", "u": "https://www.gesetze-im-internet.de/jarbschg/BJNR009650976.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "sofortmeldung", "bereich": "Azubis und Personal", "titel": "Neue Mitarbeiter sofort melden", "wert": "spätestens zum Arbeitsbeginn", "text": "In der Gastronomie muss jeder Neue vor oder beim ersten Dienst gemeldet sein. Alle müssen einen Ausweis dabeihaben.", "todo": "Vor dem ersten Dienst Daten ans Lohnbüro geben und schriftlich auf die Ausweispflicht hinweisen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 28a SGB IV", "u": "https://www.gesetze-im-internet.de/sgb_4/__28a.html"}, {"n": "Gesetz: § 2a SchwarzArbG", "u": "https://www.gesetze-im-internet.de/schwarzarbg_2004/__2a.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "ausbilder", "bereich": "Azubis und Personal", "titel": "Wer ausbilden darf", "wert": "Ausbilderschein und passender Beruf", "text": "Der Ausbilderschein allein reicht nicht. Es braucht auch jemanden mit passendem Berufsabschluss oder eine Anerkennung.", "todo": "Für jeden Beruf mit der IHK klären, wer eingetragen wird.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 30 BBiG", "u": "https://www.gesetze-im-internet.de/bbig_2005/__30.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "uebergang", "bereich": "Azubis und Personal", "titel": "Übernahme: Mitarbeiter gehen mit über", "wert": "alle Verträge bleiben bestehen", "text": "Wer einen Betrieb übernimmt, übernimmt auch die Arbeitsverträge. Wegen der Übernahme darf niemandem gekündigt werden.", "todo": "Alle Verträge, Urlaubsstände und Überstunden vorher zeigen lassen. Mitarbeiter schriftlich informieren.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 613a BGB", "u": "https://www.gesetze-im-internet.de/bgb/__613a.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "mwst", "bereich": "Steuer und Kasse", "titel": "Mehrwertsteuer", "wert": "7 % Speisen und Zimmer, 19 % Getränke", "text": "Bei einem Gesamtpreis für Essen und Getränke darf der Getränkeanteil mit 30 % angesetzt werden. Beim Zimmerpreis mit Extras sind es 15 % zu 19 %.", "todo": "In der Kasse und bei Pauschalen die Aufteilung prüfen.", "ab": "2026-01-01", "status": "gilt", "quellen": [{"n": "IHK Schwerin", "u": "https://www.ihk.de/schwerin/standort-westmecklenburg/tourismus-und-gastgewerbe/rechtsfragen/steuersaetze-in-gastronomie-und-hotellerie-4835520"}, {"n": "IHK Hanau", "u": "https://www.ihk.de/hanau/recht/rechtsgebiete/steuern/mehrwertsteuersenkung-fuer-die-gastronomie-ab-2026-7005672"}], "zahl": null, "alt": "19 % auf Speisen im Lokal (2025)", "stand": "2026-12-27"}, {"id": "erechnung", "bereich": "Steuer und Kasse", "titel": "E-Rechnung an Firmen", "wert": "Pflicht ab 2028 bei bis zu 800.000 € Umsatz", "text": "Betriebe mit mehr als 800.000 € Umsatz im Jahr 2026 müssen schon ab Januar 2027. Empfangen muss sie jeder Betrieb seit 2025. Privatgäste sind nicht betroffen.", "todo": "2027 das Rechnungsprogramm umstellen, damit es ab Januar 2028 läuft.", "ab": "2028-01-01", "status": "kommt", "quellen": [{"n": "DIHK", "u": "https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/recht-regeln-und-sicherheit/e-rechnung-2027-endet-fuer-groessere-betriebe-die-allgemeine-uebergangsfrist--194590"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "kasse", "bereich": "Steuer und Kasse", "titel": "Kasse", "wert": "TSE, Beleg und Meldung ans Finanzamt", "text": "Eine elektronische Kasse braucht eine gültige Sicherheitseinrichtung (TSE). Jede Kasse muss innerhalb eines Monats gemeldet werden, auch nach einer Übernahme.", "todo": "Nach der Übernahme die Kasse vom Kassenbetreuer auf euch ummelden lassen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 146a AO", "u": "https://www.gesetze-im-internet.de/ao_1977/__146a.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "kassenpflicht", "bereich": "Steuer und Kasse", "titel": "Kassenpflicht ab 100.000 € Umsatz", "wert": "geplant ab 2028", "text": "Das Kabinett hat den Entwurf im September 2026 beschlossen. Der Bundestag berät noch darüber.", "todo": "Mit einer elektronischen Kasse ist nichts zu tun.", "ab": "2028-01-01", "status": "geplant", "quellen": [{"n": "Syntax Steuerberatung", "u": "https://syntax-stb.de/branchen/gastronomie-hotellerie/kassensichv-gastronomie"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "belehrung", "bereich": "Küche und Gäste", "titel": "Belehrung vom Gesundheitsamt", "wert": "vor dem ersten Tag, dann alle 2 Jahre", "text": "Gilt für alle, die mit offenen Lebensmitteln arbeiten, auch für Aushilfen. Die erste Bescheinigung darf bei Arbeitsbeginn höchstens 3 Monate alt sein.", "todo": "Bescheinigung kopieren und die Belehrung alle 2 Jahre im Betrieb wiederholen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 43 IfSG", "u": "https://www.gesetze-im-internet.de/ifsg/__43.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "allergene", "bereich": "Küche und Gäste", "titel": "Allergene auf der Karte", "wert": "14 Stoffe, schriftlich oder auf Nachfrage", "text": "Wer nur mündlich Auskunft gibt, braucht einen gut sichtbaren Hinweis und eine schriftliche Liste in der Küche.", "todo": "Bei jeder Änderung der Karte die Allergene mit prüfen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 4 LMIDV", "u": "https://www.gesetze-im-internet.de/lmidv/__4.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "haccp", "bereich": "Küche und Gäste", "titel": "Hygiene und Temperaturen", "wert": "Eigenkontrolle mit Nachweis", "text": "Jeder Betrieb muss seine Hygiene selbst kontrollieren und das belegen können. Dazu gehören Kühltemperaturen, Reinigung und Schulung.", "todo": "Temperaturen täglich in HausPilot eintragen.", "ab": null, "status": "gilt", "quellen": [{"n": "EU-Verordnung 852/2004", "u": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32004R0852"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "behaelter", "bereich": "Küche und Gäste", "titel": "Eigene Behälter der Gäste", "wert": "müssen befüllt werden", "text": "Wer Essen oder Getränke zum Mitnehmen verkauft, muss saubere Behälter der Gäste befüllen. Das darf nicht teurer sein, und ein Schild muss darauf hinweisen.", "todo": "Schild aufhängen und das Team einweisen.", "ab": "2027-02-12", "status": "kommt", "quellen": [{"n": "IHK Stuttgart", "u": "https://www.ihk.de/stuttgart/branchen/tourismus/aktuelles/verbot-einwegkunststoffe-5163990"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "tierhaltung", "bereich": "Küche und Gäste", "titel": "Haltungsform beim Fleisch", "wert": "für Gastronomie noch offen", "text": "Der Bundestag hat den Start der staatlichen Kennzeichnung auf den 1.10.2027 verschoben. Die Gastronomie soll später dazukommen.", "todo": "Abwarten, noch nichts auf die Karte schreiben.", "ab": null, "status": "geplant", "quellen": [{"n": "gastgewerbe-magazin", "u": "https://gastgewerbe-magazin.de/tierhaltungskennzeichnung-aufschub-fuer-die-gastronomie-73994"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "jugendschutz", "bereich": "Küche und Gäste", "titel": "Alkohol und Jugendliche", "wert": "Bier und Wein ab 16, Schnaps ab 18", "text": "Die Regeln müssen gut sichtbar im Gastraum hängen. Im Zweifel den Ausweis zeigen lassen.", "todo": "Aushang prüfen und neue Leute im Service einweisen.", "ab": null, "status": "gilt", "quellen": [{"n": "Gesetz: § 9 JuSchG", "u": "https://www.gesetze-im-internet.de/juschg/__9.html"}, {"n": "Gesetz: § 3 JuSchG", "u": "https://www.gesetze-im-internet.de/juschg/__3.html"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "preisaushang", "bereich": "Küche und Gäste", "titel": "Preise am Eingang", "wert": "Speisekarte außen, bis 100.000 € Bußgeld", "text": "Neben dem Eingang müssen Preise für die wichtigsten Speisen und Getränke stehen. Im Hotel gehören Zimmer- und Frühstückspreise an den Eingang oder die Rezeption.", "todo": "Der Bildschirm draußen muss immer laufen oder ein Papieraushang hängen.", "ab": "2027-01-01", "status": "gilt", "quellen": [{"n": "Gastro-Piraten", "u": "https://gastro-piraten.de/aushangpflichten-gastronomie/"}], "zahl": null, "alt": "bis 25.000 € Bußgeld (2026)", "stand": "2026-12-27"}, {"id": "aushaenge", "bereich": "Hotel und Haus", "titel": "Aushänge für das Personal", "wert": "Arbeitszeitgesetz, Gleichbehandlung, Erste Hilfe", "text": "Alle müssen die Gesetze jederzeit lesen können, auf Papier oder digital. Bei Jugendlichen kommt das Jugendarbeitsschutzgesetz dazu.", "todo": "Einmal im Jahr prüfen, ob alles hängt und aktuell ist.", "ab": null, "status": "gilt", "quellen": [{"n": "Gastro-Piraten", "u": "https://gastro-piraten.de/aushangpflichten-gastronomie/"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "meldeschein", "bereich": "Hotel und Haus", "titel": "Meldeschein", "wert": "nur noch für ausländische Gäste", "text": "Deutsche Gäste brauchen seit 2025 keinen mehr. Ausländische Gäste unterschreiben am Anreisetag und zeigen den Ausweis. Ein Jahr aufheben, danach innerhalb von 3 Monaten vernichten.", "todo": "Alte Meldescheine fristgerecht vernichten.", "ab": "2025-01-01", "status": "gilt", "quellen": [{"n": "IHK Schwerin", "u": "https://www.ihk.de/schwerin/standort-westmecklenburg/tourismus-und-gastgewerbe/rechtliches/meldeschein-fuer-beherbergungsbetriebe-4839584"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "gaststaette", "bereich": "Hotel und Haus", "titel": "Gaststätte in Hessen anmelden", "wert": "6 Wochen vor dem Start", "text": "Wer Alkohol ausschenkt, meldet das Gewerbe spätestens sechs Wochen vorher bei der Stadt an. Die Unterlagen dürfen höchstens 3 Monate alt sein, zum Beispiel das Führungszeugnis.", "todo": "Bei einer Übernahme rechtzeitig bei der Stadt anmelden.", "ab": null, "status": "gilt", "quellen": [{"n": "IHK Kassel-Marburg", "u": "https://www.ihk.de/kassel-marburg/brancheninformationen/tourismus/eroeffnung-oder-uebernahme-eines-gaststaettengewerbes-4828478"}], "zahl": null, "alt": null, "stand": "2026-12-27"}, {"id": "musik", "bereich": "Hotel und Haus", "titel": "Musik im Haus", "wert": "GEMA-Vertrag nötig", "text": "Für Musik im Gastraum, bei Feiern und auf Bildschirmen braucht es einen Vertrag mit der GEMA.", "todo": "Den Vertrag bei der Übernahme auf euch umschreiben.", "ab": null, "status": "gilt", "quellen": [{"n": "GEMA", "u": "https://www.gema.de/"}], "zahl": null, "alt": null, "stand": "2026-12-27"}];
const Rt = { b: '', q: '', lohn: '' };
LOAD.recht = async c => {
  const r = await c.from('hb_recht').select('*').order('sort').limit(300); if (r.data) r.data = JSON.parse(JSON.stringify(r.data).replace(/(im|das|Das) Hotelbüro/g, (_, a) => a === 'im' ? 'in HausPilot' : 'HausPilot'));
  if (r.error && !(r.error.code === 'PGRST205' || r.error.code === '42P01' || /could not find the table|does not exist/i.test(r.error.message))) throw r.error;
  const l = (r.data || []).filter(x => x.aktiv !== false); return l.length ? { l, auto: true, at: l.map(x => x.geprueft).sort().pop() } : { l: RECHT0.map(x => ({ ...x, geprueft: x.stand, geaendert: x.stand })), auto: false, at: RECHT0[0].stand };
};
const rtOk = x => S.setup.recht_ok?.[x.id] === x.geaendert; // Erledigt gilt nur für diese Fassung
const rtNeu = x => !rtOk(x) && x.status !== 'geplant' && !!x.ab && x.ab >= plusDays(ymd(), -90) && x.ab <= plusDays(ymd(), 60) || !rtOk(x) && x.geaendert > RECHT0[0].stand && x.geaendert >= plusDays(ymd(), -60);
const rtAlt = d => d.at < plusDays(ymd(), -14);
function rtRow(x) {
  const bald = x.ab && x.ab > ymd(), tag = x.status === 'geplant' ? ['', 'geplant'] : bald ? ['amber', 'ab ' + longDate(x.ab)] : ['green', 'gilt'], neu = rtNeu(x);
  return `<div class="row rtrow"><div><b>${esc(x.titel)}</b> <span class="tag ${tag[0]}">${esc(tag[1])}</span>${neu ? ' <span class="tag red">neu</span>' : ''}<p class="rtw">${esc(x.wert)}</p><p class="msgtext">${esc(x.text)}</p>${x.todo ? `<p class="msgtext"><b>Zu tun:</b> ${esc(x.todo)}</p>` : ''}<small>${x.alt ? `Vorher: ${esc(x.alt)} · ` : ''}Geprüft ${longDate(x.geprueft)} · Quelle: ${(x.quellen || []).filter(q => /^https:\/\//.test(q.u)).map(q => `<a href="${esc(q.u)}" target="_blank" rel="noopener noreferrer">${esc(q.n)}</a>`).join(', ')}</small></div>${neu && canDelete() ? `<button class="btn noprint" onclick="rtDone('${esc(x.id)}')">Erledigt</button>` : ''}</div>`;
}
function rechtPage() {
  return head(tr('recht'), 'Löhne, Arbeitszeit, Steuer und Regeln für Gastronomie und Hotel', `<button class="btn noprint" onclick="window.print()">${tr('print')}</button>`) + lazyBox(need('recht'), 'recht', d => {
    const neu = d.l.filter(rtNeu), bs = [...new Set(d.l.map(x => x.bereich))], q = same(Rt.q), l = d.l.filter(x => (!Rt.b || x.bereich === Rt.b) && (!q || same([x.titel, x.wert, x.text, x.todo].join(' ')).includes(q)));
    return `<div class="notice ${!d.auto || rtAlt(d) ? 'amber' : 'green'} gapb">${!d.auto ? `Stand ${longDate(d.at)}. Der automatische Abgleich mit dem Netz ist noch nicht eingeschaltet.` : rtAlt(d) ? `<b>Der Abgleich hängt</b>Zuletzt geprüft am ${longDate(d.at)}. Wichtiges bitte über den Link bei der Quelle nachsehen.` : `Zuletzt mit dem Netz abgeglichen am ${longDate(d.at)}. Das läuft jede Woche von selbst.`}</div>
      ${neu.length && !Rt.b && !q ? `<section class="card gapb highlight"><h2>Neu für dich (${neu.length})</h2>${neu.map(rtRow).join('')}</section>` : ''}
      <section class="card gapb noprint"><h2>Passt der Lohn?</h2><div class="formgrid"><div class="field"><label>Stundenlohn in Euro</label><input id="rtl" inputmode="decimal" maxlength="6" value="${esc(Rt.lohn)}" placeholder="z. B. 15,00" oninput="Rt.lohn=this.value;rtLohn()"></div><div class="field"><label>Ergebnis</label><p id="rtx" class="msgtext">${rtText(d.l)}</p></div></div></section>
      <section class="card"><div class="filters noprint"><button class="btn ${Rt.b ? '' : 'primary'}" onclick="Rt.b='';render()">Alle</button>${bs.map(b => `<button class="btn ${Rt.b === b ? 'primary' : ''}" onclick="Rt.b='${esc(b)}';render()">${esc(b)}</button>`).join('')}</div>
      <input class="search noprint" type="search" placeholder="Suchen, z. B. Pause" aria-label="Regel suchen" value="${esc(Rt.q)}" onchange="Rt.q=this.value;render()">
      ${bs.map(b => { const s = l.filter(x => x.bereich === b && !(neu.includes(x) && !Rt.b && !q)); return s.length ? `<h2 class="sub">${esc(b)}</h2>${s.map(rtRow).join('')}` : ''; }).join('') || (l.length ? '' : '<div class="empty">Nichts gefunden.</div>')}
      <p class="muted">Das ist eine Übersicht und keine Rechtsberatung. Bei Verträgen, Kündigungen und Steuern bitte Anwalt oder Steuerberater fragen.</p></section>`;
  });
}
const rtZahl = (l, id) => { const x = l.find(y => y.id === id), jetzt = !x?.ab || x.ab <= ymd(); return x?.zahl ? { z: +x.zahl, ab: jetzt ? '' : x.ab } : null; };
function rtText(l) {
  const t = Rt.lohn.trim(), n = /^\d{1,3}([.,]\d{1,2})?$/.test(t) ? +t.replace(',', '.') : 0, m = rtZahl(l, 'mindestlohn'), g = rtZahl(l, 'minijob'); if (!t) return 'Lohn eintragen, dann siehst du, ob er reicht und wie viele Stunden im Minijob gehen.'; if (!n || !m || !g) return 'Bitte wie 15,00 eintragen.';
  const ab = m.ab ? ` ab ${longDate(m.ab)}` : ''; return n < m.z ? `<b class="bad">Zu wenig.</b> Der Mindestlohn ist ${eur(m.z)}${ab}. Es fehlen ${eur(m.z - n)} je Stunde.` : `<b>Reicht${ab}.</b> Im Minijob gehen höchstens ${(Math.floor(g.z / n * 10) / 10).toLocaleString('de-DE')} Stunden im Monat (${eur(g.z)}).`;
}
function rtLohn() { const el = document.getElementById('rtx'); if (el && Lazy.recht?.data) el.innerHTML = rtText(Lazy.recht.data.l); }
async function rtDone(id) {
  const x = Lazy.recht?.data?.l.find(y => y.id === id); if (!x) return;
  try { const H = S.hotelId, r = must(await sbClient().from('hb_einstellungen').select('*').eq('hotel_id', H).maybeSingle()); if (H !== S.hotelId) return; if (r?.setup) S.setup = { ...S.setup, ...r.setup }; S.setup.recht_ok = { ...(S.setup.recht_ok || {}), [id]: x.geaendert }; persist('settings'); addAudit(`Recht aktuell: ${x.titel} erledigt`); render(); } catch { toast('Keine Verbindung. Bitte noch einmal versuchen.'); }
}
function rechtAlerts() {
  if (!canDelete()) return []; const d = need('recht').data; if (!d) return []; const n = d.l.filter(rtNeu);
  return n.length ? [{ level: 'amber', title: n.length === 1 ? `Neue Regel: ${n[0].titel}` : `${n.length} neue Regeln für den Betrieb`, text: n.length === 1 ? n[0].wert : n.slice(0, 3).map(x => x.titel).join(', '), go: 'recht', key: 'recht' }] : [];
}

// ---------- v21: Eigene Kachel „Speisekarte“, von überall direkt zum Ändern
const kEcht = () => Cloud.hotels.find(h => same(h.name) === same(KB.name));
const kKachel = () => isCloud() && Cloud.ready && (isAdmin() || may('menu'));
async function kOpen(name = '') { // Wer ändern darf, landet immer in der Inhaber-Ansicht; aus dem Beispiel-Hotel geht es zur echten Karte
  if (isAdmin()) { const h = kEcht(); if ((demoHotel() || name) && h && h.id !== S.hotelId) await switchHotel(h.name); if (!await pinInhaber()) return; S.role = 'owner'; save(); }
  if (!may('menu')) return toast('Dafür fehlt die Berechtigung.'); menuSearch = ''; go('menu'); if (!name) return;
  for (let i = 0; i < 60 && Lazy.menu?.data === undefined; i++) await new Promise(r => setTimeout(r, 100));
  if (S.page !== 'menu') return; await new Promise(r => setTimeout(r, 60)); const m = (Lazy.menu?.data || []).find(x => same(x.name) === same(name)) || (Lazy.menu?.data || []).find(x => same(kStamm(x)) === same(name));
  if (m && canDelete()) kForm(m.id); else toast(`„${name}“ steht nicht in der Liste.`);
}
const kTile = big => kKachel() ? `<button class="tile ktile" ${big ? '' : 'data-q="speisekarte gerichte preise ändern"'} onclick="kOpen()">Speisekarte<small>${isAdmin() ? 'Gerichte und Preise ändern' : 'Was heute aus ist'}</small></button>` : '';
function kHinweis() {
  if (!isCloud() || !isAdmin()) return ''; const b = t => `<div class="notice amber gapb">${t}<div class="btnrow"><button class="btn primary" onclick="kOpen()">Jetzt ändern</button></div></div>`;
  return !canDelete() ? b('<b>Du bist in der Ansicht „Mitarbeiter“</b>Hier geht nur „Ist aus“. Zum Ändern von Gerichten und Preisen wechselst du zu „Inhaber“.') : demoHotel() && kEcht() ? b(`<b>Das ist das Beispiel-Hotel</b>Änderungen hier erscheinen nicht auf deiner echten Karte. Die gehört zu ${esc(KB.name)}.`) : '';
}
const startGericht = new URLSearchParams(location.search).get('gericht');

// ---------- v23: PIN für Inhaber-Ansicht und Löschen, Rechte der Mitarbeiter
// Geprüft wird auf dem Server (hb_pin_*). Löhne, Zahlen und Personalmappe gibt der Server ohne PIN gar nicht heraus.
const Pin = { H: '', gesetzt: false, fehlt: false, frei: false, rechte: {}, minuten: 10, storno: false, del: 0, weiter: 0, da: null };
const PINKEY = H => 'hb-pin-' + H, ADMINDATEN = ['lohn', 'leit', 'tablet', 'month', 'zettel', 'woche', 'report', 'closing', 'belege', 'sicher', 'einarb', 'kalender'];
async function pinLaden(c, H) {
  const alt = Pin.H === H && Pin.frei; Object.assign(Pin, { H, gesetzt: false, fehlt: false, frei: false, rechte: {}, minuten: 10, storno: false, del: 0 }); let r; try { r = await c.rpc('hb_pin_stand', { p_hotel: H }); } catch (e) { r = { error: e }; }
  if (!r.error && r.data) { Object.assign(Pin, r.data, { frei: alt }); try { localStorage.setItem(PINKEY(H), JSON.stringify(r.data)); } catch {} return; }
  if (!r.error || noFn(r.error)) { Pin.fehlt = true; return; } try { Object.assign(Pin, JSON.parse(localStorage.getItem(PINKEY(H))) || {}, { frei: alt }); } catch {} // kein Netz: letzter bekannter Stand gilt weiter
}
const pinZu = () => isCloud() && Pin.gesetzt && !Pin.frei;
const warteText = s => s > 90 ? `${Math.ceil(s / 60)} Minuten` : `${s} Sekunden`;
// Fenster zur Eingabe. Liefert true, wenn die PIN stimmt.
function pinFrage(titel, inhaber) {
  if (!Pin.gesetzt) return Promise.resolve(true); if (Pin.da) return Promise.resolve(false);
  return new Promise(ok => {
    const el = document.createElement('div'); el.id = 'pinbox'; Pin.da = { ok, inhaber }; const zurueck = document.activeElement;
    el.innerHTML = `<section class="card clock" role="dialog" aria-modal="true" aria-label="PIN eingeben"><h2>${esc(titel)}</h2><form onsubmit="pinOk(event)"><input id="pinfeld" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" autocomplete="off" required aria-label="Inhaber-PIN" placeholder="Inhaber-PIN"><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '⌫'].map(k => `<button type="button" class="btn" onclick="pinTaste('${k}')">${k}</button>`).join('')}</div><button class="btn primary wide">Weiter</button></form><div id="pinmsg" role="status"></div><div class="btnrow"><button class="btn" onclick="pinWeg(false)">Abbrechen</button>${isAdmin() ? '<button class="linkbtn" onclick="pinVergessen()">PIN vergessen</button>' : ''}</div></section>`;
    el.onkeydown = e => { if (e.key === 'Escape') pinWeg(false); }; Pin.da.zurueck = zurueck; document.body.append(el); document.querySelector('.app').inert = true; const f = document.getElementById('pinfeld'); if (!matchMedia('(pointer:coarse)').matches) f.focus();
  });
}
function pinTaste(k) { const p = document.getElementById('pinfeld'); p.value = k === 'C' ? '' : k === '⌫' ? p.value.slice(0, -1) : (p.value + k).slice(0, 8); }
function pinWeg(gut) { const d = Pin.da; if (!d) return; Pin.da = null; document.getElementById('pinbox')?.remove(); document.querySelector('.app').inert = false; drawLock(); try { d.zurueck?.focus(); } catch {} d.ok(gut); }
async function pinOk(e) {
  e.preventDefault(); const f = document.getElementById('pinfeld'), m = document.getElementById('pinmsg'), d = Pin.da, pin = f.value, H = S.hotelId; if (!d || d.busy || !pin) return; f.value = ''; d.busy = true; m.innerHTML = '<div class="notice">Einen Moment …</div>'; let r; try { r = await sbClient().rpc('hb_pin_pruefen', { p_hotel: H, p_pin: pin, p_inhaber: !!d.inhaber }); } catch (x) { r = { error: x }; } d.busy = false; if (Pin.da !== d) return;
  if (r.error || !r.data) { m.innerHTML = '<div class="notice red">Keine Verbindung. Ohne Internet lässt sich die PIN nicht prüfen.</div>'; return; }
  if (!r.data.ok) { m.innerHTML = `<div class="notice red">${r.data.warten ? `Zu viele falsche Versuche. Bitte ${warteText(r.data.warten)} warten.` : `Die PIN stimmt nicht. Noch ${r.data.rest} ${r.data.rest === 1 ? 'Versuch' : 'Versuche'}, dann gibt es eine Pause.`}</div>`; if (r.data.warten) addAudit('Inhaber-PIN mehrfach falsch eingegeben'); return; }
  if (d.inhaber) { Pin.frei = true; Pin.weiter = Date.now(); Person.last = Date.now(); } pinWeg(true);
}
async function pinInhaber() { if (!isAdmin()) return false; return !pinZu() || await pinFrage('Zur Inhaber-Ansicht', true); }
function pinSperren(text) { // sofort zu, auch wenn der Server gerade nicht antwortet
  if (!Pin.gesetzt) return; const war = Pin.frei; Pin.frei = false; Pin.del = 0; for (const k of Object.keys(Lazy)) if (ADMINDATEN.includes(k.split('|')[0])) delete Lazy[k]; if (Pin.da) pinWeg(false); S.role = 'staff'; if (Asst.open) toggleAsst(false); Asst.log = []; Asst.confirm = Asst.undo = null; render(); if (war) Promise.resolve(sbClient().rpc('hb_pin_sperren', { p_hotel: Pin.H })).catch(() => {}); if (text) toast(text);
}
setInterval(async () => {
  if (!isCloud() || !Cloud.ready || !Pin.gesetzt || !Pin.frei) return; const ruhe = Date.now() - Person.last; if (ruhe > Pin.minuten * 60000) return pinSperren('Die Inhaber-Ansicht wurde gesperrt.');
  if (Date.now() - Pin.weiter > 4 * 60000) { Pin.weiter = Date.now(); const H = Pin.H, r = await sbClient().rpc('hb_pin_weiter', { p_hotel: H }); if (!r.error && r.data === false && Pin.H === H && Pin.frei) pinSperren('Bitte die PIN noch einmal eingeben.'); }
}, 10000);
// Vor dem Lesen und Schreiben der Leitungsdaten: Ist die Freigabe noch gültig? Sonst sähe Gesperrtes wie Leeres aus.
async function pinGilt(c, H) { if (!Pin.gesetzt) return; const r = await c.rpc('hb_pin_weiter', { p_hotel: H }); if (r.error) throw r.error; if (r.data === false) { if (Pin.frei && Pin.H === H) setTimeout(() => pinSperren('Bitte die PIN noch einmal eingeben.')); throw Error('gesperrt'); } Pin.weiter = Date.now(); }
async function loeschOk(text) { if (!confirm(text)) return false; if (!isCloud() || !Pin.gesetzt || Date.now() - Pin.del < 120000) return true; const ok = await pinFrage('Löschen nur mit PIN', false); if (ok) Pin.del = Date.now(); return ok; }
const stornoOk = async text => Pin.gesetzt && Pin.storno ? loeschOk(text) : confirm(text);

// ---------- Rechte: was jedes Team sieht. Bereiche der Leitung lassen sich nicht freigeben.
const RTEAMS = ['Büro', 'Rezeption', 'Housekeeping', 'Wartung', 'Frühstück', 'Service', 'Küche'];
const RALLE = () => [...new Set(RTEAMS.flatMap(t => STAFFNAV[t]))].filter(k => k !== 'overview').sort((a, b) => { const l = NAVGROUPS.flatMap(g => g[1]); return l.indexOf(a) - l.indexOf(b); });
const teamNav = t => { const r = Pin.rechte?.[t], std = STAFFNAV[t] || STAFFNAV.Rezeption; if (!isCloud() || !Array.isArray(r)) return std; const alle = RALLE(); return ['overview', ...std.filter(k => k !== 'overview' && r.includes(k)), ...alle.filter(k => r.includes(k) && !std.includes(k))]; };
function rechtePage() {
  if (!canDelete()) return nurChef(); const g = Pin.gesetzt, alle = RALLE();
  return head(tr('rechte'), 'Wer was sieht und was nur mit PIN geht') + (Pin.fehlt ? '<div class="notice amber gapb"><b>Noch nicht freigeschaltet</b>Dafür fehlt noch ein Teil in der Datenbank. Bis dahin gelten die Standard-Rechte und es gibt keine PIN.</div>' : '') +
    `<section class="card gapb highlight"><h2>Inhaber-PIN</h2><p>${g ? '<span class="tag green">Eingeschaltet</span> Sie wird verlangt, wenn jemand zu „Inhaber“ wechselt, etwas löscht oder oben ein anderes Team auswählt.' : 'Noch keine PIN. Jeder an diesem Gerät kann zu „Inhaber“ wechseln und löschen.'}</p>
      ${Pin.fehlt ? '' : `<form onsubmit="pinSetzen(event)"><div class="formgrid">${g ? fld('Bisherige PIN', '<input name="alt" type="password" inputmode="numeric" maxlength="8" autocomplete="off" required>') : ''}${fld(g ? 'Neue PIN' : 'PIN, 4 bis 8 Ziffern', '<input name="neu" type="password" inputmode="numeric" pattern="[0-9]{4,8}" minlength="4" maxlength="8" autocomplete="new-password" required>')}${fld('Noch einmal', '<input name="neu2" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password" required>')}</div><div class="btnrow"><button class="btn primary">${g ? 'PIN ändern' : 'PIN einschalten'}</button>${g ? '<button type="button" class="btn" onclick="pinSperren(\'Gesperrt.\')">Jetzt sperren</button><button type="button" class="linkbtn" onclick="pinAus()">PIN ausschalten</button>' : ''}</div></form><p class="muted">Nimm am besten 6 Ziffern und nicht dieselbe PIN wie zum Stempeln. Nach 5 falschen Versuchen gibt es eine Pause. Hast du sie vergessen, geht es mit dem Passwort deines Kontos.</p>`}</section>
    <form onsubmit="rechteSpeichern(event)"><section class="card gapb"><h2>Automatisch sperren</h2><div class="formgrid">${fld('Inhaber-Ansicht sperren, wenn niemand etwas macht', `<select name="minuten">${[5, 10, 20, 30].map(m => `<option value="${m}" ${m === Pin.minuten ? 'selected' : ''}>nach ${m} Minuten</option>`).join('')}</select>`)}</div><label class="check"><input type="checkbox" name="storno" value="1" ${Pin.storno ? 'checked' : ''}> Auch Stornos und Absagen nur mit PIN (Aufenthalte, Reservierungen, Bestellungen, Kegelbahn)</label></section>
    <section class="card gapb"><h2>Was sehen die Mitarbeiter?</h2><p>Haken weg heißt: Der Bereich ist für dieses Team nicht mehr da. Die Übersicht sieht jeder.</p><div class="scroll"><table class="roster rechte"><thead><tr><th>Bereich</th>${RTEAMS.map(t => `<th>${t}</th>`).join('')}</tr></thead><tbody>${alle.map(k => `<tr><th>${tr(k)}</th>${RTEAMS.map(t => `<td><input type="checkbox" name="r|${t}|${k}" value="1" aria-label="${tr(k)} für ${t}" ${teamNav(t).includes(k) ? 'checked' : ''}></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="btnrow"><button class="btn primary" ${Pin.fehlt ? 'disabled' : ''}>Speichern</button><button type="button" class="btn" ${Pin.fehlt ? 'disabled' : ''} onclick="rechteStandard()">Zurück auf Standard</button></div><p class="muted">Lohnkosten, „Was bleibt übrig?“, Personalmappe, Auswertungen und Einstellungen sehen Mitarbeiter nie. Diese lassen sich hier auch nicht freigeben.</p></section></form>
    ${tabKarte()}<section class="card"><h2>So ist es wirklich sicher</h2><p>Dein Konto ist nur für dich. Die PIN schützt es, wenn du kurz weggehst. Mitarbeiter-Geräte meldest du mit einem Tablet-Zugang an, nie mit deinem Konto. Trag Löhne nur hier unter „Lohnkosten“ ein und nicht in GuestFlow beim Personal, denn dort kann sie das ganze Team lesen.</p></section>`;
}
const pinFehler = r => r.grund === 'einfach' ? 'Diese PIN ist zu einfach. Nimm 4 bis 8 Ziffern, aber keine Reihe wie 1234 und nicht lauter gleiche.' : r.warten ? `Zu viele falsche Versuche. Bitte ${warteText(r.warten)} warten.` : 'Die bisherige PIN stimmt nicht.';
async function pinSchreiben(neu, alt) {
  const H = S.hotelId; let r; try { r = await sbClient().rpc('hb_pin_setzen', { p_hotel: H, p_neu: neu, p_alt: alt || null }); } catch (e) { r = { error: e }; } if (r.error || !r.data) { toast('Nicht gespeichert. Bitte die Verbindung prüfen und noch einmal versuchen.'); return false; } if (!r.data.ok) { toast(pinFehler(r.data)); return false; }
  Pin.gesetzt = !!neu; Pin.frei = !!neu; Pin.weiter = Date.now(); Pin.del = 0; try { localStorage.setItem(PINKEY(H), JSON.stringify({ gesetzt: Pin.gesetzt, rechte: Pin.rechte, minuten: Pin.minuten, storno: Pin.storno })); } catch {} return true;
}
async function pinSetzen(e) { const f = formVals(e), done = busyForm(e); if (f.neu !== f.neu2) { toast('Die beiden neuen PINs sind verschieden.'); return done(); } const war = Pin.gesetzt; if (await pinSchreiben(f.neu, f.alt)) { formTouched = false; addAudit(war ? 'Inhaber-PIN geändert' : 'Inhaber-PIN eingeschaltet'); toast(war ? 'PIN geändert.' : 'PIN eingeschaltet.'); render(); } else done(); }
async function pinAus() { if (!confirm('PIN ausschalten? Dann kann jeder an diesem Gerät zu „Inhaber“ wechseln und löschen.')) return; const alt = document.querySelector('[name=alt]')?.value; if (!alt) return toast('Trag dazu oben die bisherige PIN ein.'); if (await pinSchreiben(null, alt)) { addAudit('Inhaber-PIN ausgeschaltet'); toast('PIN ausgeschaltet.'); render(); } }
async function rechteSchreiben(rechte, minuten, storno) {
  const H = S.hotelId, r = await act(async c => { const x = await c.rpc('hb_rechte_setzen', { p_hotel: H, p_rechte: rechte, p_minuten: minuten, p_storno: storno }); return x.error ? x : { data: true }; }); if (!r) return; Object.assign(Pin, { rechte, minuten, storno }); try { localStorage.setItem(PINKEY(H), JSON.stringify({ gesetzt: Pin.gesetzt, rechte, minuten, storno })); } catch {} formTouched = false; addAudit('Rechte der Mitarbeiter geändert'); render(); toast('Gespeichert. Auf anderen Geräten gilt es nach dem nächsten Öffnen.');
}
function rechteSpeichern(e) { const f = formVals(e), o = {}; RTEAMS.forEach(t => { const l = RALLE().filter(k => f[`r|${t}|${k}`]), s = STAFFNAV[t].filter(k => k !== 'overview'); if (l.length !== s.length || l.some(k => !s.includes(k))) o[t] = l; }); rechteSchreiben(o, +f.minuten, !!f.storno); }
function rechteStandard() { if (confirm('Alle Teams auf die Standard-Rechte zurücksetzen?')) rechteSchreiben({}, Pin.minuten, Pin.storno); }
// PIN vergessen: neu anmelden mit dem Konto-Passwort, danach darf eine neue PIN gesetzt werden
function pinVergessen() {
  const el = document.querySelector('#pinbox .card'); if (!el) return; el.innerHTML = `<h2>PIN vergessen</h2><p>Gib das Passwort deines Kontos ${esc(Cloud.user.email)} ein und leg eine neue PIN fest.</p><form onsubmit="pinNeu(event)"><div class="field"><label>Passwort vom Konto</label><input name="pw" type="password" autocomplete="current-password" required></div><div class="field"><label>Neue PIN, 4 bis 8 Ziffern</label><input name="neu" type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" autocomplete="new-password" required></div><div class="field"><label>Noch einmal</label><input name="neu2" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password" required></div><button class="btn primary wide">Neue PIN speichern</button></form><div id="pinmsg" role="status"></div><button class="btn" onclick="pinWeg(false)">Abbrechen</button>`; el.querySelector('input').focus();
}
async function pinNeu(e) {
  const f = formVals(e), pw = new FormData(e.target).get('pw'), m = document.getElementById('pinmsg'), rot = t => { m.innerHTML = `<div class="notice red">${esc(t)}</div>`; }, d = Pin.da; if (!d || d.busy) return; if (f.neu !== f.neu2) return rot('Die beiden PINs sind verschieden.'); d.busy = true; m.innerHTML = '<div class="notice">Einen Moment …</div>';
  try { const { error } = await sbClient().auth.signInWithPassword({ email: Cloud.user.email, password: pw }); if (error) { rot(error.message === 'Invalid login credentials' ? 'Das Passwort stimmt nicht.' : 'Anmeldung nicht möglich. Bitte noch einmal versuchen.'); return; } const r = await sbClient().rpc('hb_pin_setzen', { p_hotel: S.hotelId, p_neu: f.neu, p_alt: null }); if (r.error || !r.data) return rot('Nicht gespeichert. Bitte noch einmal versuchen.'); if (!r.data.ok) return rot(pinFehler(r.data)); addAudit('Inhaber-PIN mit dem Konto-Passwort neu gesetzt'); toast('Neue PIN gespeichert.'); Pin.frei = !!d.inhaber; if (!d.inhaber) sbClient().rpc('hb_pin_sperren', { p_hotel: S.hotelId }); Pin.weiter = Date.now(); pinWeg(true); } catch { rot('Keine Verbindung. Bitte noch einmal versuchen.'); } finally { d.busy = false; }
}

// ---------- v25: Zugänge für Mitarbeiter-Tablets (Function hb-tablet)
const TABDOM = '@tablet.novaworks-it.de';
async function tabCall(action, mehr = {}) { const { data, error } = await sbClient().functions.invoke('hb-tablet', { body: { action, hotelId: S.hotelId, ...mehr } }); if (error) { let m = ''; try { m = (await error.context.json()).error; } catch {} throw Error(m || 'Keine Verbindung. Bitte noch einmal versuchen.'); } return data; }
LOAD.tablet = async () => (await tabCall('liste')).liste;
// Nach der Anmeldung am Tablet: Bereich übernehmen und gleich nach der Stempel-PIN fragen, sobald es Mitarbeiter mit PIN gibt
async function tabStart() {
  const war = geraet().tablet; if (!Cloud.user?.email?.endsWith(TABDOM)) { if (war) setGeraet({ tablet: null }); return; }
  let t; try { t = await tabCall('start'); } catch { if (war) S.staffTeam = war.team; return; } if (!t.tablet) return;
  setGeraet({ tablet: { name: t.name, team: t.team, leer: !t.personen }, shared: t.personen > 0 }); if (!Person.now) S.staffTeam = t.team;
}
const tabLeer = () => geraet().tablet?.leer && Cloud.user?.email?.endsWith(TABDOM) ? '<div class="notice amber gapb"><b>Noch keine Mitarbeiter-PINs</b>Die Leitung legt sie in HausPilot unter Team, „Mitarbeiter“ an. Danach fragt dieses Tablet vor jeder Nutzung nach der PIN.</div>' : '';
let tabNeu = null;
function tabKarte() {
  const kopf = '<section class="card gapb" id="tab"><h2>Mitarbeiter-Tablets</h2><p>Jedes Tablet bekommt einen eigenen Zugang. Der Bereich „Stempeluhr“ kann nur stempeln. Löhne, Zahlen und die Personalmappe sieht dort niemand, und „Inhaber“ gibt es dort nicht. Geht ein Tablet verloren, sperrst du nur diesen Zugang.</p>';
  if (Pin.fehlt) return kopf + '<div class="notice amber">Noch nicht freigeschaltet.</div></section>'; if (demoHotel()) return kopf + '<div class="notice">Im Beispiel-Hotel geht das nicht. Wähle oben dein echtes Hotel aus.</div></section>';
  const n = tabNeu; return kopf + (n ? `<div class="notice green"><b>Zugang ist fertig</b>Am Tablet novaworks-it.de/guestflow/buero/ öffnen und anmelden mit:<br>${[n].flat().map(x => `Name: <strong>${esc(x)}</strong>`).join('<br>')}<br>Passwort: das, was du gerade festgelegt hast.<br>Danach bleibt das Tablet angemeldet.</div>` : '') + lazyBox(need('tablet'), 'tablet', l => l.map(t => `<div class="row"><div><b>${esc(t.name)}</b> <span class="tag ${t.gesperrt ? 'red' : 'green'}">${t.gesperrt ? 'gesperrt' : 'aktiv'}</span><small>${esc(t.team)}${t.team === 'Stempeluhr' ? ' · kann nur stempeln' : ''} · Anmeldename: ${esc(t.login)}</small></div><div class="btnrow"><button class="btn" onclick="tabPw('${t.user_id}')">Neues Passwort</button><button class="btn" onclick="tabSperre('${t.user_id}')">${t.gesperrt ? 'Wieder freigeben' : 'Sperren'}</button></div></div>`).join('') || '<p class="muted">Noch kein Tablet angelegt.</p>') + `<div class="btnrow">${Lazy.tablet?.data && tabFehlt(Lazy.tablet.data).length > 1 ? `<button class="btn primary" onclick="tabSatzForm()">${tabFehlt(Lazy.tablet.data).join(', ').replace(/, ([^,]*)$/, ' und $1')} anlegen</button>` : ''}<button class="btn" onclick="tabForm()">Einzelnen Zugang anlegen</button></div><div id="entryForm"></div></section>`;
}
const tabPwFeld = () => fld('Passwort, mindestens 8 Zeichen', '<input name="p1" type="password" minlength="8" maxlength="72" autocomplete="new-password" required>') + fld('Noch einmal', '<input name="p2" type="password" maxlength="72" autocomplete="new-password" required>');
function tabForm() { tabNeu = null; openForm(`${fld('Name, zum Beispiel Küche', '<input name="name" maxlength="40" required>')}${fld('Bereich', `<select name="team">${[...RTEAMS, 'Stempeluhr'].map(t => `<option>${t}</option>`).join('')}</select>`)}${tabPwFeld()}`, 'tabAnlegen(event)'); }
function tabPw(id) { const t = Lazy.tablet?.data?.find(x => x.user_id === id); if (!t) return; openForm(`<p class="ganz"><b>Neues Passwort für „${esc(t.name)}“</b></p>${tabPwFeld()}`, `tabPwOk(event,'${id}')`); }
const tabRoh = e => { const f = new FormData(e.target); return { name: (f.get('name') || '').trim(), team: f.get('team'), p1: f.get('p1'), p2: f.get('p2') }; }; // Passwörter nicht kürzen
async function tabAnlegen(e) { e.preventDefault(); const f = tabRoh(e), done = busyForm(e); if (f.p1 !== f.p2) { toast('Die beiden Passwörter sind verschieden.'); return done(); } try { tabNeu = (await tabCall('anlegen', { name: f.name, team: f.team, passwort: f.p1 })).login; addAudit(`Tablet-Zugang angelegt: ${f.name}`); formTouched = false; delete Lazy.tablet; render(); toast('Zugang angelegt.'); } catch (x) { toast(x.message); done(); } }
async function tabPwOk(e, id) { e.preventDefault(); const f = tabRoh(e), done = busyForm(e); if (f.p1 !== f.p2) { toast('Die beiden Passwörter sind verschieden.'); return done(); } try { await tabCall('passwort', { id, passwort: f.p1 }); addAudit('Passwort eines Tablets geändert'); formTouched = false; render(); toast('Neues Passwort gespeichert.'); } catch (x) { toast(x.message); done(); } }
async function tabSperre(id) { const t = Lazy.tablet?.data?.find(x => x.user_id === id); if (!t) return; if (!confirm(t.gesperrt ? `Zugang „${t.name}“ wieder freigeben?` : `Zugang „${t.name}“ sperren? Das Tablet bekommt sofort keine Daten mehr.`)) return; try { await tabCall(t.gesperrt ? 'freigeben' : 'sperren', { id }); addAudit(`Tablet-Zugang ${t.gesperrt ? 'freigegeben' : 'gesperrt'}: ${t.name}`); await refresh('tablet'); toast(t.gesperrt ? 'Freigegeben.' : 'Gesperrt.'); } catch (x) { toast(x.message); } }

// ---------- v26: Tablet nur zum Stempeln. Dieses Konto hat keinen Hotelzugang, der Server gibt ihm keine Daten.
async function kioskStart(user) {
  Cloud.kiosk = false; if (!user.email?.endsWith(TABDOM)) return false; let t; const war = geraet().kiosk;
  try { t = await tabCall('start'); } catch (e) { if (/gesperrt/.test(e.message)) { setGeraet({ kiosk: null }); Cloud.error = e.message; await sbClient().auth.signOut({ scope: 'local' }); Cloud.user = null; render(); return true; } if (!war) return false; t = { team: 'Stempeluhr', ...war }; }
  if (t.team !== 'Stempeluhr') { setGeraet({ kiosk: null }); return false; }
  setGeraet({ kiosk: { hotelId: t.hotelId, hotel: t.hotel }, shared: false, tablet: null }); Cloud.kiosk = true; Cloud.ready = false; Cloud.error = ''; Cloud.retryLogin = false; Cloud.profile = { role: 'guest' }; Cloud.hotels = [{ id: t.hotelId, name: t.hotel }]; S.mode = 'cloud'; S.role = 'staff'; S.hotelId = t.hotelId; savePrefs(); render(); return true;
}
function kioskRender(c) {
  if (document.getElementById('kiosk')) return; closeSheet(); // nicht neu zeichnen, sonst verschwindet eine halb getippte PIN
  c.innerHTML = `<div class="kiosk" id="kiosk"><header><h1>${esc(Cloud.hotels[0]?.name || '')}</h1><b id="kioskZeit"></b><span id="kioskTag"></span></header>${stampPad()}<button class="linkbtn" onclick="kioskAb()">Gerät abmelden</button><div id="kioskAb"></div></div>`; kioskUhr();
}
function kioskUhr() { const z = document.getElementById('kioskZeit'); if (!z) return; const d = new Date(); z.textContent = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); document.getElementById('kioskTag').textContent = d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }); }
setInterval(kioskUhr, 5000);
setInterval(async () => { if (!Cloud.kiosk || !Cloud.user) return; try { await tabCall('start'); } catch (e) { if (/gesperrt/.test(e.message)) logout(); } }, 10 * 60000);
// Abmelden nur mit dem Passwort dieses Tablets, sonst könnte es jeder im Vorbeigehen
function kioskAb() { const el = document.getElementById('kioskAb'); el.innerHTML = el.innerHTML ? '' : `<form class="card" onsubmit="kioskAbOk(event)"><div class="field"><label>Passwort dieses Tablets</label><input name="pw" type="password" autocomplete="off" required></div><button class="btn primary">Abmelden</button><div id="kioskMsg" role="status"></div></form>`; el.querySelector('input')?.focus(); }
async function kioskAbOk(e) { e.preventDefault(); const pw = new FormData(e.target).get('pw'); let r; try { r = await sbClient().auth.signInWithPassword({ email: Cloud.user.email, password: pw }); } catch (x) { r = { error: x }; } if (r.error) { document.getElementById('kioskMsg').innerHTML = `<div class="notice red">${r.error.message === 'Invalid login credentials' ? 'Das Passwort stimmt nicht.' : 'Keine Verbindung. Bitte noch einmal versuchen.'}</div>`; return; } logout(); }

// Mehrere Tablets auf einmal
const TABSATZ = ['Büro', 'Küche', 'Housekeeping', 'Stempeluhr'], tabFehlt = l => TABSATZ.filter(t => !l.some(x => x.team === t));
function tabSatzForm() { tabNeu = null; const l = tabFehlt(Lazy.tablet?.data || []); openForm(`<div class="field ganz"><label>Diese Zugänge anlegen</label>${l.map(t => `<label class="check"><input type="checkbox" name="t|${t}" checked> ${t}</label>`).join('')}</div>${tabPwFeld()}<p class="muted ganz">Das Passwort gilt zuerst für alle. Du kannst es danach für jedes Tablet einzeln ändern.</p>`, 'tabSatzOk(event)'); }
async function tabSatzOk(e) {
  e.preventDefault(); const f = new FormData(e.target), l = TABSATZ.filter(t => f.get('t|' + t)), done = busyForm(e); if (!l.length) { toast('Bitte mindestens einen Zugang ankreuzen.'); return done(); } if (f.get('p1') !== f.get('p2')) { toast('Die beiden Passwörter sind verschieden.'); return done(); }
  const gut = []; let fehler = ''; for (const t of l) { try { gut.push((await tabCall('anlegen', { name: t, team: t, passwort: f.get('p1') })).login); addAudit(`Tablet-Zugang angelegt: ${t}`); } catch (x) { fehler = `${t}: ${x.message}`; break; } }
  if (gut.length) { tabNeu = gut; formTouched = false; delete Lazy.tablet; render(); } else done(); toast(fehler || (gut.length === 1 ? 'Zugang angelegt.' : `${gut.length} Zugänge angelegt.`));
}

// ---------- v22: Daten der Leitung (Übernahme, Geld, Personalmappe) in hb_leitung, nur für Admins des Hotels. Ohne Tabelle: nur auf diesem Gerät.
const LTN = { ueb: s => ({ start: /^\d{4}-\d\d-\d\d$/.test(s?.start) ? s.start : '', ok: s?.ok || {}, weg: s?.weg || {}, own: Array.isArray(s?.own) ? s.own : [] }), geld: s => ({ fix: Array.isArray(s?.fix) ? s.fix : [], m: s?.m || {} }), akte: s => ({ l: Array.isArray(s?.l) ? s.l.filter(p => p?.id && p.name) : [] }) };
const ltKey = (H, a) => `hb-leitung-${H}-${a}`, ltLocal = (H, a) => { try { return JSON.parse(localStorage.getItem(ltKey(H, a))); } catch { return null; } };
LOAD.leit = async (c, H) => {
  await pinGilt(c, H);
  const r = await c.from('hb_leitung').select('art, stand, version').eq('hotel_id', H), fehlt = r.error && (r.error.code === 'PGRST205' || r.error.code === '42P01' || /could not find the table|does not exist/i.test(r.error.message)); if (r.error && !fehlt) throw r.error;
  const s = {}, v = {}; for (const a in LTN) { const x = (r.data || []).find(y => y.art === a); s[a] = LTN[a](x ? x.stand : ltLocal(H, a)); v[a] = x?.version || 0; } return { s, v, lokal: !!fehlt };
};
async function ltSave(a, fn, msg) {
  const H = S.hotelId, d = Lazy.leit?.hotel === H && Lazy.leit.data; if (!d) return false; const s = LTN[a](JSON.parse(JSON.stringify(d.s[a]))); fn(s);
  if (d.lokal) { try { localStorage.setItem(ltKey(H, a), JSON.stringify(s)); } catch { toast('Nicht gespeichert: Auf diesem Gerät ist kein Platz.'); return false; } }
  else {
    const c = sbClient(), v = d.v[a]; let r; try { r = v ? await c.from('hb_leitung').update({ stand: s, version: v + 1 }).eq('hotel_id', H).eq('art', a).eq('version', v).select('version') : await c.from('hb_leitung').insert({ hotel_id: H, art: a, stand: s, version: 1 }).select('version'); } catch (e) { r = { error: e }; }
    if (r.error?.code === '23505' || !r.error && !r.data?.length) { toast('Auf einem anderen Gerät wurde etwas geändert. Bitte noch einmal eintragen.'); await refresh('leit'); render(); return false; }
    if (r.error) { toast(/fetch|network|load failed/i.test(r.error.message || '') || !navigator.onLine ? 'Keine Verbindung. Bitte noch einmal versuchen.' : 'Nicht gespeichert: ' + r.error.message); return false; }
    if (H !== S.hotelId) return false; d.v[a] = v + 1; try { localStorage.removeItem(ltKey(H, a)); } catch {}
  }
  d.s[a] = s; if (msg) toast(msg); render(); return true;
}
const ltFuss = d => `<p class="muted">${d.lokal ? 'Diese Angaben sind nur auf diesem Gerät gespeichert.' : 'Nur die Leitung sieht diese Seite.'}</p>`, nurChef = () => canDelete() ? '' : '<div class="empty">Nur für die Leitung.</div>';
const inTagen = d => Math.round((new Date(d + 'T12:00Z') - new Date(ymd() + 'T12:00Z')) / 864e5), tagText = n => n < 0 ? (n === -1 ? 'seit gestern überfällig' : `seit ${-n} Tagen überfällig`) : n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`;

// ---------- Übernahme-Plan
const UEB = [
  ['notar', -120, 'Kaufvertrag beim Notar', 'Ein Kauf mit Grundstück gilt nur mit Notar, auch als Pachtkauf in Raten. Lass eine Vormerkung ins Grundbuch eintragen, dann kann das Haus nicht an jemand anderen gehen.'],
  ['grundbuch', -120, 'Grundbuch und Schulden prüfen', 'Aktuellen Auszug zeigen lassen. Stehen dort Schulden, muss im Vertrag stehen, wer sie löscht.'],
  ['gutachten', -110, 'Haus prüfen lassen', 'Dach, Heizung, Strom, Brandschutz, Küche und Lüftung von einem Fachmann ansehen lassen. Mängel vor der Unterschrift klären.'],
  ['haftung', -100, 'Alte Schulden ausschließen', 'Wer einen Betrieb übernimmt, kann für alte Steuern, Löhne und Rechnungen haften. Bescheinigungen vom Finanzamt und von den Krankenkassen verlangen und mit Anwalt oder Steuerberater regeln.'],
  ['altvertraege', -95, 'Laufende Verträge ansehen', 'Brauerei, Leasing, Wartung, Automaten, Wäscherei: Was läuft weiter, was endet, was kostet es?'],
  ['steuerberater', -90, 'Steuerberater und Lohnbüro suchen', 'Beide brauchen Vorlauf, damit die Löhne vom ersten Monat an stimmen.'],
  ['konto', -90, 'Geschäftskonto eröffnen', 'Auf den Namen der Inhaberin oder des Inhabers.'],
  ['kv', -90, 'Krankenversicherung der Inhaberin klären', 'Wer selbstständig ist, ist meistens nicht mehr kostenlos in der Familie versichert.'],
  ['nebenjob', -90, 'Mithilfe beim Hauptarbeitgeber melden', 'Wer neben seiner Stelle im Hotel hilft, lässt sich das vorher schriftlich bestätigen.'],
  ['versicherung', -75, 'Versicherungen abschließen', 'Betriebshaftpflicht, Gebäude, Inhalt und Betriebsausfall müssen ab dem ersten Tag gelten.'],
  ['papiere', -70, 'Führungszeugnis und Registerauszug beantragen', 'Für die Anmeldung der Gaststätte. Sie dürfen dort höchstens 3 Monate alt sein.'],
  ['personal', -60, 'Personalunterlagen zeigen lassen', 'Verträge, Resturlaub und Überstunden. Alle Mitarbeiter gehen mit ihren Verträgen über.'],
  ['ihk', -60, 'Ausbildung mit der IHK klären', 'Ausbilder eintragen lassen und die Ausbildungsverträge ändern oder neu eintragen.'],
  ['info613', -45, 'Mitarbeiter schriftlich informieren', 'Vor der Übernahme müssen alle schriftlich oder per E-Mail wissen: wann, warum und was sich ändert. Danach können sie einen Monat lang widersprechen. Lass den Text vom Anwalt prüfen.'],
  ['gaststaette', -42, 'Gaststätte bei der Stadt anmelden', 'In Hessen spätestens sechs Wochen vor dem Start, wenn Alkohol ausgeschenkt wird. Dabei gleich das Gewerbe anmelden.'],
  ['betriebsnummer', -35, 'Betriebsnummer holen', 'Kostenlos bei der Agentur für Arbeit. Ohne sie kann das Lohnbüro niemanden anmelden.'],
  ['lebensmittel', -30, 'Lebensmittelüberwachung melden', 'Der neue Betreiber muss vor dem Start beim Landkreis registriert sein.'],
  ['energie', -30, 'Strom, Gas, Wasser, Müll und Telefon ummelden', 'Bei Strom und Gas vorher Preise vergleichen.'],
  ['lieferanten', -30, 'Lieferanten informieren', 'Neue Rechnungsadresse und Bankverbindung geben, Kundennummern übernehmen.'],
  ['gema', -21, 'GEMA und Rundfunkbeitrag ummelden', 'Beides läuft auf den Betreiber.'],
  ['portale', -21, 'Portale und Internet umstellen', 'Booking, Google, Webseite: neuer Inhaber, neues Konto, neues Impressum.'],
  ['kasse', -14, 'Termin mit dem Kassenbetreuer', 'Kasse auf den neuen Inhaber umstellen, mit Adresse und Steuernummer auf dem Beleg.'],
  ['anmeldungen', -7, 'Alle Mitarbeiter neu anmelden', 'Das Lohnbüro meldet alle zum ersten Tag. In der Gastronomie muss die Meldung spätestens zum Arbeitsbeginn da sein.'],
  ['anzahlungen', -7, 'Gutscheine, Anzahlungen und Reservierungen abstimmen', 'Liste machen: Was wurde schon bezahlt, aber noch nicht eingelöst? Das Geld gehört dann euch.'],
  ['uebergabe', 0, 'Übergabe-Protokoll schreiben', 'Zählerstände fotografieren, Schlüssel zählen, Zugangsdaten übergeben, Schäden aufschreiben. Beide unterschreiben.'],
  ['inventur', 0, 'Inventur machen', 'Waren und Getränke zählen. Das geht mit dem Tablet unter „Scanner“.'],
  ['bgn', 7, 'Bei der Berufsgenossenschaft melden', 'Innerhalb einer Woche nach dem Start bei der BGN.'],
  ['kassemeldung', 28, 'Kasse beim Finanzamt melden', 'Innerhalb eines Monats. Meistens macht das der Kassenbetreuer oder Steuerberater.'],
  ['steuer', 28, 'Fragebogen vom Finanzamt ausfüllen', 'Innerhalb eines Monats nach dem Start über ELSTER.'],
  ['unterweisung', 28, 'Alle Mitarbeiter unterweisen', 'Arbeitsschutz, Hygiene und Brandschutz. Unterschriften aufheben.']
];
const uebList = s => [...UEB.filter(x => !s.weg[x[0]]).map(([id, off, titel, text]) => ({ id, titel, text, d: s.start ? plusDays(s.start, off) : '', off })), ...s.own.map(x => ({ id: x.id, titel: x.t, text: '', d: x.d || '', own: true, off: 0 }))].map(x => ({ ...x, ok: s.ok[x.id] || '' })).sort((a, b) => a.d && b.d ? a.d.localeCompare(b.d) : a.d ? -1 : b.d ? 1 : a.off - b.off);
let uebAlle = false;
function uebRow(x) {
  const n = x.d ? inTagen(x.d) : null, tag = x.ok ? ['green', 'Erledigt am ' + longDate(x.ok)] : n === null ? null : [n < 0 ? 'red' : n <= 14 ? 'amber' : '', n < 0 || n <= 14 ? tagText(n) : 'bis ' + longDate(x.d)];
  return `<div class="row uebrow ${x.ok ? 'faded' : ''}"><div><b>${esc(x.titel)}</b>${tag ? ` <span class="tag ${tag[0]}">${tag[1]}</span>` : ''}${x.text ? `<p class="msgtext">${esc(x.text)}</p>` : ''}${x.d && !x.ok ? `<small>Spätestens ${longDate(x.d)}</small>` : ''}</div><div class="btnrow noprint"><button class="btn ${x.ok ? '' : 'primary'}" onclick="uebOk('${esc(x.id)}')">${x.ok ? 'Doch offen' : 'Erledigt'}</button><button class="linkbtn" onclick="uebWeg('${esc(x.id)}')">Brauche ich nicht</button></div></div>`;
}
function uebPage() {
  return nurChef() || head(tr('ueb'), 'Alles, was vor, am und nach dem ersten Tag erledigt sein muss', `<button class="btn noprint" onclick="window.print()">${tr('print')}</button>`) + lazyBox(need('leit'), 'leit', d => {
    const s = d.s.ueb, l = uebList(s), auf = l.filter(x => !x.ok), zu = l.filter(x => x.ok), spaet = auf.filter(x => x.d && inTagen(x.d) < 0), n = s.start ? inTagen(s.start) : 0;
    return `<section class="card gapb highlight noprint"><h2>Wann ist die Übernahme?</h2><div class="btnrow"><input type="date" id="uebd" aria-label="Tag der Übernahme" value="${s.start}"><button class="btn primary" onclick="uebStart()">Speichern</button></div>${s.start ? `<p><b>${n > 0 ? (n === 1 ? 'Noch ein Tag' : `Noch ${n} Tage`) : n === 0 ? 'Heute ist es so weit' : 'Die Übernahme war am ' + longDate(s.start)}.</b> ${zu.length} von ${l.length} Punkten sind erledigt.</p>${spaet.length && n > 0 ? `<div class="notice amber">${spaet.length === 1 ? 'Ein Punkt hätte' : spaet.length + ' Punkte hätten'} schon fertig sein sollen. Fang mit denen an oder verschieb den Termin.</div>` : ''}` : '<p>Trag den Tag ein, dann bekommt jeder Punkt ein Datum und HausPilot erinnert dich. Du kannst ihn jederzeit ändern.</p>'}</section>
    <div class="btnrow gapb noprint"><button class="btn" onclick="uebForm()">+ Eigener Punkt</button>${Object.keys(s.weg).length ? `<button class="btn" onclick="ltSave('ueb',s=>{s.weg={}},'Wieder da.')">Ausgeblendete zurückholen (${Object.keys(s.weg).length})</button>` : ''}</div><div id="entryForm"></div>
    <section class="card gapb"><h2>Offen (${auf.length})</h2>${auf.map(uebRow).join('') || '<div class="empty">Alles erledigt.</div>'}</section>
    ${zu.length ? `<section class="card"><h2>Erledigt (${zu.length})</h2>${uebAlle ? zu.map(uebRow).join('') : `<button class="btn noprint" onclick="uebAlle=true;render()">Anzeigen</button>`}</section>` : ''}
    <p class="muted">Das ist eine Merkliste und keine Rechtsberatung. Vertrag, Haftung und das Schreiben an die Mitarbeiter bitte von Notar, Anwalt oder Steuerberater prüfen lassen.</p>${ltFuss(d)}`;
  });
}
function uebStart() { const v = document.getElementById('uebd').value; if (!/^20\d\d-\d\d-\d\d$/.test(v)) return toast('Bitte ein Datum wählen.'); ltSave('ueb', s => { s.start = v; }, 'Gespeichert. Alle Punkte haben jetzt ein Datum.'); }
function uebOk(id) { ltSave('ueb', s => { if (s.ok[id]) delete s.ok[id]; else s.ok[id] = ymd(); }); }
function uebWeg(id) { ltSave('ueb', s => { if (s.own.some(x => x.id === id)) s.own = s.own.filter(x => x.id !== id); else s.weg[id] = 1; }, 'Ausgeblendet.'); }
function uebForm() { openForm(fld('Was ist zu tun?', '<input name="t" maxlength="120" required>') + fld('Bis wann?', '<input name="d" type="date">'), 'uebAdd(event)'); }
function uebAdd(e) { const f = formVals(e); if (!f.t) return toast('Bitte eintragen, was zu tun ist.'); ltSave('ueb', s => { s.own.push({ id: 'e' + Date.now().toString(36), t: f.t, d: f.d }); }, 'Gespeichert.'); }

// ---------- Was bleibt übrig?
const FIX0 = ['Pacht oder Rate fürs Haus', 'Strom und Gas', 'Wasser und Müll', 'Versicherungen', 'Steuerberater und Lohnbüro', 'Telefon, Internet, Programme', 'Reparaturen und Wartung', 'Wäsche und Reinigung', 'Portale und Kartengebühren', 'Werbung, GEMA, Sonstiges'];
let gMon = 'plan'; const gName = m => m === 'plan' ? 'Planung' : new Date(m + '-01T12:00').toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
const gLohn = () => { const l = Lazy.lohn?.data; if (!l) return { t: 0, i: 0 }; const a = l.s.l.map(p => ({ p, c: lkCalc(p, l.s.z) })); return { t: lkSum(a.filter(x => x.p.typ !== 'inh'), 'kosten'), i: lkSum(a.filter(x => x.p.typ === 'inh'), 'kosten') }; };
function gCalc(x, fix, inh) {
  const brutto = r2((x.ess || 0) + (x.getr || 0) + (x.zim || 0)), netto = r2(((x.ess || 0) + (x.zim || 0)) / 1.07 + (x.getr || 0) / 1.19), ware = x.ware || 0, lohn = x.lohn || 0, gewinn = r2(netto - ware - lohn - fix), rest = r2(gewinn - inh), q = netto ? ware / netto : 0;
  const mind = netto && q < 1 ? r2((lohn + fix + inh) / (1 - q) * brutto / netto) : null; return { brutto, netto, mwst: r2(brutto - netto), ware, lohn, fix, gewinn, inh, rest, q, mind };
}
function geldPage() {
  if (!canDelete()) return nurChef(); need('lohn');
  return head(tr('geld'), 'Umsatz minus Ware, Löhne und feste Kosten', `<button class="btn noprint" onclick="window.print()">${tr('print')}</button>`) + lazyBox(need('leit'), 'leit', d => {
    const s = d.s.geld, fix = r2(s.fix.reduce((n, x) => n + x.b, 0)), L = gLohn(), now = ymd().slice(0, 7), ms = [...new Set([now, ...[1, 2].map(i => monthKey(-i).slice(0, 7)), ...Object.keys(s.m).filter(k => k !== 'plan')])].sort().reverse(), x = s.m[gMon], g = x && gCalc(x, fix, L.i), row = (n, v, c = '') => `<tr class="${c}"><td>${n}</td><td>${eur(v)}</td></tr>`;
    const gut = g && g.rest >= 0;
    return `<div class="filters noprint gapb">${['plan', ...ms].map(m => `<button class="btn ${m === gMon ? 'primary' : ''}" onclick="gMon='${m}';render()">${gName(m)}${m !== 'plan' && s.m[m] ? ' ✓' : ''}</button>`).join('')}</div>
      <div class="btnrow gapb noprint"><button class="btn primary" onclick="gForm()">${x ? 'Zahlen ändern' : 'Zahlen eintragen'}</button><button class="btn" onclick="gFix()">Feste Kosten (${eur(fix)})</button></div><div id="entryForm"></div>
      ${!x ? `<section class="card"><div class="empty">${gMon === 'plan' ? 'Trag ein, mit welchem Umsatz du rechnest. Dann siehst du, was übrig bleibt und wie viel ihr mindestens braucht.' : `Für ${gName(gMon)} ist noch nichts eingetragen.`}</div></section>` : `<section class="card gapb highlight"><h2>${gName(gMon)}</h2><p class="gbig ${gut ? 'gut' : 'bad'}">${eur(g.rest)}</p><p>${gut ? 'bleiben übrig, vor Steuern.' : 'fehlen, vor Steuern.'}</p>${g.mind !== null ? `<p>Damit alles bezahlt ist, braucht ihr mindestens <b>${eur(g.mind)}</b> Umsatz im Monat, also etwa <b>${eur(g.mind / 30)}</b> am Tag.</p>` : ''}</section>
      <section class="card gapb"><h2>So wird gerechnet</h2><table class="lkt gt">${row('Umsatz mit Mehrwertsteuer', g.brutto)}${row('Mehrwertsteuer ans Finanzamt', -g.mwst)}${row('Umsatz ohne Mehrwertsteuer', g.netto, 'sum')}${row(`Ware${g.netto ? ` (${(g.q * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 })} %)` : ''}`, -g.ware)}${row('Löhne mit Abgaben', -g.lohn)}${row('Feste Kosten', -g.fix)}${row('Bleibt im Betrieb', g.gewinn, 'sum')}${g.inh ? row('Entnahme Inhaber', -g.inh) : ''}${row('Bleibt übrig', g.rest)}</table></section>`}
      ${!fix || !L.t || x && !x.ware ? `<div class="notice amber gapb"><b>Noch nicht vollständig</b>${[!fix && 'Feste Kosten fehlen.', !L.t && 'Unter „Lohnkosten“ ist noch niemand eingetragen.', x && !x.ware && 'Der Wareneinkauf fehlt.'].filter(Boolean).join(' ')} Das Ergebnis sieht dadurch zu gut aus.</div>` : ''}
      <p class="muted">Gerechnet mit 7 % auf Speisen und Zimmer und 19 % auf Getränke. Steuern auf den Gewinn und eigene Versicherungen sind nicht abgezogen. Eine Rate fürs Haus zählt hier als Ausgabe, beim Finanzamt nur teilweise.</p>${ltFuss(d)}`;
  });
}
function gForm() {
  const d = Lazy.leit?.data; if (!d) return; const x = d.s.geld.m[gMon] || {}, L = gLohn(), inp = (n, v, ph = '') => `<input name="${n}" inputmode="decimal" maxlength="12" value="${lkIn(v)}" placeholder="${ph}">`;
  openForm(`<h2 class="wide">${gName(gMon)}</h2>` + fld('Speisen, mit Mehrwertsteuer', inp('ess', x.ess)) + fld('Getränke, mit Mehrwertsteuer', inp('getr', x.getr)) + fld('Zimmer, mit Mehrwertsteuer', inp('zim', x.zim)) + fld('Wareneinkauf, ohne Mehrwertsteuer', inp('ware', x.ware)) + fld('Löhne mit Abgaben', inp('lohn', x.lohn ?? L.t) + `<small class="muted">Aus „Lohnkosten“: ${eur(L.t)}</small>`) + (gMon === 'plan' ? '' : `<div class="field"><label>Kasse</label><button type="button" class="btn" onclick="gKasse()">Aus den Tagesabschlüssen holen</button><small class="muted" id="gkx"></small></div>`), 'gStore(event)');
}
async function gKasse() {
  const f = document.querySelector('#entryForm form'), [y, m] = gMon.split('-').map(Number), bis = `${m === 12 ? y + 1 : y}-${String(m === 12 ? 1 : m + 1).padStart(2, '0')}-01`; if (!f) return;
  let r; try { const q = await sbClient().from('tagesabschluesse').select('tag, kasse_bar, kasse_karte, kasse_19').eq('hotel_id', S.hotelId).gte('tag', gMon + '-01').lt('tag', bis); if (q.error) throw q.error; r = { l: q.data || [] }; } catch { return toast('Die Tagesabschlüsse konnten nicht geladen werden.'); } if (!f.isConnected) return; if (!r.l.length) return toast('Für diesen Monat gibt es keine Tagesabschlüsse.');
  const s = k => r.l.reduce((n, x) => n + (+x[k] || 0), 0), g = r2(s('kasse_19')); f.elements.getr.value = lkIn(g); f.elements.ess.value = lkIn(r2(s('kasse_bar') + s('kasse_karte') - g)); document.getElementById('gkx').textContent = `${r.l.length} ${r.l.length === 1 ? 'Tag' : 'Tage'} übernommen. Zimmer, die über die Kasse liefen, stecken schon in „Speisen“.`;
}
const gNum = (v, n) => { if (!v) return 0; const z = lkNum(v); if (z === null) toast(`${n}: bitte eine Zahl wie 1.500,00 eintragen.`); return z; };
function gStore(e) { const v = formVals(e), o = {}; for (const [k, n] of [['ess', 'Speisen'], ['getr', 'Getränke'], ['zim', 'Zimmer'], ['ware', 'Wareneinkauf'], ['lohn', 'Löhne']]) { o[k] = gNum(v[k], n); if (o[k] === null) return; } const m = gMon; ltSave('geld', s => { s.m[m] = o; }, 'Gespeichert.'); }
function gFix() {
  const d = Lazy.leit?.data; if (!d) return; const l = d.s.geld.fix, n = [...FIX0, ...l.map(x => x.n).filter(x => !FIX0.includes(x))];
  openForm('<p class="wide muted">Beträge im Monat, ohne Mehrwertsteuer. Jahresbeträge bitte durch 12 teilen.</p>' + n.map((x, i) => fld(esc(x), `<input type="hidden" name="n${i}" value="${esc(x)}"><input name="b${i}" inputmode="decimal" maxlength="12" value="${lkIn(l.find(y => y.n === x)?.b)}">`)).join('') + fld('Noch etwas?', `<input name="n${n.length}" maxlength="60" placeholder="Name">`) + fld('Betrag dafür', `<input name="b${n.length}" inputmode="decimal" maxlength="12">`), 'gFixStore(event)');
}
function gFixStore(e) { const v = formVals(e), l = []; for (let i = 0; ('b' + i) in v; i++) { const b = gNum(v['b' + i], v['n' + i] || 'Betrag'); if (b === null) return; if (b && !v['n' + i]) return toast('Bitte auch einen Namen eintragen.'); if (b) l.push({ n: v['n' + i], b }); } ltSave('geld', s => { s.fix = l; }, 'Gespeichert.'); }

// ---------- Personalmappe
const AKT_CK = { vertrag: 'Vertrag unterschrieben', ausweis: 'Ausweis gesehen', bogen: 'Personalbogen fürs Lohnbüro', meldung: 'Beim Lohnbüro angemeldet', hygiene: 'Bescheinigung vom Gesundheitsamt', einw: 'Erste Unterweisung gemacht' };
const plusJahre = (d, n) => { const [y, m, t] = d.split('-').map(Number), x = new Date(Date.UTC(y + n, m - 1, t)); return x.getUTCMonth() === m - 1 ? x.toISOString().slice(0, 10) : `${y + n}-02-28`; };
const akDue = p => [['Probezeit endet', p.probe, 21], ['Vertrag endet', p.befr, 60], ['Aufenthaltstitel läuft ab', p.auf, 90], ['Ausbildung endet', p.aend, 90], ['Belehrung wiederholen', p.gz ? plusJahre(p.gz, 2) : '', 30]].filter(x => x[1]).map(([t, d, v]) => ({ t, d, n: inTagen(d), v })).filter(x => !(x.t === 'Probezeit endet' && x.n < 0)).sort((a, b) => a.d.localeCompare(b.d));
const akMiss = p => Object.keys(AKT_CK).filter(k => !p.ck?.[k]);
function aktePage() {
  return nurChef() || head(tr('akte'), 'Was bei wem fehlt und was bald abläuft', `<button class="btn noprint" onclick="window.print()">${tr('print')}</button>`) + lazyBox(need('leit'), 'leit', d => {
    const l = [...d.s.akte.l].sort((a, b) => a.name.localeCompare(b.name, 'de')), bald = l.flatMap(p => akDue(p).filter(x => x.n <= x.v).map(x => ({ p, x }))).sort((a, b) => a.x.n - b.x.n);
    return `<div class="btnrow gapb noprint"><button class="btn primary" onclick="akForm()">+ Mitarbeiter</button><button class="btn" onclick="akHolen()">Namen aus Lohnkosten und Team holen</button></div><div id="entryForm"></div>
    ${bald.length ? `<section class="card gapb highlight"><h2>Bald fällig</h2>${bald.map(({ p, x }) => `<div class="row"><div><b>${esc(p.name)}: ${x.t}</b><small>${longDate(x.d)}${x.t.startsWith('Aufenthalt') ? ' · Verlängerung rechtzeitig bei der Ausländerbehörde beantragen, Bearbeitung kann dauern' : ''}</small></div><span class="tag ${x.n < 0 ? 'red' : 'amber'}">${tagText(x.n)}</span></div>`).join('')}</section>` : ''}
    <section class="card">${l.map(p => { const m = akMiss(p), n = akDue(p); return `<div class="row"><div><b>${esc(p.name)}</b> <span class="tag ${m.length ? 'amber' : 'green'}">${m.length ? `${m.length} ${m.length === 1 ? 'fehlt' : 'fehlen'}` : 'vollständig'}</span><small>${p.von ? `seit ${longDate(p.von)}` : 'Eintritt nicht eingetragen'}${n.map(x => ` · ${x.t} ${longDate(x.d)}`).join('')}</small>${m.length ? `<p class="msgtext">Fehlt: ${m.map(k => AKT_CK[k]).join(', ')}</p>` : ''}${p.notiz ? `<p class="msgtext">${esc(p.notiz)}</p>` : ''}</div><button class="btn noprint" onclick="akForm('${esc(p.id)}')">Ändern</button></div>`; }).join('') || '<div class="empty">Noch niemand eingetragen.</div>'}</section>
    <p class="muted">Hier stehen nur Haken und Termine, keine Ausweis- oder Steuernummern. Die Papiere bleiben im Ordner. Bei Mitarbeitern mit Aufenthaltstitel musst du eine Kopie aufheben. Endet die Beschäftigung früher, muss die Ausländerbehörde das innerhalb von vier Wochen wissen.</p>${ltFuss(d)}`;
  });
}
function akForm(id) {
  const p = Lazy.leit?.data?.s.akte.l.find(x => x.id === id) || {}, dt = (n, v) => `<input type="date" name="${n}" value="${esc(v || '')}">`;
  openForm(`<input type="hidden" name="id" value="${esc(p.id || '')}">` + fld('Name', `<input name="name" required maxlength="80" value="${esc(p.name || '')}">`) + fld('Erster Arbeitstag', dt('von', p.von)) + fld('Probezeit bis', dt('probe', p.probe)) + fld('Vertrag befristet bis', dt('befr', p.befr)) + fld('Ausbildung bis', dt('aend', p.aend)) + fld('Aufenthaltstitel gültig bis', dt('auf', p.auf)) + fld('Letzte Belehrung (Lebensmittel) am', dt('gz', p.gz)) + fld('Notiz', `<input name="notiz" maxlength="200" value="${esc(p.notiz || '')}">`)
    + `<fieldset class="wide kbox"><legend>Liegt vor</legend><div class="checks">${Object.entries(AKT_CK).map(([k, t]) => `<label class="check"><input type="checkbox" name="ck_${k}" value="1" ${p.ck?.[k] ? 'checked' : ''}> ${t}</label>`).join('')}</div></fieldset>` + (p.id ? `<div class="field wide"><button type="button" class="linkbtn" onclick="akDel('${esc(p.id)}')">Aus der Mappe löschen</button></div>` : ''), 'akStore(event)');
}
function akStore(e) { const f = formVals(e); if (!f.name) return toast('Bitte einen Namen eintragen.'); const o = { id: f.id || 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: f.name, ck: Object.fromEntries(Object.keys(AKT_CK).filter(k => f['ck_' + k]).map(k => [k, 1])) }; ['von', 'probe', 'befr', 'aend', 'auf', 'gz', 'notiz'].forEach(k => { if (f[k]) o[k] = f[k]; }); ltSave('akte', s => { const i = s.l.findIndex(x => x.id === o.id); if (i < 0) s.l.push(o); else s.l[i] = o; }, 'Gespeichert.'); }
async function akDel(id) { const p = Lazy.leit?.data?.s.akte.l.find(x => x.id === id); if (p && await loeschOk(`${p.name} endgültig aus der Personalmappe löschen?`)) ltSave('akte', s => { s.l = s.l.filter(x => x.id !== id); }, 'Gelöscht.'); }
async function akHolen() {
  const t = await act((c, H) => c.from('employees').select('full_name, active').eq('hotel_id', H).then(r => ({ ...r, data: r.error ? null : { l: r.data || [] } }))), d = Lazy.leit?.data; if (!t || !d) return; if (!Lazy.lohn?.data) await refresh('lohn');
  const da = new Set(d.s.akte.l.map(p => same(p.name))), neu = []; [...(Lazy.lohn?.data?.s.l || []).filter(p => p.typ !== 'inh').map(p => p.name), ...t.l.filter(e => e.active).map(e => e.full_name)].forEach(n => { if (!da.has(same(n))) { da.add(same(n)); neu.push(n); } }); if (!neu.length) return toast('Alle Namen sind schon da.');
  ltSave('akte', s => neu.forEach((n, i) => s.l.push({ id: 'm' + Date.now().toString(36) + i, name: n, ck: {} })), `${neu.length} ${neu.length === 1 ? 'Name' : 'Namen'} übernommen.`);
}
function leitAlerts() {
  if (!canDelete()) return []; const d = need('leit').data; if (!d) return []; const o = [], u = d.s.ueb.start ? uebList(d.s.ueb).filter(x => !x.ok && x.d && inTagen(x.d) <= 7) : [];
  if (u.length) o.push({ level: u.some(x => inTagen(x.d) < 0) ? 'red' : 'amber', title: u.length === 1 ? `Übernahme: ${u[0].titel}` : `Übernahme: ${u.length} Punkte sind dran`, text: u.length === 1 ? tagText(inTagen(u[0].d)) : u.slice(0, 3).map(x => x.titel).join(', '), go: 'ueb', key: 'ueb' });
  const a = d.s.akte.l.flatMap(p => akDue(p).filter(x => x.n <= x.v).map(x => ({ p, x }))).sort((x, y) => x.x.n - y.x.n); if (a.length) o.push({ level: a[0].x.n < 0 ? 'red' : 'amber', title: a.length === 1 ? `${a[0].p.name}: ${a[0].x.t}` : `Personalmappe: ${a.length} Termine`, text: a.length === 1 ? tagText(a[0].x.n) : a.slice(0, 3).map(x => `${x.p.name}: ${x.x.t}`).join(', '), go: 'akte', key: 'akte' });
  return o;
}

// ---------- Dienstplan: was die Woche kostet und wo es eng wird
const dkPaar = (l, n) => { const s = same(n), x = l.find(p => same(p.name) === s); if (x) return x; const v = l.filter(p => { const a = same(p.name).split(' '), b = s.split(' '); return a[0] === b[0] && (a.length === 1 || b.length === 1); }); return v.length === 1 ? v[0] : null; };
const dkZeit = t => { const m = /(\d{1,2})[:.](\d\d)\D+(\d{1,2})[:.](\d\d)/.exec(t || ''); if (!m) return null; const a = m[1] * 60 + +m[2]; let b = m[3] * 60 + +m[4]; if (b <= a) b += 1440; const w = b - a; return { a, b, h: (w - (w > 540 ? 45 : w > 360 ? 30 : 0)) / 60 }; };
function dkCalc(d, mo, lohn) {
  const Z = { F: dkZeit(d.stand.times?.F) || { a: 360, b: 870, h: 8 }, S: dkZeit(d.stand.times?.S) || { a: 840, b: 1350, h: 8 } }, tage = [0, 1, 2, 3, 4, 5, 6].map(i => plusDays(mo, i)), M = plusDays(mo, 3).slice(0, 7), nM = new Date(+M.slice(0, 4), +M.slice(5), 0).getDate(), mon = Array.from({ length: nM }, (_, i) => `${M}-${String(i + 1).padStart(2, '0')}`), rows = [], ohne = [];
  for (const e of d.stand.employees) {
    const p = dkPaar(lohn.l, e.name), art = x => dpArt(d, x, e.id), std = x => { const a = art(x); return a === 'F' || a === 'S' ? p?.sch || Z[a].h : a === 'U' || a === 'K' ? p?.sch || Z.F.h : 0; }, hw = tage.reduce((n, x) => n + std(x), 0), hm = mon.reduce((n, x) => n + std(x), 0), w = [];
    // Ruhezeit zwischen Spät und Früh, Tage am Stück, Wochenstunden
    for (const x of tage) if (art(x) === 'F' && art(plusDays(x, -1)) === 'S') { const ende = p?.sch ? Z.S.a + p.sch * 60 : Z.S.b, r = (Z.F.a + 1440 - ende) / 60; if (r < 11) w.push([r < 10 ? 'red' : 'amber', `${dmy(x)}: nur ${qty(r2(r))} Std. Ruhe nach dem Spätdienst, nötig sind 11`]); }
    let am = 0; for (let i = -6; i < 7; i++) { am = 'FS'.includes(art(plusDays(mo, i))) ? am + 1 : 0; if (am === 7 && i >= 0) w.push(['red', `Mehr als 6 Arbeitstage am Stück (${dmy(plusDays(mo, i))})`]); } if (hw > 48) w.push(['red', `${qty(r2(hw))} Stunden in dieser Woche, erlaubt sind im Schnitt 48`]);
    if (!p) { if (hw || hm) ohne.push(e.name); if (w.length) rows.push({ n: e.name, hw, hm, w, k: null }); continue; } if (p.typ === 'inh') { if (hw) rows.push({ n: e.name, hw, hm, w: [], k: 0, inh: true }); continue; }
    let km, kw; if (p.art === 'm') { km = lkCalc(p, lohn.z).kosten; kw = km * 3 / 13; } else { const c = lkCalc({ ...p, std: hm * 3 / 13 }, lohn.z); km = hm ? c.kosten : 0; kw = hm ? km * hw / hm : 0; }
    if (p.typ === 'mini' && p.art === 'h' && hm) { const v = r2(p.betrag * hm + (p.sonder || 0) / 12), max = (LK.mini - (p.sonder || 0) / 12) / p.betrag; if (v > LK.mini) w.unshift(['red', `${eur(v)} im Monat geplant, erlaubt sind ${LK.mini} €. Das sind ${qty(r2(hm - max))} Std. zu viel`]); else if (v > LK.mini * .9) w.push(['amber', `Fast voll: noch ${qty(r2(max - hm))} Std. bis zur Minijob-Grenze`]); }
    if (p.typ !== 'azubi' && p.art === 'm' && hm && p.betrag / hm < LK.ml) w.unshift(['red', `${qty(r2(hm))} Std. im Monat geplant. Für ${eur(p.betrag)} sind höchstens ${qty(Math.floor(p.betrag / LK.ml * 10) / 10)} erlaubt, sonst ist es unter Mindestlohn`]);
    rows.push({ n: e.name, hw, hm, w, k: r2(kw), km });
  }
  const T = rows.filter(r => r.k !== null && !r.inh); return { rows, ohne, woche: r2(T.reduce((n, r) => n + r.k, 0)), monat: r2(T.reduce((n, r) => n + r.km, 0)), M };
}
function dkCard(d, mo) {
  if (!canDelete()) return ''; const z = need('lohn'); if (!z.data) return ''; const s = z.data.s; if (!s.l.length) return '<section class="card gap noprint"><h2>Was kostet diese Woche?</h2><p>Trag unter „Lohnkosten“ ein, was jeder verdient. Dann steht hier, was der Plan kostet, und HausPilot warnt dich vor der Minijob-Grenze.</p><button class="btn primary" onclick="go(\'lohn\')">Löhne eintragen</button></section>';
  const k = dkCalc(d, mo, s), warn = k.rows.filter(r => r.w.length), st = n => qty(Math.round(n * 10) / 10), name = new Date(k.M + '-15T12:00').toLocaleDateString('de-DE', { month: 'long' });
  return `<section class="card gap noprint" id="dk"><h2>Was kostet diese Woche?</h2><div class="snapgrid"><div class="snap"><small>Diese Woche</small><b class="lkz">${eur(k.woche)}</b><small>${st(k.rows.reduce((n, r) => n + (r.inh ? 0 : r.hw), 0))} Stunden</small></div><div class="snap"><small>${name} nach Plan</small><b class="lkz">${eur(k.monat)}</b>${s.umsatz ? `<small>${st(k.monat / s.umsatz * 100)} % vom Umsatz</small>` : ''}</div></div>
    ${warn.length ? `<h2 class="sub">Bitte ansehen</h2>${warn.map(r => r.w.map(([c, t]) => `<div class="notice ${c}"><b>${esc(r.n)}</b>${esc(t)}</div>`).join('')).join('')}` : '<div class="notice green gap">Minijob-Grenze, Mindestlohn, Ruhezeit und freie Tage passen.</div>'}
    ${k.ohne.length ? `<div class="notice amber"><b>Ohne Lohn</b>${esc(listDe(k.ohne))} ${k.ohne.length === 1 ? 'fehlt' : 'fehlen'} unter „Lohnkosten“ und ${k.ohne.length === 1 ? 'ist' : 'sind'} nicht mitgerechnet. Der Name muss gleich geschrieben sein. <button class="linkbtn" onclick="go('lohn')">Eintragen</button></div>` : ''}
    <details class="gap"><summary>Jeder einzeln</summary><table class="lkt gt"><tr><td>Name</td><td>Woche</td><td>${name}</td><td>Kosten Woche</td></tr>${k.rows.filter(r => r.k !== null).map(r => `<tr><td>${esc(r.n)}</td><td>${st(r.hw)} Std.</td><td>${st(r.hm)} Std.</td><td>${r.inh ? 'Inhaber' : eur(r.k)}</td></tr>`).join('')}</table></details>
    <p class="muted">Urlaub und Krankheit zählen mit, weil der Lohn weiterläuft. Wer kürzer als eine volle Schicht arbeitet, braucht unter „Lohnkosten“ einen Eintrag bei „Stunden pro Schicht“. Das sehen nur Inhaber. Auf dem Ausdruck steht es nicht.</p></section>`;
}

// ---------- v20: Lohnkosten
// Löhne liegen nie in setup (das lesen alle Mitarbeiter), sondern in hb_lohn (nur Leitung). Ohne Tabelle bleiben sie auf diesem Gerät.
const LK = { kv: 14.6, zd: 2.9, rv: 18.6, av: 2.6, pv: 3.6, inso: .12, mkv: 17.5, mrv: 15, mst: 2, mu1: .8, mu2: .22, bk: 6375, br: 8850, mini: 633, midi: 2000, ml: 14.6, az: 764, f: .7683 }; // Stand 2027
const LK0 = { z: 2.9, u1: 2.4, u2: .43, bg: .98 }, LKB = ['Küche', 'Service', 'Zimmer', 'Rezeption', 'Sonstiges'], LKT = { fest: 'Fest oder Teilzeit', mini: 'Minijob', azubi: 'Azubi', inh: 'Inhaber (Entnahme)' };
const lkKey = H => 'hb-lohn-' + H, lkLocal = H => { try { return JSON.parse(localStorage.getItem(lkKey(H))) || null; } catch { return null; } };
const lkNorm = s => ({ l: (Array.isArray(s?.l) ? s.l : []).filter(p => p && p.id && p.name && LKT[p.typ]), umsatz: +s?.umsatz || 0, z: { ...LK0, ...(s?.z || {}) } });
LOAD.lohn = async (c, H) => {
  await pinGilt(c, H);
  const r = await c.from('hb_lohn').select('stand, version').eq('hotel_id', H).maybeSingle();
  if (r.error) { if (r.error.code === 'PGRST205' || r.error.code === '42P01' || /could not find the table|does not exist/i.test(r.error.message)) return { s: lkNorm(lkLocal(H)), v: 0, lokal: true }; throw r.error; }
  if (r.data) return { s: lkNorm(r.data.stand), v: r.data.version };
  return { s: lkNorm(lkLocal(H)), v: 0 }; // erste Speicherung nimmt den Stand dieses Geräts mit
};
async function lkSave(fn, msg) {
  const H = S.hotelId, d = Lazy.lohn?.hotel === H && Lazy.lohn.data; if (!d) return false; const s = lkNorm(JSON.parse(JSON.stringify(d.s))); fn(s);
  if (d.lokal) { try { localStorage.setItem(lkKey(H), JSON.stringify(s)); } catch { toast('Nicht gespeichert: Auf diesem Gerät ist kein Platz.'); return false; } d.s = s; }
  else {
    const c = sbClient(); let r; try { r = d.v ? await c.from('hb_lohn').update({ stand: s, version: d.v + 1 }).eq('hotel_id', H).eq('version', d.v).select('version') : await c.from('hb_lohn').insert({ hotel_id: H, stand: s, version: 1 }).select('version'); } catch (e) { r = { error: e }; }
    if (r.error?.code === '23505' || !r.error && !r.data?.length) { toast('Auf einem anderen Gerät wurde etwas geändert. Bitte noch einmal eintragen.'); await refresh('lohn'); render(); return false; }
    if (r.error) { toast(/fetch|network|load failed/i.test(r.error.message || '') || !navigator.onLine ? 'Keine Verbindung. Bitte noch einmal versuchen.' : 'Nicht gespeichert: ' + r.error.message); return false; }
    if (H !== S.hotelId) return false; d.s = s; d.v += 1; try { localStorage.removeItem(lkKey(H)); } catch {}
  }
  if (msg) toast(msg); render(); return true;
}
const lkNum = t => { t = String(t ?? '').trim().replace(/\s*€$/, ''); if (/^\d{1,3}\.\d{3}(,\d{1,2})?$/.test(t)) t = t.replace('.', ''); return /^\d{1,6}([.,]\d{1,2})?$/.test(t) ? +t.replace(',', '.') : null; };
const r2 = n => Math.round(n * 100) / 100, lkIn = n => n ? String(n).replace('.', ',') : '';
function lkCalc(p, z) {
  const std = (p.std || 0) * 13 / 3, brutto = r2(p.art === 'm' ? p.betrag : p.betrag * std), extra = r2((p.sonder || 0) / 12), e = r2(brutto + extra), zus = p.zus || 0, w = [];
  if (p.typ === 'inh') return { brutto: e, ab: 0, bg: 0, zus: 0, kosten: e, std, w, teile: [] };
  const teile = [], add = (n, v) => { v = r2(v); teile.push([n, v]); return v; }; let ab = 0, art = p.typ;
  if (art === 'mini' && e > LK.mini) { w.push(`Über ${LK.mini} € im Monat ist es kein Minijob mehr. Gerechnet mit normalen Abgaben.`); art = 'fest'; } else if (art === 'fest' && e && e <= LK.mini) { w.push(`Bis ${LK.mini} € im Monat ist es ein Minijob. So gerechnet.`); art = 'mini'; }
  if (art === 'mini') { ab += add('Krankenversicherung', e * LK.mkv / 100); ab += add('Rentenversicherung', e * LK.mrv / 100); ab += add('Steuer pauschal', e * LK.mst / 100); ab += add('Umlagen und Insolvenzgeld', e * (LK.mu1 + LK.mu2 + LK.inso) / 100); }
  else {
    const midi = art === 'fest' && e <= LK.midi, G = LK.mini, D = LK.midi - G, all = midi ? LK.f * G + (LK.midi / D - G / D * LK.f) * (e - G) : e, an = midi ? LK.midi / D * (e - G) : e, k = Math.min(all, LK.bk), r = Math.min(all, LK.br);
    const teil = (satz, max) => midi ? all * satz / 100 - an * satz / 200 : Math.min(e, max) * satz / (art === 'azubi' && e <= 325 ? 100 : 200);
    ab += add('Krankenversicherung', teil(LK.kv + z.z, LK.bk)); ab += add('Pflegeversicherung', teil(LK.pv, LK.bk)); ab += add('Rentenversicherung', teil(LK.rv, LK.br)); ab += add('Arbeitslosenversicherung', teil(LK.av, LK.br)); ab += add('Umlagen und Insolvenzgeld', r * (z.u1 + z.u2 + LK.inso) / 100);
    if (midi) w.push('Midijob: Der Mitarbeiter zahlt weniger Abgaben, du etwas mehr.');
  }
  const bg = add('Berufsgenossenschaft', e * z.bg / 100); ab = r2(ab);
  const st = p.art === 'h' ? p.betrag : std ? brutto / std : 0; if (p.typ !== 'azubi' && st && r2(st) < LK.ml) w.push(`Unter dem Mindestlohn von ${eur(LK.ml)} (ab 2027). Hier sind es ${eur(st)} je Stunde.`); if (p.typ === 'azubi' && brutto && brutto < LK.az) w.push(`Azubis bekommen im ersten Jahr mindestens ${eur(LK.az)} (Beginn 2027).`);
  return { brutto: e, ab, bg, zus, kosten: r2(e + ab + bg + zus), std, w, teile, art };
}
const lkSum = (l, k) => r2(l.reduce((n, x) => n + x.c[k], 0));
function lkRow(x) {
  const { p, c } = x, rot = c.w.filter(t => !/^Midijob/.test(t));
  return `<div class="row lkrow"><div><b>${esc(p.name)}</b> <span class="tag">${LKT[p.typ]}</span><br><small>${p.typ === 'inh' ? '' : esc(p.b) + ' · '}${p.art === 'm' ? `${eur(p.betrag)} im Monat` : `${eur(p.betrag)} je Stunde`}${p.std ? ` · ${String(p.std).replace('.', ',')} Std. pro Woche` : ''}</small>${rot.map(t => `<p class="msgtext bad">${esc(t)}</p>`).join('')}
    ${p.typ === 'inh' ? '' : `<details><summary>${eur(r2(c.ab + c.bg))} Abgaben</summary><table class="lkt">${[['Bruttolohn', c.brutto], ...c.teile, ...(c.zus ? [['Steuerfreie Zuschläge', c.zus]] : []), ['Kosten', c.kosten]].map(([n, v]) => `<tr><td>${n}</td><td>${eur(v)}</td></tr>`).join('')}</table>${c.std ? `<small>Das sind ${eur(c.kosten / c.std)} je bezahlter Stunde.</small>` : ''}${c.w.filter(t => /^Midijob/.test(t)).map(t => `<br><small>${esc(t)}</small>`).join('')}</details>`}</div>
    <div class="lkk"><b>${eur(c.kosten)}</b><button class="btn noprint" onclick="lkForm('${esc(p.id)}')">Ändern</button></div></div>`;
}
function lohnPage() {
  if (!canDelete()) return '<div class="empty">Nur für die Leitung.</div>';
  return head(tr('lohn'), 'Was dich dein Team im Monat und im Jahr kostet, mit allen Abgaben', `<button class="btn noprint" onclick="window.print()">${tr('print')}</button>`) + lazyBox(need('lohn'), 'lohn', d => {
    const all = d.s.l.map(p => ({ p, c: lkCalc(p, d.s.z) })), t = all.filter(x => x.p.typ !== 'inh'), inh = all.filter(x => x.p.typ === 'inh'), k = lkSum(t, 'kosten'), ik = lkSum(inh, 'kosten'), u = d.s.umsatz, ab = r2(lkSum(t, 'ab') + lkSum(t, 'bg')), pc = n => (n / u * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' %';
    const box = (n, v, s = '') => `<div class="snap"><small>${n}</small><b class="lkz">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
    return `${ymd() >= '2028-01-01' ? '<div class="notice amber gapb"><b>Die Sätze sind von 2027</b>Bitte erst die neue Version holen, bevor du damit planst.</div>' : ''}
      ${t.length ? `<section class="card gapb highlight"><div class="snapgrid">${box('Lohnkosten im Monat', eur(k), `${t.length} ${t.length === 1 ? 'Person' : 'Personen'}`)}${box('im Jahr', eur(k * 12))}${box('davon Löhne', eur(r2(lkSum(t, 'brutto') + lkSum(t, 'zus'))))}${box('davon Abgaben', eur(ab), `${(ab / (lkSum(t, 'brutto') || 1) * 100).toLocaleString('de-DE', { maximumFractionDigits: 1 })} % auf den Lohn`)}${u ? box('Anteil am Umsatz', pc(k), `bei ${eur(u)} im Monat`) : ''}</div>
      ${LKB.map(b => { const s = lkSum(t.filter(x => x.p.b === b), 'kosten'); return s ? `<div class="bar lkbar"><span>${b}</span><div><i style="width:${Math.round(s / k * 100)}%"></i></div><b>${eur(s)}</b></div>` : ''; }).join('')}
      ${ik ? `<p>Dazu Entnahme Inhaber: <b>${eur(ik)}</b>. Zusammen <b>${eur(r2(k + ik))}</b> im Monat${u ? ` (${pc(k + ik)} vom Umsatz)` : ''}.</p>` : ''}</section>` : ''}
      <div class="btnrow gapb noprint"><button class="btn primary" onclick="lkForm()">+ Mitarbeiter</button><button class="btn" onclick="lkTeam()">Team aus GuestFlow holen</button>${all.length ? '' : '<button class="btn" onclick="lkVorlage()">Beispiel-Team laden</button>'}<button class="btn" onclick="lkSatz()">Umsatz und Sätze</button></div><div id="entryForm"></div>
      <section class="card">${all.length ? [...LKB.map(b => [b, t.filter(x => x.p.b === b)]), ['Inhaber', inh]].filter(([, l]) => l.length).map(([b, l]) => `<h2 class="sub">${b}</h2>${l.map(lkRow).join('')}`).join('') : '<div class="empty">Noch niemand eingetragen. Trag deine Mitarbeiter ein oder lade das Beispiel-Team und ändere es.</div>'}
      <p class="muted">Gerechnet mit den Sätzen für 2027. ${d.lokal ? 'Die Löhne sind nur auf diesem Gerät gespeichert. ' : 'Nur die Leitung sieht diese Seite. '}Die genaue Abrechnung macht dein Lohnbüro.</p></section>`;
  });
}
function lkForm(id) {
  const d = Lazy.lohn?.data; if (!d) return; const p = d.s.l.find(x => x.id === id) || { typ: 'mini', b: 'Service', art: 'h' }, sel = (n, o, v) => `<select name="${n}" onchange="lkLive()">${o.map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join('')}</select>`, inp = (n, v, ph) => `<input name="${n}" inputmode="decimal" maxlength="10" value="${lkIn(v)}" placeholder="${ph}" oninput="lkLive()">`;
  openForm(`<input type="hidden" name="id" value="${esc(p.id || '')}">` + fld('Name', `<input name="name" maxlength="80" required value="${esc(p.name || '')}">`) + fld('Art', sel('typ', Object.entries(LKT), p.typ)) + fld('Bereich', sel('b', LKB.map(b => [b, b]), p.b)) + fld('Bezahlung', sel('art', [['h', 'Stundenlohn'], ['m', 'Fester Monatslohn (brutto)']], p.art)) + fld('Betrag in Euro', inp('betrag', p.betrag, 'z. B. 15,00')) + fld('Stunden pro Woche', inp('std', p.std, 'z. B. 9'))
    + fld('Stunden pro Schicht, wenn kürzer', inp('sch', p.sch, 'leer = volle Schicht')) + fld('Weihnachts- und Urlaubsgeld im Jahr', inp('sonder', p.sonder, 'leer = keins')) + fld('Steuerfreie Zuschläge im Monat', inp('zus', p.zus, 'leer = keine')) + `<div class="field wide"><p id="lkx" class="msgtext" aria-live="polite"></p>${p.id ? `<button type="button" class="linkbtn" onclick="lkDel('${esc(p.id)}')">Aus der Liste nehmen</button>` : ''}</div>`, 'lkStore(event)'); lkLive();
}
function lkRead(v) {
  const o = { id: v.id || 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: String(v.name || '').trim(), typ: v.typ, b: v.b, art: v.art };
  for (const [k, n, muss] of [['betrag', 'Betrag', true], ['std', 'Stunden pro Woche', v.art === 'h'], ['sch', 'Stunden pro Schicht', false], ['sonder', 'Weihnachts- und Urlaubsgeld', false], ['zus', 'Steuerfreie Zuschläge', false]]) { const t = String(v[k] || '').trim(), z = lkNum(t); if (!t && !muss) { o[k] = 0; continue; } if (z === null || muss && !z) return { err: `${n}: bitte eine Zahl wie 15,00 eintragen.` }; o[k] = z; }
  return o.sch > 12 ? { err: 'Stunden pro Schicht: höchstens 12.' } : o.std > 60 ? { err: 'Mehr als 60 Stunden pro Woche sind nicht erlaubt.' } : { o };
}
function lkLive() {
  const f = document.querySelector('#entryForm form'), el = document.getElementById('lkx'), d = Lazy.lohn?.data; if (!f || !el || !d) return; const { o, err } = lkRead(Object.fromEntries(new FormData(f))); if (err) { el.textContent = f.elements.betrag.value ? err : 'Betrag und Stunden eintragen, dann siehst du sofort die Kosten.'; return; }
  const c = lkCalc(o, d.s.z); el.innerHTML = `<b>Kostet dich ${eur(c.kosten)} im Monat.</b> ${o.typ === 'inh' ? '' : `Lohn ${eur(c.brutto)}, Abgaben ${eur(r2(c.ab + c.bg))}.`}${c.w.map(t => `<br>${esc(t)}`).join('')}`;
}
function lkStore(e) { const { o, err } = lkRead(formVals(e)); if (err) return toast(err); if (!o.name) return toast('Bitte einen Namen eintragen.'); lkSave(s => { const i = s.l.findIndex(x => x.id === o.id); if (i < 0) s.l.push(o); else s.l[i] = o; }, 'Gespeichert.'); }
async function lkDel(id) { const p = Lazy.lohn?.data?.s.l.find(x => x.id === id); if (p && await loeschOk(`${p.name} aus den Lohnkosten nehmen?`)) lkSave(s => { s.l = s.l.filter(x => x.id !== id); }, 'Aus der Liste genommen.'); }
function lkSatz() {
  const d = Lazy.lohn?.data; if (!d) return; const z = d.s.z, inp = (n, v) => `<input name="${n}" inputmode="decimal" maxlength="10" value="${String(v || '').replace('.', ',')}">`;
  openForm(fld('Umsatz im Monat in Euro', inp('umsatz', d.s.umsatz)) + fld('Zusatzbeitrag Krankenkasse in %', inp('z', z.z)) + fld('Umlage Krankheit (U1) in %', inp('u1', z.u1)) + fld('Umlage Mutterschaft (U2) in %', inp('u2', z.u2)) + fld('Berufsgenossenschaft in %', inp('bg', z.bg)) + '<div class="field wide"><p class="muted">Voreingestellt: Durchschnitt aller Krankenkassen, Umlagen der AOK Hessen (Stand 2026) und BGN für Gaststätten. Dein Lohnbüro kennt die genauen Werte.</p></div>', 'lkSatzStore(event)');
}
function lkSatzStore(e) {
  const v = formVals(e), n = {}; for (const k of ['umsatz', 'z', 'u1', 'u2', 'bg']) { n[k] = v[k] ? lkNum(v[k]) : k === 'umsatz' ? 0 : null; if (n[k] === null || k !== 'umsatz' && n[k] > 15) return toast('Bitte alle Prozentwerte wie 2,40 eintragen.'); }
  const { umsatz, ...z } = n; lkSave(s => { s.umsatz = umsatz; s.z = z; }, 'Gespeichert.');
}
async function lkTeam() {
  const l = await act((c, H) => c.from('employees').select('full_name, active, wochenstunden, stundenlohn').eq('hotel_id', H).order('full_name').then(r => ({ ...r, data: r.error ? null : { l: r.data || [] } }))), d = Lazy.lohn?.data; if (!l || !d) return;
  const da = new Set(d.s.l.map(p => same(p.name))), neu = l.l.filter(e => e.active && !da.has(same(e.full_name))); if (!neu.length) return toast('In GuestFlow ist niemand, der hier noch fehlt.');
  lkSave(s => neu.forEach((e, i) => { const std = +e.wochenstunden || 0, b = +e.stundenlohn || LK.ml, mini = b * std * 13 / 3 <= LK.mini; s.l.push({ id: 'g' + Date.now().toString(36) + i, name: e.full_name, typ: mini ? 'mini' : 'fest', b: 'Sonstiges', art: 'h', betrag: b, std, sonder: 0, zus: 0 }); }), `${neu.length} übernommen. Bitte Lohn und Bereich prüfen.`);
}
function lkVorlage() {
  const p = (name, typ, b, art, betrag, std) => ({ id: 'v' + same(name).replace(/[^a-z0-9]/g, ''), name, typ, b, art, betrag, std, sonder: 0, zus: 0 });
  lkSave(s => { if (!s.l.length) s.l = [p('Koch fest', 'fest', 'Küche', 'm', 3500, 40), p('Koch Minijob 1', 'mini', 'Küche', 'm', 633, 9), p('Koch Minijob 2', 'mini', 'Küche', 'm', 633, 9), p('Azubi Küche', 'azubi', 'Küche', 'm', 764, 40), p('Azubi Service', 'azubi', 'Service', 'm', 764, 40), ...[1, 2, 3, 4].map(i => p('Service Minijob ' + i, 'mini', 'Service', 'm', 633, 9)), p('Zimmer Minijob 1', 'mini', 'Zimmer', 'm', 633, 9), p('Zimmer Minijob 2', 'mini', 'Zimmer', 'm', 633, 9)]; }, 'Beispiel geladen. Bitte die Löhne anpassen.');
}

// ---------- Einrichtung (v2-Ablauf, erweitert um Kontakt & Rezeptionszeit)
function setupPage() {
  const q = S.setup, n = S.setupStep || 0, steps = [tr('hotel'), 'Zeiten', 'Vertretung'];
  let body = '';
  if (n === 0) body = `<div class="field"><label>${tr('hotel')}</label><input name="hotel" value="${esc(q.hotel)}" required maxlength="100"></div><div class="field"><label>${tr('contact')}</label><input name="contact" value="${esc(q.contact)}" maxlength="120"></div><div class="field"><label>${tr('language')}</label><select name="defaultLanguage">${[['de', 'Deutsch'], ['en', 'English'], ['uk', 'Українська'], ['ar', 'العربية'], ['sq', 'Shqip']].map(([v, l]) => `<option value="${v}" ${q.defaultLanguage === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
  if (n === 1) body = `<div class="formgrid"><div class="field"><label>Check-in ab</label><input type="time" name="checkin" value="${esc(q.checkin)}"></div><div class="field"><label>Check-out bis</label><input type="time" name="checkout" value="${esc(q.checkout)}"></div><div class="field"><label>Frühstückszeit</label><input name="breakfast" value="${esc(q.breakfast)}"></div><div class="field"><label>${tr('reception')}</label><input type="time" name="receptionUntil" value="${esc(q.receptionUntil)}"></div></div>`;
  if (n === 2) body = `<div class="formgrid"><div class="field"><label>Erste Vertretung (Name, Telefon)</label><input name="delegate" value="${esc(q.delegate)}"></div></div>`;
  return head(tr('setupTitle'), tr('setupDesc')) + `<section class="card"><div class="btnrow">${steps.map((x, i) => `<span class="tag ${n === i ? 'green' : ''}">${tr('step')} ${i + 1}: ${x}</span>`).join('')}</div>${S.setupComplete ? `<div class="notice green">${tr('setupDone')}</div>` : ''}<form onsubmit="saveSetupStep(event)">${body}<div class="btnrow">${n > 0 ? `<button type="button" class="btn" onclick="setupBack()">${tr('back')}</button>` : ''}<button class="btn primary">${n < 2 ? tr('next') : tr('finish')}</button></div></form></section>`;
}
function saveSetupStep(e) {
  e.preventDefault(); const f = new FormData(e.target), q = S.setup, n = S.setupStep || 0;
  if (n === 0) { q.hotel = (f.get('hotel') || '').trim(); if (!q.hotel) return; q.contact = (f.get('contact') || '').trim(); q.defaultLanguage = f.get('defaultLanguage') || 'de'; }
  if (n === 1) ['checkin', 'checkout', 'breakfast', 'receptionUntil'].forEach(k => q[k] = f.get(k) || '');
  if (n === 2) {
    q.delegate = (f.get('delegate') || '').trim();
    S.setupComplete = true; S.setupStep = 0;
    if (!isCloud() && S.property !== q.hotel) { S.properties = S.properties.map(p => p === S.property ? q.hotel : p); if (!S.properties.includes(q.hotel)) S.properties.push(q.hotel); S.property = q.hotel; }
    persist('settings');
    addAudit(tr('setupDone'));
  } else S.setupStep = n + 1;
  save(); render();
}
function setupBack() { S.setupStep = Math.max(0, (S.setupStep || 0) - 1); render(); }

// ---------- Testablauf (Simulation, nutzt jetzt die echten Abläufe)
function scenarioPage() { return head(tr('scenarioTitle'), tr('scenarioDesc')) + `<section class="card"><div class="btnrow"><button class="btn primary" onclick="runScenario()">${tr('run')}</button><button class="btn" onclick="resetScenario()">${tr('resetScenario')}</button></div>${(S.scenarioLog || []).map((x, i) => `<div class="row"><div><b>${tr('step')} ${i + 1}</b><small>${esc(x)}</small></div><span class="tag green">✓</span></div>`).join('')}</section>`; }
function runScenario() {
  const id = 'SIM-' + Date.now().toString().slice(-6), room = (S.rooms[0] || {}).no || '';
  S.inbox.unshift({ id: 'MSG-' + id, guest: 'Testgast', subject: 'Test: späte Anreise', channel: 'E-Mail', room, text: 'Wir kommen erst gegen 22 Uhr an.', status: 'Entwurf vorbereitet', received: nowIso(), taskId: id, draft: fillTemplate(TEMPLATES[2].text, { guest: 'Testgast' }) });
  S.tasks.unshift({ id, title: 'Test: späte Anreise vorbereiten', desc: 'Testablauf · keine echten Gastdaten', team: 'Rezeption', priority: 'Normal', status: 'offen', room, due: '', created: nowIso() });
  S.scenarioLog = [`Gästeanfrage ${id} im Postfach erfasst`, `Aufgabe ${id} an Rezeption erstellt`, `Antwortentwurf aus Vorlage „Späte Anreise“ vorbereitet`, `Erscheint automatisch in der Schichtübergabe`, `Zählt im Bericht und in der Übersicht mit`];
  S.scenarioLog.forEach(a => addAudit(a, 'Testablauf'));
  render();
}
function resetScenario() { S.tasks = S.tasks.filter(x => !x.id.startsWith('SIM-')); S.inbox = S.inbox.filter(x => !x.id.includes('SIM-')); S.scenarioLog = []; addAudit('Testlauf zurückgesetzt'); render(); }

// ---------- Einstellungen
function settingsPage() {
  const kb = Math.round((localStorage.getItem(STORE_KEY) || '').length / 1024);
  return head(tr('settingsTitle'), isCloud() ? '' : tr('accessNote')) + `<div class="grid">${hotelsKarte()}${menueKarte()}
    ${isCloud() ? `<section class="card s6"><h2>${tr('rooms')}</h2><p>${S.rooms.length} Zimmer aus GuestFlow: ${esc(S.rooms.map(r => r.no).join(', '))}</p><p class="muted">Neue Zimmer kannst du als Liste einlesen. Ändern geht in GuestFlow unter „Zimmer &amp; Preise“.</p>${canDelete() ? `<button class="btn" onclick="Imp.kind='zimmer';Imp.rows=Imp.res=null;go('import')">Zimmer einlesen</button>` : ''}</section>` : `<section class="card s6"><h2>${tr('rooms')}</h2><form onsubmit="saveRooms(event)"><div class="field"><label>${tr('roomList')}</label><textarea name="rooms" rows="3">${esc(S.rooms.map(r => r.no).join(', '))}</textarea></div><button class="btn primary">${tr('saveRooms')}</button></form>
      <p class="muted">Vorhandene Zimmer behalten ihren Status. Neue Zimmer starten als „${tr('st_clean')}“.</p></section>`}
    <section class="card s6"><h2>${tr('settingsTitle')}</h2>
      <div class="field"><label>${tr('hotel')}</label><select onchange="${isCloud() ? 'switchHotel(this.value)' : 'changeProperty(this.value)'}">${S.properties.map(p => `<option ${p === S.property ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></div>
      ${isCloud() ? `<div class="btnrow"><button class="btn" onclick="backup()">${tr('export')}</button><button class="btn" onclick="loadAll().then(render)">Neu laden</button><button class="btn danger" onclick="logout()">Abmelden</button></div>
      <p class="muted">Online: Daten liegen in der GuestFlow-Datenbank (Supabase, EU). Zugriff nur für freigeschaltete Mitarbeiter dieses Hauses. Angemeldet als ${esc(Cloud.user.email)} (${esc(Cloud.profile.role)}).</p>` : `<div class="btnrow"><button class="btn" onclick="backup()">${tr('export')}</button><button class="btn" onclick="document.getElementById('restoreFile').click()">${tr('restore')}</button><button class="btn" onclick="removeExamples()">${tr('removeExamples')}</button><button class="btn danger" onclick="resetApp()">${tr('reset')}</button></div>
      <p class="muted">${tr('storageInfo')}: ${kb} KB · ${tr('lastSaved')}: ${fmt(S.savedAt)}. Keine echten Gastdaten speichern, solange die App nur lokal läuft.</p>`}</section>
    <section class="card s12"><h2>${tr('rolesTitle')}</h2><div class="row"><div><b>Inhaber</b><small>Alle Bereiche, Berichte, Einrichtung</small></div></div><div class="row"><div><b>Rezeption</b><small>Tagesliste, Aufgaben, Zimmer, Gästepostfach, Übergabe, Wartung, Beschwerden, Fundsachen</small></div></div><div class="row"><div><b>Housekeeping</b><small>Zimmerstatus, eigene Aufgaben, Wartung, Fundsachen, Übergabe – keine Gästenachrichten</small></div></div><div class="row"><div><b>Service / Küche / Frühstück</b><small>Reservierungen, Bestellungen, Speisekarte, HACCP, Lager. Die Küche sieht keine Gästenachrichten.</small></div></div><div class="row"><div><b>Wartung</b><small>Mängel, eigene Aufgaben, Zimmer, Lager</small></div></div></section>${canDelete() ? `<section class="card s12"><h2>PIN und Rechte</h2><p>${Pin.gesetzt ? 'Die Inhaber-PIN ist eingeschaltet.' : 'Noch ohne PIN: Jeder an diesem Gerät kann löschen und zu „Inhaber“ wechseln.'}</p><button class="btn primary" onclick="go(\'rechte\')">PIN und Rechte einstellen</button></section>` : ''}${canDelete() ? asstCard() + ownerCards() + templatesCard() : ''}
    <section class="card s12"><h2>${tr('activity')}</h2><div class="btnrow"><input id="auditSearch" placeholder="${tr('search')}" oninput="filterAudit(this.value)"><button class="btn" onclick="exportAudit()">${tr('auditExport')}</button></div><div id="auditRows">${auditRows(S.audit.slice(0, 40))}</div></section></div>`;
}
function auditRows(rows) { return rows.map(a => `<div class="activity"><b>${esc(a.at)} · ${esc(a.actor || '—')}</b><br>${esc(a.hotel || S.property)} · ${esc(a.action)}${a.reason ? `<br><small>${tr('reason')}: ${esc(a.reason)}</small>` : ''}</div>`).join('') || emptyBox(); }
function filterAudit(q) { q = q.toLowerCase(); document.getElementById('auditRows').innerHTML = auditRows(S.audit.filter(a => [a.action, a.actor, a.hotel, a.reason].join(' ').toLowerCase().includes(q)).slice(0, 80)); }
function saveRooms(e) {
  e.preventDefault();
  const nums = [...new Set(new FormData(e.target).get('rooms').split(/[,;\n]+/).map(s => s.trim()).filter(Boolean))].slice(0, 300);
  S.rooms = nums.map(no => S.rooms.find(r => r.no === no) || { no, status: 'clean', note: '', updated: nowIso() });
  addAudit(`${tr('rooms')}: ${nums.length}`); render(); toast(tr('saved'));
}
function removeExamples() {
  if (!confirm(tr('removeExamples') + '?')) return;
  S.tasks = S.tasks.filter(t => !t.example); S.inbox = S.inbox.filter(m => !m.example); ['stays', 'routines', 'tickets', 'complaints', 'lost', 'resv'].forEach(k => S[k] = S[k].filter(x => !x.example));
  S.rooms.forEach(r => { if (r.example) { r.status = 'clean'; r.note = ''; delete r.example; } });
  addAudit(tr('examplesRemoved')); render(); toast(tr('examplesRemoved'));
}
function changeProperty(p) { S.property = p; addAudit(`${tr('hotel')}: ${p}`); render(); }
function backup() {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
  a.download = 'hotelbuero-sicherung-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  addAudit(tr('downloaded')); render();
}
function restore(e) {
  const file = e.target.files?.[0]; if (!file) return;
  const r = new FileReader();
  r.onload = () => { try { const x = JSON.parse(r.result); if (![1, 2].includes(x.version) || !Array.isArray(x.tasks)) throw Error(); S = { ...migrate(x), mode: 'local' }; addAudit(tr('restored')); render(); toast(tr('restored')); } catch { alert('Datei ist keine gültige Sicherung dieser App.'); } };
  r.readAsText(file); e.target.value = '';
}
function resetApp() { if (confirm('Alle lokalen Daten wirklich zurücksetzen?')) { S = { ...seed(), mode: 'local' }; save(); render(); } }

document.addEventListener('DOMContentLoaded', init);
