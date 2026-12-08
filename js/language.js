(() => {
    // Turkish translations keyed by the normalized English text in the HTML.
    const turkish = new Map([
        ["Harun Kadıoğlu - Software Test Team Lead", "Harun Kadıoğlu - Yazılım Test Ekip Lideri"],
        ["Mainpage", "Ana Sayfa"],
        ["Gallery - Harun Kadıoğlu", "Galeri - Harun Kadıoğlu"],
        ["Gallery", "Galeri"],
        ["Contact - Harun Kadıoğlu", "İletişim - Harun Kadıoğlu"],
        ["Contact", "İletişim"],
        ["E-mail", "E-posta"],
        ["For Professional Contact", "Profesyonel iletişim için"],
        ["Professional Network", "Profesyonel ağ"],
        ["Close", "Kapat"],
        ["Author Image", "Referans sahibinin fotoğrafı"],
        ["Certificate", "Sertifika"],
        ["Blog Post Image", "Blog yazısı görseli"],
        ["Grading Table", "Not tablosu"],
        ["QA Project Lead", "Kalite Güvence Proje Lideri"],
        ["Hello, I'm Harun Kadıoğlu", "Merhaba, ben Harun Kadıoğlu"],
        ["A good communicator, effective problem solver, strong leader and fully motivated for managing test projects. Experienced in multinational tasks in testing, researching and developing engineering processes such as quality tests, inspections and technical specifications. Deep knowledge and experience of Test Methodologies. Professionally involved in proposal, purchasing, logistics and importation.", "Test projelerini yönetme konusunda istekli, iletişimi güçlü, etkili problem çözen bir ekip lideriyim. Çok uluslu çalışmalarda kalite testleri, denetimler ve teknik şartnameler gibi mühendislik süreçlerini test etme, araştırma ve geliştirme deneyimim var. Test metodolojileri konusunda kapsamlı bilgi ve deneyim sahibiyim. Teklif hazırlama, satın alma, lojistik ve ithalat alanlarında da çalıştım."],
        ["DOWNLOAD RESUME", "ÖZGEÇMİŞİ İNDİR"],
        ["CONTACT ME", "İLETİŞİME GEÇ"],
        ["What I Do", "Neler Yapıyorum?"],
        ["Test Strategy Development", "Test Stratejisi Geliştirme"],
        ["I ensure effective and efficient management of testing processes by developing project-specific test strategies.", "Projeye özgü test stratejileri geliştirerek test süreçlerinin etkin ve verimli yönetilmesini sağlıyorum."],
        ["Test Automation", "Test Otomasyonu"],
        ["I automate repetitive testing processes using modern test automation tools.", "Modern test otomasyonu araçlarıyla tekrarlanan test süreçlerini otomatikleştiriyorum."],
        ["Team Management", "Ekip Yönetimi"],
        ["I manage the test team, support team members' development, and ensure successful project completion.", "Test ekibini yönetiyor, ekip üyelerinin gelişimini destekliyor ve projelerin başarıyla tamamlanmasını sağlıyorum."],
        ["Testimonials", "Referanslar"],
        ["\"Working with Harun during my tenure at Hopi, where I was introduced to his expertise in software testing as he led the test team from Virgosol. Harun stood out for his dedication, technical acumen, and a sharp focus on quality assurance that positively impacted our projects.\"", "“Harun ile Hopi’de çalıştığım dönemde tanıştım. Virgosol’un test ekibine liderlik ederken yazılım testi alanındaki uzmanlığını yakından gördüm. Özverisi, teknik yetkinliği ve kalite güvencesine verdiği önem projelerimizi olumlu etkiledi.”"],
        ["\"It is with great pleasure that I wholeheartedly recommend Harun as an outstanding engineer. Throughout our professional interactions, Harun has consistently demonstrated an exemplary level of expertise, dedication, and innovation in the field of engineering.\"", "“Harun’u başarılı bir mühendis olarak gönülden tavsiye ediyorum. Birlikte çalıştığımız süre boyunca mühendislikte uzmanlığı, özverisi ve yenilikçi yaklaşımıyla örnek oldu.”"],
        ["\"Harun is an excellent problem solver. We've worked together for around a year during beginning of my career as an engineer and his experience on quality inspections taught me many things. He comes up with realistic opinions and puts reasonable deadlines to complete processes. Moreover, he is a good listener and always pays attention to the details. On top of that, Harun is a great motivator. He radiates positive energy in every team member and suppliers, keeping everyone motivated on common targets.\"", "“Harun çok iyi bir problem çözücüdür. Mühendislik kariyerimin başında yaklaşık bir yıl birlikte çalıştık. Kalite denetimlerindeki deneyiminden çok şey öğrendim. Gerçekçi değerlendirmeler yapar ve süreçlerin tamamlanması için makul süreler belirler. İyi bir dinleyicidir ve ayrıntılara dikkat eder. Ayrıca ekip üyelerine ve tedarikçilere pozitif enerji vererek herkesi ortak hedefler etrafında motive eder.”"],
        ["\"I have had the pleasure of working closely with Harun for more than 2 years at Hopi and Fuudy, where he has consistently demonstrated exceptional skills and leadership qualities in the field of software testing. As a Software Test Leader, Harun possesses a deep understanding of testing methodologies, industry best practices, and quality assurance processes.\"", "“Harun ile Hopi ve Fuudy’de iki yılı aşkın süre yakın çalıştım. Yazılım testi alanında hem becerileriyle hem de liderliğiyle öne çıktı. Bir yazılım test lideri olarak test metodolojilerine, sektörün en iyi uygulamalarına ve kalite güvence süreçlerine hâkim.”"],
        ["CTO, Hopi", "Teknolojiden Sorumlu Üst Yönetici, Hopi"],
        ["Sales Manager, Shenzhen Bmorn", "Satış Müdürü, Shenzhen Bmorn"],
        ["Director of Product and R&D Operations, OMIX", "Ürün ve Ar-Ge Operasyonları Direktörü, OMIX"],
        ["Director of Technical Product Management & QA, Hopi", "Teknik Ürün Yönetimi ve Kalite Güvence Direktörü, Hopi"],
        ["Education", "Eğitim"],
        ["Istanbul Dogus University", "İstanbul Doğuş Üniversitesi"],
        ["Electronics and Communications Engineering (English)", "Elektronik ve Haberleşme Mühendisliği (İngilizce)"],
        ["50% Scholarship", "%50 Burslu"],
        ["Kenan Evren Anatolian High School", "Kenan Evren Anadolu Lisesi"],
        ["Experience", "Deneyim"],
        ["May,2024 - Current", "Mayıs 2024 - Günümüz"],
        ["December,2022 - May,2024", "Aralık 2022 - Mayıs 2024"],
        ["March,2021 - December,2022", "Mart 2021 - Aralık 2022"],
        ["January,2019 - March,2021", "Ocak 2019 - Mart 2021"],
        ["July,2016 - March,2021", "Temmuz 2016 - Mart 2021"],
        ["March,2014 - July,2016", "Mart 2014 - Temmuz 2016"],
        ["@ Istanbul,Turkey", "@ İstanbul, Türkiye"],
        ["@ Istanbul,Turkey @ Shenzhen,China", "@ İstanbul, Türkiye · @ Shenzhen, Çin"],
        ["@ Shenzhen,China", "@ Shenzhen, Çin"],
        ["More", "Daha fazla"],
        ["Roboclick Project", "Roboclick Projesi"],
        ["Yepaş Project", "Yepaş Projesi"],
        ["Bank Project", "Banka Projesi"],
        ["Otokoç Project", "Otokoç Projesi"],
        ["MyTechnic Project", "MyTechnic Projesi"],
        ["SunExpress B2C and In-Flight Projects", "SunExpress B2C ve Uçak İçi Projeleri"],
        ["QA Manager", "Kalite Güvence Müdürü"],
        ["Fuudy Mobile Apps / Admin, Customer & Callcenter Panels / Fuudy Courier App & Web Admin Panel", "Fuudy Mobil Uygulamaları / Yönetim, Müşteri ve Çağrı Merkezi Panelleri / Fuudy Kurye Uygulaması ve Web Yönetim Paneli"],
        ["Software Test Team Lead", "Yazılım Test Ekip Lideri"],
        ["Import and Export Project Consultancy", "İthalat ve İhracat Proje Danışmanlığı"],
        ["Rize 3D Printer", "Rize 3B Yazıcı"],
        ["Founder", "Kurucu"],
        ["Wholesale Imports from China to Turkey", "Çin’den Türkiye’ye Toptan İthalat"],
        ["Quality Assurance Supervisor", "Kalite Güvence Sorumlusu"],
        ["R&D Quality Engineer", "Ar-Ge Kalite Mühendisi"],
        ["Quality Engineering Intern", "Kalite Mühendisliği Stajyeri"],
        ["Certificates", "Sertifikalar"],
        ["ISTQB Certified Tester Foundation Level (CTFL)", "ISTQB Sertifikalı Test Uzmanı Temel Seviye (CTFL)"],
        ["Turkish Testing Board", "Yazılım Test ve Kalite Derneği"],
        ["June,2023", "Haziran 2023"],
        ["June,2024", "Haziran 2024"],
        ["April,2023", "Nisan 2023"],
        ["April,2025", "Nisan 2025"],
        ["Skills", "Beceriler"],
        ["Team Leading", "Ekip Liderliği"],
        ["Automation Testing", "Otomasyon Testi"],
        ["Agile Methodologies", "Çevik Metodolojiler"],
        ["Software Test Management", "Yazılım Test Yönetimi"],
        ["System API Integration Testing", "Sistem API Entegrasyon Testi"],
        ["Test Planning", "Test Planlama"],
        ["Black Box Testing", "Kara Kutu Testi"],
        ["Inspection", "Denetim"],
        ["December 08, 2026", "8 Aralık 2026"],
        ["December 8, 2026", "8 Aralık 2026"],
        ["June 12, 2026", "12 Haziran 2026"],
        ["October 26, 2024", "26 Ekim 2024"],
        ["May 21, 2024", "21 Mayıs 2024"],
        ["March 26, 2024", "26 Mart 2024"],
        ["Software Testing", "Yazılım Testi"],
        ["Robotic Test Automation", "Robotik Test Otomasyonu"],
        ["Thinking Like a Tester", "Test Uzmanı Gibi Düşünmek"],
        ["Read More", "Devamını Oku"],
        ["A Case Study on POS Devices", "POS Cihazları Üzerine Bir Vaka Çalışması"],
        ["This study conducts an in-depth examination of the effectiveness of robotic automation systems in the testing processes of POS devices...", "Bu çalışma, POS cihazlarının test süreçlerinde robotik otomasyon sistemlerinin etkinliğini ayrıntılı olarak inceliyor…"],
        ["What is Boundary Value Analysis (BVA)?", "Sınır Değer Analizi (BVA) Nedir?"],
        ["It is a black box testing technique used in the software testing process to test the behavior of the software within certain limits...", "Yazılımın belirli sınırlar içindeki davranışını incelemek için kullanılan bir kara kutu test tekniğidir…"],
        ["What are false positives and false negatives?", "Yanlış Pozitif ve Yanlış Negatif Nedir?"],
        ["While conducting software tests, environmental and human factors can lead to unexpected test results. However, not all of these unexpected...", "Yazılım testlerinde çevresel ve insani etkenler beklenmedik sonuçlara yol açabilir. Ancak bu sonuçların tümü…"],
        ["A tester never tries to prove that a system works correctly. Instead, they focus on discovering the conditions under which the system may behave unexpectedly....", "Test uzmanı, sistemin doğru çalıştığını kanıtlamaya çalışmaz. Sistemin hangi koşullarda beklenmedik davranabileceğini araştırır…"],
        ["Many people who want to pursue a career in the software industry but lack software development experience see software testing as an opportunity to enter the industry...", "Yazılım sektöründe kariyer yapmak isteyen ancak yazılım geliştirme deneyimi olmayan pek çok kişi, yazılım testini sektöre giriş fırsatı olarak görüyor…"],
        ["Can anyone become a software tester? Exploring the difference between performing tests and professional software testing expertise.", "Herkes yazılım test uzmanı olabilir mi? Test uygulamak ile profesyonel yazılım testi uzmanlığı arasındaki fark."],
        ["Leading QA and R&D activities for a robotic POS test automation device.", "Robotik POS test otomasyon cihazının kalite güvence ve Ar-Ge çalışmalarına liderlik etme."],
        ["Defining product quality roadmap and aligning it with TÜBİTAK and KOSGEB-supported innovation milestones.", "Ürün kalite yol haritasını belirleme ve TÜBİTAK ile KOSGEB destekli inovasyon hedefleriyle uyumlu hâle getirme."],
        ["Designing all mechanical components and POS device holders using 3D modeling tools.", "Tüm mekanik bileşenleri ve POS cihazı tutucularını 3B modelleme araçlarıyla tasarlama."],
        ["Managing integration of robotics, embedded systems, OCR, and AI-driven test prioritization models.", "Robotik, gömülü sistemler, optik karakter tanıma (OCR) ve yapay zekâ destekli test önceliklendirme modellerinin entegrasyonunu yönetme."],
        ["Coordinating hardware–software validation processes.", "Donanım ve yazılım doğrulama süreçlerini koordine etme."],
        ["Designing functional, integration, and hardware-level test strategies.", "İşlevsel test, entegrasyon testi ve donanım düzeyindeki testler için stratejiler tasarlama."],
        ["Improving test repeatability and accuracy through robotic automation.", "Robotik otomasyonla testlerin tekrarlanabilirliğini ve doğruluğunu artırma."],
        ["Collaborating with cross-functional teams including embedded developers, mechanical engineers, and software engineers.", "Gömülü sistem geliştiricileri, makine mühendisleri ve yazılım mühendisleriyle iş birliği yapma."],
        ["Reporting R&D progress, risks, and validation outcomes to executive stakeholders.", "Ar-Ge ilerlemesini, riskleri ve doğrulama sonuçlarını yönetime raporlama."],
        ["Driving innovation in POS and SoftPOS automated testing technologies.", "POS ve SoftPOS otomatik test teknolojilerinde yenilik geliştirme."],
        ["Leading the automation testing team for web, back-office, and SAP systems.", "Web, arka ofis ve SAP sistemlerinin test otomasyonu ekibine liderlik etme."],
        ["Designing and maintaining automation test scenarios to increase coverage and reliability.", "Kapsamı ve güvenilirliği artırmak için otomasyon test senaryoları tasarlama ve güncel tutma."],
        ["Coordinating automation development efforts aligned with business priorities.", "Otomasyon geliştirme çalışmalarını iş önceliklerine göre koordine etme."],
        ["Managing communication and expectation alignment with Yepaş stakeholders.", "Yepaş paydaşlarıyla iletişimi ve beklentileri yönetme."],
        ["Leading and supervising RPA solutions for Legal, Finance, and Accounting departments.", "Hukuk, Finans ve Muhasebe birimleri için robotik süreç otomasyonu (RPA) çözümlerini yönetme ve denetleme."],
        ["Analyzing repetitive operational processes and transforming them into automated workflows.", "Tekrarlanan operasyonel süreçleri analiz ederek otomatik iş akışlarına dönüştürme."],
        ["Tracking automation performance, stability, and continuous improvement opportunities.", "Otomasyonun performansını, kararlılığını ve iyileştirme fırsatlarını takip etme."],
        ["Ensuring sustainable automation architecture and maintainable test assets.", "Sürdürülebilir bir otomasyon mimarisi ve bakımı yapılabilir test varlıkları sağlama."],
        ["Leading and coordinating all QA activities within a regulated banking environment.", "Düzenlemelere tabi bankacılık ortamında tüm kalite güvence çalışmalarına liderlik etme ve bunları koordine etme."],
        ["Planning, organizing, and managing full regression test cycles before each release.", "Her sürüm öncesinde kapsamlı regresyon testi döngülerini planlama, düzenleme ve yönetme."],
        ["Preparing and presenting regression execution reports to stakeholders.", "Regresyon testi sonuç raporlarını hazırlama ve paydaşlara sunma."],
        ["Monitoring regression execution progress and defect tracking activities of the QA team.", "Regresyon testlerinin ilerlemesini ve kalite güvence ekibinin hata takibini izleme."],
        ["Managing defect lifecycle and ensuring timely resolution in collaboration with development teams.", "Hata yaşam döngüsünü yönetme ve geliştirme ekipleriyle birlikte hataların zamanında çözülmesini sağlama."],
        ["Organizing technical and domain-based trainings to strengthen QA team capabilities.", "Kalite güvence ekibinin yetkinliklerini artırmak için teknik ve alan odaklı eğitimler düzenleme."],
        ["Acting as the communication bridge between Business Analysts and the QA team.", "İş analistleri ile kalite güvence ekibi arasındaki iletişimi sağlama."],
        ["Establishing traceability between business requirements and test coverage.", "İş gereksinimleri ile test kapsamı arasında izlenebilirlik sağlama."],
        ["Driving release validation processes and ensuring production stability.", "Sürüm doğrulama süreçlerini yönetme ve üretim ortamının kararlılığını sağlama."],
        ["Improving QA governance, documentation standards, and visibility of quality metrics.", "Kalite güvence yönetimini, dokümantasyon standartlarını ve kalite metriklerinin görünürlüğünü iyileştirme."],
        ["Managing and tracking team and team member's performance.", "Ekibin ve ekip üyelerinin performansını yönetme ve takip etme."],
        ["Managing and tracking team and team member’s performance.", "Ekibin ve ekip üyelerinin performansını yönetme ve takip etme."],
        ["Identifying any required tools and designing the test cases.", "Gerekli araçları belirleme ve test senaryoları tasarlama."],
        ["Planning a test approach for meeting test objectives.", "Test hedeflerine ulaşmak için test yaklaşımını planlama."],
        ["Leading team to test agile board tasks.", "Çevik iş panosundaki görevlerin test edilmesinde ekibe liderlik etme."],
        ["Leading team to test system moduls.", "Sistem modüllerinin test edilmesinde ekibe liderlik etme."],
        ["Managing Confirmation, Regression and User Acceptance Tests.", "Doğrulama, regresyon ve kullanıcı kabul testlerini yönetme."],
        ["Leading test automation process.", "Test otomasyonu sürecine liderlik etme."],
        ["Reporting test progress and results to stakeholders.", "Test ilerlemesini ve sonuçlarını paydaşlara raporlama."],
        ["Reporting QA Teams's Sprint outputs to stakeholders.", "Kalite güvence ekibinin sprint çıktılarını paydaşlara raporlama."],
        ["Organizing trainings for the team to develop their individual and business skills.", "Ekip üyelerinin bireysel ve mesleki becerilerini geliştirmek için eğitimler düzenleme."],
        ["Creating bugs and follow up bug fixes in Azure in case the actual test run results and the expected results are not the match.", "Gerçekleşen ve beklenen test sonuçları farklı olduğunda Azure’da hata kaydı açma ve düzeltmeleri takip etme."],
        ["Checking test results and review test progress weekly with stakeholders that are in Germany.", "Test sonuçlarını kontrol etme ve test ilerlemesini Almanya’daki paydaşlarla haftalık olarak değerlendirme."],
        ["Tracking production releases.", "Üretim ortamına alınan sürümleri takip etme."],
        ["Planning a test approach to reach test objectives, while also specifying appropriate test techniques and tasks, and formulating a test schedule to meet a deadline.", "Test hedeflerine uygun yaklaşımı, teknikleri ve görevleri belirleme, teslim tarihine uygun test takvimi hazırlama."],
        ["Continuous monitoring and control of planned and actual progress using test monitoring metrics defined in the test plan.", "Test planındaki izleme metrikleriyle planlanan ve gerçekleşen ilerlemeyi düzenli olarak izleme ve kontrol etme."],
        ["Designing the test environment and identifying any required infrastructure and tool", "Test ortamını tasarlama, gerekli altyapı ve araçları belirleme."],
        ["Designing and prioritizing test cases and sets of test cases using test management tool Testrail.", "TestRail ile test senaryolarını ve test kümelerini tasarlama ve önceliklendirme."],
        ["Checking test results and logs against specified coverage criteria.", "Test sonuçlarını ve günlükleri belirlenen kapsam ölçütlerine göre kontrol etme."],
        ["Agile manual testing development stories and bugs in Scrum project using project management tool Jira", "Scrum projelerinde Jira kullanarak geliştirme hikâyelerini ve hata düzeltmelerini manuel olarak test etme."],
        ["Agile manual testing development stories and bugs in Scrum project using project management tool Jira.", "Scrum projelerinde Jira kullanarak geliştirme hikâyelerini ve hata düzeltmelerini manuel olarak test etme."],
        ["Creating bugs and follow up bug fixes in Jira in case the actual test run results and the expected results are not the match.", "Gerçekleşen ve beklenen test sonuçları farklı olduğunda Jira’da hata kaydı açma ve düzeltmeleri takip etme."],
        ["Managing Confirmation, Regression and User Acceptance Testing of mobile client apps (Android & Ios ), frontend, backend and API services.", "Mobil uygulamalar (Android ve iOS), ön yüz, arka uç ve API hizmetleri için doğrulama, regresyon ve kullanıcı kabul testlerini yönetme."],
        ["Assessing the level of component or system quality based on test results and logs.", "Test sonuçları ve günlüklerine dayanarak bileşenin veya sistemin kalite düzeyini değerlendirme."],
        ["Supporting operation team for technical details and issues.", "Operasyon ekibine teknik konularda ve sorunlarda destek verme."],
        ["Test team leading of Hopi, HopiShop and HopiWallet projects.", "Hopi, HopiShop ve HopiWallet projelerinde test ekibine liderlik etme."],
        ["Creating sprint and story bugs in Jira.", "Jira’da sprint ve kullanıcı hikâyeleriyle ilgili hata kayıtları açma."],
        ["Writing and planning Test Cases and Runs using test management tool Testrail.", "TestRail ile test senaryoları yazma ve test çalıştırmalarını planlama."],
        ["Leading Test/QA team Observing team members and figuring out their weak abilities and supporting them to improve themselves.", "Test ve kalite güvence ekibine liderlik etme, ekip üyelerinin gelişim alanlarını belirleyip onları destekleme."],
        ["Testing Integration API using Postman.", "Postman ile entegrasyon API’lerini test etme."],
        ["Managing regression of mobile clients (Android & Ios ), back end and API services.", "Mobil uygulamalar (Android ve iOS), arka uç ve API hizmetlerinin regresyon testlerini yönetme."],
        ["Manual testing front end of web project.", "Web projesinin ön yüzünü manuel olarak test etme."],
        ["Reviewing stories and developments in every end of sprints.", "Her sprint sonunda kullanıcı hikâyelerini ve geliştirmeleri gözden geçirme."],
        ["Managing and organizing refinement and daily meetings.", "İş listesi iyileştirme toplantılarını ve günlük toplantıları düzenleme ve yönetme."],
        ["Managing all import projects of Prova in government tenders.", "Prova’nın kamu ihalelerindeki tüm ithalat projelerini yönetme."],
        ["Managing all technical details of Rize brand 3D Printer project and attending relating events regarding this project.", "Rize markalı 3B yazıcı projesinin teknik ayrıntılarını yönetme ve projeyle ilgili etkinliklere katılma."],
        ["As being Gold Supplier in alibaba.com, I have responsibilities of 6 different Turkish companies to export their products.", "Alibaba.com Gold Supplier üyeliği kapsamında altı Türk şirketinin ürünlerinin ihracatını yürütme."],
        ["Searching and negotiating to Chinese manufacturers according to projects.", "Projeye uygun Çinli üreticileri araştırma ve onlarla görüşme."],
        ["Preparing Technical Agreements and providing samples to the customers.", "Teknik anlaşmalar hazırlama ve müşterilere numune sağlama."],
        ["Coordinating productions and inspections.", "Üretim ve denetimleri koordine etme."],
        ["Organizing logistic and customs clearance.", "Lojistik ve gümrük işlemlerini düzenleme."],
        ["Technical supporting after sales.", "Satış sonrası teknik destek sağlama."],
        ["Responsible for new project developments such as Notebooks & Smartphones & Tablets & 2in1 & Gaming Units.", "Dizüstü bilgisayar, akıllı telefon, tablet, 2’si 1 arada cihaz ve oyun bilgisayarı projelerinin geliştirilmesinden sorumlu olma."],
        ["Researching ODMs and component companies.", "Orijinal tasarım üreticilerini (ODM) ve bileşen tedarikçilerini araştırma."],
        ["Responsible for inspection of SMT and Assembly lines of ODMs to understand their production quality.", "Üretim kalitesini değerlendirmek için ODM’lerin yüzey montaj (SMT) ve montaj hatlarını denetleme."],
        ["Preparing and signing technical agreement of products with ODMs.", "ODM’lerle ürünlere ilişkin teknik anlaşmaları hazırlama ve imzalama."],
        ["Controlling and developing software and hardware of sample products.", "Numune ürünlerin yazılım ve donanımını kontrol etme ve geliştirme."],
        ["Inspecting product customizations.", "Ürün özelleştirmelerini denetleme."],
        ["Improving software and hardware qualities of current products.", "Mevcut ürünlerin yazılım ve donanım kalitesini iyileştirme."],
        ["Inspecting all of finished products before shipment.", "Sevkiyat öncesinde tüm bitmiş ürünleri denetleme."],
        ["Tested software and hardware of smartphone and tablet samples.", "Akıllı telefon ve tablet numunelerinin yazılım ve donanımını test etme."],
        ["Researched and fixed software and hardware issues of products.", "Ürünlerdeki yazılım ve donanım sorunlarını araştırma ve giderme."],
        ["Developed software and hardware of new project smartphones.", "Yeni akıllı telefon projelerinin yazılım ve donanımını geliştirme."],
        ["Responsible for reporting defect rates and Incoming Quality Control (IQC).", "Hata oranlarını raporlama ve giriş kalite kontrolünü (IQC) yürütme."],
        ["Prepared user manual of products.", "Ürün kullanım kılavuzlarını hazırlama."],
        ["Researched cause of software and hardware issuesof products.", "Ürünlerdeki yazılım ve donanım sorunlarının nedenlerini araştırma."],
        ["What are false positives and false negatives in software testing?", "Yazılım Testinde Yanlış Pozitif ve Yanlış Negatif Nedir?"],
        ["While conducting software tests, environmental and human factors can lead to unexpected test results. However, not all of these unexpected outcomes indicate defects. For instance, environmental factors such as electromagnetic fields, pollution, and radiation can cause certain issues in software and hardware, affecting the software’s proper functioning. Consequently, test results may be negatively impacted by these factors. Unexpected test results can also occur due to human errors in the test execution or in the test data itself.", "Yazılım testleri sırasında çevresel ve insani etkenler beklenmedik sonuçlara yol açabilir. Ancak bu sonuçların tümü bir hataya işaret etmez. Örneğin elektromanyetik alanlar, kirlilik ve radyasyon gibi çevresel etkenler yazılım ve donanımda sorunlara neden olarak yazılımın düzgün çalışmasını etkileyebilir. Bu durum test sonuçlarına olumsuz yansıyabilir. Testin yürütülmesindeki insan hataları veya test verisindeki yanlışlıklar da beklenmedik sonuçlara neden olabilir."],
        ["These test outcomes, reported as defects despite not being actual defects, are referred to as false positives. False positives can be especially significant in sensitive systems (such as medical devices and security systems) as they can create a false perception that an event has occurred, potentially leading to unnecessary alerts, costs, and even security vulnerabilities. Therefore, identifying and addressing such cases in software testing is essential.", "Gerçekte bir hata olmadığı hâlde hata olarak raporlanan test sonuçlarına yanlış pozitif denir. Yanlış pozitifler özellikle tıbbi cihazlar ve güvenlik sistemleri gibi hassas sistemlerde önemlidir. Gerçekte yaşanmamış bir olayın gerçekleştiği izlenimini yaratarak gereksiz uyarılara, maliyetlere, hatta güvenlik açıklarına neden olabilirler. Bu nedenle yazılım testinde bu durumların belirlenmesi ve giderilmesi gerekir."],
        ["Test results that fail to detect defects due to environmental and human factors are called false negatives. This refers to situations where a test does not yield the expected outcome and overlooks a defect. Like false positives, false negatives are also crucial in the software testing process because they can ignore real hazards. Thus, identifying and eliminating false negatives is particularly important in safety-critical or critical systems within the software testing process.", "Çevresel ve insani etkenler nedeniyle mevcut bir hatayı saptayamayan test sonuçlarına yanlış negatif denir. Bu durumda test, ortaya çıkarması gereken hatayı gözden kaçırır. Yanlış pozitifler gibi yanlış negatifler de gerçek tehlikelerin fark edilmemesine yol açabildiği için yazılım testi açısından önemlidir. Özellikle emniyet açısından kritik veya başka nedenlerle kritik öneme sahip sistemlerde yanlış negatiflerin tespit edilmesi ve giderilmesi gerekir."],
        ["In the software testing process, Boundary Value Analysis (BVA) is a black-box testing technique used to test the behavior of software within specific boundaries. By focusing test scenarios around boundary values, it helps detect defects early while ensuring time and resource efficiency. Of course, like any method, it has both advantages and disadvantages. Since it focuses solely on boundary values, potential errors that lie in the middle of the range may be overlooked.", "Sınır Değer Analizi (BVA), yazılımın belirli sınırlar içindeki davranışını inceleyen bir kara kutu test tekniğidir. Test senaryolarını sınır değerler etrafında yoğunlaştırarak hataların erken saptanmasına ve zaman ile kaynakların verimli kullanılmasına yardımcı olur. Her yöntemin olduğu gibi bunun da avantaj ve dezavantajları vardır. Yalnızca sınır değerlere odaklandığı için aralığın ortasındaki olası hatalar gözden kaçabilir."],
        ["There are two versions of BVA: 2-value and 3-value. These versions are named based on how many coverage elements are considered for each boundary value. In 2-value BVA, the coverage elements include the boundary value itself and the nearest neighbor from the adjacent range. Coverage is measured by dividing the number of tested boundary values by the total number of defined boundary values, and it is expressed as a percentage. In 3-value BVA, the coverage elements include the boundary value itself and both neighboring values from the adjacent ranges. Coverage is calculated by dividing the number of tested boundary values and their neighbors by the total number of all defined boundary values and neighbors, also expressed as a percentage. In both versions, achieving 100% coverage requires testing all coverage elements.", "BVA’nın iki ve üç değerli olmak üzere iki türü vardır. Bunlar, her sınır değeri için dikkate alınan kapsam öğesi sayısına göre adlandırılır. İki değerli BVA’da kapsam öğeleri sınır değerinin kendisi ve bitişik aralıktaki en yakın komşu değerdir. Kapsam, test edilen sınır değerlerinin sayısı tanımlanan toplam sınır değeri sayısına bölünerek yüzde olarak hesaplanır. Üç değerli BVA’da sınır değeri ile her iki taraftaki komşu değerler kapsama girer. Bu yöntemde test edilen sınır ve komşu değerlerin sayısı, tanımlanan tüm sınır ve komşu değerlerin sayısına bölünerek kapsam yüzdesi bulunur. Her iki yöntemde de %100 kapsam için tüm kapsam öğeleri test edilmelidir."],
        ["Example: A university system assigns letter grades based on exam scores.", "Örnek: Bir üniversite sistemi, sınav puanlarına göre harf notu veriyor."],
        ["Figure 1: University Grading System Table", "Şekil 1: Üniversite not sistemi tablosu"],
        ["According to the grading table, there are 9 different letter grades, each associated with a specific score range. Based on these rules, there are 18 coverage elements in the 2-value BVA approach. (0, 39, 40, 44, 45, 54, 55, 64, 65, 74, 75, 84, 85, 89, 90, 94, 95, 100). To reach 100% coverage, the system must be tested using all these data points. If only 12 of these elements are tested, coverage will be 66.67%.", "Not tablosunda, her biri belirli bir puan aralığına karşılık gelen 9 harf notu vardır. Bu kurallara göre iki değerli BVA’da 18 kapsam öğesi bulunur: 0, 39, 40, 44, 45, 54, 55, 64, 65, 74, 75, 84, 85, 89, 90, 94, 95 ve 100. %100 kapsam için sistem bu değerlerin tamamıyla test edilmelidir. Yalnızca 12 öğe test edilirse kapsam %66,67 olur."],
        ["In 3-value BVA, there are 26 coverage elements. (0, 1, 39, 40, 41, 44, 45, 46, 54, 55, 56, 64, 65, 66, 74, 75, 76, 84, 85, 86, 89, 90, 91, 94, 95, 96, 100). To reach 100% coverage, all of these data points must be tested. If only the 12 coverage elements from the 2-value BVA are tested, the coverage will be 46.15%.", "Üç değerli BVA’da 26 kapsam öğesi vardır: 0, 1, 39, 40, 41, 44, 45, 46, 54, 55, 56, 64, 65, 66, 74, 75, 76, 84, 85, 86, 89, 90, 91, 94, 95, 96 ve 100. %100 kapsam için bu değerlerin tamamı test edilmelidir. İki değerli BVA’daki 12 kapsam öğesiyle yetinilirse kapsam %46,15 olur."],
        ["In this example, the value 80 is neither a boundary value nor a neighboring value in either version, so it is not included in the coverage elements. Therefore, if a test case does not include the value 80, any potential bug triggered by it may go unnoticed. The main drawback of BVA is the risk of overlooking defects in normal (non-boundary) values. However, since developers are more likely to make mistakes at boundary points, most defects tend to occur around these boundaries.", "Bu örnekte 80, iki yöntemde de bir sınır veya komşu değer olmadığı için kapsama girmez. Test senaryosu 80’i içermiyorsa bu değerin tetiklediği bir hata gözden kaçabilir. BVA’nın temel dezavantajı, sınırdan uzaktaki olağan değerlerde ortaya çıkan hataların saptanamama riskidir. Öte yandan, geliştiricilerin sınır noktalarında hata yapma olasılığı daha yüksektir ve hatalar genellikle bu bölgelerde görülür."],
        ["In conclusion, Boundary Value Analysis is a crucial testing technique used to enhance software reliability, and when applied correctly, it offers significant benefits.", "Sınır Değer Analizi, yazılım güvenilirliğini artırmaya yardımcı olan önemli bir test tekniğidir ve doğru uygulandığında önemli faydalar sağlar."],
        ["Image Processing-Enabled Validation For Robotic Test Automation: A Case Study on POS Devices", "Robotik Test Otomasyonunda Görüntü İşleme ile Doğrulama: POS Cihazları Üzerine Bir Vaka Çalışması"],
        ["Software test automation is a process requiring distinct technical expertise, aimed at making tests faster and more sustainable compared to manual testing. Automated tests enable software testing to be conducted reliably and repeatably, free from human error, without compromising the effectiveness and quality of manual testing. Automation tests are faster and more cost-effective compared to manual testing, as tests can be run without human intervention, allowing test specialists to focus on other tasks.", "Yazılım test otomasyonu, testleri manuel yöntemlere göre daha hızlı ve sürdürülebilir hâle getirmeyi amaçlayan ve ayrı teknik uzmanlık gerektiren bir süreçtir. Otomatik testler, manuel testlerin etkinlik ve kalite düzeyini koruyarak testlerin insan hatasından uzak, güvenilir ve tekrarlanabilir biçimde yürütülmesini sağlar. İnsan müdahalesi gerektirmeden çalışabildikleri için daha hızlı ve düşük maliyetlidir. Böylece test uzmanları başka görevlere odaklanabilir."],
        ["The most prominent limitation of manual testing is time and cost factors. Manual tests take longer than automated tests, leading to increased costs. Additionally, there may be issues with repeatability; manual tests may not be applied the same way each time, reducing consistency and reliability. Being prone to human error is also a significant disadvantage; factors like lack of attention or fatigue can affect the accuracy of test results. Therefore, test automation has become an essential requirement for improving the effectiveness and accuracy of software testing.", "Manuel testlerin başlıca kısıtları zaman ve maliyettir. Otomatik testlerden daha uzun sürmeleri maliyeti artırır. Test her seferinde aynı biçimde uygulanmayabileceği için tutarlılık ve güvenilirlik de azalabilir. Dikkat dağınıklığı ve yorgunluk gibi etkenlere bağlı insan hataları, sonuçların doğruluğunu etkileyebilir. Bu nedenle test otomasyonu, yazılım testlerinin etkinliğini ve doğruluğunu artırmak için önemli bir ihtiyaç hâline gelmiştir."],
        ["Testing of connected devices is crucial to ensure their secure and compatible operation. These tests enhance the reliability and interoperability of connected systems. Furthermore, they guarantee the performance and security of connected devices. Particularly, testing POS devices that perform financial transactions is of great importance to ensure their secure and accurate operation. Manual tests are typically conducted by software test engineers, examining the devices' functions, data security, and compatibility in detail. This process carries risks of high workload and human error.", "Bağlantılı cihazların güvenli ve uyumlu çalışması için test edilmesi gerekir. Bu testler, bağlı sistemlerin güvenilirliğini ve birlikte çalışabilirliğini artırır, cihaz performansını ve güvenliğini doğrular. Özellikle finansal işlem yapan POS cihazlarının güvenli ve doğru çalışmasını sağlamak büyük önem taşır. Yazılım test mühendislerinin cihaz işlevlerini, veri güvenliğini ve uyumluluğu ayrıntılı biçimde incelediği manuel testler, yoğun iş yükü ve insan hatası riski taşır."],
        ["The Roboclick project, developed by Virgosol under the KOSGEB R&D, Product Development, and Innovation Support Program, addresses these challenges. The system is designed not only to test the basic functions of POS devices but also to evaluate their operational processes integrated with various platforms such as web, desktop, and mobile applications.", "Virgosol tarafından KOSGEB Ar-Ge, Ürün Geliştirme ve İnovasyon Destek Programı kapsamında geliştirilen Roboclick projesi bu zorlukları ele alıyor. Sistem, POS cihazlarının temel işlevlerinin yanı sıra web, masaüstü ve mobil uygulamalarla entegre çalışma süreçlerini değerlendirmek üzere tasarlandı."],
        ["The robotic arm-based system has demonstrated its ability to more effectively assess the performance, reliability, and debugging processes of POS devices. The findings indicate that robotic automation not only accelerates test processes but also has the potential to significantly enhance the accuracy and consistency of test results.", "Robotik kol tabanlı sistem, POS cihazlarının performansını, güvenilirliğini ve hata ayıklama süreçlerini daha etkin biçimde değerlendirebildi. Bulgular, robotik otomasyonun testleri hızlandırmanın yanı sıra sonuçların doğruluğunu ve tutarlılığını önemli ölçüde artırma potansiyeline sahip olduğunu gösteriyor."],
        ["Key advantages of the system include:", "Sistemin başlıca avantajları:"],
        ["Increased speed and efficiency in testing processes", "Test süreçlerinde daha fazla hız ve verimlilik"],
        ["Enhanced accuracy and consistency in test results", "Test sonuçlarında daha yüksek doğruluk ve tutarlılık"],
        ["Reduced human error in testing procedures", "Test uygulamalarında daha az insan hatası"],
        ["Capability to handle complex, multi-stage test scenarios", "Karmaşık ve çok aşamalı test senaryolarını çalıştırabilme"],
        ["Integration with various platforms (web, desktop, mobile)", "Web, masaüstü ve mobil platformlarla entegrasyon"],
        ["In conclusion, this robotic test automation system represents a significant advancement in POS device testing, offering improved efficiency, reliability, and comprehensive testing capabilities. The success of the Roboclick project demonstrates the potential of robotic automation in revolutionizing hardware and software testing processes.", "Bu robotik test otomasyonu sistemi, POS cihazı testlerinde verimliliği, güvenilirliği ve test kapsamını artıran önemli bir gelişmedir. Roboclick projesinin başarısı, robotik otomasyonun donanım ve yazılım test süreçlerini dönüştürme potansiyelini gösteriyor."],
        ["Download Full Paper (PDF)", "Makalenin Tamamını İndir (PDF)"],
        ["When software testing is mentioned, many people immediately think of opening an application, navigating through a few screens, and reporting the bugs they encounter. However, what distinguishes a successful tester from others is not only the ability to find defects, but also the way they think. Testing is, above all, a mindset.", "Yazılım testi denince birçok kişinin aklına bir uygulamayı açmak, birkaç ekranda gezinmek ve karşılaştığı hataları raporlamak gelir. Oysa başarılı bir test uzmanını ayıran şey, hata bulma becerisinin yanı sıra düşünme biçimidir. Test, her şeyden önce bir düşünme biçimidir."],
        ["A tester never tries to prove that a system works correctly. Instead, they focus on discovering the conditions under which the system may behave unexpectedly. This is why testers are often among the people who ask the most questions—and sometimes the most unexpected ones—within a project team.", "Test uzmanı, sistemin doğru çalıştığını kanıtlamaya çalışmaz. Sistemin hangi koşullarda beklenmedik davranabileceğini araştırır. Bu yüzden proje ekibinde en çok soru soran ve bazen en beklenmedik soruları yönelten kişiler arasında test uzmanları vardır."],
        ["A developer typically focuses on making a feature or system work as intended. They implement the requirements and verify that the expected outcome is achieved. A tester, on the other hand, approaches the same feature from a different perspective:", "Geliştirici genellikle bir özelliğin veya sistemin amaçlandığı gibi çalışmasına odaklanır. Gereksinimleri uygular ve beklenen sonucun elde edildiğini doğrular. Test uzmanı ise aynı özelliğe başka sorularla yaklaşır:"],
        ["Does this feature really work correctly?", "Bu özellik gerçekten doğru çalışıyor mu?"],
        ["What happens if the user follows a different path?", "Kullanıcı farklı bir yol izlerse ne olur?"],
        ["How does the system behave when unexpected data is entered?", "Beklenmedik veri girildiğinde sistem nasıl davranır?"],
        ["Are there any missing or conflicting requirements?", "Eksik veya çelişen gereksinimler var mı?"],
        ["Could this change affect another feature?", "Bu değişiklik başka bir özelliği etkileyebilir mi?"],
        ["What can I do to break the system?", "Sistemin hata vermesine nasıl yol açabilirim?"],
        ["For this reason, a tester's responsibility is not limited to using the product and verifying requirements. Their job is also to question the product, identify weaknesses, and uncover potential risks.", "Bu nedenle test uzmanının sorumluluğu ürünü kullanmak ve gereksinimleri doğrulamakla sınırlı değildir. Ürünü sorgulamak, zayıf noktalarını belirlemek ve olası riskleri ortaya çıkarmak da işinin parçasıdır."],
        ["One of the most common mistakes in software projects is focusing only on expected scenarios. Consider a simple money transfer screen. The happy path is straightforward:", "Yazılım projelerinde en sık yapılan hatalardan biri, yalnızca beklenen senaryolara odaklanmaktır. Basit bir para transferi ekranını düşünün. İşlemin sorunsuz ilerlediği senaryo şöyledir:"],
        ["The user selects an account.", "Kullanıcı bir hesap seçer."],
        ["The user enters the recipient's IBAN.", "Kullanıcı alıcının IBAN’ını girer."],
        ["The user enters the transfer amount.", "Kullanıcı transfer tutarını girer."],
        ["The transfer is completed.", "Transfer tamamlanır."],
        ["If this scenario works successfully, many people would assume that the feature is functioning correctly. A good tester, however, does not stop there and begins exploring other possibilities:", "Bu senaryo başarıyla tamamlanırsa birçok kişi özelliğin doğru çalıştığını düşünür. İyi bir test uzmanı, başka olasılıkları da araştırır:"],
        ["Can letters be entered into the amount field?", "Tutar alanına harf girilebilir mi?"],
        ["Can a negative value be entered?", "Negatif bir değer girilebilir mi?"],
        ["What happens if the daily transfer limit is exceeded?", "Günlük transfer limiti aşılırsa ne olur?"],
        ["What happens if the internet connection is lost during the transaction?", "İşlem sırasında internet bağlantısı kesilirse ne olur?"],
        ["What happens if the same transaction is submitted twice simultaneously?", "Aynı işlem eş zamanlı olarak iki kez gönderilirse ne olur?"],
        ["Real defects are often found not in the expected scenarios, but in the answers to these questions.", "Gerçek hatalar çoğu zaman beklenen senaryolarda değil, bu soruların yanıtlarında ortaya çıkar."],
        ["In large projects, testing every possible combination is rarely feasible. Time and resource constraints make it necessary to prioritize testing efforts. This is where risk-based thinking becomes essential.", "Büyük projelerde olası her birleşimi test etmek çoğu zaman mümkün değildir. Zaman ve kaynak kısıtları, test çalışmalarını önceliklendirmeyi gerektirir. Bu noktada risk odaklı düşünme önem kazanır."],
        ["For example, in a banking application, a defect in the money transfer functionality carries a much higher risk than a defect in the profile picture update feature. Experienced testers focus their time and effort on the areas that present the greatest risk. This approach not only improves testing efficiency but also helps identify critical issues much earlier.", "Örneğin bir bankacılık uygulamasında para transferi işlevindeki bir hata, profil fotoğrafı güncelleme özelliğindeki bir hatadan çok daha büyük risk taşır. Deneyimli test uzmanları zamanlarını ve çabalarını en yüksek risk taşıyan alanlara ayırır. Bu yaklaşım testleri daha verimli kılar ve kritik sorunların daha erken saptanmasına yardımcı olur."],
        ["One of the most important qualities a tester can possess is curiosity. Curious testers constantly ask questions such as:", "Bir test uzmanının en önemli özelliklerinden biri meraktır. Meraklı test uzmanları sürekli şu tür sorular sorar:"],
        ["Why does it work this way?", "Neden böyle çalışıyor?"],
        ["What business rule is behind this behavior?", "Bu davranışın arkasında hangi iş kuralı var?"],
        ["What happens if the user interacts with it differently?", "Kullanıcı farklı bir şekilde etkileşime girerse ne olur?"],
        ["Which other systems or features could be affected by this change?", "Bu değişiklik başka hangi sistemleri veya özellikleri etkileyebilir?"],
        ["Many serious defects are not caused by a lack of technical knowledge, but by a lack of questioning.", "Birçok ciddi hata, teknik bilgi eksikliğinden değil, yeterince soru sorulmamasından kaynaklanır."],
        ["In the end, software testing is much more than executing an application and reporting bugs. Thinking like a tester means questioning assumptions, evaluating risks, considering different perspectives, and actively searching for weaknesses within a system. Technical skills can be learned over time. Testing tools may change, and methodologies may evolve. However, a strong testing mindset remains one of the most valuable assets a tester can develop throughout their career.", "Yazılım testi, bir uygulamayı çalıştırıp hataları raporlamanın çok ötesindedir. Test uzmanı gibi düşünmek, varsayımları sorgulamak, riskleri değerlendirmek, farklı bakış açılarını hesaba katmak ve sistemdeki zayıf noktaları etkin biçimde aramak demektir. Teknik beceriler zamanla öğrenilebilir. Test araçları ve yöntemler değişebilir. Güçlü bir test bakış açısı ise bir test uzmanının kariyeri boyunca geliştirebileceği en değerli becerilerden biri olarak kalır."],
        ["Because great testers do more than find defects. They develop the way of thinking that makes those defects visible in the first place.", "İyi test uzmanları hata bulmanın ötesine geçer. O hataları görünür kılan düşünme biçimini geliştirirler."],
        ["Many people who want to pursue a career in the software industry but lack software development experience see software testing as an opportunity to enter the industry. One of the main reasons for this is the belief that becoming a software tester does not necessarily require programming skills. Some even consider software testing the easiest way to enter the software industry. But can anyone really become a software tester?", "Yazılım sektöründe kariyer yapmak isteyen ancak yazılım geliştirme deneyimi olmayan pek çok kişi, yazılım testini sektöre giriş fırsatı olarak görüyor. Bunun başlıca nedenlerinden biri, test uzmanı olmak için programlama becerisinin şart olmadığı düşüncesi. Hatta bazıları yazılım testini sektöre girmenin en kolay yolu olarak görüyor. Peki, gerçekten herkes yazılım test uzmanı olabilir mi?"],
        ["Before answering this question, we need to understand the difference between performing tests and being a software testing professional.", "Bu soruyu yanıtlamadan önce test yapmak ile profesyonel yazılım test uzmanı olmak arasındaki farkı anlamamız gerekiyor."],
        ["In fact, we all perform tests in our daily lives without realizing it. We check the features of a newly purchased television, take a car for a test drive before buying it, or evaluate whether a newly installed mobile application meets our expectations. When we discover that a product does not deliver its promised features, we are essentially identifying a defect. However, doing these things does not make us testing professionals.", "Aslında hepimiz günlük hayatta farkında olmadan test yaparız. Yeni aldığımız televizyonun özelliklerini kontrol eder, otomobil satın almadan önce deneme sürüşüne çıkar veya yeni yüklediğimiz bir mobil uygulamanın beklentilerimizi karşılayıp karşılamadığına bakarız. Bir ürünün vaat ettiği bir özelliği sunmadığını fark ettiğimizde aslında bir kusur bulmuş oluruz. Ancak bunları yapmak bizi test uzmanı yapmaz."],
        ["Similarly, almost anyone who can use a computer can interact with a software application and report the issues they encounter. However, using an application and systematically testing it are two very different things.", "Benzer biçimde, bilgisayar kullanabilen hemen herkes bir yazılımı kullanabilir ve karşılaştığı sorunları bildirebilir. Ancak bir uygulamayı kullanmak ile onu sistematik biçimde test etmek farklı işlerdir."],
        ["The failure to recognize this distinction is also reflected in how some companies approach software testing. In some organizations, software testing is performed by business analysts, Product Owners, software developers, or employees with no professional training or experience in software testing. Sometimes, companies assume that a dedicated software tester is unnecessary because existing team members can take on this responsibility.", "Bu ayrımın fark edilmemesi, bazı şirketlerin yazılım testine yaklaşımına da yansır. Bazı kuruluşlarda testleri iş analistleri, ürün sahipleri, yazılım geliştiricileri veya yazılım testi konusunda eğitim ya da deneyimi olmayan çalışanlar yapar. Bazı şirketler bu sorumluluğu mevcut ekip üyelerinin üstlenebileceğini düşünerek ayrı bir test uzmanına ihtiyaç duymadıklarını varsayar."],
        ["Can a software developer test the software they have developed? Of course. Can a business analyst verify whether the software meets the specified requirements? Absolutely. Can a Product Owner evaluate whether the product meets business needs? Certainly. In fact, the contribution of all these roles to testing activities is valuable for product quality.", "Bir yazılım geliştiricisi kendi geliştirdiği yazılımı test edebilir mi? Elbette. Bir iş analisti yazılımın belirtilen gereksinimleri karşıladığını doğrulayabilir mi? Evet. Bir ürün sahibi ürünün iş ihtiyaçlarını karşılayıp karşılamadığını değerlendirebilir mi? Tabii ki. Bu rollerin hepsinin test çalışmalarına katkısı ürün kalitesi açısından değerlidir."],
        ["However, the fact that these individuals can perform tests does not eliminate the need for professional software testing expertise.", "Bu kişilerin test yapabilmesi, profesyonel yazılım testi uzmanlığına olan ihtiyacı ortadan kaldırmaz."],
        ["A software developer typically focuses on ensuring that the implemented functionality works correctly. A business analyst focuses on whether the specified requirements are met, while a Product Owner evaluates whether the product aligns with business needs and objectives. A software tester, in addition to these considerations, systematically evaluates gaps in requirements, unexpected usage patterns, interactions between systems, potential risks, and the conditions under which the software may fail.", "Yazılım geliştiricisi genellikle uyguladığı işlevin doğru çalışmasına odaklanır. İş analisti belirtilen gereksinimlerin karşılanıp karşılanmadığına, ürün sahibi ise ürünün iş ihtiyaçları ve hedefleriyle uyumuna bakar. Yazılım test uzmanı bunlara ek olarak gereksinimlerdeki boşlukları, beklenmedik kullanım biçimlerini, sistemler arası etkileşimleri, olası riskleri ve yazılımın hangi koşullarda hata verebileceğini sistematik biçimde değerlendirir."],
        ["The difference is not about intelligence, technical knowledge, or professional experience. It is about responsibilities, areas of expertise, and perspectives.", "Aradaki farkı belirleyen, rollerin sorumlulukları, uzmanlık alanları ve bakış açılarıdır. Zekâ, teknik bilgi veya mesleki deneyim düzeyi bu ayrımı açıklamaz."],
        ["Imagine that a business rule is missing from the requirements prepared by a business analyst. The developer may implement the functionality exactly as specified. The business analyst may verify that the implementation matches the documented requirements. The Product Owner may confirm that the feature meets the primary business need. Even if all these checks are successful, the software may still behave incorrectly because of the missing business rule.", "İş analistinin hazırladığı gereksinimlerde bir iş kuralının eksik kaldığını düşünün. Geliştirici işlevi tam olarak belirtildiği gibi uygulayabilir. İş analisti uygulamanın belgelenen gereksinimlere uyduğunu doğrulayabilir. Ürün sahibi de özelliğin temel iş ihtiyacını karşıladığını teyit edebilir. Bu kontrollerin hepsi başarılı olsa bile eksik iş kuralı yüzünden yazılım hatalı davranabilir."],
        ["An independent testing perspective plays an important role in identifying such issues. A software tester's responsibility is not limited to verifying whether the software meets the requirements; it also involves questioning the requirements themselves.", "Bağımsız bir test bakış açısı bu tür sorunların saptanmasında önemli rol oynar. Yazılım test uzmanı, yazılımın gereksinimleri karşıladığını doğrulamanın yanında gereksinimlerin kendisini de sorgular."],
        ["Some companies may believe that they are reducing costs by not employing dedicated software testers. However, defects that reach production due to insufficient testing can lead to customer dissatisfaction, financial losses, reputational damage, additional development costs, and operational problems. What initially appears to be a cost-saving decision may ultimately result in significantly higher costs.", "Bazı şirketler ayrı bir yazılım test uzmanı istihdam etmeyerek maliyetlerini düşürdüklerini düşünebilir. Ancak yetersiz test nedeniyle üretime yansıyan hatalar müşteri memnuniyetsizliğine, mali kayıplara, itibar zararına, ek geliştirme maliyetlerine ve operasyonel sorunlara yol açabilir. Başta tasarruf gibi görünen bir karar, sonunda çok daha pahalıya mal olabilir."],
        ["Of course, not every project requires a large or separate testing team. The size, complexity, risk level, and organizational structure of a project may determine its testing needs. A software developer or business analyst can also acquire the necessary testing expertise and take on this responsibility. What matters is not the person's job title, but whether they possess the knowledge, experience, and mindset required to perform testing activities professionally.", "Elbette her proje büyük veya ayrı bir test ekibi gerektirmez. Projenin büyüklüğü, karmaşıklığı, risk düzeyi ve organizasyon yapısı test ihtiyaçlarını belirler. Bir geliştirici veya iş analisti de gerekli test uzmanlığını edinip bu sorumluluğu üstlenebilir. Belirleyici olan unvandan çok, kişinin test çalışmalarını profesyonel biçimde yürütmek için gereken bilgiye, deneyime ve düşünme biçimine sahip olmasıdır."],
        ["Software quality is everyone's responsibility. However, shared responsibility for quality does not make software testing expertise unnecessary.", "Yazılım kalitesi herkesin sorumluluğudur. Bu sorumluluğu paylaşmak yazılım testi uzmanlığına duyulan ihtiyacı ortadan kaldırmaz."],
        ["So, is a degree in computer engineering, software engineering, or a related field necessary to become a software tester? In my opinion, no. People from different engineering disciplines, banking, finance, education, or entirely different industries can become successful software testers. In fact, their previous professional experience can become a significant advantage in their testing careers.", "Peki yazılım test uzmanı olmak için bilgisayar mühendisliği, yazılım mühendisliği veya ilgili bir alandan mezun olmak gerekir mi? Bence hayır. Farklı mühendislik dallarından, bankacılıktan, finanstan, eğitimden veya bambaşka sektörlerden gelen kişiler başarılı test uzmanları olabilir. Önceki meslek deneyimleri test kariyerlerinde önemli bir avantaja bile dönüşebilir."],
        ["For example, someone who has worked in banking for many years may have an advantage when testing banking applications. A healthcare professional may bring valuable insights when testing hospital management systems, while someone with a manufacturing background may be particularly effective in testing production management software. Testing software requires understanding not only how it works, but also why it exists and which business problems it is intended to solve.", "Örneğin uzun yıllar bankacılıkta çalışmış biri, bankacılık uygulamalarını test ederken avantaj sağlayabilir. Bir sağlık çalışanı hastane yönetim sistemlerini test ederken değerli gözlemler yapabilir. Üretim deneyimi olan biri de üretim yönetimi yazılımlarını test etmede özellikle etkili olabilir. Yazılımı test etmek, nasıl çalıştığının yanı sıra neden var olduğunu ve hangi iş sorunlarını çözmeyi amaçladığını anlamayı gerektirir."],
        ["Therefore, a person's educational background or previous profession does not, on its own, determine whether they can become a software tester.", "Bu nedenle kişinin eğitimi veya önceki mesleği, yazılım test uzmanı olup olamayacağını tek başına belirlemez."],
        ["But does completing a software testing course or obtaining an internationally recognized certification make someone a software testing professional?", "Peki bir yazılım testi kursunu tamamlamak veya uluslararası geçerliliği olan bir sertifika almak kişiyi profesyonel yazılım test uzmanı yapar mı?"],
        ["Today, numerous training courses and certification programs are available in software testing. Through these programs, individuals can learn testing terminology, testing techniques, test case design, and defect reporting. However, possessing theoretical knowledge and applying that knowledge effectively in a real-world project are not the same thing.", "Bugün yazılım testi alanında pek çok eğitim ve sertifika programı var. Bu programlarda test terminolojisi, test teknikleri, test senaryosu tasarımı ve hata raporlama öğrenilebilir. Teorik bilgi edinmek ve bu bilgiyi gerçek bir projede etkili biçimde uygulamak farklı becerilerdir."],
        ["Just as learning traffic rules and obtaining a driver's license does not automatically make someone a good driver, completing a software testing course or obtaining a certification does not automatically make someone a good software tester. Training and certifications provide a valuable foundation, but expertise develops when knowledge is combined with practical experience.", "Trafik kurallarını öğrenmek ve ehliyet almak kişiyi kendiliğinden iyi bir sürücü yapmadığı gibi, bir yazılım testi kursunu tamamlamak veya sertifika almak da kişiyi kendiliğinden iyi bir test uzmanı yapmaz. Eğitim ve sertifikalar sağlam bir temel sağlar. Uzmanlık, bilginin uygulama deneyimiyle birleşmesiyle gelişir."],
        ["This brings us to the fundamental question: Can software testing be learned?", "Buradan temel soruya geliyoruz: Yazılım testi öğrenilebilir mi?"],
        ["In my opinion, software testing is a profession that can be learned. However, the fact that a profession can be learned does not mean that everyone is equally suited to it.", "Bence yazılım testi öğrenilebilen bir meslek. Bir mesleğin öğrenilebilir olması, herkese aynı ölçüde uygun olduğu anlamına gelmez."],
        ["Imagine two individuals who complete the same software testing course, learn the same testing techniques, and are assigned to test the same application. Despite having the same theoretical knowledge, they may design very different test cases, discover different defects, and identify different risks. One may conclude that the application works correctly, while the other may recognize numerous possibilities that have not yet been explored.", "Aynı yazılım testi kursunu bitiren, aynı teknikleri öğrenen ve aynı uygulamayı test etmekle görevlendirilen iki kişi düşünün. Teorik bilgileri aynı olsa da çok farklı test senaryoları tasarlayabilir, farklı hatalar bulabilir ve farklı riskler belirleyebilirler. Biri uygulamanın doğru çalıştığı sonucuna varırken diğeri henüz araştırılmamış pek çok olasılık görebilir."],
        ["These differences are not solely the result of technical knowledge. Previous experiences, ways of thinking, approaches to problems, and personal interest in the profession also influence the outcome.", "Bu farkların oluşmasında teknik bilginin yanında önceki deneyimler, düşünme biçimleri, sorunlara yaklaşım ve mesleğe duyulan ilgi de rol oynar."],
        ["However, this does not mean that someone who initially lacks a natural inclination toward software testing cannot become a successful tester. People's thinking patterns, working habits, and problem-solving approaches can develop through education and experience. Thinking like a tester is also a mindset that can be developed over time.", "Başlangıçta yazılım testine doğal bir yatkınlığı olmayan biri de başarılı bir test uzmanı olabilir. Düşünme biçimleri, çalışma alışkanlıkları ve problem çözme yaklaşımları eğitim ve deneyimle gelişebilir. Test uzmanı gibi düşünmek de zamanla geliştirilebilen bir beceridir."],
        ["Another important consideration is why someone wants to become a software tester. Some people choose software testing because they find software development difficult, believe it offers an easier entry into the software industry, or see it as a temporary stepping stone toward a development career. There is nothing inherently wrong with starting a career with these motivations. However, choosing software testing based on the assumption that it is an easier profession than software development can be misleading.", "Bir diğer önemli konu, kişinin neden yazılım test uzmanı olmak istediğidir. Bazıları yazılım geliştirmeyi zor bulduğu, testin sektöre daha kolay giriş sağlayacağını düşündüğü veya onu geliştiriciliğe geçişte geçici bir basamak olarak gördüğü için seçer. Bu gerekçelerle kariyere başlanabilir. Ancak yazılım testini, geliştiricilikten daha kolay bir meslek olduğu varsayımıyla seçmek yanıltıcı olabilir."],
        ["Software development and software testing are not alternatives to one another. They are two distinct and complementary areas of expertise. Being a successful software developer does not guarantee success as a software tester, just as having no software development background does not prevent someone from becoming an excellent tester.", "Yazılım geliştirme ve yazılım testi birbirini tamamlayan iki ayrı uzmanlık alanıdır. İyi bir geliştirici olmak test uzmanı olarak başarıyı garanti etmez. Yazılım geliştirme geçmişi olmayan biri de çok iyi bir test uzmanı olabilir."],
        ["There is also an important difference between being capable of performing a profession and genuinely enjoying it. Someone may learn software testing, design test cases, and successfully complete assigned tasks. However, constantly questioning systems, dealing with uncertainty, and repeatedly performing the same operations under different conditions may not suit their preferred way of working. This does not mean that they are unsuccessful or incapable; it simply means that another profession may be a better fit for them.", "Bir mesleği yapabilmek ile onu yapmaktan keyif almak arasında da önemli bir fark vardır. Bir kişi yazılım testini öğrenebilir, test senaryoları tasarlayabilir ve görevlerini başarıyla tamamlayabilir. Ancak sistemleri sürekli sorgulamak, belirsizlikle uğraşmak ve aynı işlemleri farklı koşullarda defalarca yapmak kişinin çalışma tarzına uymayabilir. Böyle bir durumda başka bir meslek ona daha uygun olabilir."],
        ["So, can anyone become a software tester?", "Peki, herkes yazılım test uzmanı olabilir mi?"],
        ["In my opinion, software testing is not a profession reserved for people with a particular educational background, previous occupation, or natural talent. Anyone willing to invest the necessary time, learn, and continuously develop themselves can pursue a career in software testing. However, we cannot expect everyone to be equally suited to the profession, achieve the same level of success, or enjoy doing it.", "Bence yazılım testi belirli bir eğitime, önceki mesleğe veya doğuştan gelen yeteneğe sahip kişilere özgü bir meslek değil. Zaman ayırmaya, öğrenmeye ve kendini sürekli geliştirmeye istekli herkes bu alanda kariyer yapabilir. Yine de mesleğin herkese aynı ölçüde uymasını, herkesin aynı başarıya ulaşmasını veya çalışmaktan aynı keyfi almasını bekleyemeyiz."],
        ["The most important point that both individuals and organizations need to understand is that software testing is not simply an additional task that can be assigned to someone working in another profession. It is a professional discipline with its own methodologies, techniques, knowledge, and experience.", "Hem bireylerin hem de kuruluşların anlaması gereken nokta şu: Yazılım testi, başka bir mesleği yapan kişiye verilecek sıradan bir ek görev değildir. Kendine özgü yöntemleri, teknikleri, bilgi birikimi ve deneyimi olan profesyonel bir disiplindir."],
        ["Anyone may have the potential to become a software tester. However, having that potential is not the same as possessing the necessary expertise.", "Herkes yazılım test uzmanı olma potansiyeline sahip olabilir. Gerekli uzmanlık ise öğrenme ve deneyimle kazanılır."],
        ["Because anyone can perform tests, and anyone can learn to become a tester, but not everyone who performs tests is a software testing professional.", "Herkes test yapabilir ve test uzmanı olmayı öğrenebilir. Ancak test yapmak tek başına profesyonel yazılım test uzmanı olmak için yeterli değildir."],
        ["Manual Testing", "Manuel Test"],
        ["Can Anyone Become a Software Tester?", "Herkes Yazılım Test Uzmanı Olabilir mi?"],
        ["Certificate ID:", "Sertifika No:"],
        ["Fuudy Farewell Dinner for Murat Taşbaş", "Fuudy Murat Taşbaş Veda Yemeği"],
        ["Fuudy Meetup on the Princes’ Islands", "Fuudy Adalar Buluşması"],
        ["Fuudy Farewell Dinner", "Fuudy Veda Yemeği"],
        ["Fuudy Team Meetup", "Fuudy Ekibi Buluşması"],
        ["Virgosol Third Anniversary Event", "Virgosol 3. Yıl Etkinliği"],
        ["Virgosol Logo", "Virgosol logosu"],
        ["Fuudy Logo", "Fuudy logosu"],
        ["Prova Logo", "Prova logosu"],
        ["Haolong Logo", "Haolong logosu"],
        ["Casper Logo", "Casper logosu"],
        ["Certificate ID: 0623 CTFL 5001", "Sertifika No: 0623 CTFL 5001"],
        ["Certificate ID: MEB0927048120240089054854", "Sertifika No: MEB0927048120240089054854"],
        ["Certificate ID: UC-dfa8152f-f4c8-45f8-ba80-4c95a1acb7c6", "Sertifika No: UC-dfa8152f-f4c8-45f8-ba80-4c95a1acb7c6"],
        ["Blog Post 5", "Blog Yazısı 5"],
        ["Blog Post 4", "Blog Yazısı 4"],
        ["Blog Post 3", "Blog Yazısı 3"],
        ["Blog Post 2", "Blog Yazısı 2"],
        ["Blog Post 1", "Blog Yazısı 1"],
        ["Gallery Image 6", "Galeri Görseli 6"],
        ["Gallery Image 5", "Galeri Görseli 5"],
        ["Gallery Image 3", "Galeri Görseli 3"],
        ["Gallery Image 4", "Galeri Görseli 4"],
        ["Gallery Image 1", "Galeri Görseli 1"],
        ["Gallery Image 2", "Galeri Görseli 2"],
        ["Blog 1 - Harun Kadıoğlu", "Blog Yazısı 1 - Harun Kadıoğlu"],
        ["Blog 2 - Harun Kadıoğlu", "Blog Yazısı 2 - Harun Kadıoğlu"],
        ["Blog 3 - Harun Kadıoğlu", "Blog Yazısı 3 - Harun Kadıoğlu"],
        ["Blog 4 - Harun Kadıoğlu", "Blog Yazısı 4 - Harun Kadıoğlu"],
        ["Blog 5 - Harun Kadıoğlu", "Blog Yazısı 5 - Harun Kadıoğlu"],
    ]);

    const preferenceKey = 'site-language';
    const pageUrl = new URL(window.location.href);
    const requestedLanguage = pageUrl.searchParams.get('lang');
    let language = 'en';

    try {
        language = localStorage.getItem(preferenceKey) === 'tr' ? 'tr' : 'en';
    } catch {
        // Page links carry the selected language when storage is unavailable.
    }

    if (requestedLanguage === 'en' || requestedLanguage === 'tr') {
        language = requestedLanguage;
        try {
            localStorage.setItem(preferenceKey, language);
        } catch {
            // The URL is enough to use this language for the current visit.
        }
    }

    document.documentElement.lang = language;

    const normalize = (value) => value.trim().replace(/\s+/g, ' ');
    if (language === 'tr') {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.parentElement.closest('script, style')) continue;

            const translation = turkish.get(normalize(node.nodeValue));
            if (translation) {
                // Preserve spaces around inline icons and links.
                node.nodeValue = node.nodeValue.replace(/\S[\s\S]*\S|\S/, () => translation);
            }
        }

        const translateAttribute = (element, attribute) => {
            const translation = turkish.get(normalize(element.getAttribute(attribute)));
            if (translation) element.setAttribute(attribute, translation);
        };

        document.title = turkish.get(document.title) || document.title;
        document.querySelectorAll('[alt]').forEach((element) => translateAttribute(element, 'alt'));
        document.querySelectorAll('[aria-label]').forEach((element) => translateAttribute(element, 'aria-label'));
        document.querySelectorAll('meta[name="description"]').forEach((element) => translateAttribute(element, 'content'));
    }

    if (language === 'tr' || requestedLanguage === 'en') {
        document.querySelectorAll('a[href]').forEach((link) => {
            const href = link.getAttribute('href');
            const url = new URL(href, window.location.href);
            if (url.origin === pageUrl.origin && /\.html$/i.test(url.pathname) && !href.startsWith('#')) {
                url.searchParams.set('lang', language);
                link.href = url.href;
            }
        });
    }

    const languageNames = { en: 'English', tr: 'Türkçe' };
    const createFlag = (code) => {
        const flag = document.createElement('span');
        flag.className = 'language-flag language-flag-' + code;
        flag.setAttribute('aria-hidden', 'true');
        return flag;
    };

    const item = document.createElement('li');
    item.className = 'nav-item dropdown';

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.id = 'language-switch';
    toggle.className = 'nav-link dropdown-toggle language-toggle';
    toggle.dataset.bsToggle = 'dropdown';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', (language === 'tr' ? 'Dil: ' : 'Language: ') + languageNames[language]);
    toggle.append(createFlag(language));

    const menu = document.createElement('ul');
    menu.className = 'dropdown-menu dropdown-menu-end language-menu';
    menu.setAttribute('aria-labelledby', toggle.id);

    Object.entries(languageNames).forEach(([code, name]) => {
        const entry = document.createElement('li');
        const link = document.createElement('a');
        const url = new URL(pageUrl.href);
        url.searchParams.set('lang', code);

        link.className = 'dropdown-item';
        link.href = url.href;
        link.lang = code;
        link.hreflang = code;
        link.append(createFlag(code), name);
        if (code === language) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'true');
        }
        entry.append(link);
        menu.append(entry);
    });

    item.append(toggle, menu);
    document.querySelector('#navbarNav .navbar-nav').append(item);
})();
