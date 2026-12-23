// Modal functionality
const quoteBtn = document.getElementById("quoteBtn");
const modal = document.getElementById("quoteModal");
const closeBtn = document.querySelector(".close");

quoteBtn.addEventListener("click", () => {
    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent scrolling when modal is open
});


closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

// Skills category toggles
const skillCategories = document.querySelectorAll('.skills-category h4');
skillCategories.forEach(category => {
    category.addEventListener('click', function() {
        this.parentElement.classList.toggle('active');
    });
});

// Skills selection limit (max 3 per category)
function setupSkillLimit(categoryName) {
    const checkboxes = document.querySelectorAll(`input[name="${categoryName}"]`);
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const checkedSkills = document.querySelectorAll(`input[name="${categoryName}"]:checked`);
            if (checkedSkills.length >= 3) {
                checkboxes.forEach(cb => {
                    if (!cb.checked) {
                        cb.parentElement.classList.add('disabled');
                    }
                });
            } else {
                checkboxes.forEach(cb => {
                    cb.parentElement.classList.remove('disabled');
                });
            }
        });
    });
}

// Set up limits for each skill category
setupSkillLimit('coreSkills');
setupSkillLimit('oilGasSkills');
setupSkillLimit('maritimeSkills');
setupSkillLimit('techSkills');
setupSkillLimit('leadershipSkills');

// Location hierarchy (Continent -> Country -> State)
const locationData = {
    'africa': {
        algeria: [
            'Adrar', 'Chlef', 'Laghouat', 'Oum El Bouaghi', 'Batna', 'Béjaïa', 'Biskra', 
            'Béchar', 'Blida', 'Bouira', 'Tamanrasset', 'Tébessa', 'Tlemcen', 'Tiaret', 
            'Tizi Ouzou', 'Algiers', 'Djelfa', 'Jijel', 'Sétif', 'Saïda', 'Skikda', 
            'Sidi Bel Abbès', 'Annaba', 'Guelma', 'Constantine', 'Médéa', 'Mostaganem', 
            'M\'Sila', 'Mascara', 'Ouargla', 'Oran', 'El Bayadh', 'Illizi', 'Bordj Bou Arréridj', 
            'Boumerdès', 'El Tarf', 'Tindouf', 'Tissemsilt', 'El Oued', 'Khenchela', 
            'Souk Ahras', 'Tipaza', 'Mila', 'Aïn Defla', 'Naâma', 'Aïn Témouchent', 
            'Ghardaïa', 'Relizane', 'Timimoun', 'Bordj Badji Mokhtar', 'Ouled Djellal', 
            'Béni Abbès', 'In Salah', 'In Guezzam', 'Touggourt', 'Djanet', 'El Meghaier', 
            'El Menia'],
        angola: [
            'Bengo', 'Benguela', 'Bié', 'Cabinda', 'Cuando Cubango', 'Cuanza Norte', 
            'Cuanza Sul', 'Cunene', 'Huambo', 'Huíla', 'Luanda', 'Lunda Norte', 
            'Lunda Sul', 'Malanje', 'Moxico', 'Namibe', 'Uíge', 'Zaire'
          ],
          benin: [
            'Alibori', 'Atakora', 'Atlantique', 'Borgou', 'Collines', 'Donga', 
            'Kouffo', 'Littoral', 'Mono', 'Ouémé', 'Plateau', 'Zou'],
          botswana: [
            'Central', 'Ghanzi', 'Kgalagadi', 'Kgatleng', 'Kweneng', 'North-East', 
            'North-West', 'South-East', 'Southern', 'Chobe'],
          'burkina faso': [
            'Boucle du Mouhoun', 'Cascades', 'Centre', 'Centre-Est', 'Centre-Nord', 
            'Centre-Ouest', 'Centre-Sud', 'Est', 'Hauts-Bassins', 'Nord', 'Plateau-Central', 
            'Sahel', 'Sud-Ouest'],
          burundi: [
            'Bubanza', 'Bujumbura Mairie', 'Bujumbura Rural', 'Bururi', 'Cankuzo', 
            'Cibitoke', 'Gitega', 'Karuzi', 'Kayanza', 'Kirundo', 'Makamba', 'Muramvya', 
            'Muyinga', 'Mwaro', 'Ngozi', 'Rumonge', 'Rutana', 'Ruyigi'],
          cameroon: [
            'Adamawa', 'Centre', 'East', 'Far North', 'Littoral', 'North', 
            'Northwest', 'South', 'Southwest', 'West'],
          'cape verde': [
            'Boa Vista', 'Brava', 'Maio', 'Mosteiros', 'Paul', 'Porto Novo', 
            'Praia', 'Ribeira Brava', 'Ribeira Grande', 'Ribeira Grande de Santiago', 
            'Sal', 'Santa Catarina', 'Santa Catarina do Fogo', 'Santa Cruz', 
            'São Domingos', 'São Filipe', 'São Lourenço dos Órgãos', 'São Miguel',         
            'São Salvador do Mundo', 'São Vicente', 'Tarrafal', 'Tarrafal de São Nicolau'],
          'central african republi': [
            'Bamingui-Bangoran', 'Bangui', 'Basse-Kotto', 'Haute-Kotto', 'Haut-Mbomou', 
            'Kémo', 'Lobaye', 'Mambéré-Kadéï', 'Mbomou', 'Nana-Grébizi', 'Nana-Mambéré', 
            'Ombella-M\'Poko', 'Ouaka', 'Ouham', 'Ouham-Pendé', 'Sangha-Mbaéré'],
          chad: [
            'Batha', 'Chari-Baguirmi', 'Hadjer-Lamis', 'Wadi Fira', 'Bahr el Gazel', 
            'Borkou', 'Ennedi-Est', 'Ennedi-Ouest', 'Guéra', 'Kanem', 'Lac', 'Logone Occidental', 
            'Logone Oriental', 'Mandoul', 'Mayo-Kebbi Est', 'Mayo-Kebbi Ouest', 'Moyen-Chari', 
            'Ouaddaï', 'Salamat', 'Sila', 'Tandjilé', 'Tibesti', 'N\'Djamena'],
          egypt: [
            'Alexandria', 'Aswan', 'Asyut', 'Beheira', 'Beni Suef', 'Cairo', 
            'Dakahlia', 'Damietta', 'Faiyum', 'Gharbia', 'Giza', 'Ismailia', 
            'Kafr El Sheikh', 'Luxor', 'Matruh', 'Minya', 'Monufia', 'New Valley', 
            'North Sinai', 'Port Said', 'Qalyubia', 'Qena', 'Red Sea', 'Sharqia', 
            'Sohag', 'South Sinai', 'Suez'],
          'equatorial guinea': [
            'Annobón', 'Bioko Norte', 'Bioko Sur', 'Centro Sur', 'Kié-Ntem', 
            'Litoral', 'Wele-Nzas', 'Djibloho'],
          gabon: [
            'Estuaire', 'Haut-Ogooué', 'Moyen-Ogooué', 'Ngounié', 'Nyanga', 
            'Ogooué-Ivindo', 'Ogooué-Lolo', 'Ogooué-Maritime', 'Woleu-Ntem'],
          guinea: [
            'Conakry', 'Nzérékoré', 'Kindia', 'Boké', 'Labé', 'Mamou', 
            'Faranah', 'Kankan'],
          kenya: [
            'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 
            'Garissa', 'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho', 
            'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale', 
            'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit', 
            'Meru', 'Migori', 'Mombasa', 'Murang\'a', 'Nairobi', 'Nakuru', 
            'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu', 
            'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia', 
            'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'],
          liberia: [
            'Bomi', 'Bong', 'Gbarpolu', 'Grand Bassa', 'Grand Cape Mount', 
            'Grand Gedeh', 'Grand Kru', 'Lofa', 'Margibi', 'Maryland', 
            'Montserrado', 'Nimba', 'River Cess', 'River Gee', 'Sinoe'],
          libya: [
            'Al Butnan', 'Al Jabal al Akhdar', 'Al Jabal al Gharbi', 'Al Jafarah', 
            'Al Jufrah', 'Al Kufrah', 'Al Marj', 'Al Marqab', 'Al Wahat', 
            'Az Zawiyah', 'Benghazi', 'Darnah', 'Ghat', 'Misrata', 'Murzuq', 
            'Nalut', 'Sabha', 'Sirte', 'Tripoli', 'Wadi al Hayat', 'Wadi ash Shati'],
          madagascar: [
          'Analamanga', 'Androy', 'Anosy', 'Atsimo-Andrefana', 'Atsimo-Atsinanana', 
          'Atsinanana', 'Betsiboka', 'Boeny', 'Bongolava', 'Diana', 'Haute Matsiatra', 
          'Ihorombe', 'Itasy', 'Melaky', 'Menabe', 'Sava', 'Sofia', 'Vakinankaratra', 
          'Vatovavy-Fitovinany', 'Atsimo-Andrefana', 'Analanjirofo', 'Alaotra-Mangoro', 
          'Amoron\'i Mania'],
          malawi: [
            'Central Region', 'Northern Region', 'Southern Region'],
          morocco: [
          'Tanger-Tétouan-Al Hoceïma', 'Oriental', 'Fès-Meknès', 'Rabat-Salé-Kénitra', 
          'Béni Mellal-Khénifra', 'Casablanca-Settat', 'Marrakech-Safi', 
          'Drâa-Tafilalet', 'Souss-Massa', 'Guelmim-Oued Noun', 'Laâyoune-Sakia El Hamra', 
          'Dakhla-Oued Ed-Dahab'],
          niger: [
            'Agadez', 'Diffa', 'Dosso', 'Maradi', 'Tahoua', 'Tillabéri', 
            'Zinder', 'Niamey (Capital District)'],
          nigeria: [
            'Abia', 'Abuja', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 
            'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 
            'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 
            'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
            ],
          senegal: [
            'Dakar', 'Diourbel', 'Fatick', 'Kaffrine', 'Kaolack', 'Kédougou', 
            'Kolda', 'Louga', 'Matam', 'Saint-Louis', 'Sédhiou', 'Tambacounda', 
            'Thiès', 'Ziguinchor'],
          'sierra leone': [
            'Eastern Province', 'Northern Province', 'Southern Province', 
            'North West Province', 'Western Area'],
          'south africa': [
            'Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 
            'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape'],
          'south sudan': [
            'Central Equatoria', 'Eastern Equatoria', 'Jonglei', 'Lakes', 
            'Northern Bahr el Ghazal', 'Unity', 'Upper Nile', 'Warrap', 
            'Western Bahr el Ghazal', 'Western Equatoria', 'Abyei', 
            'Greater Pibor', 'Ruweng'],
          sudan: [
            'Al Jazirah', 'Al Qadarif', 'Blue Nile', 'Central Darfur', 'East Darfur', 
            'Kassala', 'Khartoum', 'North Darfur', 'North Kordofan', 'Northern', 
            'Red Sea', 'River Nile', 'Sennar', 'South Darfur', 'South Kordofan', 
            'West Darfur', 'West Kordofan', 'White Nile'],
          tanzania: [
            'Arusha', 'Dar es Salaam', 'Dodoma', 'Geita', 'Iringa', 'Kagera', 
            'Katavi', 'Kigoma', 'Kilimanjaro', 'Lindi', 'Manyara', 'Mara', 
            'Mbeya', 'Morogoro', 'Mtwara', 'Mwanza', 'Njombe', 'Pemba North', 
            'Pemba South', 'Pwani', 'Rukwa', 'Ruvuma', 'Shinyanga', 'Simiyu', 
            'Singida', 'Songwe', 'Tabora', 'Tanga', 'Zanzibar North', 
            'Zanzibar South and Central', 'Zanzibar West'],
          togo: [
            'Centrale', 'Kara', 'Maritime', 'Plateaux', 'Savanes'],
          tunisia: [
            'Ariana', 'Béja', 'Ben Arous', 'Bizerte', 'Gabès', 'Gafsa', 
            'Jendouba', 'Kairouan', 'Kasserine', 'Kébili', 'Kef', 'Mahdia', 
            'Manouba', 'Médenine', 'Monastir', 'Nabeul', 'Sfax', 'Sidi Bouzid', 
            'Siliana', 'Sousse', 'Tataouine', 'Tozeur', 'Tunis', 'Zaghouan'],
          uganda: [
            'Central', 'Eastern', 'Northern', 'Western', 'Kampala (City)'],
          zambia: [
            'Central', 'Copperbelt', 'Eastern', 'Luapula', 'Lusaka', 
            'Muchinga', 'Northern', 'North-Western', 'Southern', 'Western'],  
          zimbabwe: [
            'Bulawayo', 'Harare', 'Manicaland', 'Mashonaland Central', 
            'Mashonaland East', 'Mashonaland West', 'Masvingo', 
            'Matabeleland North', 'Matabeleland South', 'Midlands']
    },
    'asia': {
        armenia: [
            'Aragatsotn', 'Ararat', 'Armavir', 'Gegharkunik', 'Kotayk', 
            'Lori', 'Shirak', 'Syunik', 'Tavush', 'Vayots Dzor', 'Yerevan'], 
          bahrain: [
            'Capital', 'Muharraq', 'Northern', 'Southern'],
          bangladesh: [
            'Barishal', 'Chattogram', 'Dhaka', 'Khulna', 'Mymensingh', 
            'Rajshahi', 'Rangpur', 'Sylhet'],
          cambodia: [
            'Banteay Meanchey', 'Battambang', 'Kampong Cham', 'Kampong Chhnang', 
            'Kampong Speu', 'Kampong Thom', 'Kampot', 'Kandal', 'Koh Kong', 
            'Kratié', 'Mondulkiri', 'Oddar Meanchey', 'Pailin', 'Preah Vihear', 
            'Pursat', 'Prey Veng', 'Ratanakiri', 'Siem Reap', 'Stung Treng', 
            'Svay Rieng', 'Takéo', 'Tboung Khmum', 'Phnom Penh (Capital)'],
          china: [
            'Anhui', 'Fujian', 'Gansu', 'Guangdong', 'Guizhou', 'Hainan', 
            'Hebei', 'Heilongjiang', 'Henan', 'Hubei', 'Hunan', 'Jiangsu', 
            'Jiangxi', 'Jilin', 'Liaoning', 'Qinghai', 'Shaanxi', 'Shandong', 
            'Shanxi', 'Sichuan', 'Yunnan', 'Zhejiang', 'Taiwan', 'Guangxi', 
            'Inner Mongolia', 'Ningxia', 'Tibet', 'Xinjiang', 'Beijing', 'Chongqing', 
            'Shanghai', 'Tianjin',  'Hong Kong', 'Macau'],
          cyprus: [
            'Nicosia', 'Limassol', 'Larnaca', 'Famagusta', 'Paphos', 'Kyrenia'],
          georgia: [
            'Guria', 'Imereti', 'Kakheti', 'Kvemo Kartli', 'Mtskheta-Mtianeti', 
            'Racha-Lechkhumi and Kvemo Svaneti', 'Samegrelo-Zemo Svaneti', 
            'Samtskhe-Javakheti', 'Shida Kartli', 'Abkhazia', 'Adjara', 'Tbilisi'],
          indonesia: [
            'Aceh', 'Bali', 'Bangka Belitung', 'Banten', 'Bengkulu', 'Central Java', 
            'Central Kalimantan', 'Central Sulawesi', 'East Java', 'East Kalimantan', 
            'East Nusa Tenggara', 'Gorontalo', 'Jakarta (Special Capital Region)', 
            'Jambi', 'Lampung', 'Maluku', 'North Kalimantan', 'North Maluku', 
            'North Sulawesi', 'North Sumatra', 'Papua', 'Riau', 'Riau Islands', 
            'South Kalimantan', 'South Sulawesi', 'South Sumatra', 'Southeast Sulawesi', 
            'West Java', 'West Kalimantan', 'West Nusa Tenggara', 'West Papua', 
            'West Sulawesi', 'West Sumatra', 'Yogyakarta (Special Region)'],
          india: [
          'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',  
          'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',  
          'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',  
          'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',  
          'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'], 
          iran: [
            'Alborz', 'Ardabil', 'Bushehr', 'Chaharmahal and Bakhtiari', 'East Azerbaijan', 
            'Isfahan', 'Fars', 'Gilan', 'Golestan', 'Hamadan', 'Hormozgan', 'Ilam', 
            'Kerman', 'Kermanshah', 'Khuzestan', 'Kohgiluyeh and Boyer-Ahmad', 
            'Kurdistan', 'Lorestan', 'Markazi', 'Mazandaran', 'North Khorasan', 
            'Qazvin', 'Qom', 'Razavi Khorasan', 'Semnan', 'Sistan and Baluchestan', 
            'South Khorasan', 'Tehran', 'West Azerbaijan', 'Yazd', 'Zanjan'],
          iraq: [
            'Baghdad', 'Saladin', 'Diyala', 'Wasit', 'Maysan', 'Al-Basrah', 
            'Dhi Qar', 'Al-Muthanna', 'Al-Qadisiyyah', 'Babil', 'Karbala', 
            'Anbar', 'Ninawa', 'Dohuk', 'Erbil', 'Sulaymaniyah', 'Al-Anbar', 
            'Halabja'],
          israel: [
            'Northern', 'Haifa', 'Central', 'Tel Aviv', 'Jerusalem', 'Southern'],
          japan: [ 
          'Aichi', 'Akita', 'Aomori', 'Chiba', 'Ehime', 'Fukui', 'Fukuoka', 
          'Fukushima', 'Gifu', 'Gunma', 'Hiroshima', 'Hokkaido', 'Hyogo', 
          'Ibaraki', 'Ishikawa', 'Iwate', 'Kagawa', 'Kagoshima', 'Kanagawa', 
          'Kochi', 'Kumamoto', 'Kyoto', 'Mie', 'Miyagi', 'Miyazaki', 'Nagano', 
          'Nagasaki', 'Nara', 'Niigata', 'Oita', 'Okayama', 'Okinawa', 'Osaka', 
          'Saga', 'Saitama', 'Shiga', 'Shimane', 'Shizuoka', 'Tochigi', 
          'Tokushima', 'Tokyo', 'Tottori', 'Toyama', 'Wakayama', 'Yamagata', 
          'Yamaguchi', 'Yamanashi'],
          jordan: [
            'Ajloun', 'Amman', 'Aqaba', 'Balqa', 'Irbid', 'Jerash', 
            'Karak', 'Ma\'an', 'Madaba', 'Mafraq', 'Tafilah', 'Zarqa'],
          kuwait: [
          'Al Ahmadi', 'Al Farwaniyah', 'Al Jahra', 'Capital', 'Hawalli', 'Mubarak Al-Kabeer'],
          kyrgyzstan: [
            'Batken', 'Chuy', 'Jalal-Abad', 'Naryn', 'Osh', 'Talas', 'Issyk-Kul',
            'Bishkek', 'Osh City'],
            laos: [
            'Attapeu', 'Bokeo', 'Bolikhamsai', 'Champasak', 'Houaphanh', 'Khammouane',
            'Luang Namtha', 'Luang Prabang', 'Oudomxay', 'Phongsaly', 'Saravane',
            'Savannakhet', 'Sekong', 'Vientiane Province', 'Xaignabouli', 
            'Xekong', 'Xieng Khouang', 'Vientiane Capital'],
            lebanon: [
            'Beirut', 'Mount Lebanon', 'North Lebanon', 'Akkar', 'South Lebanon',
            'Nabatieh', 'Bekaa', 'Baalbek-Hermel'],
            malaysia: [
                'Johor', 'Kedah', 'Kelantan', 'Malacca', 'Negeri Sembilan', 'Pahang',
                'Penang', 'Perak', 'Perlis', 'Sabah', 'Sarawak', 'Selangor',
                'Terengganu', 'Kuala Lumpur', 'Labuan', 'Putrajaya'],
            
            maldives: [
                'Seenu (Addu Atoll)', 'Gnaviyani (Fuvahmulah)', 'Gaafu Alif', 'Gaafu Dhaalu',
                'Laamu', 'Thaa', 'Meemu', 'Faafu', 'Dhaalu', 'Vaavu', 'Ari Atoll (Alif Alif & Alif Dhaalu)',
                'Baa', 'Raa', 'Noonu', 'Shaviyani', 'Haa Dhaalu', 'Haa Alif', 'Male City'],
            
            mongolia: [
                'Arkhangai', 'Bayan-Ölgii', 'Bayankhongor', 'Bulgan', 'Darkhan-Uul',
                'Dornod', 'Dornogovi', 'Dundgovi', 'Govi-Altai', 'Govisümber', 'Khentii',
                'Khovd', 'Khövsgöl', 'Orkhon', 'Ömnögovi', 'Övörkhangai', 'Selenge',
                'Sükhbaatar', 'Töv', 'Uvs', 'Zavkhan', 'Ulaanbaatar'],
            
                myanmar: [
                    'Ayeyarwady', 'Bago', 'Chin', 'Kachin', 'Kayah', 'Kayin', 'Magway',
                    'Mandalay', 'Mon', 'Rakhine', 'Sagaing', 'Shan', 'Tanintharyi', 'Yangon',
                    'Naypyidaw'],
                
                nepal: [
                    'Province No. 1', 'Madhesh Province', 'Bagmati Province', 'Gandaki Province',
                    'Lumbini Province', 'Karnali Province', 'Sudurpashchim Province'],
                
                north_korea: [
                    'Chagang', 'North Hamgyong', 'South Hamgyong', 'North Hwanghae', 'South Hwanghae',
                    'Kangwon', 'North Pyongan', 'South Pyongan', 'Ryanggang',
                    'Pyongyang', 'Rason'],
                
                oman: [
                    'Ad Dakhiliyah', 'Al Batinah North', 'Al Batinah South', 'Al Buraimi',
                    'Al Dhahirah', 'Al Wusta', 'Ash Sharqiyah North', 'Ash Sharqiyah South',
                    'Dhofar', 'Musandam', 'Muscat'],
                
                pakistan: [
                    'Balochistan', 'Khyber Pakhtunkhwa', 'Punjab', 'Sindh', 'Gilgit-Baltistan',
                    'Islamabad Capital Territory', 'Azad Jammu and Kashmir'],
                
                palestine: [
                    'Bethlehem', 'Hebron', 'Jenin', 'Jericho', 'Jerusalem', 'Nablus',
                    'Qalqilya', 'Ramallah and Al-Bireh', 'Rafah', 'Salfit', 'Tubas', 'Tulkarm', 'Deir al-Balah',
                    'Gaza', 'Khan Yunis', 'North Gaza'],
                
                philippines: [
                    'Ilocos Region', 'Cagayan Valley', 'Central Luzon', 'CALABARZON', 'MIMAROPA',
                    'Bicol Region', 'Western Visayas', 'Central Visayas', 'Eastern Visayas',
                    'Zamboanga Peninsula', 'Northern Mindanao', 'Davao Region', 'SOCCSKSARGEN',
                    'Caraga', 'Bangsamoro', 'Cordillera Administrative Region', 'National Capital Region'],
                
                qatar: [
                    'Ad Dawhah (Doha)', 'Al Daayen', 'Al Khor', 'Al Rayyan', 'Al Shamal',
                    'Al Wakrah', 'Umm Salal'],
                
                russia: [
                    'Adygea', 'Altai Republic', 'Bashkortostan', 'Buryatia', 'Chechnya', 'Chuvashia',
                    'Crimea', 'Dagestan', 'Ingushetia', 'Kabardino-Balkaria', 'Kalmykia', 'Karachay-Cherkessia',
                    'Karelia', 'Khakassia', 'Komi', 'Mari El', 'Mordovia', 'North Ossetia–Alania',
                    'Sakha (Yakutia)', 'Tatarstan', 'Tuva', 'Udmurtia', 'Altai Krai', 'Khabarovsk Krai',
                    'Krasnodar Krai', 'Krasnoyarsk Krai', 'Perm Krai', 'Primorsky Krai', 'Stavropol Krai',
                    'Zabaykalsky Krai', 'Amur Oblast', 'Arkhangelsk Oblast', 'Astrakhan Oblast', 'Belgorod Oblast',
                    'Bryansk Oblast', 'Chelyabinsk Oblast', 'Irkutsk Oblast', 'Ivanovo Oblast', 'Kaliningrad Oblast',
                    'Kaluga Oblast', 'Kemerovo Oblast', 'Kirov Oblast', 'Kostroma Oblast', 'Kurgan Oblast',
                    'Kursk Oblast', 'Leningrad Oblast', 'Lipetsk Oblast', 'Magadan Oblast', 'Moscow Oblast',
                    'Murmansk Oblast', 'Nizhny Novgorod Oblast', 'Novgorod Oblast', 'Novosibirsk Oblast',
                    'Omsk Oblast', 'Orenburg Oblast', 'Oryol Oblast', 'Penza Oblast', 'Pskov Oblast',
                    'Rostov Oblast', 'Ryazan Oblast', 'Samara Oblast', 'Saratov Oblast', 'Sakhalin Oblast',
                    'Sverdlovsk Oblast', 'Smolensk Oblast', 'Tambov Oblast', 'Tomsk Oblast', 'Tula Oblast',
                    'Tver Oblast', 'Tyumen Oblast', 'Ulyanovsk Oblast', 'Vladimir Oblast', 'Volgograd Oblast',
                    'Vologda Oblast', 'Voronezh Oblast', 'Yaroslavl Oblast', 'Moscow City', 'Saint Petersburg', 'Sevastopol'],
                
                saudi_arabia: [
                    'Riyadh', 'Makkah', 'Madinah', 'Eastern Province', 'Qassim', 'Asir', 'Tabuk',
                    'Hail', 'Northern Borders', 'Jazan', 'Najran', 'Al-Baha', 'Al-Jawf'],
                
                singapore: [
                    'Central Region', 'East Region', 'North Region', 'North-East Region', 'West Region'],
                
                south_korea: [
                    'Seoul', 'Busan', 'Daegu', 'Incheon', 'Gwangju', 'Daejeon', 'Ulsan', 'Sejong',
                    'Gyeonggi', 'Gangwon', 'North Chungcheong', 'South Chungcheong', 'North Jeolla',
                    'South Jeolla', 'North Gyeongsang', 'South Gyeongsang', 'Jeju'],
                
                sri_lanka: [
                    'Central Province', 'Eastern Province', 'North Central Province', 'Northern Province',
                    'North Western Province', 'Sabaragamuwa Province', 'Southern Province', 'Uva Province', 'Western Province'],
                
                syria: [
                    'Aleppo', 'Raqqa', 'As-Suwayda', 'Damascus', 'Daraa', 'Deir ez-Zor', 'Hama',
                    'Al-Hasakah', 'Homs', 'Idlib', 'Latakia', 'Quneitra', 'Rif Dimashq', 'Tartus'],
                
                taiwan: [
                    'Taipei', 'New Taipei', 'Taichung', 'Tainan', 'Kaohsiung', 'Keelung', 'Hsinchu',
                    'Chiayi', 'Taoyuan', 'Hsinchu County', 'Miaoli County', 'Changhua County', 'Nantou County',
                    'Yunlin County', 'Chiayi County', 'Pingtung County', 'Yilan County', 'Hualien County', 'Taitung County', 'Penghu County', 'Kinmen County', 'Lienchiang County'],
                
                tajikistan: [
                    'Sughd Region', 'Districts of Republican Subordination', 'Khatlon Region', 'Gorno-Badakhshan Autonomous Region'],
                
                thailand: [
                    'Bangkok', 'Amnat Charoen', 'Ang Thong', 'Bueng Kan', 'Buri Ram', 'Chachoengsao', 'Chai Nat',
                    'Chaiyaphum', 'Chanthaburi', 'Chiang Mai', 'Chiang Rai', 'Chonburi', 'Chumphon',
                    'Kalasin', 'Kamphaeng Phet', 'Kanchanaburi', 'Khon Kaen', 'Krabi', 'Lampang', 'Lamphun',
                    'Loei', 'Lopburi', 'Mae Hong Son', 'Maha Sarakham', 'Mukdahan', 'Nakhon Nayok',
                    'Nakhon Pathom', 'Nakhon Phanom', 'Nakhon Ratchasima', 'Nakhon Sawan', 'Nakhon Si Thammarat',
                    'Nan', 'Narathiwat', 'Nong Bua Lamphu', 'Nong Khai', 'Nonthaburi', 'Pathum Thani',
                    'Pattani', 'Phang Nga', 'Phatthalung', 'Phayao', 'Phetchabun', 'Phetchaburi', 'Phichit',
                    'Phitsanulok', 'Phra Nakhon Si Ayutthaya', 'Phrae', 'Phuket', 'Prachinburi', 'Prachuap Khiri Khan',
                    'Ranong', 'Ratchaburi', 'Rayong', 'Roi Et', 'Sa Kaeo', 'Sakon Nakhon', 'Samut Prakan',
                    'Samut Sakhon', 'Samut Songkhram', 'Saraburi', 'Satun', 'Sing Buri', 'Sisaket', 'Songkhla',
                    'Sukhothai', 'Suphan Buri', 'Surat Thani', 'Surin', 'Tak', 'Trang', 'Trat', 'Ubon Ratchathani',
                    'Udon Thani', 'Uthai Thani', 'Uttaradit', 'Yala', 'Yasothon'],
                
                timor_leste: [
                    'Aileu', 'Ainaro', 'Baucau', 'Bobonaro', 'Cova Lima', 'Dili', 'Ermera', 'Lautem',
                    'Liquiçá', 'Manatuto', 'Manufahi', 'Viqueque', 'Oecusse'],
                
                turkey: [
                    'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Amasya', 'Ankara', 'Antalya', 'Artvin', 'Aydın',
                    'Balıkesir', 'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı',
                    'Çorum', 'Denizli', 'Diyarbakır', 'Düzce', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir',
                    'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkâri', 'Hatay', 'Iğdır', 'Isparta', 'İstanbul', 'İzmir',
                    'Kahramanmaraş', 'Karabük', 'Karaman', 'Kars', 'Kastamonu', 'Kayseri', 'Kırıkkale', 'Kırklareli',
                    'Kırşehir', 'Kilis', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Mardin', 'Mersin',
                    'Muğla', 'Muş', 'Nevşehir', 'Niğde', 'Ordu', 'Osmaniye', 'Rize', 'Sakarya', 'Samsun',
                    'Şanlıurfa', 'Siirt', 'Sinop', 'Sivas', 'Şırnak', 'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli',
                    'Uşak', 'Van', 'Yalova', 'Yozgat', 'Zonguldak'],
                
                turkmenistan: [
                    'Ahal', 'Balkan', 'Dashoguz', 'Lebap', 'Mary', 'Ashgabat'],
                
                united_arab_emirates: [
                    'Abu Dhabi', 'Ajman', 'Dubai', 'Fujairah', 'Ras Al Khaimah', 'Sharjah', 'Umm Al Quwain'],
                
                uzbekistan: [
                    'Andijan', 'Bukhara', 'Fergana', 'Jizzakh', 'Karakalpakstan', 'Kashkadarya', 'Khorezm',
                    'Namangan', 'Navoiy', 'Samarkand', 'Sirdaryo', 'Surxondaryo', 'Tashkent Region', 'Tashkent City'],
                
                vietnam: [
                    'An Giang', 'Bà Rịa–Vũng Tàu', 'Bạc Liêu', 'Bắc Giang', 'Bắc Kạn', 'Bắc Ninh', 'Bến Tre',
                    'Bình Dương', 'Bình Định', 'Bình Phước', 'Bình Thuận', 'Cà Mau', 'Cần Thơ', 'Cao Bằng',
                    'Đà Nẵng', 'Đắk Lắk', 'Đắk Nông', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Giang',
                    'Hà Nam', 'Hà Nội', 'Hà Tĩnh', 'Hải Dương', 'Hải Phòng', 'Hậu Giang', 'Hòa Bình', 'Hưng Yên',
                    'Khánh Hòa', 'Kiên Giang', 'Kon Tum', 'Lai Châu', 'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Long An',
                    'Nam Định', 'Nghệ An', 'Ninh Bình', 'Ninh Thuận', 'Phú Thọ', 'Phú Yên', 'Quảng Bình', 'Quảng Nam',
                    'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sóc Trăng', 'Sơn La', 'Tây Ninh', 'Thái Bình',
                    'Thái Nguyên', 'Thanh Hóa', 'Thừa Thiên Huế', 'Tiền Giang', 'TP. Hồ Chí Minh', 'Trà Vinh',
                    'Tuyên Quang', 'Vĩnh Long', 'Vĩnh Phúc', 'Yên Bái'],
                
                yemen: [
                    'Abyan', 'Ad Dali', 'Al Bayda', 'Al Hudaydah', 'Al Jawf', 'Al Mahrah', 'Al Mahwit',
                    'Amanat Al Asimah', 'Amran', 'Dhamar', 'Hadhramaut', 'Hajjah', 'Ibb', 'Lahij',
                    'Marib', 'Raymah', 'Saada', 'Sanaa', 'Shabwah', 'Socotra', 'Taiz']
                


    },
    'europe': {
        albania: [
            'Berat', 'Dibër', 'Durrës', 'Elbasan', 'Fier', 'Gjirokastër', 'Korçë', 'Kukës', 'Lezhë', 'Shkodër', 'Tirana', 'Vlorë'],
        
        andorra: [
            'Andorra la Vella', 'Canillo', 'Encamp', 'Escaldes-Engordany', 'La Massana', 'Ordino', 'Sant Julià de Lòria'],
        
        armenia: [
            'Aragatsotn', 'Ararat', 'Armavir', 'Gegharkunik', 'Kotayk', 'Lori', 'Shirak', 'Syunik', 'Tavush', 'Vayots Dzor', 'Yerevan'],
        
        austria: [
            'Burgenland', 'Carinthia', 'Lower Austria', 'Upper Austria', 'Salzburg', 'Styria', 'Tyrol', 'Vorarlberg', 'Vienna'],
        
        azerbaijan: [
            'Absheron', 'Agdam', 'Agdash', 'Aghjabadi', 'Agstafa', 'Agsu', 'Astara', 'Baku', 'Balakan', 'Barda', 'Beylagan', 'Bilasuvar',
            'Dashkasan', 'Fizuli', 'Gadabay', 'Ganja', 'Goranboy', 'Goychay', 'Guba', 'Gubadly', 'Gusar', 'Hajigabul', 'Imishli', 'Ismayilli',
            'Jabrayil', 'Jalilabad', 'Kalbajar', 'Kangarli', 'Khachmaz', 'Khizi', 'Kurdamir', 'Lachin', 'Lankaran', 'Lerik', 'Masally',
            'Mingachevir', 'Naftalan', 'Nakhchivan', 'Neftchala', 'Oghuz', 'Ordubad', 'Qabala', 'Qakh', 'Qazakh', 'Quba', 'Qubadli', 'Qusar',
            'Saatly', 'Sabirabad', 'Sadarak', 'Salyan', 'Shabran', 'Shaki', 'Shamakhi', 'Shamkir', 'Sharur', 'Sheki', 'Siazan', 'Sumqayit',
            'Tartar', 'Tovuz', 'Ujar', 'Yardymli', 'Yevlakh', 'Zangilan', 'Zaqatala', 'Zardab'],
        
        belarus: [
            'Brest', 'Gomel', 'Grodno', 'Minsk', 'Mogilev', 'Vitebsk'],
        
        belgium: [
            'Antwerp', 'East Flanders', 'Flemish Brabant', 'Hainaut', 'Liège', 'Limburg', 'Luxembourg', 'Namur', 'Walloon Brabant', 'West Flanders', 'Brussels Capital Region'],
        
        bosnia_and_herzegovina: [
            'Federation of Bosnia and Herzegovina', 'Republika Srpska', 'Brčko District'],
        
        bulgaria: [
            'Blagoevgrad', 'Burgas', 'Dobrich', 'Gabrovo', 'Haskovo', 'Kardzhali', 'Kyustendil', 'Lovech', 'Montana', 'Pazardzhik', 'Pernik',
            'Pleven', 'Plovdiv', 'Razgrad', 'Ruse', 'Shumen', 'Silistra', 'Sliven', 'Smolyan', 'Sofia', 'Sofia Province', 'Stara Zagora',
            'Targovishte', 'Varna', 'Veliko Tarnovo', 'Vidin', 'Vratsa', 'Yambol'],
        
        croatia: [
            'Bjelovar-Bilogora', 'Brod-Posavina', 'Dubrovnik-Neretva', 'Istria', 'Karlovac', 'Koprivnica-Križevci', 'Krapina-Zagorje', 'Lika-Senj',
            'Međimurje', 'Osijek-Baranja', 'Požega-Slavonia', 'Primorje-Gorski Kotar', 'Šibenik-Knin', 'Sisak-Moslavina', 'Split-Dalmatia',
            'Varaždin', 'Virovitica-Podravina', 'Vukovar-Srijem', 'Zadar', 'Zagreb', 'Zagreb County'],
        
        cyprus: [
            'Famagusta', 'Kyrenia', 'Larnaca', 'Limassol', 'Nicosia', 'Paphos'],
        
        'czech_republic': [
            'Central Bohemian', 'South Bohemian', 'Pilsen', 'Karlovy Vary', 'Ústí nad Labem', 'Liberec', 'Hradec Králové', 'Pardubice', 'Vysočina',
            'South Moravian', 'Olomouc', 'Zlín', 'Moravian-Silesian', 'Prague'],
        
        denmark: [
            'Capital Region', 'Central Denmark Region', 'North Denmark Region', 'Region Zealand', 'Region of Southern Denmark'],
        
        estonia: [
            'Harju', 'Hiiu', 'Ida-Viru', 'Jõgeva', 'Järva', 'Lääne', 'Lääne-Viru', 'Põlva', 'Pärnu', 'Rapla', 'Saare', 'Tartu', 'Valga', 'Viljandi', 'Võru'],
        
        finland: [
            'Åland', 'Central Finland', 'Central Ostrobothnia', 'Kainuu', 'Kanta-Häme', 'Kymenlaakso', 'Lapland', 'North Karelia', 'North Ostrobothnia',
            'North Savo', 'Ostrobothnia', 'Päijänne Tavastia', 'Pirkanmaa', 'Satakunta', 'South Karelia', 'South Ostrobothnia', 'South Savo', 'Uusimaa', 'Varsinais-Suomi'],
        
        france: [
            'Auvergne-Rhône-Alpes', 'Bourgogne-Franche-Comté', 'Brittany', 'Centre-Val de Loire', 'Corsica', 'Grand Est', 'Hauts-de-France',
            'Île-de-France', 'Normandy', 'Nouvelle-Aquitaine', 'Occitanie', 'Pays de la Loire', 'Provence-Alpes-Côte d’Azur'],
        
        georgia: [
            'Adjara', 'Guria', 'Imereti', 'Kakheti', 'Kvemo Kartli', 'Mtskheta-Mtianeti', 'Racha-Lechkhumi and Kvemo Svaneti', 'Samegrelo-Zemo Svaneti', 'Samtskhe-Javakheti', 'Shida Kartli', 'Tbilisi'],
        
        germany: [
            'Baden-Württemberg', 'Bavaria', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hesse', 'Lower Saxony', 'Mecklenburg-Vorpommern', 'North Rhine-Westphalia', 'Rhineland-Palatinate', 'Saarland', 'Saxony', 'Saxony-Anhalt', 'Schleswig-Holstein', 'Thuringia'],
        
        greece: [
            'Attica', 'Central Greece', 'Central Macedonia', 'Crete', 'East Macedonia and Thrace', 'Epirus', 'Ionian Islands', 'North Aegean', 'Peloponnese', 'South Aegean', 'Thessaly', 'Western Greece', 'Western Macedonia'],
        
        hungary: [
            'Bács-Kiskun', 'Baranya', 'Békés', 'Borsod-Abaúj-Zemplén', 'Csongrád-Csanád', 'Fejér', 'Győr-Moson-Sopron', 'Hajdú-Bihar', 'Heves', 'Jász-Nagykun-Szolnok', 'Komárom-Esztergom', 'Nógrád', 'Pest', 'Somogy', 'Szabolcs-Szatmár-Bereg', 'Tolna', 'Vas', 'Veszprém', 'Zala', 'Budapest'],
        
        iceland: [
            'Capital Region', 'Northeast', 'Northwest', 'South', 'Southern Peninsula', 'West', 'Westfjords', 'East'],
        ireland: [
            'Carlow', 'Cavan', 'Clare', 'Cork', 'Donegal', 'Dublin', 'Galway', 'Kerry', 
            'Kildare', 'Kilkenny', 'Laois', 'Leitrim', 'Limerick', 'Longford', 'Louth', 
            'Mayo', 'Meath', 'Monaghan', 'Offaly', 'Roscommon', 'Sligo', 'Tipperary', 
            'Waterford', 'Westmeath', 'Wexford', 'Wicklow'],

        italy: [
            'Abruzzo', 'Basilicata', 'Calabria', 'Campania', 'Emilia-Romagna', 'Friuli Venezia Giulia', 'Lazio', 'Liguria', 'Lombardy', 
            'Marche', 'Molise', 'Piedmont', 'Puglia', 'Sardinia', 'Sicily', 'Trentino-Alto Adige/Südtirol', 'Tuscany', 'Umbria', 'Aosta Valley', 
            'Veneto'
        ],

        kazakhstan: [
            'Akmola', 'Aktobe', 'Almaty', 'Atyrau', 'East Kazakhstan', 'Karaganda', 'Kostanay', 'Kyzylorda', 'Mangystau', 'North Kazakhstan', 
            'Pavlodar', 'South Kazakhstan', 'West Kazakhstan', 'Zhambyl'
        ],

        kosovo: [
            'District of Mitrovica', 'District of Peć', 'District of Pristina', 'District of Gjakova', 'District of Gjilan'
        ],

        latvia: [
            'Aizkraukle', 'Alūksne', 'Bauska', 'Cēsis', 'Daugavpils', 'Jelgava', 'Jurmala', 'Jurmala City', 'Krāslava', 'Kuldīga', 'Liepāja', 
            'Limbazi', 'Ludza', 'Madona', 'Ogre', 'Jurmala District', 'Preili', 'Riga', 'Rēzekne', 'Saldus', 'Talsi', 'Ventspils'
        ],

        liechtenstein: [
            'Balzers', 'Eschen', 'Gamprin', 'Mauren', 'Schaan', 'Schellenberg', 'Vaduz', 'Balzers', 'Eschen'
        ],

        lithuania: [
            'Alytus', 'Kaunas', 'Klaipeda', 'Marijampolė', 'Panevėžys', 'Šiauliai', 'Tauragė', 'Telšiai', 'Utena', 'Vilnius'
        ],

        luxembourg: [
            'Diekirch', 'Grevenmacher', 'Luxembourg'
        ],

        malta: [
            'Gozo and Comino', 'Malta'
        ],

        moldova: [
            'Anenii Noi', 'Bălți', 'Briceni', 'Cahul', 'Cantemir', 'Călărași', 'Căușeni', 'Chișinău', 'Drochia', 'Dubăsari', 'Edineț', 'Fălești', 
            'Florești', 'Găgăuzia', 'Glodeni', 'Hîncești', 'Ialoveni', 'Leova', 'Nisporeni', 'Ocnita', 'Orhei', 'Rezina', 'Rîșcani', 'Singerei', 
            'Soroca', 'Strășeni', 'Sîngerei', 'Taraclia', 'Telenești', 'Ungheni'
        ],

        monaco: [
            'Monaco'
        ],

        montenegro: [
            'Andrijevica', 'Berane', 'Bijelo Polje', 'Budva', 'Danilovgrad', 'Herceg Novi', 'Nikšić', 'Plav', 'Pljevlja', 'Podgorica', 'Rožaje', 
            'Tivat', 'Ulcinj'
        ],

        netherlands: [
            'Drenthe', 'Flevoland', 'Friesland', 'Gelderland', 'Groningen', 'Limburg', 'North Brabant', 'North Holland', 'Overijssel', 'South Holland', 
            'Utrecht', 'Zeeland'
        ],

        north_macedonia: [
            'Berovo', 'Bitola', 'Brvenica', 'Čair', 'Čučer-Sandevo', 'Debar', 'Demir Hisar', 'Delčevo', 'Gostivar', 'Kavadarci', 'Kičevo', 'Kumanovo', 
            'Makedonska Kamenica', 'Mavrovo and Rostuša', 'Negotino', 'Novo Selo', 'Ohrid', 'Plasnica', 'Prilep', 'Resen', 'Skopje', 'Struga', 'Sveti Nikole', 
            'Veles'
        ]        
    },
    'north-america': {
        antigua_and_barbuda: [
            'Saint George', 'Saint John', 'Saint Mary', 'Saint Paul', 'Saint Peter', 'Saint Philip', 'Barbuda'
        ],
        
        bahamas: [
            'Acklins', 'Andros', 'Bimini', 'Cat Island', 'Crooked Island', 'Exuma', 'Grand Bahama', 'Inagua', 'Long Island', 'Mayaguana', 'New Providence', 
            'Ragged Island', 'San Salvador'
        ],
        
        barbados: [
            'Christ Church', 'Saint Andrew', 'Saint George', 'Saint James', 'Saint John', 'Saint Joseph', 'Saint Lucy', 'Saint Michael', 'Saint Peter', 'Saint Thomas'
        ],
        
        belize: [
            'Belize', 'Cayo', 'Corozal', 'Orange Walk', 'Stann Creek', 'Toledo'
        ],
        
        canada: [
            'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador', 'Nova Scotia', 'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan'
        ],
        
        costa_rica: [
            'Alajuela', 'Cartago', 'Guanacaste', 'Heredia', 'Limón', 'Puntarenas', 'San José'
        ],
        
        cuba: [
            'Artemisa', 'Camagüey', 'Ciego de Ávila', 'Cienfuegos', 'Granma', 'Guantánamo', 'Habana', 'Holguín', 'Isla de la Juventud', 'Las Tunas', 
            'Matanzas', 'Mayabeque', 'Pinar del Río', 'Sancti Spíritus', 'Santiago de Cuba', 'Villa Clara'
        ],
        
        dominica: [
            'Saint Andrew', 'Saint David', 'Saint George', 'Saint John', 'Saint Joseph', 'Saint Luke', 'Saint Mark', 'Saint Patrick'
        ],
        
        dominican_republic: [
            'Azua', 'Baoruco', 'Barahona', 'Dajabón', 'Distrito Nacional', 'Duarte', 'El Seibo', 'Espaillat', 'Hato Mayor', 'Hermanas Mirabal', 
            'Independencia', 'La Altagracia', 'La Romana', 'La Vega', 'Maria Trinidad Sanchez', 'Monseñor Nouel', 'Monte Cristi', 'Monte Plata', 'Pedernales', 
            'Peravia', 'Puerto Plata', 'Samana', 'San Cristobal', 'San Juan', 'San Pedro de Macoris', 'Santiago', 'Santiago Rodriguez', 'Valverde'
        ],
        
        el_salvador: [
            'Ahuachapan', 'Cabañas', 'Chalatenango', 'Cuscatlán', 'La Libertad', 'La Paz', 'La Unión', 'Morazán', 'San Miguel', 'San Salvador', 
            'Santa Ana', 'San Vicente', 'Sonsonate', 'Usulután'
        ],
        
        grenada: [
            'Saint Andrew', 'Saint David', 'Saint George', 'Saint John', 'Saint Mark', 'Saint Patrick'
        ],
        
        guatemala: [
            'Alta Verapaz', 'Baja Verapaz', 'Chimaltenango', 'Chiquimula', 'Escuintla', 'Guatemala', 'Huehuetenango', 'Izabal', 'Jalapa', 'Jutiapa', 
            'Petén', 'Quetzaltenango', 'Quiché', 'Retalhuleu', 'Sacatepéquez', 'San Marcos', 'Santa Rosa', 'Sololá', 'Suchitepéquez', 'Totonicapán', 
            'Zacapa'
        ],
        
        haiti: [
            'Artibonite', 'Centre', 'Grand’Anse', 'Nippes', 'Nord', 'Nord-Est', 'Nord-Ouest', 'Ouest', 'Sud', 'Sud-Est'
        ],
        
        honduras: [
            'Atlantida', 'Choluteca', 'Colón', 'Comayagua', 'Copán', 'Cortés', 'El Paraíso', 'Francisco Morazán', 'Intibucá', 'Islas de la Bahía', 
            'La Paz', 'Lempira', 'Ocotepeque', 'Olancho', 'Santa Bárbara', 'Gracias a Dios', 'Yoro'
        ],
        
        jamaica: [
            'Clarendon', 'Hanover', 'Kingston', 'Manchester', 'Portland', 'Saint Andrew', 'Saint Ann', 'Saint Catherine', 'Saint Elizabeth', 'Saint James', 
            'Saint Mary', 'Saint Thomas', 'Trelawny', 'Westmoreland'
        ],
        
        mexico: [
            'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua', 'Coahuila', 'Colima', 'Durango', 'Guanajuato', 
            'Guerrero', 'Hidalgo', 'Jalisco', 'Mexico City', 'Mexico State', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo Leon', 'Oaxaca', 'Puebla', 'Querétaro', 
            'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatan', 'Zacatecas'
        ],
        
        nicaragua: [
            'Boaco', 'Carazo', 'Chinandega', 'Chontales', 'Estelí', 'Granada', 'Jinotega', 'León', 'Madriz', 'Managua', 'Masaya', 'Matagalpa', 'Nueva Segovia', 
            'Rivas'
        ],
        
        panama: [
            'Bocas del Toro', 'Chiriquí', 'Coclé', 'Colón', 'Darién', 'Herrera', 'Los Santos', 'Panama', 'Panama Oeste', 'Veraguas'
        ],
        
        saint_kitts_and_nevis: [
            'Saint Kitts', 'Nevis'
        ],
        
        saint_lucia: [
            'Castries', 'Choiseul', 'Dennery', 'Gros Islet', 'Laborie', 'Miku', 'Soufrière', 'Vieux Fort', 'Anse la Raye', 'Canaries'
        ],
        
        saint_vincent_and_the_grenadines: [
            'Saint Andrew', 'Saint David', 'Saint George', 'Saint Patrick', 'Grenadines'
        ],
        
        trinidad_and_tobago: [
            'Port of Spain', 'San Fernando', 'Chaguanas', 'Arima', 'Point Fortin', 'Siparia', 'Tunapuna-Piarco', 'Diego Martin', 'Princes Town', 'Victoria', 
            'Caroni', 'Mayaro-Rio Claro'
        ],
        
        united_states: [
            'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 
            'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 
            'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 
            'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 
            'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
        ]
        
    },
    
    'south-america': {
        argentina: [
            'Buenos Aires', 'Catamarca', 'Chaco', 'Chubut', 'CABA', 'Córdoba', 'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy', 'La Pampa', 'La Rioja', 
            'Mendoza', 'Misiones', 'Neuquén', 'Río Negro', 'Salta', 'San Juan', 'San Luis', 'Santa Cruz', 'Santa Fe', 'Santiago del Estero', 'Tierra del Fuego', 
            'Tucumán'
        ],
        
        bolivia: [
            'Chuquisaca', 'Cochabamba', 'Colchani', 'La Paz', 'Oruro', 'Pando', 'Potosí', 'Santa Cruz', 'Tarija'
        ],
        
        brazil: [
            'Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Espírito Santo', 'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul', 'Minas Gerais', 
            'Pará', 'Paraíba', 'Paraná', 'Pernambuco', 'Piauí', 'Rio de Janeiro', 'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia', 'Roraima', 'São Paulo', 
            'Sergipe', 'Tocantins'
        ],
        
        chile: [
            'Arica and Parinacota', 'Antofagasta', 'Atacama', 'Aysén', 'Biobío', 'Coquimbo', 'Los Lagos', 'Los Ríos', 'Magallanes', 'Maule', 'O’Higgins', 
            'Santiago Metropolitan', 'Tarapacá', 'Valparaíso'
        ],
        
        colombia: [
            'Amazonas', 'Antioquia', 'Arauca', 'Atlántico', 'Bogotá', 'Bolívar', 'Boyacá', 'Caldas', 'Caquetá', 'Casanare', 'Cauca', 'Cesar', 'Chocó', 'Córdoba', 
            'Cundinamarca', 'Guaviare', 'Guainía', 'Guainía', 'Huila', 'La Guajira', 'Magdalena', 'Meta', 'Nariño', 'Norte de Santander', 'Putumayo', 'Quindío', 
            'Risaralda', 'San Andrés and Providencia', 'Santander', 'Sucre', 'Tolima', 'Valle del Cauca', 'Vaupés', 'Vichada'
        ],
        
        ecuador: [
            'Azuay', 'Bolívar', 'Cañar', 'Carchi', 'Chimborazo', 'Cotopaxi', 'El Oro', 'Esmeraldas', 'Galápagos', 'Guayas', 'Imbabura', 'Loja', 'Los Ríos', 
            'Manabí', 'Morona Santiago', 'Napo', 'Orellana', 'Pichincha', 'Santa Elena', 'Santo Domingo de los Tsáchilas', 'Sucumbíos', 'Tungurahua', 'Zamora-Chinchipe'
        ],
        
        guyana: [
            'Barima-Waini', 'Cuyuni-Mazaruni', 'Demerara-Mahaica', 'East Berbice-Corentyne', 'Essequibo Islands-West Demerara', 'Mahaica-Berbice', 'Pomeroon-Supenaam', 
            'Upper Demerara-Berbice', 'Upper Takutu-Upper Essequibo'
        ],
        
        paraguay: [
            'Alto Paraguay', 'Alto Paraná', 'Amambay', 'Boquerón', 'Caaguazú', 'Caazapá', 'Canindeyú', 'Central', 'Concepción', 'Cordillera', 'Guairá', 
            'Itapúa', 'Misiones', 'Ñeembucú', 'Paraguarí', 'Presidente Hayes', 'San Pedro'
        ],
        
        peru: [
            'Amazonas', 'Ancash', 'Apurímac', 'Arequipa', 'Ayacucho', 'Cajamarca', 'Callao', 'Cusco', 'Huancavelica', 'Huánuco', 'Ica', 'Junín', 'La Libertad', 
            'Lambayeque', 'Lima', 'Loreto', 'Madre de Dios', 'Moquegua', 'Pasco', 'Piura', 'Puno', 'San Martín', 'Tacna', 'Tumbes', 'Ucayali'
        ],
        
        suriname: [
            'Brokopondo', 'Commewijne', 'Coronie', 'Den Hague', 'Para', 'Paramaribo', 'Saramacca', 'Marowijne', 'Sipaliwini'
        ],
        
        uruguay: [
            'Artigas', 'Canelones', 'Cerro Largo', 'Colonia', 'Durazno', 'Flores', 'Florida', 'Lavalleja', 'Maldonado', 'Montevideo', 'Paysandú', 'Río Negro', 
            'Rivera', 'Rocha', 'Salto', 'San José', 'Soriano', 'Tacuarembó', 'Treinta y Tres'
        ],
        
        venezuela: [
            'Amazonas', 'Anzoátegui', 'Apure', 'Aragua', 'Barinas', 'Bolívar', 'Carabobo', 'Cojedes', 'Delta Amacuro', 'Distrito Capital', 'Falcón', 'Guárico', 
            'Lara', 'Mérida', 'Miranda', 'Monagas', 'Nueva Esparta', 'Portuguesa', 'Sucre', 'Táchira', 'Trujillo',]
        
    },
    'australia': {
        'Australia': ['Australian Capital Territory', 'New South Wales', 'Northern Territory', 'Queensland', 'South Australia', 'Tasmania', 'Victoria', 'Western Australia'],
        'New Zealand': ['Auckland', 'Wellington']
    }
};

const continentSelect = document.getElementById('locationContinent');
const countrySelect = document.getElementById('locationCountry');
const stateSelect = document.getElementById('locationState');

continentSelect.addEventListener('change', function() {
    countrySelect.innerHTML = '<option value="">Select Country</option>';
    stateSelect.innerHTML = '<option value="">Select State/Region</option>';
    stateSelect.disabled = true;
    
    if (this.value) {
        countrySelect.disabled = false;
        const countries = locationData[this.value];
        
        for (const country in countries) {
            const option = document.createElement('option');
            option.value = country.toLowerCase().replace(' ', '-');
            option.textContent = country;
            countrySelect.appendChild(option);
        }
    } else {
        countrySelect.disabled = true;
    }
});

countrySelect.addEventListener('change', function() {
    stateSelect.innerHTML = '<option value="">Select State/Region</option>';
    
    if (this.value) {
        stateSelect.disabled = false;
        const continent = continentSelect.value;
        const country = this.options[this.selectedIndex].textContent;
        const states = locationData[continent][country];
        
        states.forEach(state => {
            const option = document.createElement('option');
            option.value = state.toLowerCase().replace(' ', '-');
            option.textContent = state;
            stateSelect.appendChild(option);
        });
    } else {
        stateSelect.disabled = true;
    }
});



    // Modified form submission without skill validation
    document.getElementById('quoteForm').addEventListener('submit', function(e) {
        e.preventDefault();
    
               
    
    // Validate at least one service is selected
    const anyServicesSelected = document.querySelectorAll('input[name="services"]:checked').length > 0;
    if (!anyServicesSelected) {
        alert('Please select at least one service');
        return;
    }
    
    // Form is valid - in a real app, you would send this data to your server
    alert('Thank you for your request! We will contact you shortly.');
    modal.style.display = 'none';
    document.body.style.overflow = "auto";
});



        // Pricing configuration
        const pricing = {
            jobType: {
                'hybrid': 10000,
                'remote': 5000,
                'onsite': 20000
            },
            experience: {
                '0-2': 5000,
                '3-5': 10000,
                '6-10': 15000,
                '10+': 20000
            },
            skills: {
                'core': 20000,
                'oilgas': 20000,
                'maritime': 20000,
                'tech': 20000,
                'leadership': 20000
            },
            location: {
                'africa': 100000,
                'asia': 300000,
                'europe': 500000,
                'north-america': 500000,
                'south-america': 500000,
                'australia': 500000
            },
            timeframe: {
                '1week': 45000,
                '2weeks': 40000,
                '3weeks': 30000,
                '4weeks': 20000
            },
            services: {
                'interview-only': 10000,
                'interview-exam': 10000,
                'multiple-options': 10000,
                'full-service': 30000
            }
        };
        
        // Calculate total price
        function calculateTotal() {
            let total = 0;
            const breakdown = [];
        
            // Job Type
            const jobType = document.getElementById('jobType').value;
            if (jobType && pricing.jobType[jobType]) {
                total += pricing.jobType[jobType];
                breakdown.push({
                    name: `Job Type (${document.getElementById('jobType').selectedOptions[0].text})`,
                    price: pricing.jobType[jobType]
                });
            }
        
            // Experience Level
            const experience = document.getElementById('experienceLevel').value;
            if (experience && pricing.experience[experience]) {
                total += pricing.experience[experience];
                breakdown.push({
                    name: `Experience (${document.getElementById('experienceLevel').selectedOptions[0].text})`,
                    price: pricing.experience[experience]
                });
            }
        
            // Skills (optional selection)
            document.querySelectorAll('.skills-category').forEach(category => {
                const checked = category.querySelectorAll('input[type="checkbox"]:checked');
                if (checked.length > 0) {
                    const categoryName = category.querySelector('h4').textContent;
                    let priceKey = '';
                    
                    if (categoryName.includes('Core Supply Chain')) priceKey = 'core';
                    else if (categoryName.includes('Oil & Gas')) priceKey = 'oilgas';
                    else if (categoryName.includes('Maritime')) priceKey = 'maritime';
                    else if (categoryName.includes('Technology')) priceKey = 'tech';
                    else if (categoryName.includes('Leadership')) priceKey = 'leadership';
                    
                    if (priceKey && pricing.skills[priceKey]) {
                        total += pricing.skills[priceKey];
                        breakdown.push({
                            name: categoryName,
                            price: pricing.skills[priceKey]
                        });
                    }
                }
            });
        
            // Location
            const location = document.getElementById('locationContinent').value;
            if (location && pricing.location[location]) {
                total += pricing.location[location];
                breakdown.push({
                    name: `Location (${document.getElementById('locationContinent').selectedOptions[0].text})`,
                    price: pricing.location[location]
                });
            }
        
            // Timeframe
            const timeframe = document.getElementById('timeframe').value;
            if (timeframe && pricing.timeframe[timeframe]) {
                total += pricing.timeframe[timeframe];
                breakdown.push({
                    name: `Timeframe (${document.getElementById('timeframe').selectedOptions[0].text})`,
                    price: pricing.timeframe[timeframe]
                });
            }
        
            // Services
            document.querySelectorAll('input[name="services"]:checked').forEach(service => {
                if (pricing.services[service.value]) {
                    total += pricing.services[service.value];
                    breakdown.push({
                        name: service.nextElementSibling.textContent,
                        price: pricing.services[service.value]
                    });
                }
            });
        
            // Update price display
            const priceBreakdown = document.getElementById('priceBreakdown');
            priceBreakdown.innerHTML = '';
            
            breakdown.forEach(item => {
                const div = document.createElement('div');
                div.className = 'price-item';
                div.innerHTML = `
                    <span>${item.name}</span>
                    <span>₦${item.price.toLocaleString()}</span>
                `;
                priceBreakdown.appendChild(div);
            });
        
            document.getElementById('totalAmount').textContent = `₦${total.toLocaleString()}`;
            return total;
        }
        
        // Add event listeners for all price-affecting elements
        document.querySelectorAll('#jobType, #experienceLevel, #locationContinent, #timeframe, input[name="services"], .skills-category input[type="checkbox"]').forEach(el => {
            el.addEventListener('change', calculateTotal);
        });
        
        // Initialize price display
        document.addEventListener('DOMContentLoaded', function() {
            // Create price summary section
            const priceSummary = document.createElement('div');
            priceSummary.className = 'price-summary';
            priceSummary.innerHTML = `
                <h3>Price Summary</h3>
                <div id="priceBreakdown"></div>
                <div class="price-total">
                    <span>Total Amount:</span>
                    <span id="totalAmount">₦0</span>
                </div>
            `;
            
            // Insert before submit button
            const form = document.getElementById('quoteForm');
            const submitBtn = form.querySelector('button[type="submit"]');
            form.insertBefore(priceSummary, submitBtn);
            
            // Add some CSS for the price display
            const style = document.createElement('style');
            style.textContent = `
                .price-summary {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 8px;
                    margin: 30px 0;
                    border: 1px solid #eee;
                }
                .price-summary h3 {
                    margin-top: 0;
                    color: #2c3e50;
                }
                .price-item {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 8px;
                }
                .price-total {
                    font-weight: bold;
                    font-size: 1.2rem;
                    border-top: 2px solid #e67e22;
                    padding-top: 10px;
                    margin-top: 10px;
                    display: flex;
                    justify-content: space-between;
                }
            `;
            document.head.appendChild(style);
        
            // Modified form submission with working Paystack integration
            document.getElementById('quoteForm').addEventListener('submit', async function(e) {
                e.preventDefault();

                // Validate at least one skill is selected
                const anySkillsSelected = document.querySelectorAll('.skills-category input[type="checkbox"]:checked').length > 0;
                if (!anySkillsSelected) {
                    alert('Please select at least one skill from any category');
                    return;
                }
                
                // Validate at least one service is selected
                const anyServicesSelected = document.querySelectorAll('input[name="services"]:checked').length > 0;
                if (!anyServicesSelected) {
                    alert('Please select at least one service');
                    return;
                }
                
                // Calculate total amount
                const totalAmount = calculateTotal();
                
                // 1. First collect ALL form data
                const formData = {
                    companyName: document.getElementById('companyName').value,
                    companyAddress: document.getElementById('companyAddress').value,
                    companyEmail: document.getElementById('companyEmail').value,
                    contactName: document.getElementById('contactName').value,
                    phoneNumber: document.getElementById('phoneNumber').value,
                    companyDescription: document.getElementById('companyDescription').value,
                    jobType: document.getElementById('jobType').value,
                    genderPreference: document.getElementById('genderPreference').value,
                    experienceLevel: document.getElementById('experienceLevel').value,
                    coreSkills: Array.from(document.querySelectorAll('input[name="coreSkills"]:checked')).map(el => el.value),
                    oilGasSkills: Array.from(document.querySelectorAll('input[name="oilGasSkills"]:checked')).map(el => el.value),
                    maritimeSkills: Array.from(document.querySelectorAll('input[name="maritimeSkills"]:checked')).map(el => el.value),
                    techSkills: Array.from(document.querySelectorAll('input[name="techSkills"]:checked')).map(el => el.value),
                    leadershipSkills: Array.from(document.querySelectorAll('input[name="leadershipSkills"]:checked')).map(el => el.value),
                    locationContinent: document.getElementById('locationContinent').value,
                    locationCountry: document.getElementById('locationCountry').value,
                    locationState: document.getElementById('locationState').value,
                    timeframe: document.getElementById('timeframe').value,
                    services: Array.from(document.querySelectorAll('input[name="services"]:checked')).map(el => el.value),
                    additionalNotes: document.getElementById('additionalNotes').value,
                    totalAmount: calculateTotal(),
                    paymentStatus: 'pending'
                };
                            
                try {
                    // 2. First save all data to server
                    const saveResponse = await fetch('http://localhost/new/save_quote.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(formData)
                    });
                    
                    const saveResult = await saveResponse.json();
                    
                    if (!saveResult.success) {
                        throw new Error(saveResult.message || 'Failed to save quote');
                    }
                    
                    // 3. Only proceed to payment if save was successful
                    const paymentRef = 'QUOTE_' + Math.floor(Math.random() * 1000000000 + 1);
                    
                    const handler = PaystackPop.setup({
                        key: 'pk_test_a04e18890eceb7e5708ee83889ef3bc6f9576c76',
                        email: formData.companyEmail,
                        amount: formData.totalAmount * 100,
                        currency: 'NGN',
                        ref: paymentRef,
                        metadata: {
                            custom_fields: [
                                {
                                    display_name: "Company Name",
                                    variable_name: "company_name",
                                    value: formData.companyName
                                },
                                {
                                    display_name: "Quote ID",
                                    variable_name: "quote_id",
                                    value: saveResult.quoteId || paymentRef
                                }
                            ]
                        },
                        callback: function(response) {
                            // 4. Update payment status on success
                            updatePaymentStatus(saveResult.quoteId || paymentRef, 'paid', response.reference);
                            alert('Payment successful! Your quote is being processed.');
                        },
                        onClose: function() {
                            updatePaymentStatus(saveResult.quoteId || paymentRef, 'failed');
                            alert('Payment window closed - your quote is saved but not paid');
                        }
                    });
                    
                    handler.openIframe();
                    
                } catch (error) {
                    console.error('Error:', error);
                    alert('Error processing your request: ' + error.message);
                }
            });
        });

        // Function to update payment status
            async function updatePaymentStatus(quoteId, status, reference = '') {
                try {
                    await fetch('http://localhost/new/update_payment.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            quoteId: quoteId,
                            status: status,
                            reference: reference
                        })
                    });
                } catch (error) {
                    console.error('Failed to update payment status:', error);
                }
            }





// Handle plan payments with email collection
document.querySelectorAll('.pay-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const plan = this.getAttribute('data-plan');
        const amount = parseInt(this.getAttribute('data-amount'));
        const emailField = document.getElementById(`${plan}-email`);
        const emailContainer = emailField.parentElement;

        // Toggle email field visibility
        if (emailContainer.style.display === 'none') {
            emailContainer.style.display = 'block';
            this.textContent = 'Confirm Payment';
            return;
        }

        // Validate email when submitting
        if (!emailField.checkValidity()) {
            alert('Please enter a valid email address');
            emailField.focus();
            return;
        }

        const email = emailField.value;
        const paymentRef = 'PLAN_' + plan.toUpperCase() + '_' + Math.floor(Math.random() * 1000000000 + 1);

        // 1. First save the plan registration to database
        fetch('http://localhost/new/save_plan_registration.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                plan: plan,
                amount: amount,
                email: email,
                payment_status: 'pending',
                payment_reference: paymentRef
            })
        })
        .then(response => response.json())
        .then(saveResult => {
            if (!saveResult.success) {
                throw new Error(saveResult.message || 'Failed to save registration');
            }

// 2. Proceed with Paystack payment
            const handler = PaystackPop.setup({
                key: 'pk_test_a04e18890eceb7e5708ee83889ef3bc6f9576c76',
                email: email,
                amount: amount * 100,
                currency: 'NGN',
                ref: paymentRef,
                metadata: {
                    custom_fields: [
                        {
                            display_name: "Plan Type",
                            variable_name: "plan_type",
                            value: plan
                        },
                        {
                            display_name: "Plan Email",
                            variable_name: "plan_email",
                            value: email
                        }
                    ]
                },
                callback: function(response) {
                    // 3. Update payment status on success
                    updatePlanPayment(paymentRef, 'paid', response.reference);
                    alert('Payment successful! Welcome to the ' + plan + ' plan.');
                    // Reset the form
                    emailField.value = '';
                    emailContainer.style.display = 'none';
                    btn.textContent = (plan === 'basic') ? 'Get Started' : 'Buy Now';
                },
                onClose: function() {
                    updatePlanPayment(paymentRef, 'failed');
                    alert('Payment window closed - you can try again later');
                }
            });
            
            handler.openIframe();
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error processing your request: ' + error.message);
        });
    });
});

// Function to update plan payment status
function updatePlanPayment(reference, status, paymentRef = '') {
    fetch('http://localhost/new/update_plan_payment.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            reference: reference,
            status: status,
            payment_reference: paymentRef
        })
    })
    .catch(error => {
        console.error('Failed to update payment status:', error);
    });
}



// Simple functionality to show plan details when "Learn more" is clicked
document.querySelectorAll('.learn-more').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const allDetails = document.querySelectorAll('[id$="-details"]');
        
        // Hide all details first
        allDetails.forEach(detail => {
            detail.style.display = 'none';
        });
        
        // Show the selected one
        document.getElementById(targetId).style.display = 'block';
        
        // Scroll to the details
        document.getElementById(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
