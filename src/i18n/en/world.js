// 同期世界的英文摘要：区域顺序与中文数据一致，按序号合并
export const EN_WORLD = {
  'pre-qin': {
    era: '1046 – 221 BC',
    headline: 'City-states by the Mediterranean, ascetics by the Ganges',
    summary:
      'While the Zhou king held the world together with ritual and music, the Mediterranean was rebuilding after the Bronze Age collapse: Greeks turned politics into argument in the square, Persia bound three continents into one empire, and on the Ganges the Buddha and Mahāvīra proposed ways out of the world altogether.',
    regions: [
      { name: 'Greece and the Aegean', entity: 'Greek city-states', bullets: ['The polis: citizenship, hoplites and public debate', 'Athens, Sparta and the Persian Wars'] },
      { name: 'Mesopotamia and Iran', entity: 'Assyria → Persia', bullets: ['Assyrian deportations and the first library', 'Cyrus and Darius build an imperial administration'] },
      { name: 'Egypt', entity: 'Late Period', bullets: ['Native dynasties, then Persian and Greek rule'] },
      { name: 'India', entity: 'Mahajanapadas → Mauryas', bullets: ['Sixteen states along the Ganges', 'The Buddha and the śramaṇa movements'] },
      { name: 'The steppe', entity: 'Scythians and early nomads', bullets: ['Horse archery and the mounted elite'] },
      { name: 'Mesoamerica', entity: 'Olmec', bullets: ['Colossal heads and the first ceremonial centres'] },
    ],
    compare: [
      ['771 BC', 'Western Zhou moves east; the Spring and Autumn period begins', 'First Olympic Games; Greek colonisation expands'],
      ['551 BC', 'Confucius is born', 'Cyrus founds the Persian empire'],
      ['509 BC', 'The Zuo Commentary records interstate politics', 'The Roman republic is founded'],
      ['334 BC', 'Shang Yang’s reforms strengthen Qin', 'Alexander invades Asia'],
      ['221 BC', 'Qin unifies China', 'Rome dominates the western Mediterranean'],
    ],
  },

  qin: {
    era: '221 – 206 BC',
    headline: 'A fifteen-year empire, and a Mediterranean power taking shape',
    summary:
      'Qin unified script, measures and provinces in fifteen years; across the Mediterranean, Rome had just become master of Italy, and Alexander’s Hellenistic kingdoms were still fighting one another over his inheritance.',
    regions: [
      { name: 'Rome', entity: 'The Roman Republic', bullets: ['Italy conquered; the Punic Wars begin', 'Senate, legions and provincial command'] },
      { name: 'The Hellenistic east', entity: 'Seleucids and Ptolemies', bullets: ['Greek cities from the Nile to the Oxus', 'Alexandria as a centre of learning'] },
      { name: 'India', entity: 'Maurya empire', bullets: ['Chandragupta unifies the Ganges plain'] },
      { name: 'The steppe', entity: 'Xiongnu and Yuezhi', bullets: ['The first nomadic confederation on the northern frontier'] },
      { name: 'Western Asia', entity: 'Seleucids and Parthians', bullets: ['Parthia begins its rise from Iran'] },
    ],
    compare: [
      ['221 BC', 'Qin unifies the script and the empire', 'Rome completes the conquest of Italy'],
      ['213 BC', 'The book burning', 'The Acropolis of Pergamon is built'],
      ['209 BC', 'Chen Sheng revolts', 'The Parthians take the Iranian plateau'],
      ['206 BC', 'Qin falls; the Han begin', 'Rome defeats Carthage in the Second Punic War'],
    ],
  },

  han: {
    era: '202 BC – AD 220',
    headline: 'Two ends of the Silk Road: Chang’an and Rome',
    summary:
      'Han opened the Hexi corridor and set up the Protectorate of the Western Regions; silk reached the Mediterranean through Parthian hands. Rome moved from republic to empire and turned the Mediterranean into an inland sea. Each knew the other existed, mainly through the goods in between.',
    regions: [
      { name: 'Rome', entity: 'Republic → Empire', bullets: ['Augustus and the Pax Romana', 'Concrete, aqueducts and a legal profession'] },
      { name: 'Parthia', entity: 'The Arsacid empire', bullets: ['The middleman of the silk trade', 'Cavalry that stopped Crassus'] },
      { name: 'Kushan', entity: 'The Kushan empire', bullets: ['Gandhara art, Buddhism and the road to China'] },
      { name: 'India', entity: 'Shunga and Satavahana', bullets: ['Regional kingdoms after the Mauryas'] },
      { name: 'Korea', entity: 'Goguryeo, Baekje, Silla', bullets: ['Three kingdoms, Chinese script and Buddhism'] },
      { name: 'Japan', entity: 'Yayoi period', bullets: ['Wet-rice farming and bronze mirrors from the mainland'] },
      { name: 'Mesoamerica', entity: 'Preclassic Maya', bullets: ['Cities and calendars before the classic period'] },
    ],
    compare: [
      ['138 BC', 'Zhang Qian sets out for the Western Regions', 'Rome takes Spain and Greece'],
      ['60 BC', 'The Protectorate of the Western Regions is founded', 'Caesar, Pompey and Crassus form the triumvirate'],
      ['1st c.', 'Silk reaches Rome through Parthia', 'The Roman empire at its height'],
      ['AD 105', 'Cai Lun improves papermaking', 'Trajan’s empire reaches the Gulf'],
      ['AD 166', 'A Roman embassy reaches the Han court', 'The Antonine plague sweeps the empire'],
    ],
  },

  sanguo: {
    era: '220 – 280',
    headline: 'Three kingdoms in China, a crumbling Rome',
    summary:
      'During the sixty years of the Three Kingdoms, Rome went through its third-century crisis — more than twenty emperors in fifty years — while Sasanian Persia rose and the Guptas were about to open India’s classical age.',
    regions: [
      { name: 'Rome', entity: 'Third-century crisis', bullets: ['Barracks emperors and debased silver', 'The empire nearly splits into three'] },
      { name: 'Sasanian Persia', entity: 'The Sasanian empire', bullets: ['A centralised state with a state church'] },
      { name: 'India', entity: 'Gupta rise', bullets: ['Magadha unifies the Ganges again'] },
      { name: 'Central Asia', entity: 'Late Kushans', bullets: ['Trade routes fragment with the empires'] },
      { name: 'Japan', entity: 'Kofun period', bullets: ['Keyhole tombs and clan confederations'] },
      { name: 'Korea', entity: 'Three Kingdoms', bullets: ['Goguryeo, Baekje and Silla compete'] },
    ],
    compare: [
      ['220', 'Cao Pi ends the Han', 'The Sasanians take the Roman east'],
      ['234', 'Zhuge Liang dies at Wuzhang Plains', 'The Alemanni break the Rhine frontier'],
      ['260', 'Shu Han falls', 'Valerian captured by Shapur I'],
      ['280', 'Jin conquers Wu', 'Diocletian restores the empire'],
    ],
  },

  sui: {
    era: '581 – 618',
    headline: 'China reunified after four centuries; the Mediterranean reshuffled',
    summary:
      'Sui rebuilt central government and cut the Grand Canal; in the Mediterranean, Byzantium and Sasanian Persia fought their last great war and exhausted each other, opening the way for the Arab conquests.',
    regions: [
      { name: 'Byzantium', entity: 'The Byzantine empire', bullets: ['Justinian’s codification and reconquests', 'Plague and a Persian war to the end'] },
      { name: 'Sasanian Persia', entity: 'Khusrow II', bullets: ['The last great Persian offensive'] },
      { name: 'The Turks', entity: 'The Turkic khaganate', bullets: ['A steppe empire from Manchuria to the Black Sea'] },
      { name: 'The Franks', entity: 'Merovingians', bullets: ['A kingdom divided among heirs'] },
      { name: 'Japan', entity: 'Asuka period', bullets: ['Buddhism and the first embassies to China'] },
      { name: 'India', entity: 'Before Harṣa', bullets: ['Regional kingdoms after the Guptas'] },
    ],
    compare: [
      ['589', 'Sui conquers Chen and reunifies China', 'The Byzantines take back Italy'],
      ['605', 'The Grand Canal is begun', 'The last Roman–Persian war starts'],
      ['607', 'The first Japanese embassy to Sui', 'The Sasanians reach the Bosporus'],
      ['618', 'Sui falls; the Tang begin', 'Heraclius destroys the Persian empire'],
    ],
  },

  tang: {
    era: '618 – 907',
    headline: 'Cosmopolitan Chang’an and the Abbasid golden age',
    summary:
      'Sogdian merchants, Japanese monks and Persian nobles lived in Tang Chang’an. At the same time the Arab empire rose from Arabia; the Battle of Talas in 751 carried papermaking westward, and Baghdad’s House of Wisdom translated Greek science into Arabic.',
    regions: [
      { name: 'The Arab world', entity: 'Umayyad → Abbasid', bullets: ['Damascus, then Baghdad', 'Translation, paper and long-distance trade'] },
      { name: 'Byzantium', entity: 'The Byzantine empire', bullets: ['Iconoclasm and the loss of Syria and Egypt'] },
      { name: 'The Franks', entity: 'Carolingians', bullets: ['Charlemagne crowned emperor in 800'] },
      { name: 'Central Asia', entity: 'Sogdians and Turks', bullets: ['The merchant cities of the Silk Road'] },
      { name: 'Japan', entity: 'Nara and Heian', bullets: ['A Chinese-style capital and the first vernacular literature'] },
      { name: 'India', entity: 'Pala dynasty', bullets: ['Buddhist monasteries in Bengal'] },
      { name: 'Mesoamerica', entity: 'Classic Maya', bullets: ['City-states, glyphs and astronomy'] },
    ],
    compare: [
      ['627', 'Taizong begins the Zhenguan era', 'Heraclius defeats Persia'],
      ['651', 'The Western Regions are administered from Anxi', 'The last Sasanian shah is killed'],
      ['751', 'Talas: Tang expansion halted', 'Papermaking reaches Samarkand'],
      ['755', 'The An Lushan rebellion begins', 'The Abbasid revolution consolidates'],
      ['800', 'Tang salt monopoly reformed', 'Charlemagne crowned emperor'],
    ],
  },

  song: {
    era: '960 – 1279',
    headline: 'A commercial east, a crusading west',
    summary:
      'Song paper money, maritime trade offices and kilns wove a sea-borne trading network. Europe was lifting its head from the manor: crusades, universities and Magna Carta laid the ground for the commercial society that would later outgrow Asia.',
    regions: [
      { name: 'Western Europe', entity: 'Holy Roman Empire, France, England', bullets: ['Crusades, communes and the common law', 'Universities and Gothic cathedrals'] },
      { name: 'Byzantium', entity: 'The Komnenian dynasty', bullets: ['Recovery, then the blow of 1204'] },
      { name: 'The Islamic world', entity: 'Seljuks and Ayyubids', bullets: ['Nizamiyya colleges and Saladin'] },
      { name: 'India', entity: 'Delhi Sultanate', bullets: ['Turkish dynasties in the north'] },
      { name: 'Japan', entity: 'Heian → Kamakura', bullets: ['Court culture, then warrior government'] },
      { name: 'Southeast Asia', entity: 'Angkor', bullets: ['The largest pre-industrial city in the world'] },
      { name: 'Mesoamerica', entity: 'Postclassic Maya', bullets: ['Chichén Itzá and long-distance trade'] },
    ],
    compare: [
      ['960', 'Song founded at Kaifeng', 'Otto I is crowned Holy Roman Emperor'],
      ['1023', 'The first government paper money', 'The first universities in Italy'],
      ['1127', 'The Jingkang incident; the court moves south', 'The first crusade states are consolidated'],
      ['1206', 'Song maritime trade offices expand', 'Genghis Khan is proclaimed'],
      ['1279', 'The Song fall at Yamen', 'The Mongol empire reaches its height'],
    ],
  },

  yuan: {
    era: '1271 – 1368',
    headline: 'Mongol Eurasia, and a Europe of the Black Death',
    summary:
      'Yuan post stations linked the continent, which is how Marco Polo could travel to the east. Europe meanwhile lost a third of its people to plague; the labour shortage that followed dissolved the manor economy that had organised it.',
    regions: [
      { name: 'Golden Horde', entity: 'The Mongol khanates', bullets: ['Tribute and trade across the steppe'] },
      { name: 'Ilkhanate', entity: 'The Ilkhanate', bullets: ['Persian administration under Mongol rule'] },
      { name: 'Western Europe', entity: 'Hundred Years’ War', bullets: ['Plague, wage labour and peasant revolt'] },
      { name: 'The Ottomans', entity: 'The Ottoman principality', bullets: ['A frontier state in Anatolia'] },
      { name: 'The Mamluks', entity: 'The Mamluk sultanate', bullets: ['Ain Jalut and the spice route'] },
      { name: 'India', entity: 'Delhi Sultanate', bullets: ['Tughluq experiments and southern campaigns'] },
      { name: 'West Africa', entity: 'Mali empire', bullets: ['Gold, salt and the pilgrimage of Mansa Musa'] },
      { name: 'Mesoamerica', entity: 'The Aztecs', bullets: ['Tenochtitlan founded in 1325'] },
    ],
    compare: [
      ['1275', 'Marco Polo reaches Shangdu', 'The Ilkhanate consolidates in Iran'],
      ['1347', 'Plague reaches the Black Sea ports', 'The Black Death enters Europe'],
      ['1351', 'The Red Turban rebellion begins', 'The Statute of Labourers fixes wages'],
      ['1368', 'The Yuan fall; the Ming begin', 'The Golden Horde begins to fragment'],
    ],
  },

  ming: {
    era: '1368 – 1644',
    headline: 'Zheng He’s fleets and Europe’s ocean crossing',
    summary:
      'When Ming treasure fleets sailed the Indian Ocean, Europe was still at the end of the Middle Ages. A century later Columbus and da Gama joined the Atlantic to the Indian Ocean, and the centre of world trade began to move west.',
    regions: [
      { name: 'Western Europe', entity: 'Renaissance and discoveries', bullets: ['Printing, firearms and Atlantic voyages', 'Silver from America reaches Asia'] },
      { name: 'The Ottomans', entity: 'The Ottoman empire', bullets: ['Constantinople taken in 1453', 'A Mediterranean and Red Sea power'] },
      { name: 'Persia', entity: 'Safavid dynasty', bullets: ['Shi’ism as a state religion'] },
      { name: 'India', entity: 'Mughal empire', bullets: ['Akbar’s composite court'] },
      { name: 'Japan', entity: 'Sengoku', bullets: ['Firearms and unification'] },
      { name: 'The Americas', entity: 'Aztecs and Incas', bullets: ['Empires destroyed within a generation'] },
      { name: 'West Africa', entity: 'Songhai empire', bullets: ['Timbuktu as a centre of learning'] },
    ],
    compare: [
      ['1405', 'Zheng He’s first voyage', 'The battle of Ankara cripples the Ottomans'],
      ['1453', 'The Ming wall system is rebuilt', 'Constantinople falls to Mehmed II'],
      ['1492', 'The sea ban is reaffirmed', 'Columbus crosses the Atlantic'],
      ['1521', 'The Ming court debates maritime policy', 'Cortés takes Tenochtitlan'],
      ['1588', 'Wanli’s fiscal reforms', 'The Spanish Armada is defeated'],
    ],
  },

  qing: {
    era: '1644 – 1912',
    headline: 'The High Qing and the roar of industrialisation',
    summary:
      'Qing pushed the frontier to its greatest extent and doubled the population. In the same century Britain raised productivity by an order of magnitude with steam and factories, and colonial expansion pulled every continent into one market.',
    regions: [
      { name: 'Western Europe', entity: 'Enlightenment and revolution', bullets: ['Science, public opinion and the rights of man', 'Napoleon and the continental system'] },
      { name: 'Britain', entity: 'Industrial Revolution', bullets: ['Steam, cotton and railways', 'Free trade and the gold standard'] },
      { name: 'Russia', entity: 'The Romanov empire', bullets: ['Expansion to the Pacific', 'Reform from above, always incomplete'] },
      { name: 'The Ottomans', entity: 'The Ottoman empire', bullets: ['Tanzimat reform and the eastern question'] },
      { name: 'India', entity: 'Mughal → British', bullets: ['Company rule after 1757'] },
      { name: 'Japan', entity: 'Edo → Meiji', bullets: ['Closure, then forced opening'] },
      { name: 'The United States', entity: 'The United States', bullets: ['Independence, expansion, civil war'] },
      { name: 'Latin America', entity: 'Wars of independence', bullets: ['Creole republics from Mexico to Argentina'] },
    ],
    compare: [
      ['1662', 'Kangxi takes the throne', 'The Royal Society is founded'],
      ['1689', 'Nerchinsk: the border with Russia fixed by treaty', 'The English Bill of Rights'],
      ['1793', 'The Macartney embassy is received', 'Revolutionary France at war with Europe'],
      ['1840', 'The First Opium War begins', 'The railway age begins in Britain'],
      ['1894', 'The Sino-Japanese War', 'The scramble for Africa is formalised'],
      ['1911', 'The 1911 revolution ends the dynasty', 'Revolution in Mexico; an arms race in Europe'],
    ],
  },
};
