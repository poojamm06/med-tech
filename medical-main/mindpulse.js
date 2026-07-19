/* ================================================================
   MindPulse — Application Logic
   AI Healthcare Operating System
   ================================================================ */

(function () {
    'use strict';

    // ── Current Language State ────────────────────────────────────
    var currentLang = 'en';

    // ── Translations Dictionary ──────────────────────────────────
    var T = {
        en: {
            'nav.home': 'Home',
            'nav.aiChat': 'AI Chat',
            'nav.startScan': 'Start Scan',
            'nav.analysis': 'Analysis',
            'nav.diseaseTracker': 'Disease Tracker',
            'nav.maternityTracker': 'Maternity Tracker',
            'nav.login': 'Login',
            'lang.selectLanguage': 'Select Language',
            'alerts.title': 'Health Alerts',
            'alerts.count': '5 alerts',
            'alerts.noAlerts': 'No new health alerts',
            'alerts.allClear': 'All clear in your region',
            'alerts.vaccination': 'Nearby vaccination campaign',
            'alerts.vaccinationTime': '2 km away · Until July 20',
            'alerts.heatWave': 'High temperature advisory',
            'alerts.heatWaveTime': 'Heat wave alert · Stay hydrated',
            'alerts.dengue': 'Dengue warning in your area',
            'alerts.dengueTime': '3 cases reported nearby',
            'alerts.airQuality': 'Air quality warning',
            'alerts.airQualityTime': 'AQI 182 · Moderate risk',
            'alerts.viewAll': 'View all health advisories →',
            'profile.profile': 'Profile',
            'profile.settings': 'Settings',
            'profile.logout': 'Logout',
            'hero.tagline': 'MindPulse · AI Healthcare OS',
            'hero.headline': 'Intelligent care<br>for every',
            'hero.subtitle': 'AI-powered diagnostics, multilingual consultations, and real-time health monitoring — accessible to everyone, everywhere.',
            'vitals.heartRate': 'Heart Rate',
            'vitals.bpm': 'bpm',
            'vitals.stress': 'Stress',
            'vitals.low': 'Low',
            'float.voiceAI': 'Voice AI',
            'float.telemedicine': 'Telemedicine',
            'float.emergency': 'Emergency',
            'float.healthReport': 'Health Report',
            'section.title': 'Your Health Command Center',
            'section.desc': 'Four intelligent modules working together to monitor, diagnose, and protect your health.',
            'mod.chat.title': 'AI Chat',
            'mod.chat.desc': 'Talk with the multilingual AI healthcare assistant using voice or text. Supports 11+ Indian languages.',
            'mod.chat.cta': 'Start Chat',
            'mod.scan.title': 'Start Scan',
            'mod.scan.desc': 'Scan your face to estimate heart rate, stress level, SpO₂, respiration rate, and blood pressure.',
            'mod.scan.cta': 'Start Scan',
            'mod.analysis.title': 'Analysis',
            'mod.analysis.desc': 'View AI-generated health insights, trend reports, and personalized wellness recommendations.',
            'mod.analysis.cta': 'View Analysis',
            'mod.tracker.title': 'Disease Tracker',
            'mod.tracker.desc': 'Monitor disease outbreaks, nearby health alerts, vaccination campaigns, and regional surveillance.',
            'mod.tracker.cta': 'Open Tracker',
            'mod.maternity.title': 'Maternity Tracker',
            'mod.maternity.desc': 'Track pregnancy milestones, prenatal appointments, baby growth, and maternal wellness insights.',
            'mod.maternity.cta': 'Open Tracker',
            'footer.systemOnline': 'System Online',
            'footer.copyright': '© 2026 MindPulse. All rights reserved.'
        },
        ta: {
            'nav.home': 'முகப்பு',
            'nav.aiChat': 'AI அரட்டை',
            'nav.startScan': 'ஸ்கேன் தொடங்கு',
            'nav.analysis': 'பகுப்பாய்வு',
            'nav.diseaseTracker': 'நோய் கண்காணிப்பு',
            'nav.maternityTracker': 'மகப்பேறு கண்காணிப்பு',
            'nav.login': 'உள்நுழைக',
            'lang.selectLanguage': 'மொழியைத் தேர்ந்தெடுக்கவும்',
            'alerts.title': 'சுகாதார எச்சரிக்கைகள்',
            'alerts.count': '5 எச்சரிக்கைகள்',
            'alerts.noAlerts': 'புதிய சுகாதார எச்சரிக்கைகள் இல்லை',
            'alerts.allClear': 'உங்கள் பகுதியில் அனைத்தும் பாதுகாப்பானது',
            'alerts.vaccination': 'அருகிலுள்ள தடுப்பூசி முகாம்',
            'alerts.vaccinationTime': '2 கி.மீ தொலைவில் · ஜூலை 20 வரை',
            'alerts.heatWave': 'அதிக வெப்பநிலை எச்சரிக்கை',
            'alerts.heatWaveTime': 'வெப்ப அலை · நீர் அருந்துங்கள்',
            'alerts.dengue': 'உங்கள் பகுதியில் டெங்கு எச்சரிக்கை',
            'alerts.dengueTime': 'அருகில் 3 வழக்குகள் பதிவாகியுள்ளன',
            'alerts.airQuality': 'காற்றின் தரம் எச்சரிக்கை',
            'alerts.airQualityTime': 'AQI 182 · மிதமான ஆபத்து',
            'alerts.viewAll': 'அனைத்து சுகாதார ஆலோசனைகளையும் காண →',
            'profile.profile': 'சுயவிவரம்',
            'profile.settings': 'அமைப்புகள்',
            'profile.logout': 'வெளியேறு',
            'hero.tagline': 'MindPulse · AI சுகாதார இயக்க முறைமை',
            'hero.headline': 'ஒவ்வொருவருக்கும்<br>புத்திசாலி பராமரிப்பு',
            'hero.subtitle': 'AI-இயக்கும் நோய் கண்டறிதல், பலமொழி ஆலோசனைகள், மற்றும் நிகழ்நேர உடல்நல கண்காணிப்பு — அனைவருக்கும், எல்லா இடங்களிலும்.',
            'vitals.heartRate': 'இதய துடிப்பு',
            'vitals.bpm': 'bpm',
            'vitals.stress': 'மன அழுத்தம்',
            'vitals.low': 'குறைவு',
            'float.voiceAI': 'குரல் AI',
            'float.telemedicine': 'தொலை மருத்துவம்',
            'float.emergency': 'அவசரநிலை',
            'float.healthReport': 'சுகாதார அறிக்கை',
            'section.title': 'உங்கள் சுகாதார கட்டுப்பாட்டு மையம்',
            'section.desc': 'உங்கள் உடல்நலத்தை கண்காணிக்க, கண்டறிய மற்றும் பாதுகாக்க ஒன்றாக செயல்படும் நான்கு புத்திசாலி தொகுதிகள்.',
            'mod.chat.title': 'AI அரட்டை',
            'mod.chat.desc': 'குரல் அல்லது உரை மூலம் பலமொழி AI சுகாதார உதவியாளருடன் பேசுங்கள். 11+ இந்திய மொழிகளை ஆதரிக்கிறது.',
            'mod.chat.cta': 'அரட்டை தொடங்கு',
            'mod.scan.title': 'ஸ்கேன் தொடங்கு',
            'mod.scan.desc': 'இதய துடிப்பு, மன அழுத்தம், SpO₂, சுவாச வீதம் மற்றும் இரத்த அழுத்தத்தை மதிப்பிட உங்கள் முகத்தை ஸ்கேன் செய்யுங்கள்.',
            'mod.scan.cta': 'ஸ்கேன் தொடங்கு',
            'mod.analysis.title': 'பகுப்பாய்வு',
            'mod.analysis.desc': 'AI-உருவாக்கிய சுகாதார நுண்ணறிவுகள், போக்கு அறிக்கைகள் மற்றும் தனிப்பயனாக்கப்பட்ட ஆரோக்கிய பரிந்துரைகளைக் காணுங்கள்.',
            'mod.analysis.cta': 'பகுப்பாய்வு காண',
            'mod.tracker.title': 'நோய் கண்காணிப்பு',
            'mod.tracker.desc': 'நோய் பரவல், அருகிலுள்ள சுகாதார எச்சரிக்கைகள், தடுப்பூசி முகாம்கள் மற்றும் பிராந்திய கண்காணிப்பைக் கவனியுங்கள்.',
            'mod.tracker.cta': 'கண்காணிப்பு திற',
            'mod.maternity.title': 'மகப்பேறு கண்காணிப்பு',
            'mod.maternity.desc': 'கர்ப்ப மைல்கற்கள், பிரசவ முன் சந்திப்புகள், குழந்தை வளர்ச்சி மற்றும் தாய்மை ஆரோக்கிய நுண்ணறிவுகளைக் கண்காணிக்கவும்.',
            'mod.maternity.cta': 'கண்காணிப்பு திற',
            'footer.systemOnline': 'அமைப்பு இயங்குகிறது',
            'footer.copyright': '© 2026 MindPulse. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
        },
        hi: {
            'nav.home': 'होम',
            'nav.aiChat': 'AI चैट',
            'nav.startScan': 'स्कैन शुरू करें',
            'nav.analysis': 'विश्लेषण',
            'nav.diseaseTracker': 'रोग ट्रैकर',
            'nav.maternityTracker': 'मातृत्व ट्रैकर',
            'nav.login': 'लॉगिन',
            'lang.selectLanguage': 'भाषा चुनें',
            'alerts.title': 'स्वास्थ्य अलर्ट',
            'alerts.count': '5 अलर्ट',
            'alerts.noAlerts': 'कोई नई स्वास्थ्य चेतावनी नहीं',
            'alerts.allClear': 'आपके क्षेत्र में सब ठीक है',
            'alerts.vaccination': 'पास में टीकाकरण अभियान',
            'alerts.vaccinationTime': '2 किमी दूर · 20 जुलाई तक',
            'alerts.heatWave': 'अत्यधिक तापमान चेतावनी',
            'alerts.heatWaveTime': 'लू की चेतावनी · पानी पीते रहें',
            'alerts.dengue': 'आपके क्षेत्र में डेंगू चेतावनी',
            'alerts.dengueTime': 'पास में 3 मामले दर्ज',
            'alerts.airQuality': 'वायु गुणवत्ता चेतावनी',
            'alerts.airQualityTime': 'AQI 182 · मध्यम जोखिम',
            'alerts.viewAll': 'सभी स्वास्थ्य सलाह देखें →',
            'profile.profile': 'प्रोफ़ाइल',
            'profile.settings': 'सेटिंग्स',
            'profile.logout': 'लॉगआउट',
            'hero.tagline': 'MindPulse · AI स्वास्थ्य ऑपरेटिंग सिस्टम',
            'hero.headline': 'हर किसी के लिए<br>बुद्धिमान देखभाल',
            'hero.subtitle': 'AI-संचालित निदान, बहुभाषी परामर्श, और रीयल-टाइम स्वास्थ्य निगरानी — सभी के लिए, हर जगह।',
            'vitals.heartRate': 'हृदय गति',
            'vitals.bpm': 'bpm',
            'vitals.stress': 'तनाव',
            'vitals.low': 'कम',
            'float.voiceAI': 'वॉइस AI',
            'float.telemedicine': 'टेलीमेडिसिन',
            'float.emergency': 'आपातकाल',
            'float.healthReport': 'स्वास्थ्य रिपोर्ट',
            'section.title': 'आपका स्वास्थ्य कमांड सेंटर',
            'section.desc': 'आपके स्वास्थ्य की निगरानी, निदान और सुरक्षा के लिए मिलकर काम करने वाले चार बुद्धिमान मॉड्यूल।',
            'mod.chat.title': 'AI चैट',
            'mod.chat.desc': 'वॉइस या टेक्स्ट का उपयोग करके बहुभाषी AI स्वास्थ्य सहायक से बात करें। 11+ भारतीय भाषाओं का समर्थन।',
            'mod.chat.cta': 'चैट शुरू करें',
            'mod.scan.title': 'स्कैन शुरू करें',
            'mod.scan.desc': 'हृदय गति, तनाव स्तर, SpO₂, श्वसन दर और रक्तचाप का अनुमान लगाने के लिए अपना चेहरा स्कैन करें।',
            'mod.scan.cta': 'स्कैन शुरू करें',
            'mod.analysis.title': 'विश्लेषण',
            'mod.analysis.desc': 'AI-जनित स्वास्थ्य अंतर्दृष्टि, ट्रेंड रिपोर्ट और व्यक्तिगत कल्याण सिफारिशें देखें।',
            'mod.analysis.cta': 'विश्लेषण देखें',
            'mod.tracker.title': 'रोग ट्रैकर',
            'mod.tracker.desc': 'बीमारी के प्रकोप, पास की स्वास्थ्य चेतावनियों, टीकाकरण अभियानों और क्षेत्रीय निगरानी पर नज़र रखें।',
            'mod.tracker.cta': 'ट्रैकर खोलें',
            'mod.maternity.title': 'मातृत्व ट्रैकर',
            'mod.maternity.desc': 'गर्भावस्था के मील के पत्थर, प्रसवपूर्व नियुक्तियां, शिशु विकास और मातृ कल्याण अंतर्दृष्टि ट्रैक करें।',
            'mod.maternity.cta': 'ट्रैकर खोलें',
            'footer.systemOnline': 'सिस्टम ऑनलाइन',
            'footer.copyright': '© 2026 MindPulse. सर्वाधिकार सुरक्षित।'
        },
        te: {
            'nav.home': 'హోమ్',
            'nav.aiChat': 'AI చాట్',
            'nav.startScan': 'స్కాన్ ప్రారంభించు',
            'nav.analysis': 'విశ్లేషణ',
            'nav.diseaseTracker': 'వ్యాధి ట్రాకర్',
            'nav.maternityTracker': 'మాతృత్వ ట్రాకర్',
            'nav.login': 'లాగిన్',
            'lang.selectLanguage': 'భాషను ఎంచుకోండి',
            'alerts.title': 'ఆరోగ్య హెచ్చరికలు',
            'alerts.count': '5 హెచ్చరికలు',
            'alerts.noAlerts': 'కొత్త ఆరోగ్య హెచ్చరికలు లేవు',
            'alerts.allClear': 'మీ ప్రాంతంలో అంతా బాగుంది',
            'alerts.vaccination': 'సమీపంలో టీకా ప్రచారం',
            'alerts.vaccinationTime': '2 కి.మీ దూరంలో · జూలై 20 వరకు',
            'alerts.heatWave': 'అధిక ఉష్ణోగ్రత హెచ్చరిక',
            'alerts.heatWaveTime': 'వేడి గాలుల హెచ్చరిక · నీరు తాగండి',
            'alerts.dengue': 'మీ ప్రాంతంలో డెంగ్యూ హెచ్చరిక',
            'alerts.dengueTime': 'సమీపంలో 3 కేసులు నమోదు',
            'alerts.airQuality': 'గాలి నాణ్యత హెచ్చరిక',
            'alerts.airQualityTime': 'AQI 182 · మధ్యస్థ ప్రమాదం',
            'alerts.viewAll': 'అన్ని ఆరోగ్య సలహాలు చూడండి →',
            'profile.profile': 'ప్రొఫైల్',
            'profile.settings': 'సెట్టింగ్‌లు',
            'profile.logout': 'లాగ్‌అవుట్',
            'hero.tagline': 'MindPulse · AI ఆరోగ్య వ్యవస్థ',
            'hero.headline': 'ప్రతి ఒక్కరికీ<br>తెలివైన సంరక్షణ',
            'hero.subtitle': 'AI-ఆధారిత రోగ నిర్ధారణ, బహుభాషా సంప్రదింపులు మరియు నిజ-సమయ ఆరోగ్య పర్యవేక్షణ — అందరికీ, ప్రతిచోటా.',
            'vitals.heartRate': 'హృదయ స్పందన',
            'vitals.bpm': 'bpm',
            'vitals.stress': 'ఒత్తిడి',
            'vitals.low': 'తక్కువ',
            'float.voiceAI': 'వాయిస్ AI',
            'float.telemedicine': 'టెలిమెడిసిన్',
            'float.emergency': 'అత్యవసరం',
            'float.healthReport': 'ఆరోగ్య నివేదిక',
            'section.title': 'మీ ఆరోగ్య కమాండ్ సెంటర్',
            'section.desc': 'మీ ఆరోగ్యాన్ని పర్యవేక్షించడానికి, నిర్ధారించడానికి మరియు రక్షించడానికి కలిసి పనిచేసే నాలుగు తెలివైన మాడ్యూల్‌లు.',
            'mod.chat.title': 'AI చాట్',
            'mod.chat.desc': 'వాయిస్ లేదా టెక్స్ట్ ఉపయోగించి బహుభాషా AI ఆరోగ్య సహాయకునితో మాట్లాడండి. 11+ భారతీయ భాషలకు మద్దతు.',
            'mod.chat.cta': 'చాట్ ప్రారంభించు',
            'mod.scan.title': 'స్కాన్ ప్రారంభించు',
            'mod.scan.desc': 'హృదయ స్పందన, ఒత్తిడి స్థాయి, SpO₂, శ్వాసన రేటు మరియు రక్తపోటును అంచనా వేయడానికి మీ ముఖాన్ని స్కాన్ చేయండి.',
            'mod.scan.cta': 'స్కాన్ ప్రారంభించు',
            'mod.analysis.title': 'విశ్లేషణ',
            'mod.analysis.desc': 'AI-రూపొందించిన ఆరోగ్య అంతర్దృష్టులు, ట్రెండ్ నివేదికలు మరియు వ్యక్తిగత ఆరోగ్య సిఫార్సులను చూడండి.',
            'mod.analysis.cta': 'విశ్లేషణ చూడండి',
            'mod.tracker.title': 'వ్యాధి ట్రాకర్',
            'mod.tracker.desc': 'వ్యాధి వ్యాప్తి, సమీపంలోని ఆరోగ్య హెచ్చరికలు, టీకా ప్రచారాలు మరియు ప్రాంతీయ పర్యవేక్షణను గమనించండి.',
            'mod.tracker.cta': 'ట్రాకర్ తెరవండి',
            'mod.maternity.title': 'మాతృత్వ ట్రాకర్',
            'mod.maternity.desc': 'గర్భధారణ మైలురాళ్లు, ప్రసవ పూర్వ అపాయింట్‌మెంట్‌లు, శిశు పెరుగుదల మరియు మాతృ ఆరోగ్య అంతర్దృష్టులను ట్రాక్ చేయండి.',
            'mod.maternity.cta': 'ట్రాకర్ తెరవండి',
            'footer.systemOnline': 'సిస్టమ్ ఆన్‌లైన్',
            'footer.copyright': '© 2026 MindPulse. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.'
        },
        kn: {
            'nav.home': 'ಮುಖಪುಟ', 'nav.aiChat': 'AI ಚಾಟ್', 'nav.startScan': 'ಸ್ಕ್ಯಾನ್ ಪ್ರಾರಂಭಿಸಿ', 'nav.analysis': 'ವಿಶ್ಲೇಷಣೆ', 'nav.diseaseTracker': 'ರೋಗ ಟ್ರ್ಯಾಕರ್', 'nav.maternityTracker': 'ಮಾತೃತ್ವ ಟ್ರ್ಯಾಕರ್', 'nav.login': 'ಲಾಗಿನ್',
            'lang.selectLanguage': 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
            'alerts.title': 'ಆರೋಗ್ಯ ಎಚ್ಚರಿಕೆಗಳು', 'alerts.count': '5 ಎಚ್ಚರಿಕೆಗಳು', 'alerts.noAlerts': 'ಹೊಸ ಆರೋಗ್ಯ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ', 'alerts.allClear': 'ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಎಲ್ಲವೂ ಸುರಕ್ಷಿತ', 'alerts.vaccination': 'ಸಮೀಪದಲ್ಲಿ ಲಸಿಕೆ ಅಭಿಯಾನ', 'alerts.vaccinationTime': '2 ಕಿಮೀ ದೂರದಲ್ಲಿ · ಜುಲೈ 20 ರವರೆಗೆ', 'alerts.heatWave': 'ಅಧಿಕ ತಾಪಮಾನ ಎಚ್ಚರಿಕೆ', 'alerts.heatWaveTime': 'ಶಾಖ ಅಲೆ · ನೀರು ಕುಡಿಯಿರಿ', 'alerts.dengue': 'ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಡೆಂಗ್ಯೂ ಎಚ್ಚರಿಕೆ', 'alerts.dengueTime': 'ಸಮೀಪದಲ್ಲಿ 3 ಪ್ರಕರಣಗಳು', 'alerts.airQuality': 'ಗಾಳಿ ಗುಣಮಟ್ಟ ಎಚ್ಚರಿಕೆ', 'alerts.airQualityTime': 'AQI 182 · ಮಧ್ಯಮ ಅಪಾಯ', 'alerts.viewAll': 'ಎಲ್ಲಾ ಆರೋಗ್ಯ ಸಲಹೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ →',
            'profile.profile': 'ಪ್ರೊಫೈಲ್', 'profile.settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು', 'profile.logout': 'ಲಾಗ್‌ಔಟ್',
            'hero.tagline': 'MindPulse · AI ಆರೋಗ್ಯ ವ್ಯವಸ್ಥೆ', 'hero.headline': 'ಪ್ರತಿಯೊಬ್ಬರಿಗೂ<br>ಬುದ್ಧಿವಂತ ಆರೈಕೆ', 'hero.subtitle': 'AI-ಚಾಲಿತ ರೋಗನಿರ್ಣಯ, ಬಹುಭಾಷಾ ಸಮಾಲೋಚನೆಗಳು ಮತ್ತು ನೈಜ-ಸಮಯ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣೆ — ಎಲ್ಲರಿಗೂ, ಎಲ್ಲೆಡೆ.',
            'vitals.heartRate': 'ಹೃದಯ ಬಡಿತ', 'vitals.bpm': 'bpm', 'vitals.stress': 'ಒತ್ತಡ', 'vitals.low': 'ಕಡಿಮೆ',
            'float.voiceAI': 'ವಾಯ್ಸ್ AI', 'float.telemedicine': 'ಟೆಲಿಮೆಡಿಸಿನ್', 'float.emergency': 'ತುರ್ತು', 'float.healthReport': 'ಆರೋಗ್ಯ ವರದಿ',
            'section.title': 'ನಿಮ್ಮ ಆರೋಗ್ಯ ಕಮಾಂಡ್ ಸೆಂಟರ್', 'section.desc': 'ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಮೇಲ್ವಿಚಾರಣೆ, ರೋಗನಿರ್ಣಯ ಮತ್ತು ರಕ್ಷಿಸಲು ಒಟ್ಟಿಗೆ ಕೆಲಸ ಮಾಡುವ ನಾಲ್ಕು ಬುದ್ಧಿವಂತ ಮಾಡ್ಯೂಲ್‌ಗಳು.',
            'mod.chat.title': 'AI ಚಾಟ್', 'mod.chat.desc': 'ವಾಯ್ಸ್ ಅಥವಾ ಟೆಕ್ಸ್ಟ್ ಬಳಸಿ ಬಹುಭಾಷಾ AI ಆರೋಗ್ಯ ಸಹಾಯಕರೊಂದಿಗೆ ಮಾತನಾಡಿ.', 'mod.chat.cta': 'ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ',
            'mod.scan.title': 'ಸ್ಕ್ಯಾನ್ ಪ್ರಾರಂಭಿಸಿ', 'mod.scan.desc': 'ಹೃದಯ ಬಡಿತ, ಒತ್ತಡ, SpO₂, ಉಸಿರಾಟ ದರ ಮತ್ತು ರಕ್ತದೊತ್ತಡವನ್ನು ಅಂದಾಜಿಸಲು ನಿಮ್ಮ ಮುಖವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.', 'mod.scan.cta': 'ಸ್ಕ್ಯಾನ್ ಪ್ರಾರಂಭಿಸಿ',
            'mod.analysis.title': 'ವಿಶ್ಲೇಷಣೆ', 'mod.analysis.desc': 'AI-ರಚಿತ ಆರೋಗ್ಯ ಒಳನೋಟಗಳು, ಟ್ರೆಂಡ್ ವರದಿಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ಕ್ಷೇಮ ಶಿಫಾರಸುಗಳನ್ನು ವೀಕ್ಷಿಸಿ.', 'mod.analysis.cta': 'ವಿಶ್ಲೇಷಣೆ ವೀಕ್ಷಿಸಿ',
            'mod.tracker.title': 'ರೋಗ ಟ್ರ್ಯಾಕರ್', 'mod.tracker.desc': 'ರೋಗ ಹರಡುವಿಕೆ, ಸಮೀಪದ ಆರೋಗ್ಯ ಎಚ್ಚರಿಕೆಗಳು, ಲಸಿಕೆ ಅಭಿಯಾನಗಳು ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಮೇಲ್ವಿಚಾರಣೆಯನ್ನು ಗಮನಿಸಿ.', 'mod.tracker.cta': 'ಟ್ರ್ಯಾಕರ್ ತೆರೆಯಿರಿ',
            'mod.maternity.title': 'ಮಾತೃತ್ವ ಟ್ರ್ಯಾಕರ್', 'mod.maternity.desc': 'ಗರ್ಭಧಾರಣೆ ಮೈಲಿಗಲ್ಲುಗಳು, ಪ್ರಸವಪೂರ್ವ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು, ಶಿಶು ಬೆಳವಣಿಗೆ ಮತ್ತು ಮಾತೃ ಆರೋಗ್ಯ ಒಳನೋಟಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.', 'mod.maternity.cta': 'ಟ್ರ್ಯಾಕರ್ ತೆರೆಯಿರಿ',
            'footer.systemOnline': 'ಸಿಸ್ಟಮ್ ಆನ್‌ಲೈನ್', 'footer.copyright': '© 2026 MindPulse. ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'
        },
        ml: {
            'nav.home': 'ഹോം', 'nav.aiChat': 'AI ചാറ്റ്', 'nav.startScan': 'സ്കാൻ ആരംഭിക്കുക', 'nav.analysis': 'വിശകലനം', 'nav.diseaseTracker': 'രോഗ ട്രാക്കർ', 'nav.maternityTracker': 'മാതൃത്വ ട്രാക്കർ', 'nav.login': 'ലോഗിൻ',
            'lang.selectLanguage': 'ഭാഷ തിരഞ്ഞെടുക്കുക',
            'alerts.title': 'ആരോഗ്യ അലേർട്ടുകൾ', 'alerts.count': '5 അലേർട്ടുകൾ', 'alerts.noAlerts': 'പുതിയ ആരോഗ്യ അലേർട്ടുകൾ ഇല്ല', 'alerts.allClear': 'നിങ്ങളുടെ പ്രദേശത്ത് എല്ലാം സുരക്ഷിതം', 'alerts.vaccination': 'സമീപത്ത് വാക്സിനേഷൻ ക്യാമ്പ്', 'alerts.vaccinationTime': '2 കി.മീ ദൂരെ · ജൂലൈ 20 വരെ', 'alerts.heatWave': 'ഉയർന്ന താപനില മുന്നറിയിപ്പ്', 'alerts.heatWaveTime': 'ഉഷ്ണ തരംഗം · വെള്ളം കുടിക്കുക', 'alerts.dengue': 'നിങ്ങളുടെ പ്രദേശത്ത് ഡെങ്കി മുന്നറിയിപ്പ്', 'alerts.dengueTime': 'സമീപത്ത് 3 കേസുകൾ', 'alerts.airQuality': 'വായു ഗുണനിലവാര മുന്നറിയിപ്പ്', 'alerts.airQualityTime': 'AQI 182 · മിതമായ അപകടം', 'alerts.viewAll': 'എല്ലാ ആരോഗ്യ ഉപദേശങ്ങളും കാണുക →',
            'profile.profile': 'പ്രൊഫൈൽ', 'profile.settings': 'ക്രമീകരണങ്ങൾ', 'profile.logout': 'ലോഗൗട്ട്',
            'hero.tagline': 'MindPulse · AI ആരോഗ്യ സംവിധാനം', 'hero.headline': 'എല്ലാവർക്കും<br>ബുദ്ധിപരമായ പരിചരണം', 'hero.subtitle': 'AI-പ്രേരിത രോഗനിർണയം, ബഹുഭാഷാ കൺസൾട്ടേഷനുകൾ, തത്സമയ ആരോഗ്യ നിരീക്ഷണം — എല്ലാവർക്കും, എല്ലായിടത്തും.',
            'vitals.heartRate': 'ഹൃദയമിടിപ്പ്', 'vitals.bpm': 'bpm', 'vitals.stress': 'സമ്മർദ്ദം', 'vitals.low': 'കുറവ്',
            'float.voiceAI': 'വോയ്സ് AI', 'float.telemedicine': 'ടെലിമെഡിസിൻ', 'float.emergency': 'അടിയന്തരം', 'float.healthReport': 'ആരോഗ്യ റിപ്പോർട്ട്',
            'section.title': 'നിങ്ങളുടെ ആരോഗ്യ കമാൻഡ് സെന്റർ', 'section.desc': 'നിങ്ങളുടെ ആരോഗ്യം നിരീക്ഷിക്കാനും, രോഗനിർണയം നടത്താനും, സംരക്ഷിക്കാനും ഒന്നിച്ച് പ്രവർത്തിക്കുന്ന നാല് ബുദ്ധിപരമായ മൊഡ്യൂളുകൾ.',
            'mod.chat.title': 'AI ചാറ്റ്', 'mod.chat.desc': 'വോയ്സ് അല്ലെങ്കിൽ ടെക്സ്റ്റ് ഉപയോഗിച്ച് ബഹുഭാഷാ AI ആരോഗ്യ സഹായിയുമായി സംസാരിക്കുക.', 'mod.chat.cta': 'ചാറ്റ് ആരംഭിക്കുക',
            'mod.scan.title': 'സ്കാൻ ആരംഭിക്കുക', 'mod.scan.desc': 'ഹൃദയമിടിപ്പ്, സമ്മർദ്ദം, SpO₂, ശ്വസന നിരക്ക്, രക്തസമ്മർദ്ദം എന്നിവ അളക്കാൻ മുഖം സ്കാൻ ചെയ്യുക.', 'mod.scan.cta': 'സ്കാൻ ആരംഭിക്കുക',
            'mod.analysis.title': 'വിശകലനം', 'mod.analysis.desc': 'AI-സൃഷ്ടിച്ച ആരോഗ്യ ഉൾക്കാഴ്ചകൾ, ട്രെൻഡ് റിപ്പോർട്ടുകൾ, വ്യക്തിഗത ക്ഷേമ ശുപാർശകൾ കാണുക.', 'mod.analysis.cta': 'വിശകലനം കാണുക',
            'mod.tracker.title': 'രോഗ ട്രാക്കർ', 'mod.tracker.desc': 'രോഗ വ്യാപനം, സമീപത്തെ ആരോഗ്യ അലേർട്ടുകൾ, വാക്സിനേഷൻ ക്യാമ്പയിനുകൾ, പ്രാദേശിക നിരീക്ഷണം എന്നിവ ട്രാക്ക് ചെയ്യുക.', 'mod.tracker.cta': 'ട്രാക്കർ തുറക്കുക',
            'mod.maternity.title': 'മാതൃത്വ ട്രാക്കർ', 'mod.maternity.desc': 'ഗർഭധാരണ നാഴികക്കല്ലുകൾ, പ്രസവപൂർവ അപ്പോയിന്റ്മെന്റുകൾ, ശിശു വളർച്ച, മാതൃ ആരോഗ്യം എന്നിവ ട്രാക്ക് ചെയ്യുക.', 'mod.maternity.cta': 'ട്രാക്കർ തുറക്കുക',
            'footer.systemOnline': 'സിസ്റ്റം ഓൺലൈൻ', 'footer.copyright': '© 2026 MindPulse. എല്ലാ അവകാശങ്ങളും സംരക്ഷിച്ചിരിക്കുന്നു.'
        },
        bn: {
            'nav.home': 'হোম', 'nav.aiChat': 'AI চ্যাট', 'nav.startScan': 'স্ক্যান শুরু করুন', 'nav.analysis': 'বিশ্লেষণ', 'nav.diseaseTracker': 'রোগ ট্র্যাকার', 'nav.maternityTracker': 'মাতৃত্ব ট্র্যাকার', 'nav.login': 'লগইন',
            'lang.selectLanguage': 'ভাষা নির্বাচন করুন',
            'alerts.title': 'স্বাস্থ্য সতর্কতা', 'alerts.count': '5 সতর্কতা', 'alerts.noAlerts': 'নতুন স্বাস্থ্য সতর্কতা নেই', 'alerts.allClear': 'আপনার এলাকায় সব ঠিক আছে', 'alerts.vaccination': 'কাছাকাছি টিকাদান ক্যাম্প', 'alerts.vaccinationTime': '2 কিমি দূরে · 20 জুলাই পর্যন্ত', 'alerts.heatWave': 'উচ্চ তাপমাত্রা সতর্কতা', 'alerts.heatWaveTime': 'তাপ প্রবাহ · জল পান করুন', 'alerts.dengue': 'আপনার এলাকায় ডেঙ্গু সতর্কতা', 'alerts.dengueTime': 'কাছাকাছি 3টি কেস', 'alerts.airQuality': 'বায়ুমান সতর্কতা', 'alerts.airQualityTime': 'AQI 182 · মাঝারি ঝুঁকি', 'alerts.viewAll': 'সব স্বাস্থ্য পরামর্শ দেখুন →',
            'profile.profile': 'প্রোফাইল', 'profile.settings': 'সেটিংস', 'profile.logout': 'লগআউট',
            'hero.tagline': 'MindPulse · AI স্বাস্থ্য ব্যবস্থা', 'hero.headline': 'প্রত্যেকের জন্য<br>বুদ্ধিমান যত্ন', 'hero.subtitle': 'AI-চালিত রোগ নির্ণয়, বহুভাষিক পরামর্শ এবং রিয়েল-টাইম স্বাস্থ্য পর্যবেক্ষণ — সবার জন্য, সর্বত্র।',
            'vitals.heartRate': 'হৃদস্পন্দন', 'vitals.bpm': 'bpm', 'vitals.stress': 'মানসিক চাপ', 'vitals.low': 'কম',
            'float.voiceAI': 'ভয়েস AI', 'float.telemedicine': 'টেলিমেডিসিন', 'float.emergency': 'জরুরি', 'float.healthReport': 'স্বাস্থ্য রিপোর্ট',
            'section.title': 'আপনার স্বাস্থ্য কমান্ড সেন্টার', 'section.desc': 'আপনার স্বাস্থ্য পর্যবেক্ষণ, নির্ণয় এবং সুরক্ষার জন্য একসাথে কাজ করা চারটি বুদ্ধিমান মডিউল।',
            'mod.chat.title': 'AI চ্যাট', 'mod.chat.desc': 'ভয়েস বা টেক্সট ব্যবহার করে বহুভাষিক AI স্বাস্থ্য সহকারীর সাথে কথা বলুন।', 'mod.chat.cta': 'চ্যাট শুরু করুন',
            'mod.scan.title': 'স্ক্যান শুরু করুন', 'mod.scan.desc': 'হৃদস্পন্দন, মানসিক চাপ, SpO₂, শ্বাসের হার এবং রক্তচাপ অনুমান করতে আপনার মুখ স্ক্যান করুন।', 'mod.scan.cta': 'স্ক্যান শুরু করুন',
            'mod.analysis.title': 'বিশ্লেষণ', 'mod.analysis.desc': 'AI-তৈরি স্বাস্থ্য অন্তর্দৃষ্টি, ট্রেন্ড রিপোর্ট এবং ব্যক্তিগত সুস্থতার সুপারিশ দেখুন।', 'mod.analysis.cta': 'বিশ্লেষণ দেখুন',
            'mod.tracker.title': 'রোগ ট্র্যাকার', 'mod.tracker.desc': 'রোগ প্রাদুর্ভাব, কাছাকাছি স্বাস্থ্য সতর্কতা, টিকাদান ক্যাম্পেইন এবং আঞ্চলিক নজরদারি ট্র্যাক করুন।', 'mod.tracker.cta': 'ট্র্যাকার খুলুন',
            'mod.maternity.title': 'মাতৃত্ব ট্র্যাকার', 'mod.maternity.desc': 'গর্ভাবস্থার মাইলফলক, প্রসবপূর্ব অ্যাপয়েন্টমেন্ট, শিশুর বৃদ্ধি এবং মাতৃ সুস্থতা ট্র্যাক করুন।', 'mod.maternity.cta': 'ট্র্যাকার খুলুন',
            'footer.systemOnline': 'সিস্টেম অনলাইন', 'footer.copyright': '© 2026 MindPulse. সর্বস্বত্ব সংরক্ষিত।'
        },
        gu: {
            'nav.home': 'હોમ', 'nav.aiChat': 'AI ચેટ', 'nav.startScan': 'સ્કેન શરૂ કરો', 'nav.analysis': 'વિશ્લેષણ', 'nav.diseaseTracker': 'રોગ ટ્રેકર', 'nav.maternityTracker': 'માતૃત્વ ટ્રેકર', 'nav.login': 'લૉગિન',
            'lang.selectLanguage': 'ભાષા પસંદ કરો',
            'alerts.title': 'આરોગ્ય ચેતવણીઓ', 'alerts.count': '5 ચેતવણીઓ', 'alerts.noAlerts': 'નવી આરોગ્ય ચેતવણીઓ નથી', 'alerts.allClear': 'તમારા વિસ્તારમાં બધું સારું છે', 'alerts.vaccination': 'નજીકમાં રસીકરણ અભિયાન', 'alerts.vaccinationTime': '2 કિમી દૂર · 20 જુલાઈ સુધી', 'alerts.heatWave': 'ઉચ્ચ તાપમાન ચેતવણી', 'alerts.heatWaveTime': 'ગરમીનું મોજું · પાણી પીઓ', 'alerts.dengue': 'તમારા વિસ્તારમાં ડેન્ગ્યુ ચેતવણી', 'alerts.dengueTime': 'નજીકમાં 3 કેસ', 'alerts.airQuality': 'હવાની ગુણવત્તા ચેતવણી', 'alerts.airQualityTime': 'AQI 182 · મધ્યમ જોખમ', 'alerts.viewAll': 'બધી આરોગ્ય સલાહ જુઓ →',
            'profile.profile': 'પ્રોફાઇલ', 'profile.settings': 'સેટિંગ્સ', 'profile.logout': 'લૉગઆઉટ',
            'hero.tagline': 'MindPulse · AI આરોગ્ય સિસ્ટમ', 'hero.headline': 'દરેક માટે<br>બુદ્ધિશાળી સંભાળ', 'hero.subtitle': 'AI-સંચાલિત નિદાન, બહુભાષી પરામર્શ અને રીઅલ-ટાઇમ આરોગ્ય દેખરેખ — બધા માટે, દરેક જગ્યાએ.',
            'vitals.heartRate': 'હૃદય ગતિ', 'vitals.bpm': 'bpm', 'vitals.stress': 'તણાવ', 'vitals.low': 'ઓછો',
            'float.voiceAI': 'વૉઇસ AI', 'float.telemedicine': 'ટેલિમેડિસિન', 'float.emergency': 'કટોકટી', 'float.healthReport': 'આરોગ્ય અહેવાલ',
            'section.title': 'તમારું આરોગ્ય કમાન્ડ સેન્ટર', 'section.desc': 'તમારા આરોગ્યની દેખરેખ, નિદાન અને રક્ષણ માટે સાથે કામ કરતા ચાર બુદ્ધિશાળી મોડ્યુલ.',
            'mod.chat.title': 'AI ચેટ', 'mod.chat.desc': 'અવાજ અથવા ટેક્સ્ટનો ઉપયોગ કરીને બહુભાષી AI આરોગ્ય સહાયક સાથે વાત કરો.', 'mod.chat.cta': 'ચેટ શરૂ કરો',
            'mod.scan.title': 'સ્કેન શરૂ કરો', 'mod.scan.desc': 'હૃદય ગતિ, તણાવ, SpO₂, શ્વસન દર અને રક્તદબાણનો અંદાજ મેળવવા તમારો ચહેરો સ્કેન કરો.', 'mod.scan.cta': 'સ્કેન શરૂ કરો',
            'mod.analysis.title': 'વિશ્લેષણ', 'mod.analysis.desc': 'AI-જનરેટેડ આરોગ્ય આંતરદૃષ્ટિ, ટ્રેન્ડ રિપોર્ટ અને વ્યક્તિગત સુખાકારી ભલામણો જુઓ.', 'mod.analysis.cta': 'વિશ્લેષણ જુઓ',
            'mod.tracker.title': 'રોગ ટ્રેકર', 'mod.tracker.desc': 'રોગ ફાટી નીકળવો, નજીકની આરોગ્ય ચેતવણીઓ, રસીકરણ અભિયાનો અને પ્રાદેશિક દેખરેખ ટ્રેક કરો.', 'mod.tracker.cta': 'ટ્રેકર ખોલો',
            'mod.maternity.title': 'માતૃત્વ ટ્રેકર', 'mod.maternity.desc': 'ગર્ભાવસ્થાના માઇલસ્ટોન, પ્રિનેટલ એપોઇન્ટમેન્ટ, બાળ વૃદ્ધિ અને માતૃ આરોગ્ય ટ્રેક કરો.', 'mod.maternity.cta': 'ટ્રેકર ખોલો',
            'footer.systemOnline': 'સિસ્ટમ ઓનલાઇન', 'footer.copyright': '© 2026 MindPulse. સર્વાધિકાર સુરક્ષિત.'
        },
        mr: {
            'nav.home': 'होम', 'nav.aiChat': 'AI चॅट', 'nav.startScan': 'स्कॅन सुरू करा', 'nav.analysis': 'विश्लेषण', 'nav.diseaseTracker': 'रोग ट्रॅकर', 'nav.maternityTracker': 'मातृत्व ट्रॅकर', 'nav.login': 'लॉगिन',
            'lang.selectLanguage': 'भाषा निवडा',
            'alerts.title': 'आरोग्य सूचना', 'alerts.count': '5 सूचना', 'alerts.noAlerts': 'नवीन आरोग्य सूचना नाही', 'alerts.allClear': 'तुमच्या भागात सर्व ठीक आहे', 'alerts.vaccination': 'जवळपास लसीकरण मोहीम', 'alerts.vaccinationTime': '2 किमी दूर · 20 जुलै पर्यंत', 'alerts.heatWave': 'उच्च तापमान इशारा', 'alerts.heatWaveTime': 'उष्णतेची लाट · पाणी प्या', 'alerts.dengue': 'तुमच्या भागात डेंग्यू इशारा', 'alerts.dengueTime': 'जवळपास 3 प्रकरणे', 'alerts.airQuality': 'हवा गुणवत्ता इशारा', 'alerts.airQualityTime': 'AQI 182 · मध्यम धोका', 'alerts.viewAll': 'सर्व आरोग्य सल्ले पहा →',
            'profile.profile': 'प्रोफाइल', 'profile.settings': 'सेटिंग्ज', 'profile.logout': 'लॉगआउट',
            'hero.tagline': 'MindPulse · AI आरोग्य व्यवस्था', 'hero.headline': 'प्रत्येकासाठी<br>बुद्धिमान काळजी', 'hero.subtitle': 'AI-चालित निदान, बहुभाषिक सल्लामसलत आणि रीअल-टाइम आरोग्य निरीक्षण — सर्वांसाठी, सर्वत्र.',
            'vitals.heartRate': 'हृदय गती', 'vitals.bpm': 'bpm', 'vitals.stress': 'ताण', 'vitals.low': 'कमी',
            'float.voiceAI': 'व्हॉइस AI', 'float.telemedicine': 'टेलिमेडिसिन', 'float.emergency': 'आणीबाणी', 'float.healthReport': 'आरोग्य अहवाल',
            'section.title': 'तुमचे आरोग्य कमांड सेंटर', 'section.desc': 'तुमच्या आरोग्याचे निरीक्षण, निदान आणि संरक्षण करण्यासाठी एकत्र काम करणारे चार बुद्धिमान मॉड्यूल.',
            'mod.chat.title': 'AI चॅट', 'mod.chat.desc': 'व्हॉइस किंवा टेक्स्ट वापरून बहुभाषिक AI आरोग्य सहाय्यकाशी बोला.', 'mod.chat.cta': 'चॅट सुरू करा',
            'mod.scan.title': 'स्कॅन सुरू करा', 'mod.scan.desc': 'हृदय गती, ताण, SpO₂, श्वसन दर आणि रक्तदाब मोजण्यासाठी तुमचा चेहरा स्कॅन करा.', 'mod.scan.cta': 'स्कॅन सुरू करा',
            'mod.analysis.title': 'विश्लेषण', 'mod.analysis.desc': 'AI-निर्मित आरोग्य अंतर्दृष्टी, ट्रेंड अहवाल आणि वैयक्तिक कल्याण शिफारसी पहा.', 'mod.analysis.cta': 'विश्लेषण पहा',
            'mod.tracker.title': 'रोग ट्रॅकर', 'mod.tracker.desc': 'रोग उद्रेक, जवळपासच्या आरोग्य सूचना, लसीकरण मोहिमा आणि प्रादेशिक देखरेख ट्रॅक करा.', 'mod.tracker.cta': 'ट्रॅकर उघडा',
            'mod.maternity.title': 'मातृत्व ट्रॅकर', 'mod.maternity.desc': 'गर्भधारणा टप्पे, प्रसवपूर्व भेटी, बाळ वाढ आणि मातृ आरोग्य ट्रॅक करा.', 'mod.maternity.cta': 'ट्रॅकर उघडा',
            'footer.systemOnline': 'सिस्टम ऑनलाइन', 'footer.copyright': '© 2026 MindPulse. सर्व हक्क राखीव.'
        },
        pa: {
            'nav.home': 'ਹੋਮ', 'nav.aiChat': 'AI ਚੈਟ', 'nav.startScan': 'ਸਕੈਨ ਸ਼ੁਰੂ ਕਰੋ', 'nav.analysis': 'ਵਿਸ਼ਲੇਸ਼ਣ', 'nav.diseaseTracker': 'ਬਿਮਾਰੀ ਟ੍ਰੈਕਰ', 'nav.maternityTracker': 'ਮਾਤਰਤਾ ਟ੍ਰੈਕਰ', 'nav.login': 'ਲੌਗਇਨ',
            'lang.selectLanguage': 'ਭਾਸ਼ਾ ਚੁਣੋ',
            'alerts.title': 'ਸਿਹਤ ਚੇਤਾਵਨੀਆਂ', 'alerts.count': '5 ਚੇਤਾਵਨੀਆਂ', 'alerts.noAlerts': 'ਕੋਈ ਨਵੀਂ ਸਿਹਤ ਚੇਤਾਵਨੀ ਨਹੀਂ', 'alerts.allClear': 'ਤੁਹਾਡੇ ਖੇਤਰ ਵਿੱਚ ਸਭ ਠੀਕ ਹੈ', 'alerts.vaccination': 'ਨੇੜੇ ਟੀਕਾਕਰਨ ਮੁਹਿੰਮ', 'alerts.vaccinationTime': '2 ਕਿਮੀ ਦੂਰ · 20 ਜੁਲਾਈ ਤੱਕ', 'alerts.heatWave': 'ਉੱਚ ਤਾਪਮਾਨ ਚੇਤਾਵਨੀ', 'alerts.heatWaveTime': 'ਗਰਮੀ ਦੀ ਲਹਿਰ · ਪਾਣੀ ਪੀਓ', 'alerts.dengue': 'ਤੁਹਾਡੇ ਖੇਤਰ ਵਿੱਚ ਡੇਂਗੂ ਚੇਤਾਵਨੀ', 'alerts.dengueTime': 'ਨੇੜੇ 3 ਕੇਸ', 'alerts.airQuality': 'ਹਵਾ ਗੁਣਵੱਤਾ ਚੇਤਾਵਨੀ', 'alerts.airQualityTime': 'AQI 182 · ਦਰਮਿਆਨਾ ਖ਼ਤਰਾ', 'alerts.viewAll': 'ਸਾਰੀਆਂ ਸਿਹਤ ਸਲਾਹਾਂ ਦੇਖੋ →',
            'profile.profile': 'ਪ੍ਰੋਫਾਈਲ', 'profile.settings': 'ਸੈਟਿੰਗਾਂ', 'profile.logout': 'ਲੌਗਆਊਟ',
            'hero.tagline': 'MindPulse · AI ਸਿਹਤ ਪ੍ਰਣਾਲੀ', 'hero.headline': 'ਹਰ ਕਿਸੇ ਲਈ<br>ਸਮਝਦਾਰ ਦੇਖਭਾਲ', 'hero.subtitle': 'AI-ਸੰਚਾਲਿਤ ਨਿਦਾਨ, ਬਹੁ-ਭਾਸ਼ਾਈ ਸਲਾਹ-ਮਸ਼ਵਰਾ ਅਤੇ ਰੀਅਲ-ਟਾਈਮ ਸਿਹਤ ਨਿਗਰਾਨੀ — ਸਭ ਲਈ, ਹਰ ਥਾਂ.',
            'vitals.heartRate': 'ਦਿਲ ਦੀ ਧੜਕਣ', 'vitals.bpm': 'bpm', 'vitals.stress': 'ਤਣਾਅ', 'vitals.low': 'ਘੱਟ',
            'float.voiceAI': 'ਵੌਇਸ AI', 'float.telemedicine': 'ਟੈਲੀਮੈਡੀਸਿਨ', 'float.emergency': 'ਐਮਰਜੈਂਸੀ', 'float.healthReport': 'ਸਿਹਤ ਰਿਪੋਰਟ',
            'section.title': 'ਤੁਹਾਡਾ ਸਿਹਤ ਕਮਾਂਡ ਸੈਂਟਰ', 'section.desc': 'ਤੁਹਾਡੀ ਸਿਹਤ ਦੀ ਨਿਗਰਾਨੀ, ਨਿਦਾਨ ਅਤੇ ਸੁਰੱਖਿਆ ਲਈ ਮਿਲ ਕੇ ਕੰਮ ਕਰਨ ਵਾਲੇ ਚਾਰ ਸਮਝਦਾਰ ਮੋਡੀਊਲ.',
            'mod.chat.title': 'AI ਚੈਟ', 'mod.chat.desc': 'ਆਵਾਜ਼ ਜਾਂ ਟੈਕਸਟ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਬਹੁ-ਭਾਸ਼ਾਈ AI ਸਿਹਤ ਸਹਾਇਕ ਨਾਲ ਗੱਲ ਕਰੋ.', 'mod.chat.cta': 'ਚੈਟ ਸ਼ੁਰੂ ਕਰੋ',
            'mod.scan.title': 'ਸਕੈਨ ਸ਼ੁਰੂ ਕਰੋ', 'mod.scan.desc': 'ਦਿਲ ਦੀ ਧੜਕਣ, ਤਣਾਅ, SpO₂, ਸਾਹ ਦੀ ਦਰ ਅਤੇ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ ਦਾ ਅੰਦਾਜ਼ਾ ਲਗਾਉਣ ਲਈ ਚਿਹਰਾ ਸਕੈਨ ਕਰੋ.', 'mod.scan.cta': 'ਸਕੈਨ ਸ਼ੁਰੂ ਕਰੋ',
            'mod.analysis.title': 'ਵਿਸ਼ਲੇਸ਼ਣ', 'mod.analysis.desc': 'AI-ਤਿਆਰ ਸਿਹਤ ਸੂਝ, ਰੁਝਾਨ ਰਿਪੋਰਟਾਂ ਅਤੇ ਨਿੱਜੀ ਤੰਦਰੁਸਤੀ ਸਿਫ਼ਾਰਸ਼ਾਂ ਦੇਖੋ.', 'mod.analysis.cta': 'ਵਿਸ਼ਲੇਸ਼ਣ ਦੇਖੋ',
            'mod.tracker.title': 'ਬਿਮਾਰੀ ਟ੍ਰੈਕਰ', 'mod.tracker.desc': 'ਬਿਮਾਰੀ ਫੈਲਣਾ, ਨੇੜੇ ਦੀਆਂ ਸਿਹਤ ਚੇਤਾਵਨੀਆਂ, ਟੀਕਾਕਰਨ ਮੁਹਿੰਮਾਂ ਅਤੇ ਖੇਤਰੀ ਨਿਗਰਾਨੀ ਟ੍ਰੈਕ ਕਰੋ.', 'mod.tracker.cta': 'ਟ੍ਰੈਕਰ ਖੋਲ੍ਹੋ',
            'mod.maternity.title': 'ਮਾਤਰਤਾ ਟ੍ਰੈਕਰ', 'mod.maternity.desc': 'ਗਰਭ ਅਵਸਥਾ ਦੇ ਮੀਲ ਪੱਥਰ, ਜਨਮ ਤੋਂ ਪਹਿਲਾਂ ਦੀਆਂ ਮੁਲਾਕਾਤਾਂ, ਬੱਚੇ ਦਾ ਵਿਕਾਸ ਅਤੇ ਮਾਂ ਦੀ ਸਿਹਤ ਟ੍ਰੈਕ ਕਰੋ.', 'mod.maternity.cta': 'ਟ੍ਰੈਕਰ ਖੋਲ੍ਹੋ',
            'footer.systemOnline': 'ਸਿਸਟਮ ਔਨਲਾਈਨ', 'footer.copyright': '© 2026 MindPulse. ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ.'
        },
        ur: {
            'nav.home': 'ہوم', 'nav.aiChat': 'AI چیٹ', 'nav.startScan': 'اسکین شروع کریں', 'nav.analysis': 'تجزیہ', 'nav.diseaseTracker': 'بیماری ٹریکر', 'nav.maternityTracker': 'زچگی ٹریکر', 'nav.login': 'لاگ ان',
            'lang.selectLanguage': 'زبان منتخب کریں',
            'alerts.title': 'صحت کے انتباہات', 'alerts.count': '5 انتباہات', 'alerts.noAlerts': 'کوئی نیا صحت انتباہ نہیں', 'alerts.allClear': 'آپ کے علاقے میں سب ٹھیک ہے', 'alerts.vaccination': 'قریب ٹیکہ لگانے کی مہم', 'alerts.vaccinationTime': '2 کلومیٹر دور · 20 جولائی تک', 'alerts.heatWave': 'شدید گرمی کا انتباہ', 'alerts.heatWaveTime': 'لو کا انتباہ · پانی پئیں', 'alerts.dengue': 'آپ کے علاقے میں ڈینگی انتباہ', 'alerts.dengueTime': 'قریب 3 کیسز', 'alerts.airQuality': 'ہوا کے معیار کا انتباہ', 'alerts.airQualityTime': 'AQI 182 · درمیانہ خطرہ', 'alerts.viewAll': 'تمام صحت مشورے دیکھیں →',
            'profile.profile': 'پروفائل', 'profile.settings': 'ترتیبات', 'profile.logout': 'لاگ آؤٹ',
            'hero.tagline': 'MindPulse · AI صحت نظام', 'hero.headline': 'ہر ایک کے لیے<br>ذہین نگہداشت', 'hero.subtitle': 'AI سے چلنے والی تشخیص، کثیر لسانی مشاورت، اور ریئل ٹائم صحت کی نگرانی — سب کے لیے، ہر جگہ۔',
            'vitals.heartRate': 'دل کی دھڑکن', 'vitals.bpm': 'bpm', 'vitals.stress': 'تناؤ', 'vitals.low': 'کم',
            'float.voiceAI': 'وائس AI', 'float.telemedicine': 'ٹیلی میڈیسن', 'float.emergency': 'ایمرجنسی', 'float.healthReport': 'صحت رپورٹ',
            'section.title': 'آپ کا صحت کمانڈ سینٹر', 'section.desc': 'آپ کی صحت کی نگرانی، تشخیص اور تحفظ کے لیے مل کر کام کرنے والے چار ذہین ماڈیولز۔',
            'mod.chat.title': 'AI چیٹ', 'mod.chat.desc': 'آواز یا ٹیکسٹ کا استعمال کرتے ہوئے کثیر لسانی AI صحت معاون سے بات کریں۔', 'mod.chat.cta': 'چیٹ شروع کریں',
            'mod.scan.title': 'اسکین شروع کریں', 'mod.scan.desc': 'دل کی دھڑکن، تناؤ، SpO₂، سانس کی شرح اور بلڈ پریشر کا اندازہ لگانے کے لیے اپنا چہرہ اسکین کریں۔', 'mod.scan.cta': 'اسکین شروع کریں',
            'mod.analysis.title': 'تجزیہ', 'mod.analysis.desc': 'AI سے تیار کردہ صحت بصیرت، رجحان رپورٹیں اور ذاتی تندرستی کی سفارشات دیکھیں۔', 'mod.analysis.cta': 'تجزیہ دیکھیں',
            'mod.tracker.title': 'بیماری ٹریکر', 'mod.tracker.desc': 'بیماری پھیلاؤ، قریبی صحت انتباہات، ٹیکہ مہمات اور علاقائی نگرانی ٹریک کریں۔', 'mod.tracker.cta': 'ٹریکر کھولیں',
            'mod.maternity.title': 'زچگی ٹریکر', 'mod.maternity.desc': 'حمل کے سنگ میل، ولادت سے پہلے ملاقاتیں، بچے کی نشوونما اور زچگی صحت ٹریک کریں۔', 'mod.maternity.cta': 'ٹریکر کھولیں',
            'footer.systemOnline': 'سسٹم آن لائن', 'footer.copyright': '© 2026 MindPulse۔ تمام حقوق محفوظ ہیں۔'
        }
    };

    // ── Morph Words per Language ──────────────────────────────────
    var MORPH_WORDS = {
        en: ['heartbeat.', 'breath.', 'moment.', 'family.', 'patient.', 'community.'],
        ta: ['இதயத்துடிப்பு.', 'சுவாசம்.', 'தருணம்.', 'குடும்பம்.', 'நோயாளி.', 'சமூகம்.'],
        hi: ['धड़कन.', 'साँस.', 'पल.', 'परिवार.', 'मरीज़.', 'समुदाय.'],
        te: ['హృదయ స్పందన.', 'శ్వాస.', 'క్షణం.', 'కుటుంబం.', 'రోగి.', 'సమాజం.'],
        kn: ['ಹೃದಯ ಬಡಿತ.', 'ಉಸಿರು.', 'ಕ್ಷಣ.', 'ಕುಟುಂಬ.', 'ರೋಗಿ.', 'ಸಮುದಾಯ.'],
        ml: ['ഹൃദയമിടിപ്പ്.', 'ശ്വാസം.', 'നിമിഷം.', 'കുടുംബം.', 'രോഗി.', 'സമൂഹം.'],
        bn: ['হৃদস্পন্দন.', 'শ্বাস.', 'মুহূর্ত.', 'পরিবার.', 'রোগী.', 'সম্প্রদায়.'],
        gu: ['ધબકારા.', 'શ્વાસ.', 'ક્ષણ.', 'કુટુંબ.', 'દર્દી.', 'સમુદાય.'],
        mr: ['हृदयाचे ठोके.', 'श्वास.', 'क्षण.', 'कुटुंब.', 'रुग्ण.', 'समुदाय.'],
        pa: ['ਧੜਕਣ.', 'ਸਾਹ.', 'ਪਲ.', 'ਪਰਿਵਾਰ.', 'ਮਰੀਜ਼.', 'ਭਾਈਚਾਰਾ.'],
        ur: ['دل کی دھڑکن.', 'سانس.', 'لمحہ.', 'خاندان.', 'مریض.', 'معاشرہ.']
    };

    // ── Language Names Map ────────────────────────────────────────
    var LANG_NAMES = {
        en: 'English', ta: 'தமிழ்', hi: 'हिन्दी', te: 'తెలుగు',
        kn: 'ಕನ್ನಡ', ml: 'മലയാളം', bn: 'বাংলা', gu: 'ગુજરાતી',
        mr: 'मराठी', pa: 'ਪੰਜਾਬੀ', ur: 'اردو'
    };

    // ── Translate Page Function ───────────────────────────────────
    function translatePage(lang) {
        var translations = T[lang];
        if (!translations) return;

        currentLang = lang;

        // Update all data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            var value = translations[key];
            if (value === undefined) return;

            if (el.getAttribute('data-i18n-html') === 'true') {
                el.innerHTML = value;
            } else {
                el.textContent = value;
            }
        });

        // Update HTML lang attribute
        document.documentElement.setAttribute('lang', lang);

        // Update morph words
        updateMorphWords(lang);

        // Update page title
        document.title = lang === 'en'
            ? 'MindPulse — AI Healthcare Operating System'
            : 'MindPulse — ' + (translations['hero.tagline'] || 'AI Healthcare OS');
    }

    // ── Morph Animation ───────────────────────────────────────────
    var morphInterval = null;
    var morphCurrentIndex = 0;
    var morphTextEl = null;

    function updateMorphWords(lang) {
        morphCurrentIndex = 0;
        var words = MORPH_WORDS[lang] || MORPH_WORDS.en;
        if (morphTextEl) {
            morphTextEl.textContent = words[0];
        }
    }

    function initMorphAnimation() {
        var container = document.getElementById('morph-target');
        if (!container) return;

        morphTextEl = document.createElement('span');
        morphTextEl.className = 'morph-text visible';
        morphTextEl.setAttribute('aria-live', 'polite');
        var words = MORPH_WORDS[currentLang] || MORPH_WORDS.en;
        morphTextEl.textContent = words[0];
        container.innerHTML = '';
        container.appendChild(morphTextEl);

        morphInterval = setInterval(function () {
            var words = MORPH_WORDS[currentLang] || MORPH_WORDS.en;

            // Exit animation
            morphTextEl.classList.remove('visible');
            morphTextEl.classList.add('exit');

            setTimeout(function () {
                morphCurrentIndex = (morphCurrentIndex + 1) % words.length;
                morphTextEl.textContent = words[morphCurrentIndex];

                // Reset to enter position
                morphTextEl.classList.remove('exit');
                morphTextEl.classList.add('enter');

                // Trigger enter animation
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        morphTextEl.classList.remove('enter');
                        morphTextEl.classList.add('visible');
                    });
                });
            }, 500);
        }, 2800);
    }

    // ── Navbar Scroll Effect ──────────────────────────────────────
    function initNavScroll() {
        var nav = document.getElementById('main-nav');
        if (!nav) return;

        var scrolled = false;
        function onScroll() {
            var isScrolled = window.scrollY > 20;
            if (isScrolled !== scrolled) {
                scrolled = isScrolled;
                nav.classList.toggle('scrolled', scrolled);
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // ── Mobile Menu ───────────────────────────────────────────────
    function initMobileMenu() {
        var toggle = document.getElementById('mobile-menu-toggle');
        var close = document.getElementById('mobile-menu-close');
        var drawer = document.getElementById('mobile-drawer');
        var backdrop = document.getElementById('mobile-backdrop');

        if (!toggle || !drawer || !backdrop) return;

        function openMenu() {
            drawer.classList.add('open');
            backdrop.classList.add('open');
            document.body.style.overflow = 'hidden';
            toggle.setAttribute('aria-expanded', 'true');
            if (close) setTimeout(function () { close.focus(); }, 100);
        }

        function closeMenu() {
            drawer.classList.remove('open');
            backdrop.classList.remove('open');
            document.body.style.overflow = '';
            toggle.setAttribute('aria-expanded', 'false');
            toggle.focus();
        }

        toggle.addEventListener('click', openMenu);
        if (close) close.addEventListener('click', closeMenu);
        backdrop.addEventListener('click', closeMenu);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && drawer.classList.contains('open')) closeMenu();
        });

        drawer.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }

    // ── Close All Dropdowns Helper ────────────────────────────────
    function closeAllDropdowns(except) {
        var langDd = document.getElementById('lang-dropdown');
        var alertsPanel = document.getElementById('alerts-panel');
        var profileDd = document.getElementById('profile-dropdown');
        var langTrigger = document.getElementById('lang-trigger');
        var alertsBtn = document.getElementById('alerts-btn');
        var profileAvatarBtn = document.getElementById('profile-avatar-btn');

        if (except !== 'lang' && langDd) { langDd.classList.remove('open'); if (langTrigger) langTrigger.setAttribute('aria-expanded', 'false'); }
        if (except !== 'alerts' && alertsPanel) { alertsPanel.classList.remove('open'); if (alertsBtn) alertsBtn.setAttribute('aria-expanded', 'false'); }
        if (except !== 'profile' && profileDd) { profileDd.classList.remove('open'); if (profileAvatarBtn) profileAvatarBtn.setAttribute('aria-expanded', 'false'); }
    }

    // ── Premium Language Selector ─────────────────────────────────
    function initLanguageSelector() {
        var trigger = document.getElementById('lang-trigger');
        var dropdown = document.getElementById('lang-dropdown');
        if (!trigger || !dropdown) return;

        function toggle(e) {
            e.stopPropagation();
            var isOpen = dropdown.classList.contains('open');
            closeAllDropdowns(isOpen ? null : 'lang');
            dropdown.classList.toggle('open', !isOpen);
            trigger.setAttribute('aria-expanded', String(!isOpen));
        }

        function close() {
            dropdown.classList.remove('open');
            trigger.setAttribute('aria-expanded', 'false');
        }

        trigger.addEventListener('click', toggle);
        dropdown.addEventListener('click', function (e) { e.stopPropagation(); });
        document.addEventListener('click', function () { close(); });

        // Handle language selection
        dropdown.querySelectorAll('.lang-option').forEach(function (option) {
            option.addEventListener('click', function () {
                var lang = this.getAttribute('data-lang');
                var nativeName = LANG_NAMES[lang] || lang;

                // Update trigger text
                var langNameEl = trigger.querySelector('.lang-name');
                if (langNameEl) langNameEl.textContent = nativeName;

                // Update active state
                dropdown.querySelectorAll('.lang-option').forEach(function (opt) {
                    opt.classList.remove('active');
                    opt.setAttribute('aria-selected', 'false');
                });
                this.classList.add('active');
                this.setAttribute('aria-selected', 'true');

                // Translate the entire page
                translatePage(lang);

                close();
            });
        });
    }

    // ── Premium Health Alerts ─────────────────────────────────────
    function initHealthAlerts() {
        var btn = document.getElementById('alerts-btn');
        var panel = document.getElementById('alerts-panel');
        if (!btn || !panel) return;

        function toggle(e) {
            e.stopPropagation();
            var isOpen = panel.classList.contains('open');
            closeAllDropdowns(isOpen ? null : 'alerts');
            panel.classList.toggle('open', !isOpen);
            btn.setAttribute('aria-expanded', String(!isOpen));
        }

        function close() {
            panel.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
        }

        btn.addEventListener('click', toggle);
        panel.addEventListener('click', function (e) { e.stopPropagation(); });
        document.addEventListener('click', function () { close(); });
    }

    // ── Premium Profile / Login ───────────────────────────────────
    function initProfile() {
        var loginBtn = document.getElementById('login-btn');
        var avatarBtn = document.getElementById('profile-avatar-btn');
        var profileDropdown = document.getElementById('profile-dropdown');
        var logoutBtn = document.getElementById('logout-btn');
        if (!avatarBtn || !profileDropdown) return;

        function toggle(e) {
            e.stopPropagation();
            var isOpen = profileDropdown.classList.contains('open');
            closeAllDropdowns(isOpen ? null : 'profile');
            profileDropdown.classList.toggle('open', !isOpen);
            avatarBtn.setAttribute('aria-expanded', String(!isOpen));
        }

        function close() {
            profileDropdown.classList.remove('open');
            avatarBtn.setAttribute('aria-expanded', 'false');
        }

        avatarBtn.addEventListener('click', toggle);
        profileDropdown.addEventListener('click', function (e) { e.stopPropagation(); });
        document.addEventListener('click', function () { close(); });

        if (logoutBtn) {
            logoutBtn.addEventListener('click', function () {
                close();
                if (loginBtn) loginBtn.style.display = '';
                avatarBtn.classList.remove('visible');
            });
        }

        window.MindPulseLogin = function (name) {
            name = name || 'User';
            if (loginBtn) loginBtn.style.display = 'none';
            avatarBtn.classList.add('visible');
            var avatarCircle = avatarBtn.querySelector('.avatar-circle');
            var avatarName = avatarBtn.querySelector('.avatar-name');
            if (avatarCircle) avatarCircle.textContent = name.charAt(0).toUpperCase();
            if (avatarName) avatarName.textContent = name;
        };
    }

    // ── Module Card Interactions ──────────────────────────────────
    function initModuleCards() {
        document.querySelectorAll('.module-card').forEach(function (card) {
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
            });
            card.addEventListener('click', function () {
                var module = this.getAttribute('data-module');
                console.log('Navigate to module:', module);
                if (module === 'maternity') {
                    window.location.href = '../maternity-tracker/dist/index.html';
                }
            });
        });
    }

    // ── Scroll Reveal ─────────────────────────────────────────────
    function initScrollReveal() {
        var elements = document.querySelectorAll('.reveal');
        if (!elements.length) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            elements.forEach(function (el) { el.classList.add('visible'); });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );

        elements.forEach(function (el) { observer.observe(el); });
    }

    // ── Heart Rate Counter Animation ──────────────────────────────
    function initVitalCounters() {
        var hrEl = document.getElementById('vital-hr');
        var spo2El = document.getElementById('vital-spo2');
        if (!hrEl) return;

        function updateHR() { hrEl.textContent = 72 + Math.round((Math.random() - 0.5) * 6); }
        function updateSpO2() { if (spo2El) { var v = [97,98,98,98,99,99,98,97]; spo2El.textContent = v[Math.floor(Math.random() * v.length)] + '%'; } }

        updateHR(); updateSpO2();
        setInterval(updateHR, 2000);
        setInterval(updateSpO2, 4000);
    }

    // ── Password Visibility Toggle (Login Page) ──────────────────
    function initPasswordToggle() {
        var toggle = document.getElementById('password-toggle');
        var input = document.getElementById('password-input');
        if (!toggle || !input) return;

        toggle.addEventListener('click', function () {
            var isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            var icon = this.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = isPassword ? 'visibility_off' : 'visibility';
            this.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        });
    }

    // ── Login Form Handler ────────────────────────────────────────
    function initLoginForm() {
        var form = document.getElementById('login-form');
        if (!form) return;
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            console.log('Login attempt:', { email: document.getElementById('email-input').value });
        });
    }

    // ── Cursor Spotlight ──────────────────────────────────────────
    function initCursorSpotlight() {
        if (window.matchMedia('(hover: none)').matches) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        document.addEventListener('mousemove', function (e) {
            document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
            document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px');
        });
    }

    // ── ECG Animation ─────────────────────────────────────────────
    function initECG() {
        var ecgPath = document.querySelector('.ecg-path');
        if (!ecgPath) return;
        ecgPath.addEventListener('animationiteration', function () {});
    }

    // ── Background Scroll Reflections ─────────────────────────────
    function initScrollReflections() {
        var reflections = document.getElementById('scroll-reflections');
        if (!reflections) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        var activated = false;
        function onScroll() {
            var shouldActivate = window.scrollY > 80;
            if (shouldActivate !== activated) { activated = shouldActivate; reflections.classList.toggle('active', activated); }
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // ── Escape Handler ────────────────────────────────────────────
    function initEscapeHandler() {
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAllDropdowns(); });
    }

    // ── Initialize ────────────────────────────────────────────────
    document.addEventListener('DOMContentLoaded', function () {
        initMorphAnimation();
        initNavScroll();
        initMobileMenu();
        initLanguageSelector();
        initHealthAlerts();
        initProfile();
        initModuleCards();
        initScrollReveal();
        initVitalCounters();
        initCursorSpotlight();
        initECG();
        initScrollReflections();
        initEscapeHandler();
        initPasswordToggle();
        initLoginForm();
    });
})();
