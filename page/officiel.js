// Tables des jeux officiels (générations 1 à 9) : données de fait reprises de PKHeX (https://github.com/kwsch/PKHeX)
// g1 : numéro interne Gen 1 -> numéro national ; g3 : numéro interne Gen 3 -> national ;
// objets3 : objet Gen 3 -> numéro moderne (null : objet qui ne passe pas) ; c1, c2en, c2fr, c3 : alphabets des jeux ;
// lieux2 / lieux3 / lieuxCxd : noms français des lieux de rencontre (Cristal / RSE-RFVF / Colosseum-XD) ;
// c4 : alphabet de la 4e génération ; lieux4 à lieux9a : lieux des générations 4 à 9 ; g9 : écarts numéro interne Gen 9 -> national (à partir de 917), par tranche de numéros.
const TABLES_OFFICIELLES = {
  // noms des lieux de rencontre (index = numéro du lieu dans le Pokémon)
  lieux2: ["(Aucun)","Bourg Geon","Route 29","Ville Griotte","Route 30","Route 31","Mauville","Tour Chétiflor","Route 32","Ruines d'Alpha","Caves Jumelles","Route 33","Ecorcia","Puits Ramoloss","Bois aux Chênes","Route 34","Doublonville","Tour Radio","Route 35","Parc Naturel","Route 36","Route 37","Rosalia","Tour Ferraille","Tour Cendrée","Route 38","Route 39","Oliville","Phare","Tour de Combat","Route 40","Tourb'Iles","Route 41","Irisia","Route 42","Mont Creuset","Acajou","Route 43","Lac Colère","Route 44","Route de Glace","Ebènelle","Antre du Dragon","Route 45","Antre Noire","Route 46","Grotte Argentée","Bourg Palette","Route 1","Jadielle","Route 2","Argenta","Route 3","Mont Sélénite","Route 4","Azuria","Route 24","Route 25","Route 5","Souterrain","Route 6","Carmin sur Mer","Cave Taupiqueur","Route 7","Route 8","Route 9","Grotte","Route 10","Centrale","Lavanville","Tour Radio Lavan.","Céladopole","Safrania","Route 11","Route 12","Route 13","Route 14","Route 15","Route 16","Route 17","Route 18","Parmanie","Route 19","Route 20","Iles Ecume","Cramois'Ile","Route 21","Route 22","Route Victoire","Route 23","Plateau Indigo","Route 26","Route 27","Chutes Tohjo","Route 28","Bateau Express","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","(Je ne sais pas)","(Evénement)"],
  lieux3: ["Bourg-en-Vol","Rosyères","Village Myokara","Vermilava","Autéquia","Vergazon","Pacifiville","Clémenti-Ville","Poivressel","Lavandia","Mérouville","Cimetronelle","Nénucrique","Algatia","Atalanopolis","Éternara","Route 101","Route 102","Route 103","Route 104","Chenal 105","Chenal 106","Chenal 107","Chenal 108","Chenal 109","Route 110","Route 111","Route 112","Route 113","Route 114","Route 115","Route 116","Route 117","Route 118","Route 119","Route 120","Route 121","Chenal 122","Route 123","Chenal 124","Chenal 125","Chenal 126","Chenal 127","Chenal 128","Chenal 129","Chenal 130","Chenal 131","Chenal 132","Chenal 133","Chenal 134","Fond marin (Chenal 124)","Fond marin (Chenal 126)","Fond marin (Chenal 127)","Fond marin (Chenal 128)","Fond marin (Atalanopolis)","Grotte Granite","Mont Chimnée","Parc Safari (RSE)","Tour de Combat (RS) / Zone de Combat (E)","Bois Clémenti","Tunnel Mérazon","Épave","New Lavandia","Site Météore","Site Météore (inutilisé)","Mont Mémoria","Planque","Grotte Tréfonds","Caverne Fondmer","Fond marin (Caverne Fondmer)","Route Victoire (RSE)","Île Mirage","Grotte Origine","Île du Sud","Chemin Ardent","Chemin Ardent (inutilisé)","Sentier Sinuroc","Sentier Sinuroc (inutilisé)","Sanctuaire","Fond marin (Chenal 134)","Grotte Zénith","Grotte Island","Ruines Désert","Tombeau Antique","Camionnette","Pilier Céleste","Base Secrète","Ferry","Bourg Palette","Jadielle","Argenta","Azuria","Lavanville","Carmin sur Mer","Céladopole","Parmanie","Cramois'Île","Plateau Indigo","Safrania","Route 4 (Centre Pokémon)","Route 10 (Centre Pokémon)","Route 1","Route 2","Route 3","Route 4","Route 5","Route 6","Route 7","Route 8","Route 9","Route 10","Route 11","Route 12","Route 13","Route 14","Route 15","Route 16","Route 17","Route 18","Chenal 19","Chenal 20","Chenal 21","Route 22","Route 23","Route 24","Route 25","Forêt de Jade","Mont Sélénite","L'Océane","Souterrain (Routes 5-6)","Souterrain (Routes 7-8)","Cave Taupiqueur","Route Victoire (Kanto)","Repaire Rocket","Sylphe SARL","Manoir Pokémon","Parc Safari (Kanto)","Ligue Pokémon","Grotte","Îles Écume","Tour Pokémon","Caverne Azurée","Centrale","Île 1","Île 2","Île 3","Île 4","Île 5","Île 7","Île 6","Route Tison","Plage Trésor","Cap Falaise","Pont du Lien","Port Île 3","Île Sevii 6","Île Sevii 7","Île Sevii 8","Île Sevii 9","Camp de Vacances","Labyrinthe d'O","Pré de l'Île 5","Mémorial","Île du Lointain","Chemin Vert","Agualcanal","Vallée Ruine","Tour Dresseurs (extérieur)","Entrée Canyon","Canyon Sesor","Ruines Tanoby","Île Sevii 22","Île Sevii 23","Île Sevii 24","Roc Nombri (RFVF)","Mont Braise","Bois Baies","Grotte de Glace","Entrepôt","Tour Dresseurs","Trou Percé","Grotte Perdue","Forbuissons","Grotte Métamo (RFVF)","Chambres Tanoby","Chemin Île 3","Clé Tanoby","Île Aurore (RFVF)","Chambre Anémune","Chambre Deulipe","Chambre Prois","Chambre Jonquatr","Chambre Hibicinq","Chambre Irix","Chambre Poinsept","Source Braise","Cent. Commercial (RFVF)","Planque Aqua","Planque Magma","Tour Mirage","Île Aurore (E)","Île Lointaine","Grotte Atelier","Grotte Marine","Fond marin (Grotte Marine)","Grotte Terra","Fond marin (Chenal 105)","Fond marin (Chenal 125)","Fond marin (Chenal 129)","Voie du Désert","Grotte Métamo (E)","Roc Nombri (E)","Mont Dresseurs","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","(Œuf reçu en cadeau)","(Échange in-game)","(Évenèment spécial)"],
  lieuxCxd: ["","Station Service (C) / Labo Ombre (XD)","Station Service (C)","Phénacit (C)","Phénacit (C)","Maison du Maire (C)","Maison du Maire (C)","Phénacit (C) / Labo Ombre (XD)","Phénacit (C) / Labo Ombre (XD)","Phénacit (C) / Labo Ombre (XD)","Phénacit (C) / Labo Ombre (XD)","CFP (C) / Labo Ombre (XD)","CFP (C) / Mont Bataille (XD)","Colisee Phénacit (C) / Mont Bataille (XD)","Colisee Phénacit (C) / Mont Bataille (XD)","Pyrite (C) / Mont Bataille (XD)","Pyrite (C) / Mont Bataille (XD)","Pyrite (C) / Mont Bataille (XD)","Pyrite (C) / Mont Bataille (XD)","Pyrite (C) / Mont Bataille (XD)","Pyrite (C) / Mont Bataille (XD)","Pyrite (C) / Mont Bataille (XD)","Pyrite (C)","Pyrite (C) / Mont Bataille (XD)","Pyrite (C) / Mont Bataille (XD)","Immeuble de Pyrite (C) / Mont Bataille (XD)","Immeuble de Pyrite (C) / Mont Bataille (XD)","Immeuble de Pyrite (C) / Mont Bataille (XD)","Immeuble de Pyrite (C) / Mont Bataille (XD)","Cavernes de Pyrite (C) / Mont Bataille (XD)","Repaire Bouledisco (C) / Mont Bataille (XD)","Cavernes de Pyrite (C) / Mont Bataille (XD)","Cavernes de Pyrite (C) / Mont Bataille (XD)","Cavernes de Pyrite (C) / Mont Bataille (XD)","Cavernes de Pyrite (C) / Mont Bataille (XD)","Colosseum Pyrite (C) / Libra (XD)","Samaragd (C) / Libra (XD)","Caverne Relique (C) / Libra (XD)","Caverne Relique (C) / Libra (XD)","Samaragd (C) / Libra (XD)","Samaragd (C) / Libra (XD)","Samaragd (C) / Libra (XD)","Samaragd (C) / Libra (XD)","Samaragd (C) / Libra (XD)","Samaragd (C) / Libra (XD)","Samaragd (C) / Tour Titanite (XD)","Samaragd (C) / Tour Titanite (XD)","Suerebe (C)","Suerebe (C)","Suerebe (C) / Tour Titanite (XD)","Suerebe (C) / Tour Titanite (XD)","Suerebe (C) / Tour Titanite (XD)","Suerebe (C)","Suerebe (C)","Suerebe (C)","Suerebe (C)","","Station de Suerebe (C) / Tour Titanite (XD)","Station de Suerebe (C) / Tour Titanite (XD)","Station de Suerebe (C) / Tour Titanite (XD)","Station de Suerebe (C) / Tour Titanite (XD)","Station de Suerebe (C) / Tour Titanite (XD)","Suerebe (C)","Colosseum Suerebe (C)","Colosseum Targare (C) / Repaire Ombre (XD)","Devant le Centre (C) / Repaire Ombre (XD)","Centre de Rech. (C) / Repaire Ombre (XD)","Centre de Rech. (C) / Repaire Ombre (XD)","Centre de Rech. (C) / Repaire Ombre (XD)","Centre de Rech. (C) / Repaire Ombre (XD)","Centre de Rech. (C) / Repaire Ombre (XD)","Centre de Rech. (C) / Repaire Ombre (XD)","Centre de Rech. (C) / Île Ténébra (XD)","Centre de Rech. (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Île Ténébra (XD)","Mont Bataille (C) / Roche (XD)","Mont Bataille (C) / Oasis (XD)","Mont Bataille (C) / Grotte (XD)","Mont Bataille (C) / Phénacit (XD)","Mont Bataille (C) / Phénacit (XD)","Colosseum Mont Bataille (C) / Phénacit (XD)","Phénacit (XD)","Phénacit (XD)","Phénacit (XD)","Phénacit (XD)","Phénacit (XD)","Phénacit (XD)","Tour Titanite (C) / Phénacit (XD)","Dome Tour Titanite (C) / Phénacit (XD)","Dome Tour Titanite (C) / Phénacit (XD)","Dome Tour Titanite (C) / Phénacit (XD)","Dome Tour Titanite (C) / Phénacit (XD)","Dome Tour Titanite (C) / Phénacit (XD)","Dome Tour Titanite (C) / Pyrite (XD)","Dome Tour Titanite (C) / Pyrite (XD)","Dome Tour Titanite (C) / Pyrite (XD)","Dome Tour Titanite (C) / Pyrite (XD)","Dome Tour Titanite (C) / Pyrite (XD)","Dome Tour Titanite (C) / Pyrite (XD)","Hall Tour Titanite (C)","Tour Titanite (C) / Pyrite (XD)","Tour Titanite (C) / Pyrite (XD)","Tour Titanite (C) / Pyrite (XD)","Colosseum Titanite (C) / Pyrite (XD)","Phénacit (C) / Pyrite (XD)","Colosseum Pyrite (C) / Pyrite (XD)","Colosseum Suerebe (C) / Pyrite (XD)","Suerebe (C) / Pyrite (XD)","Tour Titanite (C) / Pyrite (XD)","Tour Titanite (C)","Colosseum Targare (C) / Samaragd (XD)","Colosseum Rhode (C) / Samaragd (XD)","Suerebe (C) / Samaragd (XD)","Phénacit (C) / Samaragd (XD)","Repaire Team Snatch (C) / Samaragd (XD)","Repaire Team Snatch (C) / Samaragd (XD)","Repaire Team Snatch (C) / Samaragd (XD)","Repaire Team Snatch (C) / Samaragd (XD)","Repaire Team Snatch (C) / Samaragd (XD)","Repaire Team Snatch (C) / Samaragd (XD)","Repaire Team Snatch (C) / Samaragd (XD)","Repaire Team Snatch (C)","Repaire Team Snatch (C)","Station de Suerebe (C) / Laboratoire Pokémon (XD)","Station de Suerebe (C) / Laboratoire Pokémon (XD)","Centre de Rech. (C) / Laboratoire Pokémon (XD)","Centre de Rech. (C) / Laboratoire Pokémon (XD)","Colosseum Pyrite (C) / Laboratoire Pokémon (XD)","Laboratoire Pokémon (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Port Amarrée (XD)","Station Service (XD)","Station Service (XD)","Repaire Team Snatch (XD)","Repaire Team Snatch (XD)","Repaire Team Snatch (XD)","Repaire Team Snatch (XD)","Manoir Barjok (XD)","Manoir Barjok (XD)","Manoir Barjok (XD)","Manoir Barjok (XD)","Manoir Barjok (XD)","Colosseum de Rhode (XD)","","","","","","","Phénacit (XD)","","","","","","","","","","","","","","","","","","","Station Service (C)","Repaire Team Snatch (C)","Phénacit (C)","CFP (C)","Maison du Maire (C)","Pyrite (C)","Cavernes de Pyrite (C)","Immeuble de Pyrite (C)","Samaragd (C)","Samaragd (C)","Caverne Relique (C)","Suerebe (C)","Suerebe (C)","Station de Suerebe (C)","Devant le Centre (C)","Centre de Rech. (C)","Mont Bataille (C)","Mont Bataille (C)","Mont Bataille (C)","Mont Bataille (C)","Mont Bataille (C)","Dome Tour Titanite (C)","Hall Tour Titanite (C)","Tour Titanite (C)","Tour Titanite (C)","Tour Titanite 1er (C)","Tour Titanite 1er (C)","Colosseum Titanite (C)","Colosseum Mont Bataille (C)","","","","","","","","","","","","","","","","","","","","","","","","","","(échange in-game)"],
  g1: [0,112,115,32,35,21,100,34,80,2,103,108,102,88,94,29,31,104,111,131,59,151,130,90,72,92,123,120,9,127,114,0,0,58,95,22,16,79,64,75,113,67,122,106,107,24,47,54,96,76,0,126,0,125,82,109,0,56,86,50,128,0,0,0,83,48,149,0,0,0,84,60,124,146,144,145,132,52,98,0,0,0,37,38,25,26,0,0,147,148,140,141,116,117,0,0,27,28,138,139,39,40,133,136,135,134,66,41,23,46,61,62,13,14,15,0,85,57,51,49,87,0,0,10,11,12,68,0,55,97,42,150,143,129,0,0,89,0,99,91,0,101,36,110,53,105,0,93,63,65,17,18,121,1,3,73,0,118,119,0,0,0,0,77,78,19,20,33,30,74,137,142,0,81,0,0,4,7,5,8,6,0,0,0,0,43,44,45,69,70,71,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  g3: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,290,291,292,276,277,285,286,327,278,279,283,284,320,321,300,301,352,343,344,299,324,302,339,340,370,341,342,349,350,318,319,328,329,330,296,297,309,310,322,323,363,364,365,331,332,361,362,337,338,298,325,326,311,312,303,307,308,333,334,360,355,356,315,287,288,289,316,317,357,293,294,295,366,367,368,359,353,354,336,335,369,304,305,306,351,313,314,345,346,347,348,280,281,282,371,372,373,374,375,376,377,378,379,382,383,384,380,381,385,386,358,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  objets3: [0,1,2,3,4,5,6,7,8,9,10,11,12,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,65,66,67,68,69,43,44,70,71,72,73,74,75,null,null,null,null,null,null,null,null,null,null,null,45,46,47,48,49,50,51,52,53,null,55,56,57,58,59,60,61,63,64,null,76,77,78,79,null,null,null,null,null,null,80,81,82,83,84,85,null,null,null,null,86,87,null,88,89,90,91,92,93,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,201,202,203,204,205,206,207,208,null,null,null,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,260,261,262,263,264,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377],
  c1: ["","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","*","","","","","","","","","","","","","","","","","","","Po","Ke","“","”","","…","","","","┌","─","┐","│","└","┘"," ","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","(",")",":",";","[","]","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","à","è","é","ù","À","Á","Ä","Ö","Ü","ä","ö","ü","È","É","Ì","Í","Ñ","Ò","Ó","Ù","Ú","á","ì","í","ñ","ò","ó","ú","º","","","","","","","","←","'","’","Pk","Mn","-","","","?","!",".","&","é","→","▷","▶","▼","♂","¥","×",".","/",",","♀","0","1","2","3","4","5","6","7","8","9"],
  c2en: ["","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""," ","","","","","","","","","","","","","","","*","","","","","","","","","","","","","","","","","","","Po","Ke","“","”","","…","","","","┌","─","┐","│","└","┘"," ","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","(",")",":",";","[","]","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","à","è","é","ù","À","Á","Ä","Ö","Ü","ä","ö","ü","È","É","Ì","Í","Ñ","Ò","Ó","Ù","Ú","á","'d","'l","'m","'r","'s","'t","'v","","","","","","","","","←","'","Pk","Mn","-","+","","?","!",".","&","é","→","▷","▶","▼","♂","¥","×",".","/",",","♀","0","1","2","3","4","5","6","7","8","9"],
  c2fr: ["","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""," ","","","","","","","","","","","","","","","*","","","","","","","","","","","","","","","","","","","Po","Ke","“","”","","…","","","","┌","─","┐","│","└","┘"," ","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","(",")",":",";","[","]","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","à","è","é","ù","ß","ç","Ä","Ö","Ü","ä","ö","ü","ë","ï","â","ô","û","ê","î","Ù","Ú","á","","","","","c'","d'","j'","l'","m'","n'","p'","s'","'s","t'","u'","y'","'","Pk","Mn","-","+","","?","!",".","&","é","→","▷","▶","▼","♂","¥","×",".","/",",","♀","0","1","2","3","4","5","6","7","8","9"],
  c3: [" ","À","Á","Â","Ç","È","É","Ê","Ë","Ì","こ","Î","Ï","Ò","Ó","Ô","Œ","Ù","Ú","Û","Ñ","ß","à","á","ね","ç","è","é","ê","ë","ì","ま","î","ï","ò","ó","ô","œ","ù","ú","û","ñ","º","ª","⑩","&","+","あ","ぃ","ぅ","ぇ","ぉ","ゃ","=",";","が","ぎ","ぐ","げ","ご","ざ","じ","ず","ぜ","ぞ","だ","ぢ","づ","で","ど","ば","び","ぶ","べ","ぼ","ぱ","ぴ","ぷ","ぺ","ぽ","っ","¿","¡","⒆","⒇","オ","カ","キ","ク","ケ","Í","%","(",")","セ","ソ","タ","チ","ツ","テ","ト","ナ","ニ","ヌ","â","ノ","ハ","ヒ","フ","ヘ","ホ","í","ミ","ム","メ","モ","ヤ","ユ","ヨ","ラ","リ","↑","↓","←","＋","ヲ","ン","ァ","ィ","ゥ","ェ","ォ","⒅","<",">","ガ","ギ","グ","ゲ","ゴ","ザ","ジ","ズ","ゼ","ゾ","ダ","ヂ","ヅ","デ","ド","バ","ビ","ブ","ベ","ボ","パ","ピ","プ","ペ","ポ","ッ","0","1","2","3","4","5","6","7","8","9","!","?",".","-","･","⑬","“","”","‘","'","♂","♀","$",",","⑧","/","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","►",":","Ä","Ö","Ü","ä","ö","ü","","","","","","","","",""],
  c4: ["","　","ぁ","あ","ぃ","い","ぅ","う","ぇ","え","ぉ","お","か","が","き","ぎ","く","ぐ","け","げ","こ","ご","さ","ざ","し","じ","す","ず","せ","ぜ","そ","ぞ","た","だ","ち","ぢ","っ","つ","づ","て","で","と","ど","な","に","ぬ","ね","の","は","ば","ぱ","ひ","び","ぴ","ふ","ぶ","ぷ","へ","べ","ぺ","ほ","ぼ","ぽ","ま","み","む","め","も","ゃ","や","ゅ","ゆ","ょ","よ","ら","り","る","れ","ろ","わ","を","ん","ァ","ア","ィ","イ","ゥ","ウ","ェ","エ","ォ","オ","カ","ガ","キ","ギ","ク","グ","ケ","ゲ","コ","ゴ","サ","ザ","シ","ジ","ス","ズ","セ","ゼ","ソ","ゾ","タ","ダ","チ","ヂ","ッ","ツ","ヅ","テ","デ","ト","ド","ナ","ニ","ヌ","ネ","ノ","ハ","バ","パ","ヒ","ビ","ピ","フ","ブ","プ","ヘ","ベ","ペ","ホ","ボ","ポ","マ","ミ","ム","メ","モ","ャ","ヤ","ュ","ユ","ョ","ヨ","ラ","リ","ル","レ","ロ","ワ","ヲ","ン","０","１","２","３","４","５","６","７","８","９","Ａ","Ｂ","Ｃ","Ｄ","Ｅ","Ｆ","Ｇ","Ｈ","Ｉ","Ｊ","Ｋ","Ｌ","Ｍ","Ｎ","Ｏ","Ｐ","Ｑ","Ｒ","Ｓ","Ｔ","Ｕ","Ｖ","Ｗ","Ｘ","Ｙ","Ｚ","ａ","ｂ","ｃ","ｄ","ｅ","ｆ","ｇ","ｈ","ｉ","ｊ","ｋ","ｌ","ｍ","ｎ","ｏ","ｐ","ｑ","ｒ","ｓ","ｔ","ｕ","ｖ","ｗ","ｘ","ｙ","ｚ","","！","？","、","。","…","・","／","「","」","『","』","（","）","♂","♀","＋","ー","×","÷","＝","～","：","；","．","，","♠","♣","♥","♦","★","◎","○","□","△","◇","＠","♪","％","☀","☁","☂","☃","①","②","③","④","⑤","⑥","⑦","円","♈","♉","♊","♋","♌","♍","♎","♏","←","↑","↓","→","►","＆","0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","À","Á","Â","Ã","Ä","Å","Æ","Ç","È","É","Ê","Ë","Ì","Í","Î","Ï","Ð","Ñ","Ò","Ó","Ô","Õ","Ö","⑧","Ø","Ù","Ú","Û","Ü","Ý","Þ","ß","à","á","â","ã","ä","å","æ","ç","è","é","ê","ë","ì","í","î","ï","ð","ñ","ò","ó","ô","õ","ö","⑨","ø","ù","ú","û","ü","ý","þ","ÿ","Œ","œ","Ş","ş","ª","º","⑩","⑪","⑫","$","¡","¿","!","?",",",".","⑬","･","/","‘","'","“","”","„","«","»","(",")","♂","♀","+","-","*","#","=","&","~",":",";","⑯","⑰","⑱","⑲","⑳","⑴","⑵","⑶","⑷","⑸","@","⑹","%","⑺","⑻","⑼","⑽","⑾","⑿","⒀","⒁","⒂","⒃","⒄"," ","⒅","⒆","⒇","⒈","⒉","⒊","⒋","⒌","⒍","°","_","＿","⒎","⒏"],
  lieux4: {"0":["Endroit mystér.","Bonaugure","Littorella","Floraville","Bonville","Célestia","Féli-Cité","Joliberges","Charbourg","Vestigion","Unionpolis","Verchamps","Voilaroc","Rivamar","Frimapic","Ligue Pokémon","Route 201","Route 202","Route 203","Route 204","Route 205","Route 206","Route 207","Route 208","Route 209","Route 210","Route 211","Route 212","Route 213","Route 214","Route 215","Route 216","Route 217","Route 218","Route 219","Chenal 220","Route 221","Route 222","Chenal 223","Route 224","Route 225","Chenal 226","Route 227","Route 228","Route 229","Chenal 230","Mine Charbourg","Les Eoliennes","Forêt Vestigion","Forge Fuego","Mont Couronné","Colonnes Lances","Grand Marais","Ruines Bonville","Route Victoire","Parc des Amis","Square Paisible","Chemin Rocheux","Pré Floraville","Entrée Charbourg","Ile Pleine Lune","Source Adieu","Grotte Retour","Paradis Fleuri","Temple Frimapic","Grotte Revêche","Grotte Ruineman.","Tunnel Ruineman.","Jardin Trophée","Ile de Fer","Vieux Château","QG Galaxie","Rive Lac Vérité","Rive Lac Courage","Rive Lac Savoir","Chemin Source","Lac Vérité","Lac Courage","Lac Savoir","Ile Nouvellune","Tour de Combat","Aire de Combat","Aire de Survie","Aire de Détente","Mont Abrupt","Passage Marin","Salle Originelle","Caverne Vérité","Caverne Courage","Caverne Savoir","Féli-Télé","Pokémontre S.A.","GTS","Ecole Dresseurs","Musée Minier","Fleuriste","Boutique de Vélo","Salle Concours","Poffinerie","Bâtiment Etrange","Pension Pokémon","C. Com. Voilaroc","Casino","Bibl. Joliberges","Phare Panorama","Marché Rivamar","Manoir Pokémon","Abri Petitpas","Café","Grand Lac","Restaurant","Parc des Combats","Zone de Combat","Usine de Combat","Castel de Combat","Arcade de Combat","Scène de Combat","Monde Distorsion","Terminal Mondial","Villa","Café Combats","Salle MOTISMA","Team G Vestigion","Ruines de Fer","Ruines Iceberg","Ruines Pic Roche","Bourg Geon","Ville Griotte","Mauville","Ecorcia","Irisia","Doublonville","Oliville","Rosalia","Acajou","Lac Colère","Ebènelle","Mont Argenté","Bourg Palette","Jadielle","Argenta","Azuria","Lavanville","Carmin sur Mer","Céladopole","Parmanie","Cramois’Ile","Plateau Indigo","Safrania","Route 1","Route 2","Route 3","Route 4","Route 5","Route 6","Route 7","Route 8","Route 9","Route 10","Route 11","Route 12","Route 13","Route 14","Route 15","Route 16","Route 17","Route 18","Chenal 19","Chenal 20","Chenal 21","Route 22","Route 23","Route 24","Route 25","Route 26","Route 27","Route 28","Route 29","Route 30","Route 31","Route 32","Route 33","Route 34","Route 35","Route 36","Route 37","Route 38","Route 39","Chenal 40","Chenal 41","Route 42","Route 43","Route 44","Route 45","Route 46","Route 47","Route 48","Cave TAUPIQUEUR","Mont Sélénite","Caverne Azurée","Grotte","Centrale","Parc Safari","Iles Ecume","Tour CHETIFLOR","Tour Carillon","Tour Cendrée","Parc Naturel","Tour Radio","Ruines d’Alpha","Caves Jumelles","Puits RAMOLOSS","Phare","Repaire Rocket","Bois aux Chênes","Doublon-Tunnel","Mont Creuset","Route de Glace","Tourb’Iles","Grotte Argentée","Antre Noir","Route Victoire","Antre du Dragon","Chutes Tohjo","Forêt de Jade","Dôme Pokéathlon","Aquaria","Portail Safari","Grotte Falaise","Atrium Combat","Sentier Carillon","Ruines Sinjoh","Tour Enfouie","Pokéwalker","Portail Falaise"],"2000":["Couple Pension","Echange Link","Echange Link","Kanto","Johto","Hoenn","Sinnoh","----------","Pays lointain","un voyageur","Armand","Cynthia","Endroit mystér.","M. Pokémon","Castor"],"3000":["Endroit superbe","Pokémon Ranger","Endroit lointain","Film Pokémon","Film Pokémon 06","Film Pokémon 07","Film Pokémon 08","Film Pokémon 09","Film Pokémon 10","Film Pokémon 11","Film Pokémon 12","Film Pokémon 13","Film Pokémon 14","Film Pokémon 15","Film Pokémon 16","Dessin ani. PKMN","Space World","Space World 06","Space World 07","Space World 08","Space World 09","Space World 10","Space World 11","Space World 12","Space World 13","Space World 14","Space World 15","Space World 16","Pokémon Festa","Pokémon Festa 06","Pokémon Festa 07","Pokémon Festa 08","Pokémon Festa 09","Pokémon Festa 10","Pokémon Festa 11","Pokémon Festa 12","Pokémon Festa 13","Pokémon Festa 14","Pokémon Festa 15","Pokémon Festa 16","POKéPARK","POKéPARK 06","POKéPARK 07","POKéPARK 08","POKéPARK 09","POKéPARK 10","POKéPARK 11","POKéPARK 12","POKéPARK 13","POKéPARK 14","POKéPARK 15","POKéPARK 16","Centre Pokémon","CP Tokyo","CP Osaka","CP Fukuoka","CP Nagoya","CP Sapporo","CP Yokohama","Nintendo World","Evénem. Pokémon","Evén. Pokémon 06","Evén. Pokémon 07","Evén. Pokémon 08","Evén. Pokémon 09","Evén. Pokémon 10","Evén. Pokémon 11","Evén. Pokémon 12","Evén. Pokémon 13","Evén. Pokémon 14","Evén. Pokémon 15","Evén. Pokémon 16","Evénement Wi-Fi","Cadeau Wi-Fi","Fan Club Pokémon","Lieu d’Evénement","Evénem. Concert"]},
  lieux5: {"0":["－－－－－－－－－－","Endroit Mystérieux","Endroit Lointain","\\xf000ą\\x0001\\x0001 de \\xf000Ā\\x0001\\x0000","Renouet","Arabelle","Ogoesse","Maillard","Volucité","Méanville","Port Yoneuve","Parsemille","Flocombe","Janusia","Route 1","Route 2","Route 3","Route 4","Route 5","Route 6","Route 7","Route 8","Route 9","Route 10","Route 11","Route 12","Route 13","Route 14","Route 15","Route 16","Chenal 17","Route 18","Vestiges du Rêve","Forêt d'Empoigne","Désert Délassant","Château Enfoui","PWT","Grotte Électrolithe","Mont Foré","Tour Dragospire","Route Victoire","Entrelasque","Vaguelone","Rotombourg","Ligue Pokémon","Palais de N","L'Étoile d'Unys","Engrenage du Métro","Métro de Combat","Music-Hall","Ville Noire","Forêt Blanche","Tour Union","Veine Souterraine","Grotte Parsemille","Clairière Réflexion","Tour des Cieux","Tourbière Flocombe","Centre Commercial","Antre d'Entraînement","Laboratoire Fret","Grotte Cyclopéenne","Île Liberté","Labo P2","Pont Sagiciel","Pont Yoneuve","Pont Ferroviaire","Pont du Hameau","Pont de l'Inconnu","Heylink","Autel Abondance","Baie Vaguelone","Bois des Illusions","Salle Épreuve","Espace Guide","Forêt du Heylink","Méanville","Port Yoneuve","Parsemille","Flocombe","Janusia","Renouet","Forêt Blanche","Ville Noire","Hangar Frigorifique","Grotte Électrolithe","Mont Foré","Tour Dragospire","Grotte Cyclopéenne","Pont Yoneuve","Pont Ferroviaire","Pont du Hameau","Pont de l'Inconnu","Route 5","Route 6","Route 7","Route 8","Route 9","Route 11","Route 12","Route 13","Route 14","Route 15","Route 16","Entrelasque","Vaguelone","Porte Arabelle","Porte Vaguelone","Porte Maillard","Porte Volucité","Porte Méanville","Porte Janusia","Porte Noire","Porte Blanche","Porte de Pont","Porte de Route","Ruines des Abysses","Pavonnay","Ondes-sur-Mer","Papeloa","Pokéwood","Galerie Concorde","Amaillide","Arpentières","Route 19","Route 20","Chenal 21","Route 22","Route 23","Égouts de Volucité","Ranch d'Amaillide","Z.I. d'Ondes-sur-Mer","Mont Renenvers","Manoir de l'Étrange","Route Victoire","Frégate Plasma","Chemin Enfoui","Route Bardane","－－－－－－－－－－","Arbre Creux Blanc","Gratte-Ciel Noir","Grotte Littorale","Caverne des Esprits","Trouée Cachée","Aquatube","Porte Ondes-sur-Mer","Porte Pavonnay","Réserve Naturelle","Bureau des Médailles","Ruines Enfouies","Salle Pic Rocheux","Salle Iceberg","Salle Fer","Bois du Serment"],"30000":["","－－－－－－－－－－","Échange Link","Échange Link","Kanto","Johto","Hoenn","Sinnoh","Pays lointain","－－－－－－－－－－","－－－－－－－－－－","－－－－－－－－－－","－－－－－－－－－－","－－－－－－－－－－","Heylink","RAdar Pokémon"],"40000":["","Endroit superbe","Endroit lointain","Film Pokémon","Film Pokémon 10","Film Pokémon 11","Film Pokémon 12","Film Pokémon 13","Film Pokémon 14","Film Pokémon 15","Film Pokémon 16","Film Pokémon 17","Film Pokémon 18","Film Pokémon 19","Film Pokémon 20","Centre Pokémon","Dessin animé Pokémon","CP Tokyo","CP Osaka","CP Fukuoka","CP Nagoya","CP Sapporo","CP Yokohama","WCS","WCS 2010","WCS 2011","WCS 2012","WCS 2013","WCS 2014","WCS 2015","WCS 2016","WCS 2017","WCS 2018","WCS 2019","WCS 2020","Worlds","Worlds 2010","Worlds 2011","Worlds 2012","Worlds 2013","Worlds 2014","Worlds 2015","Worlds 2016","Worlds 2017","Worlds 2018","Worlds 2019","Worlds 2020","VGE","VGE 2010","VGE 2011","VGE 2012","VGE 2013","VGE 2014","VGE 2015","VGE 2016","VGE 2017","VGE 2018","VGE 2019","VGE 2020","Événement Pokémon","Compétitions","Événements","Fan Club Pokémon","Pokémon Sunday","Square Défi","Défi Combat","Court des Dresseurs","Tournoi Combat","Concert","Cadeau Wi-Fi","Pokémon Ranger","Fédération Ranger","PBR","Pokémon DW","Événement Pokémon 10","Événement Pokémon 11","Événement Pokémon 12","Événement Pokémon 13","Événement Pokémon 14","Événement Pokémon 15","Événement Pokémon 16","Événement Pokémon 17","Événement Pokémon 18","Événement Pokémon 19","Événement Pokémon 20","Pokémon Festa","Pokémon Festa 10","Pokémon Festa 11","Pokémon Festa 12","Pokémon Festa 13","Pokémon Festa 14","Pokémon Festa 15","Pokémon Festa 16","Pokémon Festa 17","Pokémon Festa 18","Pokémon Festa 19","Pokémon Festa 20","POKÉPARK","POKÉPARK 10","POKÉPARK 11","POKÉPARK 12","POKÉPARK 13","POKÉPARK 14","POKÉPARK 15","POKÉPARK 16","POKÉPARK 17","POKÉPARK 18","POKÉPARK 19","POKÉPARK 20","Lieu d'Événement"],"60000":["","Personne lointaine","Couple de la Pension","Éleveuse"]},
  lieux6: {"0":["－－－－－－－－－－","","Endroit Mystérieux","","Endroit Lointain","","Bourg Croquis","","Route 1","Sentier Croquis","Quarellis","","Route 2","Chemin Progrès","Forêt de Neuvartault","","Route 3","Chemin Ouvert","Neuvartault","","Route 4","Route Fleurie","Illumis","","Tour Prismatique","","Labos Lysandre","","Route 5","Chemin du Versant","Fort-Vanitas","","Fort de Vanitas","","Route 6","Allée du Palais","Palais Chaydeuvre","","Route 7","Chemin des Berges","Relifac-le-Haut","","Route 8","Falaise Muraille","Roche-sur-Gliffe","","Route 9","Piste Piquante","Château de Combat","","Route 10","Route Menhir","Cromlac’h","","Route 11","Chemin Miroir","Grotte Miroitante","","Yantreizh","","Tour Maîtrise","","Route 12","Chemin Fourrage","Port Tempères","","Route 13","Steppe d’Illumis","Route 14","Laie Romant-ss-Bois","Romant-sous-Bois","","Usine de Poké Balls","","Route 15","Chemin Brun","La Frescale","","Route 16","Chemin Tristesse","[~ 80]","[~ 81]","Caverne Gelée","","Route 17","Route Mammochon","Flusselles","","Route 18","Chemin des Gorges","Mozheim","","Route 19","Chemin du Val","Auffrac-les-Congères","","Route 20","Bois du Dédale","Village Pokémon","","Route 21","Chemin Final","Route 22","Chemin Détour","Route Victoire","","Ligue Pokémon","","Batisques","","Maison de Combat","","Baie Azur","","Porte de La Frescale","","Porte de Mozheim","","Porte de R. s/Gliffe","","Porte d’Illumis","","Porte de Yantreizh","","Porte de P. Tempères","","Porte de Romant","","Porte de Flusselles","","Porte d’Auffrac","","Grotte Étincelante","","Cave Connecterre","Antre Nosferapti","Centrale de Kalos","","Repaire Team Flare","","Grotte Coda","","Hôtel Désolation","","Chambre Néant","","Antre Néréen","","Safari des Amis","","Chambre du Brasier","","Chambre du Barrage","","Chambre de l’Alliage","","Chambre de la Guivre","","Chambre de l’Éclat","","Porte de la Ligue","","Gare d’Illumis","","Gare de Batisques","","Aquarium R. s/Gliffe","","Grotte Inconnue","","Bourg-en-Vol","","Rosyères","","Myokara","","Vermilava","","Autéquia","","Vergazon","","Pacifiville","","Clémenti-Ville","","Poivressel","","Lavandia","","Mérouville","","Cimetronelle","","Nénucrique","","Algatia","","Atalanopolis","","Éternara","","Ligue Pokémon","","Route 101","","Route 102","","Route 103","","Route 104","","Chenal 105","","Chenal 106","","Chenal 107","","Chenal 108","","Chenal 109","","Route 110","","Route 111","","Route 112","","Route 113","","Route 114","","Route 115","","Route 116","","Route 117","","Route 118","","Route 119","","Route 120","","Route 121","","Chenal 122","","Route 123","","Chenal 124","","Chenal 125","","Chenal 126","","Chenal 127","","Chenal 128","","Chenal 129","","Chenal 130","","Chenal 131","","Chenal 132","","Chenal 133","","Chenal 134","","Site Météore","","Tunnel Mérazon","","???","","Ruines Désert","","Grotte Granite","","Bois Clémenti","","Mont Chimnée","","Sentier Sinuroc","","Chemin Ardent","","Mont Mémoria","","Planque Aqua","","Caverne Fondmer","","Grotte Origine","","Route Victoire","","Grotte Tréfonds","","New Lavandia","","Lavandia Sea","","Grotte de l’Îlot","","Tombeau Antique","","Sanctuaire","","Grotte Zénith","","Planque Magma","","Pilier Céleste","","Atoll de Combat","","Île du Sud","","Le Marina","","Parc Safari","","Forêt Mirage","","Grotte Mirage","","Île Mirage","","Mont Mirage","","Forêt Impénétrable","","Plaine Sans Nom","","Grotte Oubliée","","Grotte Évanescente","","Gouffre Informe","","Île de l’Arc","","Îlot Secret","","Grand Ciel","","Plage Secrète","","Champ Fleuri Secret","","Base Secrète"],"30000":["","Échanges Link","Échanges Link","Kanto","Johto","Hoenn","Sinnoh","Pays lointain","－－－－－－－－－－","Unys","Kalos","Poké Lien"],"40000":["","Endroit superbe","Endroit lointain","Film Pokémon","Film Pokémon 2013","Film Pokémon 2014","Film Pokémon 2015","Film Pokémon 2016","Film Pokémon 2017","Film Pokémon 2018","Centre Pokémon","Dessin animé Pokémon","Centre Pokémon Tokyo","Centre Pokémon Osaka","Centre Pokémon Fukuoka","Centre Pokémon Nagoya","Centre Pokémon Sapporo","Centre Pokémon Yokohama","Centre Pokémon Tohoku","Centre Pokémon Tokyo Bay","Pokémon Store","WCS","WCS 2013","WCS 2014","WCS 2015","WCS 2016","WCS 2017","WCS 2018","Worlds","Worlds 2013","Worlds 2014","Worlds 2015","Worlds 2016","Worlds 2017","Worlds 2018","Événement Jeu Vidéo","Événement Jeu Vidéo 2013","Événement Jeu Vidéo 2014","Événement Jeu Vidéo 2015","Événement Jeu Vidéo 2016","Événement Jeu Vidéo 2017","Événement Jeu Vidéo 2018","Événement Pokémon","Compétition","Événement","Fan Club Pokémon","Émission Pokémon","Concert","Cadeau téléchargeable","Pokémon Global Link","Événement Pokémon 2013","Événement Pokémon 2014","Événement Pokémon 2015","Événement Pokémon 2016","Événement Pokémon 2017","Événement Pokémon 2018","Pokémon Festa","Pokémon Festa 2013","Pokémon Festa 2014","Pokémon Festa 2015","Pokémon Festa 2016","Pokémon Festa 2017","Pokémon Festa 2018","PokéPark","PokéPark 2013","PokéPark 2014","PokéPark 2015","PokéPark 2016","PokéPark 2017","PokéPark 2018","Lieu d’Événement","GAME FREAK","Stade","Championnat de Jeu Vidéo","Championnat de JV 2013","Championnat de JV 2014","Championnat de JV 2015","Championnat de JV 2016","Championnat de JV 2017","Championnat de JV 2018"],"60000":["","Personne lointaine","Responsable de la Pension","Chercheur de Trésors","Dame des Eaux Thermales"]},
  lieux7: {"0":["－－－－－－－－－－","","Endroit mystérieux","","Endroit lointain","","Route 1","Abords d’Ekaeka","Route 1","","Route 3","","Route 2","","Baie de Kala’e","","Mer de Mele-Mele","","Ekaeka","Plage","Ekaeka","Zone commerciale","Ekaeka","Port","Lili’i","","Sentier de Mahalo","","Sentier de Mahalo","Pont suspendu","Ruines du Conflit","","Ruines du Conflit","","Colline Dicarat","","Colline Dicarat","Caldeira Toutofon","Cimetière d’Ekaeka","","Jardin de Mele-Mele","","Grotte Verlamer","","Champ de Baies","","Grotte Verdoyante","Zone de l’Épreuve","Grotte Verdoyante","Repaire du Dominant","Route 4","","Route 5","","Route 6","","Route 7","","Route 8","","Route 9","","Club Hano-Hano","","Plage Hano-Hano","","Jardin d’Akala","","Ohana","","Ho’ohale","","Konikoni","","Rue du Dôme Royal","","Colline Memento","","Ranch Ohana","","","","Parc Volcanique","","Parc Volcanique","Repaire du Dominant","Colline Clapotis","","Colline Clapotis","Repaire du Dominant","Jungle Sombrefeuille","","Ruines de l’Éveil","","Côte Reculée d’Akala","","","","","","Tunnel Taupiqueur","","Club Hano-Hano","","Dôme Royal","","Route 10","","Route 11","","Plage d’Ula-Ula","","Route 13","","Village Toko","","Route 15","","Route 16","","Route 17","","Route 12","","Désert Haina","","Route 14","","Jardin d’Ula-Ula","","Kokohio","","Malié","","Parc de Malié","","Mont Hokulani","","Mont Ardent","","Ruines de l’Essor","","Lac du Halo Solaire","","Lac du Halo Lunaire","","Mont Lanakila","","Manoir Chelou","","Bradley Prix","Site désaffecté","Observatoire","","Ligue Pokémon","","Jardin de Poni","","Prairie de Poni","","Vieille Route","","Récif de Poni","","Forêt de Poni","","Plaine de Poni","","Côte de Poni","","Chemin du Défi","","Village Flottant","","Grand Canyon de Poni","","Autel du Soleil","","Autel de la Lune","","Ruines de l’Au-Delà","","Caverne Coda","","Île Noadkoko","","Arbre de Combat","","Paradis Æther","","Ultra-Abysses","","Malié","Cap Passiloin","Mele-Mele","Akala","Ula-Ula","Poni","Plage Big Wave","","Grotte de la Plage","","Plage d’Ho’ohale","","Plage de Poni","","Ultra-Mégalopole","","Tour Mégalopole","","Ultra-Centrale","","Ultra-Vallée","","Ultra-Désert","","Ultra-Forêt","","Ultra-Jungle","","Ultra-Gratte-Ciel","","Ultra-Dimension Zéro","","Château Rocket","","Grotte de la Plaine","","Plaine des Pikachu","","Route 1","École de Dresseurs","Tunnel Perce-Mont"],"30000":["","Échanges Link","Échanges Link","Kanto","Johto","Hoenn","Sinnoh","Pays lointain","－－－－－－－－－－","Unys","Kalos","Poké Lien","Pokémon GO","Kanto","Hoenn","Alola","Poké Loisir","Johto"],"40000":["","Endroit superbe","Endroit lointain","Film Pokémon","Film Pokémon 2016","Film Pokémon 2017","Film Pokémon 2018","Film Pokémon 2019","Film Pokémon 2020","Film Pokémon 2021","Centre Pokémon","Dessin animé Pokémon","Pokémon Center MEGA TOKYO","Pokémon Center Osaka","Pokémon Center Fukuoka","Pokémon Center Nagoya","Pokémon Center Sapporo","Pokémon Center Yokohama","Pokémon Center Tohoku","Pokémon Center TOKYO-BAY","Pokémon Center Hiroshima","Pokémon Center Kyoto","Pokémon Ctr. SKYTREE TOWN","Pokémon Store","WCS","WCS 2016","WCS 2017","WCS 2018","WCS 2019","WCS 2020","WCS 2021","Worlds","Worlds 2016","Worlds 2017","Worlds 2018","Worlds 2019","Worlds 2020","Worlds 2021","Événement Jeu Vidéo","Événement Jeu Vidéo 2016","Événement Jeu Vidéo 2017","Événement Jeu Vidéo 2018","Événement Jeu Vidéo 2019","Événement Jeu Vidéo 2020","Événement Jeu Vidéo 2021","Événement Pokémon","Compétition","Événement","Pokémon Daisuki Club","Émission Pokémon","Concert","Cadeau téléchargeable","Pokémon Global Link","Événement Pokémon 2016","Événement Pokémon 2017","Événement Pokémon 2018","Événement Pokémon 2019","Événement Pokémon 2020","Événement Pokémon 2021","Pokémon Festa","Pokémon Festa 2016","Pokémon Festa 2017","Pokémon Festa 2018","Pokémon Festa 2019","Pokémon Festa 2020","Pokémon Festa 2021","PokéPark","PokéPark 2016","PokéPark 2017","PokéPark 2018","PokéPark 2019","PokéPark 2020","PokéPark 2021","Lieu d’Événement","GAME FREAK","Stade","VGC","VGC 2016","VGC 2017","VGC 2018","VGC 2019","VGC 2020","VGC 2021","Console Virtuelle","Pokémon GO","Banque Pokémon","Boutique Pokémon","Démo","Club des Dresseurs Pokémon"],"60000":["","Personne lointaine","Responsable de la Garderie","Chercheur de Trésors","Dame des Eaux Thermales"]},
  lieux8: {"0":["－－－－－－－－－－","","Endroit mystérieux","","Endroit lointain","","Paddoxton","","Forêt de Sleepwood","","","","Route 1","","Brasswick","","Gare de Brasswick","","Route 2","","Motorby","","Gare de Motorby","","Stade de Motorby","","","","Route 3","","Mine de Galar","","Route 4","","Greenbury","","Stade de Greenbury","","","","Route 5","","","","Skifford","","Gare de Skifford","","Stade de Skifford","","","","Abords de Motorby","","Mine de Galar nº 2","","Kickenham","","Gare de Kickenham","","Stade de Kickenham","","","","Salle du réacteur","","Sommet de la tour","","Route 6","","Old Chister","","Stade d’Old Chister","","","","Forêt de Lumirinth","","Corrifey","","Stade de Corrifey","","","","Route 7","","Route 8","","Route 8","Sentier des Sources","Route 9","","Route 9","Baie de Ludester","Route 9","Abords de Smashings","Ludester","","Stade de Ludester","","","","Smashings","","Tunnel de la Route 9","","Route 10","","Gare de White Hill","","Winscor","","Gare de Winscor","","Stade de Winscor","Siège de la Ligue","Stade de Winscor","Vestiaires","Stade de Winscor","","Sentier de la Gare","Terres Sauvages","Plaine Verdoyante","Terres Sauvages","Bois de Clairjour","Terres Sauvages","Tour en ruines","Terres Sauvages","Lac Coupenotte Est","Terres Sauvages","Lac Coupenotte Ouest","Terres Sauvages","Œil du Lac","Terres Sauvages","Lac Milobellus Sud","Terres Sauvages","Siège du Géant","Terres Sauvages","Lac Milobellus Nord","Terres Sauvages","Berges de Motorby","Terres Sauvages","Prairie Entre-Ponts","Terres Sauvages","Plaine Rocheuse","Terres Sauvages","Fosse des Sables","Terres Sauvages","Miroir du Géant","Terres Sauvages","Plateau de Kickenham","Terres Sauvages","Coiffe du Géant","Terres Sauvages","Lac Ouragan","Terres Sauvages","Gare Terres Sauvages","","Tour de Combat","","Shehroz Tower","","Antre","","Plaine Salutation","Isolarmure","Lande Boldair","Isolarmure","Forêt Flexion","Isolarmure","Plage de l’Épreuve","Isolarmure","Grotte du Pugilat","Isolarmure","Route de l’Épreuve","Isolarmure","Caverne Pugnacité","Isolarmure","Lagune Circulaire","Isolarmure","Plaine des Efforts","Isolarmure","Voie des Étirements","Isolarmure","Sables de Kudsac","Isolarmure","Mer Eau-Hisse","Isolarmure","Mer Align’Îlots","Isolarmure","Mer Isol’Îlots","Isolarmure","Mer Calméole","Isolarmure","Îlot Calméole","Isolarmure","Dojo de la Maîtrise","","Tour des Ténèbres","","Tour de l’Eau","","Gare d’Isolarmure","","Plateau Beau-Gant","Couronneige","Hameau Gelé","Couronneige","Plaine Granfroy","Couronneige","Repos du Géant","Couronneige","Cimetière Ancien","Couronneige","Pente Enneigée","Couronneige","Galeries Monte-Pic","Couronneige","Sentier Blanche-Cime","Couronneige","Temple Couronne","Couronneige","Empreinte du Géant","Couronneige","Cavernes Gronde-Mer","Couronneige","Mer Banquise","Couronneige","Croisée Trois-Voies","Couronneige","Lac Poké Ball","Couronneige","Grotte du Lac","Couronneige","Butte du Dynarbre","Couronneige","Ruines Pic Roche","","Ruines Iceberg","","Ruines de Fer","","Ruines du Choix","","Grand Antre Dynamax","","Gare de Couronneige"],"30000":["","Échange en réseau","Échange en réseau","Kanto","Johto","Hoenn","Sinnoh","Pays lointain","－－－－－－－－－－","Unys","Kalos","Poké Lien","Pokémon GO","Kanto","Hoenn","Alola","Poké Loisir","Johto","Pokémon HOME","Kanto"],"40000":["","Endroit superbe","Endroit lointain","Film Pokémon","[~ 3]","Film Pokémon 2019","Film Pokémon 2020","Film Pokémon 2021","Film Pokémon 2022","Film Pokémon 2023","Film Pokémon 2024","Dessin animé Pokémon","Pokémon Center","Pokémon Center Tohoku","WCS","[~ 14]","WCS 2019","WCS 2020","WCS 2021","WCS 2022","WCS 2023","WCS 2024","Worlds","[~ 22]","Worlds 2019","Worlds 2020","Worlds 2021","Worlds 2022","Worlds 2023","Worlds 2024","Évènement Jeu Vidéo","[~ 30]","Évènement Jeu Vidéo 2019","Évènement Jeu Vidéo 2020","Évènement Jeu Vidéo 2021","Évènement Jeu Vidéo 2022","Évènement Jeu Vidéo 2023","Évènement Jeu Vidéo 2024","Évènement Pokémon","Compétition","Évènement","Pokémon Daisuki Club","Émission Pokémon","Concert","Cadeau téléchargeable","Pokémon Global Link","[~ 45]","Évènement Pokémon 2019","Évènement Pokémon 2020","Évènement Pokémon 2021","Évènement Pokémon 2022","Évènement Pokémon 2023","Évènement Pokémon 2024","Pokémon Festa","[~ 53]","Pokémon Festa 2019","Pokémon Festa 2020","Pokémon Festa 2021","Pokémon Festa 2022","Pokémon Festa 2023","Pokémon Festa 2024","PokéPark","[~ 61]","PokéPark 2019","PokéPark 2020","PokéPark 2021","PokéPark 2022","PokéPark 2023","PokéPark 2024","Lieu d’Évènement","GAME FREAK","Stade","VGC","[~ 72]","VGC 2019","VGC 2020","VGC 2021","VGC 2022","VGC 2023","VGC 2024","Console Virtuelle","Pokémon GO","Banque Pokémon","Boutique Pokémon","Démo","Poké Ball Plus","Pokémon HOME","[~ 86]","[~ 87]","[~ 88]","[~ 89]","[~ 90]","[~ 91]","[~ 92]","[~ 93]","[~ 94]","[~ 95]","[~ 96]","[~ 97]","[~ 98]","[~ 99]","[~ 100]","[~ 101]","[~ 102]","[~ 103]","[~ 104]","[~ 105]","[~ 106]","[~ 107]","[~ 108]","[~ 109]","[~ 110]","[~ 111]","[~ 112]"],"60000":["","Personne lointaine","Responsable de la Garderie","Chercheur de Trésors","Dame des Eaux Thermales"]},
  lieux8a: {"0":["－－－－－－－－－－","","Endroit mystérieux","","Endroit lointain","","Rusti-Cité","Plaines Obsidiennes","Marais Carmin","Côte Lazuli","Contrefort Couronné","Terres Immaculées","Hameau Oublié","Colline Ambition","Val Ferrache","Sentier Cer-Mont","Plateau Cer-Mont","Chute d’Obsidienne","Tunnel de Fer","Cellier Champêtre","Forêt Lointaine","Arène du Grand Arbre","Bocage Agité","Lac Vérité","Plaine Littorella","Digue de l’Estuaire","Champ Flora","Île Rosa Rugosa","Bivouac des Plaines","Bivouac du Plateau","Rive Filevent","Champ Flora","Pont Rocheux","Rocher Moussu","Plaine d’Or","Ruines Bonvivre","Marais Bouchebée","Plateau Tourbeux","Marais Carlate","Pente des Gringoles","Hameau Diamant","Lac Courage","Col Mer-de-Nuages","Ruines Brumeuses","","Île de l’Épreuve","Champ Bourdonne","Bivouac du Marais","Bivouac de la Friche","Coteau du Passage","Plage Ginkgo","Rive des Revenants","Crique Paisible","Presqu’île Tombolo","Cap du Voile","Havre des Algues","Île Crache-Feu","Maison de Graham","Chemin de la Source","Arche Poissigrand","Plage Long-des-Îles","Bois Brise-Vent","","Passage des Marées","Creux du Cap","Bivouac des Plages","Bivouac Côtier","Grotte du Retour","Autel de la Caldeira","Bivouac Contrefort","Hauts de l’Humilité","Forêt des Égarés","Ancienne Carrière","Sentier Céleste","Source Reculée","Source Féérique","Mont des Gringoles","Col Pierlevé","","Grotte Préhistorique","Falaise Calade","Temple Céleste","Arène de la Lune","Bivouac des Cimes","Passage des Nuages","Colonnes Lances","Grotte des Égarés","Bivouac des Neiges","Vallée Enneigée","Voie de Glace","Étendue Polaire","","Glacier Séracrawl","Terrasse du Glacier","Lac Savoir","Temple de Frimapic","Grotte Hibernale","Chute d’Oglacé","Pente de l’Avalanche","Sentier de l’Arène","Hameau Perle","Rocher Esprit","Chambre des Piliers","Bivouac du Glacier","Caverne Vérité","Caverne Courage","Lande Herbacoton","Bivouac de Montagne","Porte de Pierre","Temple de Sinnoh","Pierre Gelée","Caverne Savoir","Souterrain de Givre","Grotte Secrète","Siège Groupe Galaxie","Boutique","Stand de Bonbons","Atelier","Compagnie Ginkgo","Étal d’Échanges","Aire de Pâturage","Maison du Textile","Art Capillaire","Photographe","Verger","Dojo","Statuette Gardienne","Logis","Plage de l’Errance","Main de Sable","Sentier des Pèlerins","Parvis des Prières","Porte Principale","Porte Maritime","Joliallée","Florallée","Plage Premiépas","Aire d’Initiation","Endroit inconnu","Arène du Théâtre","Arène de la Lave","Arène de l’Iceberg","Source Panora-Neige","Rez-de-chaussée","1ᵉʳ étage","2ᵉ étage","Sous-sol","Arène Ursa","Lisière du Hameau","Mont des Capumain","Lagune des Bains","Baie Sérénité","Siège Groupe Galaxie","Porte Principale","Verger","Dojo"],"30000":["","Échange en réseau","Échange en réseau","Kanto","Johto","Hoenn","Sinnoh","Pays lointain","－－－－－－－－－－","Unys","Kalos","Poké Lien","Pokémon GO","Kanto","Hoenn","Alola","Poké Loisir","Johto","Pokémon HOME","Kanto","Galar","Hisui","Sinnoh"],"40000":["","Endroit superbe","Endroit lointain","Film Pokémon","[~ 3]","Film Pokémon 2019","Film Pokémon 2020","Film Pokémon 2021","Film Pokémon 2022","Film Pokémon 2023","Film Pokémon 2024","Dessin animé Pokémon","Pokémon Center","Pokémon Center Tohoku","WCS","[~ 14]","WCS 2019","WCS 2020","WCS 2021","WCS 2022","WCS 2023","WCS 2024","Worlds","[~ 22]","Worlds 2019","Worlds 2020","Worlds 2021","Worlds 2022","Worlds 2023","Worlds 2024","Évènement Jeu Vidéo","[~ 30]","Évènement Jeu Vidéo 2019","Évènement Jeu Vidéo 2020","Évènement Jeu Vidéo 2021","Évènement Jeu Vidéo 2022","Évènement Jeu Vidéo 2023","Évènement Jeu Vidéo 2024","Évènement Pokémon","Compétition","Évènement","Pokémon Daisuki Club","Émission Pokémon","Concert","Cadeau téléchargeable","Pokémon Global Link","[~ 45]","Évènement Pokémon 2019","Évènement Pokémon 2020","Évènement Pokémon 2021","Évènement Pokémon 2022","Évènement Pokémon 2023","Évènement Pokémon 2024","Évènement Pokémon","[~ 53]","Évènement Pokémon 2019","Évènement Pokémon 2020","Évènement Pokémon 2021","Évènement Pokémon 2022","Évènement Pokémon 2023","Évènement Pokémon 2024","PokéPark","[~ 61]","PokéPark 2019","PokéPark 2020","PokéPark 2021","PokéPark 2022","PokéPark 2023","PokéPark 2024","Lieu d’évènement","GAME FREAK","Stade","VGC","[~ 72]","VGC 2019","VGC 2020","VGC 2021","VGC 2022","VGC 2023","VGC 2024","Console virtuelle","Pokémon GO","Banque Pokémon","Boutique Pokémon","Démo","Poké Ball Plus","Pokémon HOME"],"60000":["","Personne lointaine","Responsable de la Garderie","Chercheur de Trésors","Dame des Eaux Thermales"]},
  lieux8b: {"0":["Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Féli-Cité","Joliberges","Joliberges","Arène de Joliberges","Joliberges","Joliberges","Joliberges","Joliberges","Joliberges","Joliberges","Joliberges","Joliberges","Joliberges","Joliberges","Joliberges","Charbourg","Charbourg","Arène de Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Charbourg","Vestigion","Vestigion","Arène de Vestigion","Arène de Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Vestigion","Unionpolis","Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Arène d’Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Unionpolis","Verchamps","Verchamps","Arène de Verchamps","Verchamps","Verchamps","Verchamps","Verchamps","Verchamps","Verchamps","Verchamps","Verchamps","Verchamps","Verchamps","Voilaroc","Arène de Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Voilaroc","Rivamar","Rivamar","Arène de Rivamar","Arène de Rivamar","Arène de Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Rivamar","Frimapic","Frimapic","Arène de Frimapic","Frimapic","Frimapic","Frimapic","Frimapic","Frimapic","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Ligue Pokémon","Aire de Combat","Aire de Combat","Aire de Combat","Aire de Combat","Aire de Combat","Aire de Combat","Aire de Combat","Aire de Combat","Aire de Combat","Mine de Charbourg","Mine de Charbourg","Parc Éolien","Parc Éolien","Forêt de Vestigion","Forêt de Vestigion","Forge Fuego","Forge Fuego","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Mont Couronné","Colonnes Lances","Colonnes Lances","Salle Originelle","Grand Marais","Grand Marais","Grand Marais","Grand Marais","Grand Marais","Grand Marais","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Ruines de Bonville","Route Victoire","Route Victoire","Route Victoire","Route Victoire","Route Victoire","Route Victoire","Parc Rosa Rugosa","Square Paisible","Chemin Rocheux","Pré de Floraville","Pré de Floraville","Entrée de Charbourg","Entrée de Charbourg","Île Pleine Lune","Île Pleine Lune","Mont Abrupt","Mont Abrupt","Mont Abrupt","Mont Abrupt","Source des Adieux","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Grotte du Retour","Paradis Fleuri","Temple de Frimapic","Temple de Frimapic","Temple de Frimapic","Temple de Frimapic","Temple de Frimapic","Temple de Frimapic","Grotte des Égarés","Grotte des Égarés","Grotte du Ruinophile","Grotte du Ruinophile","Tunnel du Ruinophile","Jardin Trophée","Île de Fer","Île de Fer","Île de Fer","Île de Fer","Île de Fer","Île de Fer","Île de Fer","Île de Fer","Vieux Château","Vieux Château","Vieux Château","Vieux Château","Vieux Château","Vieux Château","Vieux Château","Vieux Château","Vieux Château","QG Team Galaxie","QG Team Galaxie","QG Team Galaxie","QG Team Galaxie","QG Team Galaxie","QG Team Galaxie","QG Team Galaxie","QG Team Galaxie","Lac Vérité","Lac Vérité","Lac Vérité (Caverne Vérité)","Lac Courage","Lac Courage","Lac Courage (Caverne Courage)","Lac Savoir","Lac Savoir","Lac Savoir (Caverne Savoir)","Île Nouvellune","Île Nouvellune","Parc des Combats","Parc des Combats","Parc des Combats","Parc des Combats","Parc des Combats","Tour de Combat","Tour de Combat","Tour de Combat","Tour de Combat","Tour de Combat","Tour de Combat","Endroit mystérieux","Rive du Lac Vérité","Rive du Lac Courage","Rive du Lac Courage","Rive du Lac Courage","Rive du Lac Courage","Rive du Lac Savoir","Chemin de la Source","Endroit mystérieux","Route 201","Route 202","Route 203","Route 204","Route 204","Route 205","Route 205","Route 205","Route 206","Route 206","Route 207","Route 208","Route 208","Route 209","Route 209","Route 209","Route 209","Route 209","Route 209","Route 210","Route 210","Route 210","Route 210","Route 211","Route 211","Route 212","Route 212","Route 212","Route 212","Route 212","Route 212","Route 213","Route 213","Route 213","Route 213","Route 213","Route 213","Route 213","Route 214","Route 214","Route 215","Route 216","Route 216","Route 217","Route 217","Route 217","Route 218","Route 218","Route 218","Route 219","Route 221","Route 221","Route 221","Route 222","Route 222","Route 222","Route 222","Route 224","Route 225","Route 225","Route 227","Route 227","Route 228","Route 228","Route 228","Route 228","Route 229","Endroit mystérieux","Bonaugure","Bonaugure","Bonaugure","Bonaugure","Bonaugure","Bonaugure","Bonaugure","Littorella","Littorella","Littorella","Littorella","Littorella","Littorella","Littorella","Littorella","Littorella","Floraville","Floraville","Floraville","Floraville","Floraville","Floraville","Floraville","Floraville","Bonville","Bonville","Bonville","Bonville","Bonville","Bonville","Bonville","Bonville","Bonville","Bonville","Célestia","Célestia","Célestia","Célestia","Célestia","Célestia","Célestia","Célestia","Célestia","Aire de Survie","Aire de Survie","Aire de Survie","Aire de Survie","Aire de Survie","Aire de Survie","Aire de Survie","Aire de Survie","Aire de Détente","Aire de Détente","Aire de Détente","Aire de Détente","Aire de Détente","Aire de Détente","Aire de Détente","Aire de Détente","Aire de Détente","Aire de Détente","Endroit mystérieux","Endroit mystérieux","Chenal 220","Chenal 223","Chenal 226","Chenal 226","Chenal 230","Passage Marin","Endroit mystérieux","Endroit mystérieux","Endroit mystérieux","Vestigion","Parc Rosa Rugosa","Parc Rosa Rugosa (Salle des Guides)","Parc Rosa Rugosa (Salle de Kanto)","Parc Rosa Rugosa (Salle de Johto)","Parc Rosa Rugosa (Salle du Cœur)","Parc Rosa Rugosa (Salle des Continents)","Parc Rosa Rugosa (Salle des Océans)","Parc Rosa Rugosa (Salle des Cieux)","Parc Rosa Rugosa (Salle de l’Arc-en-ciel)","Parc Rosa Rugosa (Salle de la Tempête)","Parc Rosa Rugosa (Salle de la Génétique)","Parc Rosa Rugosa (Espace Pur)","Parc Rosa Rugosa (Espace Mystérieux)","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte de la Prairie)","Grands Souterrains (Grotte de la Rivière)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte du Marécage)","Grands Souterrains (Grotte de la Prairie)","Grands Souterrains (Grotte des Eaux Souterraines)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte des Eaux Souterraines)","Grands Souterrains (Grotte des Eaux Souterraines)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte des Rochers)","Grands Souterrains (Grotte du Magma)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte des Rochers)","Grands Souterrains (Grotte du Magma)","Grands Souterrains (Grotte Éblouissante)","Grands Souterrains (Grotte des Sables Ardents)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte des Rochers)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte de la Prairie)","Grands Souterrains (Grotte de la Rivière)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte de la Prairie)","Grands Souterrains (Grotte des Eaux Souterraines)","Grands Souterrains (Grotte du Marécage)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte du Marécage)","Grands Souterrains (Grotte de la Rivière)","Grands Souterrains (Grotte des Stalactites)","Grands Souterrains (Grotte Éblouissante)","Grands Souterrains (Grotte Éblouissante)","Grands Souterrains (Grotte des Stalactites)","Grands Souterrains (Grotte des Stalactites)","Grands Souterrains (Grotte des Stalactites)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte du Blizzard)","Grands Souterrains (Grotte du Blizzard)","Grands Souterrains (Grotte du Blizzard)","Grands Souterrains (Grotte du Blizzard)","Grands Souterrains (Grotte du Marécage)","Grands Souterrains (Grotte des Eaux Souterraines)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte du Marécage)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte des Eaux Souterraines)","Grands Souterrains (Grotte des Rochers)","Grands Souterrains (Grotte du Marécage)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte des Sables Ardents)","Grands Souterrains (Grotte du Magma)","Grands Souterrains (Grotte Éblouissante)","Grands Souterrains (Grotte du Magma)","Grands Souterrains (Grotte des Rochers)","Grands Souterrains (Grotte des Eaux Souterraines)","Grands Souterrains (Grotte de la Prairie)","Grands Souterrains (Grotte Spacieuse)","Grands Souterrains (Grotte du Marécage)","Grands Souterrains (Grotte des Rochers)","Grands Souterrains (Grotte des Sables Ardents)","Grands Souterrains (Grotte du Magma)","Grands Souterrains (Caverne du Miroir d’Eau)","Grands Souterrains (Caverne du Piton)","Grands Souterrains (Caverne Ensoleillée)","Grands Souterrains (Caverne de la Nuit Étoilée)","Grands Souterrains (Caverne du Glacier)","Grands Souterrains (Caverne du Marais Sans Fond)","Grands Souterrains (Caverne Typhlosion)","Salle Originelle","Parc Rosa Rugosa (Salle de la Distorsion)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Parc Rosa Rugosa (Salle de la Distorsion)","Parc Rosa Rugosa","Féli-Cité","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Grands Souterrains (Base Secrète)","Parc Rosa Rugosa (Salle des Guides)","Parc Rosa Rugosa (Salle de Kanto)","Parc Rosa Rugosa (Salle de Johto)","Parc Rosa Rugosa (Salle du Cœur)","Parc Rosa Rugosa (Salle des Continents)","Parc Rosa Rugosa (Salle des Océans)","Parc Rosa Rugosa (Salle des Cieux)","Parc Rosa Rugosa (Salle de l’Arc-en-ciel)","Parc Rosa Rugosa (Salle de la Tempête)","Parc Rosa Rugosa (Salle de la Génétique)"],"30000":["","Échange en réseau","Échange en réseau","Kanto","Johto","Hoenn","Sinnoh","Pays lointain","－－－－－－－－－－","Unys","Kalos","Poké Lien","Pokémon GO","Kanto","Hoenn","Alola","Poké Loisir","Johto","Pokémon HOME","Kanto","Galar","","Sinnoh"],"40000":["","Endroit superbe","Endroit lointain","Film Pokémon","","Film Pokémon 2019","Film Pokémon 2020","Film Pokémon 2021","Film Pokémon 2022","Film Pokémon 2023","Film Pokémon 2024","Dessin animé Pokémon","Pokémon Center","Pokémon Center Tohoku","WCS","","WCS 2019","WCS 2020","WCS 2021","WCS 2022","WCS 2023","WCS 2024","Worlds","","Worlds 2019","Worlds 2020","Worlds 2021","Worlds 2022","Worlds 2023","Worlds 2024","Évènement Jeu Vidéo","","Évènement Jeu Vidéo 2019","Évènement Jeu Vidéo 2020","Évènement Jeu Vidéo 2021","Évènement Jeu Vidéo 2022","Évènement Jeu Vidéo 2023","Évènement Jeu Vidéo 2024","Évènement Pokémon","Compétition","Évènement","Pokémon Daisuki Club","Émission Pokémon","Concert","Cadeau téléchargeable","Pokémon Global Link","","Évènement Pokémon 2019","Évènement Pokémon 2020","Évènement Pokémon 2021","Évènement Pokémon 2022","Évènement Pokémon 2023","Évènement Pokémon 2024","Évènement Pokémon","","Évènement Pokémon 2019","Évènement Pokémon 2020","Évènement Pokémon 2021","Évènement Pokémon 2022","Évènement Pokémon 2023","Évènement Pokémon 2024","PokéPark","","PokéPark 2019","PokéPark 2020","PokéPark 2021","PokéPark 2022","PokéPark 2023","PokéPark 2024","Lieu d’évènement","GAME FREAK","Stade","VGC","","VGC 2019","VGC 2020","VGC 2021","VGC 2022","VGC 2023","VGC 2024","Console virtuelle","Pokémon GO","Banque Pokémon","Magasin Pokémon","Démo","Poké Ball Plus","Pokémon HOME"],"60000":["","Personne lointaine","Responsable de la Garderie","Chercheur de Trésors","Dame des Eaux Thermales","Armand","Garderie","Voyageur","","","Garderie"]},
  lieux9: {"0":["－－－－－－－－－－","","Endroit mystérieux","","Endroit lointain","","Zone Sud nº 1","","Mesaledo","","Ligue Pokémon","","Zone Sud nº 2","","Zone Sud nº 4","","Zone Sud nº 6","","Zone Sud nº 5","","Zone Sud nº 3","","Zone Ouest nº 1","","Désert Rôtissable","","Zone Ouest nº 2","","Zone Ouest nº 3","","Bosquet Tagué","","Zone Est nº 3","","Zone Est nº 1","","Zone Est nº 2","","Mont Nappé","","Lac Asrol","","Mont Nappé","","Zone Nord nº 3","","Zone Nord nº 1","","Zone Nord nº 2","","Cratère de Paldea","","Portail Zéro","","Portail Zéro","","Mer du Sud de Paldea","","Mer de l’Ouest de Paldea","","Mer de l’Est de Paldea","","Mer du Nord de Paldea","","Caverne de la Crique","","Zone Sud nº 6","Grotte d’Alforneira","Mont Nappé","Tunnel Mezcla-Pincho","Route de Cuchalaga","","Mesaledo","","Mesaledo","","Jarramanca","","Levalendura","","Cuchalaga","","Plato Real","","Sevaro","","Cuencia","","Porto Marinada","","Mezclamora","","Pinchoria","","Frigao","","Alforneira","","Zone Nord nº 2","Repaire du Groupe Caph","Zone Ouest nº 1","Repaire du Groupe Segin","Zone Nord nº 3","Repaire du Groupe Ruchbah","Zone Est nº 1","Repaire du Groupe Schedar","Bosquet Tagué","Repaire du Groupe Tsih","Lac Asrol","Forêt Toastée","Zone Zéro","Poste d’Observation 1","Zone Zéro","Poste d’Observation 2","Zone Zéro","Poste d’Observation 3","Zone Zéro","Poste d’Observation 4","Laboratoire Zéro","","Laboratoire Zéro","","Laboratoire Zéro","","Zone Zéro","","Zone Zéro","","Zone Zéro","","Académie Orange","Académie Raisin","Route de Septentria","","Jaderaude","","Coteau Pommes","","Parc Adorami","","Sentier de la Liesse","","Septemplion","","Mont Strueux","","Antre Interdit","Mont Strueux","Gueule du Monstre","Mont Strueux","Mont Strueux","","Lac Cristallin","Sommet du Mont Strueux","Lac Cristallin","Sommet du Mont Strueux","Plaine des Glycines","","Rives du Confluent","","Gorge de la Corne","","Lande de la Quiétude","","Terres Vierges de Septentria","","Forêt Ternelle","Terres Vierges de Septentria","Val Infernal","Mont Strueux","Grotte Douche Froide","","Institut Myrtille","","Zone Savane","","Zone Côtière","","Zone Canyon","","Zone Polaire","","Poste Central","","Poste Savane","","Poste Côtier","","Poste Canyon","","Poste Polaire","","Caverne Électrolithe","","Dédale des Torches","","Abîme Zéro","","Abîme Zéro","","Terra-Dôme"],"30000":["","Échange en réseau","Échange en réseau","Kanto","Johto","Hoenn","Sinnoh","Pays lointain","－－－－－－－－－－","Unys","Kalos","Poké Lien","Pokémon GO","Kanto","Hoenn","Alola","Poké Loisir","Johto","Pokémon HOME","Kanto","Galar","Hisui","Sinnoh","Pique-nique","Grotte de cristal"],"40000":["","Endroit superbe","Endroit lointain","Film Pokémon","Film Pokémon 2023","Film Pokémon 2024","Film Pokémon 2025","Film Pokémon 2026","Film Pokémon 2027","Film Pokémon 2028","Dessin animé Pokémon","Pokémon Center","Pokémon Center Tohoku","WCS","WCS 2023","WCS 2024","WCS 2025","WCS 2026","WCS 2027","WCS 2028","Worlds","Worlds 2023","Worlds 2024","Worlds 2025","Worlds 2026","Worlds 2027","Worlds 2028","Évènement Jeu Vidéo","Évènement Jeu Vidéo 2023","Évènement Jeu Vidéo 2024","Évènement Jeu Vidéo 2025","Évènement Jeu Vidéo 2026","Évènement Jeu Vidéo 2027","Évènement Jeu Vidéo 2028","Évènement Pokémon","Compétition","Évènement","Pokémon Daisuki Club","Émission Pokémon","Concert","Cadeau téléchargeable","Pokémon Global Link","Évènement Pokémon 2023","Évènement Pokémon 2024","Évènement Pokémon 2025","Évènement Pokémon 2026","Évènement Pokémon 2027","Évènement Pokémon 2028","Évènement Pokémon","Évènement Pokémon 2023","Évènement Pokémon 2024","Évènement Pokémon 2025","Évènement Pokémon 2026","Évènement Pokémon 2027","Évènement Pokémon 2028","PokéPark","PokéPark 2023","PokéPark 2024","PokéPark 2025","PokéPark 2026","PokéPark 2027","PokéPark 2028","Lieu d’évènement","GAME FREAK","Stade","VGC","VGC 2023","VGC 2024","VGC 2025","VGC 2026","VGC 2027","VGC 2028","Console virtuelle","Pokémon GO","Banque Pokémon","Magasin Pokémon","Démo","Poké Ball Plus","Pokémon HOME","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","",""],"60000":["","Personne lointaine","Responsable de la Garderie","Chercheur de Trésors","Dame des Eaux Thermales","Jacq"]},
  lieux9a: {"0":["－－－－－－－－－－","","Endroit mystérieux","","Endroit lointain","","Beau-Vert","Valcyan","Rosavilliers","Maurouge","Jaunemont","Place Centrale","Avenue Floréal","Avenue Thermidor","Avenue Vendémiaire","Avenue Ventôse","Canal des Saisons","Avenue Verte","Avenue Verte","Rue Méridionale","Rue Méridionale","1ᵉʳ arrondissement de Beau-Vert","3ᵉ arrondissement de Beau-Vert","Canal Lacoulée","6ᵉ arrondissement de Beau-Vert","7ᵉ arrondissement de Beau-Vert","Parvis d’Illumis Sud","2ᵉ arrondissement de Beau-Vert","4ᵉ arrondissement de Beau-Vert","5ᵉ arrondissement de Beau-Vert","8ᵉ arrondissement de Beau-Vert","9ᵉ arrondissement de Beau-Vert","Place Verte","Avenue Cyan","Avenue Cyan","Rue Méridionale","Rue Méridionale","1ᵉʳ arrondissement de Valcyan","3ᵉ arrondissement de Valcyan","Parc Montprélasse","5ᵉ arrondissement de Valcyan","7ᵉ arrondissement de Valcyan","2ᵉ arrondissement de Valcyan","4ᵉ arrondissement de Valcyan","Allée Ranavoir","6ᵉ arrondissement de Valcyan","8ᵉ arrondissement de Valcyan","9ᵉ arrondissement de Valcyan","10ᵉ arrondissement de Valcyan","Place Cyan","Avenue Rose","Avenue Rose","Rue Méridionale","Rue Septentrionale","1ᵉʳ arrondissement de Rosavilliers","3ᵉ arrondissement de Rosavilliers","5ᵉ arrondissement de Rosavilliers","6ᵉ arrondissement de Rosavilliers","Poste Électrique d’Illumis","2ᵉ arrondissement de Rosavilliers","4ᵉ arrondissement de Rosavilliers","7ᵉ arrondissement de Rosavilliers","Société Quazar","8ᵉ arrondissement de Rosavilliers","9ᵉ arrondissement de Rosavilliers","Place Rose","Avenue Rouge","Avenue Rouge","Rue Septentrionale","Rue Septentrionale","1ᵉʳ arrondissement de Maurouge","3ᵉ arrondissement de Maurouge","4ᵉ arrondissement de Maurouge","5ᵉ arrondissement de Maurouge","7ᵉ arrondissement de Maurouge","2ᵉ arrondissement de Maurouge","Institut Nivers","6ᵉ arrondissement de Maurouge","Cimetière Dussommeil","8ᵉ arrondissement de Maurouge","Place Rouge","Avenue Jaune","Avenue Jaune","Rue Septentrionale","Rue Septentrionale","1ᵉʳ arrondissement de Jaunemont","3ᵉ arrondissement de Jaunemont","4ᵉ arrondissement de Jaunemont","5ᵉ arrondissement de Jaunemont","7ᵉ arrondissement de Jaunemont","8ᵉ arrondissement de Jaunemont","2ᵉ arrondissement de Jaunemont","Quai du Canal des Saisons","6ᵉ arrondissement de Jaunemont","9ᵉ arrondissement de Jaunemont","10ᵉ arrondissement de Jaunemont","11ᵉ arrondissement de Jaunemont","12ᵉ arrondissement de Jaunemont","Place Jaune","Boulevard du Vent","Musée d’Illumis","Centre Pokémon de Beau-Vert","Hôtel Z","Laboratoire Pokémon","Tour Prismatique","Agence Beladonis","Société Quazar","Bâti-Racines","Place Verte","Illumis Sud","Place Cyan","Agence Dérouillard","Centre Pokémon de Valcyan","Centre Pokémon de l’Avenue Floréal","Place Rose","Café Lysandre","Centre Pokémon de Rosavilliers","Centre Pokémon de la Place Rose","Place Rouge","Le Crésus","Centre Pokémon de Maurouge","Centre Pokémon de la Place Centrale","Place Jaune","Dojo de la Justice","Centre Pokémon de Jaunemont","Centre Pokémon de l’Avenue Ventôse","Salon de coiffure","Le Joyau de Kalos","Le Ball-Bazar","Gears","Au Chic-à-Porter","L’Étoilé","La Drôle d’Embringue","Le Lounge Café","Les Timides","Empty Room (Abandoned Building)","Sewer Entrance","La Pointe de la Mode","Braverry","Régal et Vous","Halle Cyan","Outlet’s Play","Folha","Triathlon Valcyan","Optique Defog","Prêt-à-Équiper","Détente et Beauté","Café Toutou","Café Soleil","Un Autre Regard","Égouts d’Illumis","Café Récré","Café Slalom","Le Café des Compères","Au Coucou","Comd’hab","Énergie","Passe-Temps","Porte-Chance","Pinceau","Beaudodo","Sol et Baskets","Marquage","Kawaï Joli","Kawaï Choupi","Kawaï Sporty","Alter & Goth","Mantotop","Rituel Nocturne","Mode Mature","De Mèche","Mode Magnifique","Cinéfil","Kaminari Illumis","La Chaussure","Atelier Chapelier","Kawaï Mimi","Kikonashi","Physix","Physix 4","Lex & Lans","Le Paradis du Vêtement","Triathlon Maurouge","Le Paradis du Pied","Tornade","Les Algolides","Sushi Sans Chichis","Le Firmament","Égouts d’Illumis","Les Partenaires","L’Ultimate","Café Clap","La Bataille","Zone sauvage nº 17","Zone sauvage nº 1","Zone sauvage nº 2","Zone sauvage nº 12","Zone sauvage nº 10","Zone sauvage nº 5","Zone sauvage nº 16","Zone sauvage nº 14","Zone sauvage nº 9","Zone sauvage nº 18","Zone sauvage nº 7","Zone sauvage nº 13","Zone sauvage nº 4","Zone sauvage nº 3","Zone sauvage nº 15","Zone sauvage nº 19","Zone sauvage nº 6","Zone sauvage nº 11","Zone sauvage nº 8","Zone sauvage nº 20","Zone de combat","Passage du Bonheur","Passage de l’Ombre","Galerie Clair de Lune","Passage du Palais","Dojo de la Justice","Hôtel Z","Bâti-Racines","Grand Hôtel Le Crésus","Agence Dérouillard","Illumis Sud","Société Quazar","L’Étoilé","Les Algolides","Le Firmament","Sushi Sans Chichis","Agence Beladonis","Laboratoire Pokémon","Immeuble de bureaux","Musée d’Illumis","Café Lysandre","Labos Lysandre","Égouts","Chambre 201","Chambre 202","Chambre 203","Chambre 204","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","Extra Illumis","Portail d’accès vers Extra Illumis","Zone du Désastre","Territoire du Chasseur Solitaire","Au Mât Cassé","Antre du Clairvoyant","Enfer Embrasé","Cauchemar de Nouvellune","Mer Primaire","Terre Finale","Pilier des Cieux"],"30000":["","Échange en réseau","Échange en réseau","Kanto","Johto","Hoenn","Sinnoh","Pays lointain","－－－－－－－－－－","Unys","Kalos","Poké Lien","Pokémon GO","Kanto","Hoenn","Alola","Poké Loisir","Johto","Pokémon HOME","Kanto","Galar","Hisui","Sinnoh","Pique-nique","Grotte de cristal","Paldea","Illumis","Laboratoire Pokémon","Zone sauvage nº 11","Musée d’Illumis","Institut Nivers","2ᵉ arrondissement de Rosavilliers","Rue Septentrionale","1ᵉʳ arrondissement de Maurouge","Extra Illumis","Société Quazar"],"40000":["","Endroit superbe","Endroit lointain","Film Pokémon","Film Pokémon 2024","Film Pokémon 2025","Film Pokémon 2026","Film Pokémon 2027","Film Pokémon 2028","Dessin animé Pokémon","Pokémon Center","Pokémon Center Tohoku","WCS","WCS 2024","WCS 2025","WCS 2026","WCS 2027","WCS 2028","Worlds","Worlds 2024","Worlds 2025","Worlds 2026","Worlds 2027","Worlds 2028","Évènement Jeu Vidéo","Évènement Jeu Vidéo 2024","Évènement Jeu Vidéo 2025","Évènement Jeu Vidéo 2026","Évènement Jeu Vidéo 2027","Évènement Jeu Vidéo 2028","Évènement Pokémon","Compétition","Évènement","Pokémon Daisuki Club","Émission Pokémon","Concert","Cadeau téléchargeable","Pokémon Global Link","Évènement Pokémon 2024","Évènement Pokémon 2025","Évènement Pokémon 2026","Évènement Pokémon 2027","Évènement Pokémon 2028","Évènement Pokémon","Évènement Pokémon 2024","Évènement Pokémon 2025","Évènement Pokémon 2026","Évènement Pokémon 2027","Évènement Pokémon 2028","PokéPark","PokéPark 2024","PokéPark 2025","PokéPark 2026","PokéPark 2027","PokéPark 2028","Lieu d’évènement","GAME FREAK","Stade","VGC","VGC 2024","VGC 2025","VGC 2026","VGC 2027","VGC 2028","Console virtuelle","Pokémon GO","Banque Pokémon","Magasin Pokémon","Démo","Poké Ball Plus","Pokémon HOME"],"60000":["","Personne lointaine","Responsable de la Garderie","Chercheur de Trésors","Dame des Eaux Thermales","Illumis"]},
  g9: [65,-1,-1,-1,-1,31,31,47,47,29,29,53,31,31,46,44,30,30,-7,-7,-7,13,13,-2,-2,23,23,24,-21,-21,27,27,47,47,47,26,14,-33,-33,-33,-17,-17,3,-29,12,-12,-31,-31,-31,3,3,-24,-24,-44,-44,-30,-30,-28,-28,23,23,6,7,29,8,3,4,4,20,4,23,6,3,3,4,-1,13,9,7,5,7,9,9,-43,-43,-43,-68,-68,-68,-58,-58,-25,-29,-31,6,-1,6,0,0,0,3,3,4,2,3,3,-5,-12,-12],
};

// ---------------------------------------------------------------------------------------------------------------
// Lecture des sauvegardes des jeux officiels (cartouches européennes / américaines, fichiers .sav des émulateurs)
//   Gen 1 : Rouge, Bleu, Jaune          (32 Ko)
//   Gen 2 : Or, Argent, Cristal         (32 Ko, parfois un peu plus avec l'horloge)
//   Gen 3 : Rubis, Saphir, Émeraude, Rouge Feu, Vert Feuille (128 Ko)
//   Gen 4 : Diamant, Perle, Platine, Or HeartGold, Argent SoulSilver (512 Ko)
//   Gen 5 : Noir, Blanc, Noir 2, Blanc 2 (512 Ko)
//   Gen 6 : X, Y, Rubis Oméga, Saphir Alpha        (sauvegarde « main » de Citra / Checkpoint / JKSM)
//   Gen 7 : Soleil, Lune, Ultra-Soleil, Ultra-Lune (idem)
//   Gen 8 : Épée, Bouclier, Diamant Étincelant, Perle Scintillante, Légendes Arceus (sauvegarde « main » de la Switch)
//   Gen 9 : Écarlate, Violet, Légendes Z-A (idem)
//   GameCube : Colosseum, XD (fichier .gci de Dolphin, sauvegarde brute, ou carte mémoire entière .raw / .gcp)
//   États sauvegardés (savestates) : mGBA (.ss0 à .ss9) et RetroArch (cœur mGBA, .state non compressé) ; voir extraireEtat
//              Pokémon Obscurs et purifiés compris (jauge cœur, capacités Obscures)
// La sauvegarde n'est jamais modifiée : les Pokémon sont copiés dans la Banque, et leur empreinte est notée pour
// qu'un même Pokémon ne soit pas importé deux fois.
// Conversion (comme Pokémon Home / Poké Transfert) :
//   Gen 1-2 : nature = expérience % 25, talent caché, Poké Ball, 3 IV parfaits au hasard (5 pour Mew et Celebi),
//             EV remis à 0, objet perdu, chromatique selon les DV. Option « dv » : IV = DV × 2 + 1.
//   Gen 3   : tout est gardé (IV, EV, nature, objet, Ball, talent selon son emplacement).
//   Gen 4-9 : tout est gardé (IV, EV, nature, objet, Ball, talent, forme, date et lieu de rencontre).
// ---------------------------------------------------------------------------------------------------------------
const Officiel = (() => {
  const T = TABLES_OFFICIELLES;
  const u16 = (b, o) => b[o] | (b[o + 1] << 8);
  const u32 = (b, o) => (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
  const u16be = (b, o) => (b[o] << 8) | b[o + 1];
  const u24be = (b, o) => (b[o] << 16) | (b[o + 1] << 8) | b[o + 2];

  const JEUX = {
    rouge: 'Pokémon Rouge', bleu: 'Pokémon Bleu', jaune: 'Pokémon Jaune',
    or: 'Pokémon Or', argent: 'Pokémon Argent', cristal: 'Pokémon Cristal',
    rubis: 'Pokémon Rubis', saphir: 'Pokémon Saphir', emeraude: 'Pokémon Émeraude',
    rouge_feu: 'Pokémon Rouge Feu', vert_feuille: 'Pokémon Vert Feuille', colosseum_xd: 'Pokémon Colosseum / XD',
    colosseum: 'Pokémon Colosseum', xd: 'Pokémon XD : le Souffle des Ténèbres',
    diamant: 'Pokémon Diamant', perle: 'Pokémon Perle', platine: 'Pokémon Platine',
    or_heartgold: 'Pokémon Or HeartGold', argent_soulsilver: 'Pokémon Argent SoulSilver',
    noir: 'Pokémon Noir', blanc: 'Pokémon Blanc', noir_2: 'Pokémon Noir 2', blanc_2: 'Pokémon Blanc 2', boundless_black_2: 'Pokémon Boundless Black 2',
    x: 'Pokémon X', y: 'Pokémon Y', rubis_omega: 'Pokémon Rubis Oméga', saphir_alpha: 'Pokémon Saphir Alpha',
    soleil: 'Pokémon Soleil', lune: 'Pokémon Lune', ultra_soleil: 'Pokémon Ultra-Soleil', ultra_lune: 'Pokémon Ultra-Lune',
    rouge_cv: 'Pokémon Rouge (Console virtuelle)', vert_cv: 'Pokémon Vert (Console virtuelle)',
    bleu_cv: 'Pokémon Bleu (Console virtuelle)', jaune_cv: 'Pokémon Jaune (Console virtuelle)',
    or_cv: 'Pokémon Or (Console virtuelle)', argent_cv: 'Pokémon Argent (Console virtuelle)',
    cristal_cv: 'Pokémon Cristal (Console virtuelle)',
    lets_go_pikachu: "Pokémon : Let's Go, Pikachu", lets_go_evoli: "Pokémon : Let's Go, Évoli", go: 'Pokémon GO',
    epee: 'Pokémon Épée', bouclier: 'Pokémon Bouclier', legendes_arceus: 'Légendes Pokémon : Arceus',
    diamant_etincelant: 'Pokémon Diamant Étincelant', perle_scintillante: 'Pokémon Perle Scintillante',
    ecarlate: 'Pokémon Écarlate', violet: 'Pokémon Violet', legendes_za: 'Légendes Pokémon : Z-A'
  };
  const VERSIONS3 = { 1: 'saphir', 2: 'rubis', 3: 'emeraude', 4: 'rouge_feu', 5: 'vert_feuille', 15: 'colosseum_xd' };
  // numéro de version GameCube (dans les Pokémon de Colosseum et XD)
  const VERSIONS_GC = { 1: 'rouge_feu', 2: 'vert_feuille', 8: 'saphir', 9: 'rubis', 10: 'emeraude' };
  // capacités Obscures (numéros GameCube) -> capacités du projet
  const OBSCURES_COLO = { 0x164: 'shadow_rush' };
  const OBSCURES_XD = {
    0x164: 'shadow_blitz', 0x165: 'shadow_rush', 0x166: 'shadow_break', 0x167: 'shadow_end', 0x168: 'shadow_wave',
    0x169: 'shadow_rave', 0x16A: 'shadow_storm', 0x16B: 'shadow_fire', 0x16C: 'shadow_bolt', 0x16D: 'shadow_chill',
    0x16E: 'shadow_blast', 0x16F: 'shadow_sky', 0x170: 'shadow_hold', 0x171: 'shadow_mist', 0x172: 'shadow_panic',
    0x173: 'shadow_down', 0x174: 'shadow_shed', 0x175: 'shadow_half'
  };
  // numéro de version inscrit dans les Pokémon des générations 3 à 5
  const VERSIONS = { ...VERSIONS3, 7: 'or_heartgold', 8: 'argent_soulsilver', 10: 'diamant', 11: 'perle', 12: 'platine',
    20: 'blanc', 21: 'noir', 22: 'blanc_2', 23: 'noir_2', 24: 'x', 25: 'y', 26: 'saphir_alpha', 27: 'rubis_omega',
    30: 'soleil', 31: 'lune', 32: 'ultra_soleil', 33: 'ultra_lune', 35: 'rouge_cv', 36: 'vert_cv', 37: 'bleu_cv',
    38: 'jaune_cv', 39: 'or_cv', 40: 'argent_cv', 41: 'cristal_cv', 34: 'go', 42: 'lets_go_pikachu', 43: 'lets_go_evoli',
    44: 'epee', 45: 'bouclier', 47: 'legendes_arceus', 48: 'diamant_etincelant', 49: 'perle_scintillante',
    50: 'ecarlate', 51: 'violet', 52: 'legendes_za' };
  // Ball (numéro de Ball) -> numéro officiel de l'objet (Balls de Hisui comprises)
  const BALL_OBJET = { 17: 492, 18: 493, 19: 494, 20: 495, 21: 496, 22: 497, 23: 498, 24: 499, 25: 576, 26: 851, 27: 1785,
    28: 1710, 29: 1711, 30: 1712, 31: 1713, 32: 1746, 33: 1747, 34: 1748, 35: 1749, 36: 1750, 37: 1771 };
  const balle = (numero, index) => (numero >= 1 && numero <= 16 ? BALLS[numero]
    : (BALL_OBJET[numero] && index.objets[String(BALL_OBJET[numero])]) || BALLS[numero] || 'poke_ball');
  const BALLS = [null, 'master_ball', 'ultra_ball', 'great_ball', 'poke_ball', 'safari_ball', 'net_ball', 'dive_ball',
    'nest_ball', 'repeat_ball', 'timer_ball', 'luxury_ball', 'premier_ball', 'dusk_ball', 'heal_ball', 'quick_ball',
    'cherish_ball', 'fast_ball', 'level_ball', 'lure_ball', 'heavy_ball', 'love_ball', 'friend_ball', 'moon_ball',
    'sport_ball', 'dream_ball', 'beast_ball'];
  // ordre des 4 blocs d'un Pokémon des générations 4 et 5 (clé : (PID >> 13) & 31)
  const ORDRES45 = [
    0, 1, 2, 3, 0, 1, 3, 2, 0, 2, 1, 3, 0, 3, 1, 2, 0, 2, 3, 1, 0, 3, 2, 1, 1, 0, 2, 3, 1, 0, 3, 2,
    2, 0, 1, 3, 3, 0, 1, 2, 2, 0, 3, 1, 3, 0, 2, 1, 1, 2, 0, 3, 1, 3, 0, 2, 2, 1, 0, 3, 3, 1, 0, 2,
    2, 3, 0, 1, 3, 2, 0, 1, 1, 2, 3, 0, 1, 3, 2, 0, 2, 1, 3, 0, 3, 1, 2, 0, 2, 3, 1, 0, 3, 2, 1, 0,
    0, 1, 2, 3, 0, 1, 3, 2, 0, 2, 1, 3, 0, 3, 1, 2, 0, 2, 3, 1, 0, 3, 2, 1, 1, 0, 2, 3, 1, 0, 3, 2];
  const BALLS3 = [null, 'master_ball', 'ultra_ball', 'great_ball', 'poke_ball', 'safari_ball', 'net_ball', 'dive_ball',
    'nest_ball', 'repeat_ball', 'timer_ball', 'luxury_ball', 'premier_ball'];
  const ORDRES3 = ['GAEM', 'GAME', 'GEAM', 'GEMA', 'GMAE', 'GMEA', 'AGEM', 'AGME', 'AEGM', 'AEMG', 'AMGE', 'AMEG',
    'EGAM', 'EGMA', 'EAGM', 'EAMG', 'EMGA', 'EMAG', 'MGAE', 'MGEA', 'MAGE', 'MAEG', 'MEGA', 'MEAG'];

  // --- Textes ---------------------------------------------------------------------------------------------------
  function texte(b, o, longueur, table, fin) {
    let s = '';
    for (let i = 0; i < longueur; i++) {
      const c = b[o + i];
      if (c === fin) break;
      s += table[c] || '';
    }
    return s.trim();
  }
  const tableGb = (gen, langue) => (gen === 1 ? T.c1 : langue === 'en' ? T.c2en : T.c2fr);

  // --- Somme de contrôle ----------------------------------------------------------------------------------------
  function somme(b, debut, fin) {
    let s = 0;
    for (let i = debut; i <= fin; i++) s += b[i];
    return s;
  }

  // --- Détection ------------------------------------------------------------------------------------------------
  function detecter(b) {
    if (b.constructor !== Uint8Array) b = new Uint8Array(b); // copie (Buffer de Node : slice partagerait la mémoire)
    const gc = lireGameCube(b);
    if (gc) return gc;
    const g67 = lireGen67(b);
    if (g67) return g67;
    const switch89 = lireBDSP(b) || lireSwitch(b);
    if (switch89) return switch89;
    const bb2 = lireBoundless(b);
    if (bb2) return bb2;
    if (b.length >= 0x80000) {
      const g45 = lireGen5(b) || lireGen4(b);
      if (g45) return g45;
      const carte = lireCarteMemoire(b);
      if (carte) return carte;
    }
    if (b.length >= 0x20000) {
      const g3 = lireGen3(b);
      if (g3) return g3;
    }
    if (b.length >= 0x8000 && b.length <= 0x10000) {
      // Gen 2 (sommes sur 16 bits, plus sûres) puis Gen 1
      if ((somme(b, 0x2009, 0x2B82) & 0xFFFF) === u16(b, 0x2D0D)) return lireGen2(b, 'cristal');
      if ((somme(b, 0x2009, 0x2D68) & 0xFFFF) === u16(b, 0x2D69)) return lireGen2(b, 'or_argent');
      if (((~somme(b, 0x2598, 0x3522)) & 0xFF) === b[0x3523]) return lireGen1(b);
    }
    return null;
  }

  // --- Générations 1 et 2 ---------------------------------------------------------------------------------------
  // Liste : nombre, espèces (capacité + 1), données, noms des dresseurs, surnoms (11 octets chacun)
  function listeGb(b, o, capacite, taille, gen, lieu, partie) {
    const resultat = [];
    const nombre = b[o];
    if (nombre > capacite) return resultat;
    const debutDonnees = o + 2 + capacite;
    const debutOt = debutDonnees + capacite * taille;
    const debutNoms = debutOt + capacite * 11;
    for (let i = 0; i < nombre; i++) {
      const marque = b[o + 1 + i];
      if (marque === 0 || marque === 0xFF) continue;
      const d = debutDonnees + i * taille;
      resultat.push({
        gen, lieu, place: i, oeuf: gen === 2 && marque === 0xFD,
        donnees: b.slice(d, d + taille), ot: b.slice(debutOt + i * 11, debutOt + i * 11 + 11),
        surnom: b.slice(debutNoms + i * 11, debutNoms + i * 11 + 11), partie
      });
    }
    return resultat;
  }

  function lireGen1(b) {
    const pokemon = [];
    pokemon.push(...listeGb(b, 0x2F2C, 6, 44, 1, 'Équipe', true));
    const actuelle = b[0x284C] & 0x7F;
    const initialisees = (b[0x284C] & 0x80) !== 0;
    for (let boite = 0; boite < 12; boite++) {
      let o;
      if (boite === actuelle) o = 0x30C0;
      else if (!initialisees) continue;
      else o = boite < 6 ? 0x4000 + boite * 0x462 : 0x6000 + (boite - 6) * 0x462;
      pokemon.push(...listeGb(b, o, 20, 33, 1, `Boîte ${boite + 1}`, false));
    }
    const starter = b[0x29C3];
    const jaune = starter ? starter === 0x54 : b[0x271C] !== 0;
    return {
      generation: 1, choixJeux: jaune ? ['jaune'] : ['rouge', 'bleu'], jeu: jaune ? 'jaune' : 'rouge', langues: false,
      dresseur: { brut: b.slice(0x2598, 0x2598 + 11), tid: u16be(b, 0x2605) }, pokemon
    };
  }

  function lireGen2(b, version) {
    const cristal = version === 'cristal';
    const pokemon = [];
    pokemon.push(...listeGb(b, cristal ? 0x2865 : 0x288A, 6, 48, 2, 'Équipe', true));
    for (let boite = 0; boite < 14; boite++) {
      const o = boite < 7 ? 0x4000 + boite * 1104 : 0x6000 + (boite - 7) * 1104;
      pokemon.push(...listeGb(b, o, 20, 32, 2, `Boîte ${boite + 1}`, false));
    }
    return {
      generation: 2, choixJeux: cristal ? ['cristal'] : ['or', 'argent'], jeu: cristal ? 'cristal' : 'or', langues: true,
      dresseur: { brut: b.slice(0x200B, 0x200B + 11), tid: u16be(b, 0x2009) }, pokemon
    };
  }

  // --- Génération 3 ---------------------------------------------------------------------------------------------
  function lireGen3(b) {
    let meilleur = null;
    for (const depart of [0, 0xE000]) {
      const sections = {};
      let index = -1;
      let ok = true;
      for (let i = 0; i < 14; i++) {
        const o = depart + i * 0x1000;
        if (u32(b, o + 0xFF8) !== 0x08012025) { ok = false; break; }
        sections[u16(b, o + 0xFF4)] = o;
        index = u32(b, o + 0xFFC);
      }
      if (!ok || Object.keys(sections).length !== 14) continue;
      if (!meilleur || index > meilleur.index) meilleur = { sections, index };
    }
    if (!meilleur) return null;
    const s = meilleur.sections;
    const code = u32(b, s[0] + 0xAC);
    const frlg = code === 1;
    const rs = code === 0;
    const tid = u16(b, s[0] + 0x0A);
    const sid = u16(b, s[0] + 0x0C);
    const pokemon = [];
    const equipe = s[1] + (frlg ? 0x34 : 0x234);
    const nombre = Math.min(6, u32(b, equipe));
    for (let i = 0; i < nombre; i++) {
      const o = equipe + 4 + i * 100;
      pokemon.push({ gen: 3, lieu: 'Équipe', place: i, partie: true, donnees: b.slice(o, o + 100) });
    }
    // PC : sections 5 à 13 mises bout à bout
    const pc = new Uint8Array(9 * 0xF80);
    for (let i = 5; i <= 13; i++) pc.set(b.slice(s[i], s[i] + 0xF80), (i - 5) * 0xF80);
    for (let boite = 0; boite < 14; boite++) {
      for (let place = 0; place < 30; place++) {
        const o = 4 + (boite * 30 + place) * 80;
        const donnees = pc.slice(o, o + 80);
        if (u32(donnees, 0) === 0 && u32(donnees, 4) === 0) continue;
        pokemon.push({ gen: 3, lieu: `Boîte ${boite + 1}`, place, partie: false, donnees });
      }
    }
    return {
      generation: 3, choixJeux: frlg ? ['rouge_feu', 'vert_feuille'] : rs ? ['rubis', 'saphir'] : ['emeraude'],
      jeu: frlg ? 'rouge_feu' : rs ? 'rubis' : 'emeraude', langues: false,
      dresseur: { brut: b.slice(s[0], s[0] + 7), tid, sid }, pokemon
    };
  }

  // Déchiffre les 48 octets de données d'un Pokémon Gen 3 et range les sous-blocs G, A, E, M
  function dechiffrer3(d) {
    const pid = u32(d, 0);
    const otid = u32(d, 4);
    const cle = (pid ^ otid) >>> 0;
    const clair = new Uint8Array(48);
    for (let i = 0; i < 48; i += 4) {
      const v = (u32(d, 0x20 + i) ^ cle) >>> 0;
      clair[i] = v & 0xFF; clair[i + 1] = (v >>> 8) & 0xFF; clair[i + 2] = (v >>> 16) & 0xFF; clair[i + 3] = v >>> 24;
    }
    let controle = 0;
    for (let i = 0; i < 48; i += 2) controle = (controle + u16(clair, i)) & 0xFFFF;
    const ordre = ORDRES3[pid % 24];
    const bloc = (lettre) => clair.slice(ordre.indexOf(lettre) * 12, ordre.indexOf(lettre) * 12 + 12);
    return { pid, otid, valide: controle === u16(d, 0x1C), G: bloc('G'), A: bloc('A'), E: bloc('E'), M: bloc('M') };
  }

  // --- Générations 4 et 5 ---------------------------------------------------------------------------------------
  // Footer d'un bloc Gen 4 : taille (u32) à fin - 0xC, puis la marque du SDK
  const FOOTERS4 = [
    { jeux: ['diamant', 'perle'], general: 0xC100, stockage: 0xC100, tailleStockage: 0x121E0, equipe: 0x98, dresseur: 0x64, boite: (i) => 4 + i * 0xFF0 },
    { jeux: ['platine'], general: 0xCF2C, stockage: 0xCF2C, tailleStockage: 0x121E4, equipe: 0xA0, dresseur: 0x68, boite: (i) => 4 + i * 0xFF0 },
    { jeux: ['or_heartgold', 'argent_soulsilver'], general: 0xF628, stockage: 0xF700, tailleStockage: 0x12310, equipe: 0x98, dresseur: 0x64, boite: (i) => i * 0x1000 }
  ];
  const PARTITION4 = 0x40000;

  function blocValide4(b, debut, taille) {
    const fin = debut + taille;
    if (fin > b.length) return false;
    const marque = u32(b, fin - 8);
    return u32(b, fin - 0xC) === taille && (marque === 0x20060623 || marque === 0x20070903);
  }
  // Copie la plus récente d'un bloc (deux copies, à 0 et à 0x40000) : compteurs à fin - 0x14
  function blocActif4(b, debut, taille) {
    const v1 = blocValide4(b, debut, taille);
    const v2 = blocValide4(b, debut + PARTITION4, taille);
    if (!v1 && !v2) return -1;
    if (!v2) return debut;
    if (!v1) return debut + PARTITION4;
    const o1 = debut + taille - 0x14;
    const o2 = o1 + PARTITION4;
    const comparer = (a, c) => (a === 0xFFFFFFFF ? -1 : c === 0xFFFFFFFF ? 1 : a > c ? 1 : a < c ? -1 : 0);
    const majeur = comparer(u32(b, o1), u32(b, o2));
    if (majeur) return majeur > 0 ? debut : debut + PARTITION4;
    return comparer(u32(b, o1 + 4), u32(b, o2 + 4)) < 0 ? debut + PARTITION4 : debut;
  }

  function lireGen4(b) {
    for (const f of FOOTERS4) {
      const general = blocActif4(b, 0, f.general);
      if (general < 0) continue;
      const stockage = blocActif4(b, f.stockage, f.tailleStockage);
      const pokemon = [];
      const nombre = Math.min(6, b[general + f.equipe - 4]);
      for (let i = 0; i < nombre; i++) {
        const o = general + f.equipe + i * 236;
        pokemon.push({ gen: 4, lieu: 'Équipe', place: i, partie: true, donnees: b.slice(o, o + 236) });
      }
      if (stockage >= 0) {
        for (let boite = 0; boite < 18; boite++) {
          for (let place = 0; place < 30; place++) {
            const o = stockage + f.boite(boite) + place * 136;
            const donnees = b.slice(o, o + 136);
            if (u32(donnees, 0) === 0 && u16(donnees, 6) === 0) continue;
            pokemon.push({ gen: 4, lieu: `Boîte ${boite + 1}`, place, partie: false, donnees });
          }
        }
      }
      const t = general + f.dresseur;
      return {
        generation: 4, choixJeux: f.jeux, jeu: f.jeux[0], langues: false,
        dresseur: { brut: b.slice(t, t + 16), tid: u16(b, t + 0x10), sid: u16(b, t + 0x12) }, pokemon
      };
    }
    return null;
  }

  function crc16(b, debut, longueur) {
    let haut = 0xFF;
    let bas = 0xFF;
    for (let i = debut; i < debut + longueur; i++) {
      let x = b[i] ^ haut;
      x ^= x >> 4;
      haut = (bas ^ (x >> 3) ^ (x << 4)) & 0xFF;
      bas = (x ^ (x << 5)) & 0xFF;
    }
    return (haut << 8) | bas;
  }

  function lireGen5(b) {
    let jeux = null;
    for (const [taille, info, choix] of [[0x24000, 0x8C, ['noir', 'blanc']], [0x26000, 0x94, ['noir_2', 'blanc_2']]]) {
      const debut = taille - 0x100;
      if (u16(b, debut + info + 0x10 - 2) === crc16(b, debut, info)) jeux = choix;
    }
    if (!jeux) return null;
    const pokemon = [];
    const nombre = Math.min(6, b[0x18E00 + 4]);
    for (let i = 0; i < nombre; i++) {
      const o = 0x18E00 + 8 + i * 220;
      pokemon.push({ gen: 5, lieu: 'Équipe', place: i, partie: true, donnees: b.slice(o, o + 220) });
    }
    for (let boite = 0; boite < 24; boite++) {
      for (let place = 0; place < 30; place++) {
        const o = 0x400 + boite * 0x1000 + place * 136;
        const donnees = b.slice(o, o + 136);
        if (u32(donnees, 0) === 0 && u16(donnees, 6) === 0) continue;
        pokemon.push({ gen: 5, lieu: `Boîte ${boite + 1}`, place, partie: false, donnees });
      }
    }
    return {
      generation: 5, choixJeux: jeux, jeu: jeux[0], langues: false,
      dresseur: { brut: b.slice(0x19404, 0x19414), tid: u16(b, 0x19414), sid: u16(b, 0x19416) }, pokemon
    };
  }

  // --- Boundless Black 2 (hack de Noir 2 : 1025 espèces, 40 boîtes) ------------------------------------------------
  // Sauvegarde de 1 Mo : deux copies (0 et 0xC5000) avec une table des CRC à 0x36200, et un bloc « B2DEXEXT »
  // (0x80000 ou 0xA0000) propre au hack. Les espèces après Genesect, quelques talents et objets ont des numéros
  // internes différents du Pokédex national : tables ci-dessous (relevées dans le jeu par bb2-save-editor, GPL-3.0).
  const BB2 = {"especes":{"710":656,"711":657,"712":658,"713":661,"714":662,"715":663,"716":669,"717":670,"718":671,"719":674,"720":675,"721":742,"722":743,"723":744,"724":745,"725":819,"726":820,"727":862,"728":919,"729":920,"730":921,"731":922,"732":923,"733":928,"734":929,"735":930,"736":980,"737":690,"738":691,"739":751,"740":752,"741":767,"742":768,"743":833,"744":834,"745":846,"746":847,"747":938,"748":939,"749":960,"750":961,"751":672,"752":673,"753":749,"754":750,"755":821,"756":822,"757":823,"758":827,"759":828,"760":915,"761":916,"762":917,"763":918,"764":926,"765":927,"766":940,"767":941,"768":781,"769":659,"770":660,"771":831,"772":832,"773":835,"774":836,"775":682,"776":683,"777":734,"778":735,"779":771,"780":965,"781":966,"782":684,"783":685,"784":837,"785":838,"786":839,"787":702,"788":731,"789":732,"790":733,"791":736,"792":737,"793":738,"794":843,"795":844,"796":872,"797":873,"798":932,"799":933,"800":934,"801":667,"802":668,"803":694,"804":695,"805":924,"806":925,"807":759,"808":760,"809":650,"810":651,"811":652,"812":653,"813":654,"814":655,"815":686,"816":687,"817":950,"818":764,"819":757,"820":758,"821":747,"822":748,"823":779,"824":863,"825":852,"826":853,"827":878,"828":879,"829":848,"830":849,"831":935,"832":936,"833":937,"834":957,"835":958,"836":959,"837":904,"838":753,"839":754,"840":856,"841":857,"842":858,"843":714,"844":715,"845":850,"846":851,"847":707,"848":777,"849":944,"850":945,"851":969,"852":970,"853":903,"854":859,"855":860,"856":861,"857":962,"858":948,"859":949,"860":692,"861":693,"862":829,"863":830,"864":870,"865":845,"866":871,"867":677,"868":678,"869":942,"870":943,"871":755,"872":756,"873":778,"874":704,"875":705,"876":706,"877":876,"878":968,"879":703,"880":769,"881":946,"882":840,"883":664,"884":665,"885":666,"886":953,"887":824,"888":825,"889":826,"890":877,"891":955,"892":956,"893":967,"894":696,"895":697,"896":854,"897":855,"898":761,"899":762,"900":763,"901":679,"902":680,"903":681,"904":999,"905":1000,"906":954,"907":739,"908":740,"909":766,"910":813,"911":814,"912":815,"913":868,"914":869,"915":676,"916":710,"917":711,"918":708,"919":709,"920":951,"921":952,"922":701,"923":700,"924":981,"925":973,"926":971,"927":972,"928":774,"929":741,"930":931,"931":776,"932":884,"933":775,"934":885,"935":886,"936":887,"937":963,"938":964,"939":746,"940":977,"941":978,"942":782,"943":783,"944":784,"945":875,"946":780,"947":688,"948":689,"949":976,"950":712,"951":713,"952":841,"953":842,"954":983,"955":975,"956":883,"957":882,"958":902,"959":897,"960":717,"961":786,"962":892,"963":698,"964":699,"965":890,"966":788,"967":719,"968":1015,"969":787,"970":773,"971":802,"972":896,"973":900,"974":795,"975":724,"976":770,"977":722,"978":723,"979":725,"980":726,"981":727,"982":728,"983":729,"984":730,"985":810,"986":811,"987":812,"988":816,"989":817,"990":818,"991":906,"992":907,"993":908,"994":909,"995":910,"996":911,"997":912,"998":913,"999":914,"1000":716,"1001":791,"1002":792,"1003":888,"1004":889,"1005":998,"1006":1007,"1007":1008,"1008":718,"1009":899,"1010":979,"1011":901,"1012":785,"1013":801,"1014":1001,"1015":1003,"1016":1004,"1017":794,"1018":793,"1019":865,"1020":1018,"1021":721,"1022":765,"1023":864,"1024":866,"1025":880,"1026":881,"1027":996,"1028":997,"1029":1016,"1030":905,"1031":982,"1032":807,"1033":974,"1034":1011,"1035":1013,"1036":1019,"1037":796,"1038":797,"1039":798,"1040":799,"1041":803,"1042":804,"1043":805,"1044":806,"1045":808,"1046":809,"1047":893,"1048":898,"1049":947,"1050":1012,"1051":1017,"1052":789,"1053":790,"1054":800,"1055":984,"1056":985,"1057":986,"1058":987,"1059":988,"1060":989,"1061":1005,"1062":1009,"1063":1020,"1064":1021,"1065":720,"1066":772,"1067":867,"1068":874,"1069":891,"1070":894,"1071":895,"1072":990,"1073":991,"1074":992,"1075":993,"1076":994,"1077":995,"1078":1002,"1079":1006,"1080":1010,"1081":1014,"1082":1022,"1083":1023,"1084":1024,"1085":1025},"talents":{"267":266,"299":300,"300":306,"301":299,"302":305,"304":307,"305":308,"306":309,"307":310,"308":0,"309":0,"310":0,"311":0,"312":0,"313":0,"314":0,"400":0,"401":0,"402":0,"403":0,"404":0,"405":0,"406":0,"407":0,"408":0,"409":0,"410":0,"411":0,"412":0,"413":0},"objets":{"431":0,"639":656,"640":657,"641":658,"642":659,"643":660,"644":661,"645":662,"646":663,"647":664,"648":665,"649":666,"650":667,"651":668,"652":669,"653":670,"654":671,"655":672,"656":673,"657":674,"658":675,"659":676,"660":677,"661":678,"662":679,"663":680,"664":681,"665":682,"666":683,"667":684,"668":685,"669":752,"670":753,"671":754,"672":755,"673":756,"674":757,"675":758,"676":759,"677":760,"678":761,"679":762,"680":763,"681":764,"682":767,"683":768,"684":769,"685":770,"686":2559,"687":2560,"688":2561,"689":2562,"690":2563,"691":2564,"692":2565,"693":2566,"694":2567,"695":2568,"696":2569,"697":2570,"698":2571,"699":2572,"700":2573,"701":2574,"702":2575,"703":2576,"704":2577,"705":2578,"706":2579,"707":2580,"708":2581,"709":2582,"710":2583,"711":2584,"712":2585,"713":2586,"714":2587,"715":2635,"716":2636,"717":2637,"718":2638,"719":2639,"720":2640,"721":2641,"722":2642,"723":2643,"724":2644,"725":2645,"726":2646,"727":2647,"728":2648,"729":2649,"730":2650,"731":1611,"732":647,"733":646,"734":1117,"735":1116,"736":2402,"737":2482,"738":2344,"739":1861,"740":849,"741":1692,"742":1880,"743":1691,"744":1253,"745":2403,"746":1109,"747":2137,"748":1857,"749":1231,"750":1232,"751":1233,"752":1234,"753":1235,"754":1236,"755":1237,"756":1238,"757":1239,"758":1240,"759":1241,"760":1242,"761":1243,"762":1244,"763":1245,"764":1246,"765":1247,"766":1248,"767":1249,"768":1250,"769":1251,"770":645,"771":1606,"772":1777,"773":1778,"774":1103,"775":1104,"776":2407,"777":2408,"778":2406,"779":2405,"780":765,"781":904,"782":905,"783":906,"784":907,"785":908,"786":909,"787":910,"788":911,"789":912,"790":913,"791":914,"792":915,"793":916,"794":917,"795":918,"796":919,"797":920,"798":644,"799":943,"800":944,"801":943,"802":944,"803":879,"804":1590,"805":1590,"806":853,"807":854,"808":855,"809":856,"810":1858,"811":795,"812":796,"813":640,"814":1120,"815":639,"816":650,"817":1582,"818":1592,"819":881,"820":882,"821":883,"822":884,"823":2479,"850":0,"851":0,"852":0,"853":0,"854":0,"855":0,"856":0,"857":0,"858":0,"859":0,"860":0,"861":0,"862":0,"863":0,"864":0,"865":0,"866":0,"867":0,"868":0,"869":0,"870":0,"871":0,"872":0,"873":0,"874":0,"875":0,"876":0,"877":0,"878":0,"879":0,"880":0,"881":0,"882":0,"883":0,"884":0,"885":0,"886":923,"887":0,"1000":708,"1001":773,"1002":452,"1003":0,"1004":0,"1024":690,"1025":691,"1026":692,"1027":693,"1028":694,"1029":2161,"1030":2162,"1031":2163,"1032":2164,"1033":2165,"1034":2166,"1035":2167,"1036":2168,"1037":2169,"1038":2170,"1039":2171,"1040":2172,"1041":2173,"1042":2174,"1043":2175,"1044":2176,"1045":2177,"1046":2178,"1047":2179,"1178":737},"lieux":{"154":"Flower Paradise","155":"Mt. Silver","156":"Mt. Silver Summit","157":"Mt. Silver Cave","158":"Mt. Silver Slopes","159":"Mt. Silver 3F","160":"Mt. Silver 1F","161":"Mt. Silver Foothills","162":"Mt. Silver Chamber A","163":"Mt. Silver Chamber B","164":"Ultra Deep Sea","165":"Ultra Forest","166":"Ultra Crater","167":"Ultra Desert","168":"Ultra Jungle","169":"Distortion World","170":"Alley Game Corner","171":"Faraway Island","172":"Badge Check Ruins","256":"Olivine City","257":"Route 29","258":"New Bark Town","259":"Cherrygrove City","260":"Route 30","261":"Route 31","262":"Violet City","263":"Route 31 Gate","264":"Route 32","265":"Route 33","266":"Azalea Town","267":"Route 34","268":"Goldenrod City","269":"Route 35","270":"Route 36","271":"Route 37","272":"Ecruteak City","273":"Route 38","274":"Route 39","275":"Route 35 Gate","276":"Route 46","277":"Ruins of Alph","278":"Route 42","279":"Mahogany Town","280":"Route 43","281":"Lake of Rage","282":"Route 44","283":"Blackthorn City","284":"Route 29 Gate","285":"Route 42 Gate","286":"Route 32 Gate","287":"Route 36 Gate","288":"Route 43 Gate","289":"Route 40","290":"Olivine Lighthouse","291":"Cianwood City","292":"Route 41","293":"Burned Tower","294":"Bellchime Trail","295":"Route 38 Gate","296":"Bell Tower","297":"Sprout Tower","298":"Union Cave","299":"Ilex Forest","300":"Ilex Forest Gate","301":"Slowpoke Well","302":"National Park","303":"National Park Gate","304":"Pokéathlon Dome","305":"Route 45","306":"Route 27","307":"Route 26","308":"Indigo Plateau","309":"Dragon's Den","310":"Cliff Edge Gate","311":"Mt. Mortar","312":"Tohjo Falls","313":"Victory Road","314":"Dark Cave","315":"Safari Zone Gate","316":"Route 48","317":"Safari Zone","318":"Route 28","319":"Mt. Silver","320":"Ice Path","321":"Sinjoh Ruins","322":"Route 47","323":"Cliff Cave","324":"Embedded Tower","325":"Whirl Islands"}};
  const BB2_MIROIR = 0xC5000;
  const BB2_TABLE = 0x36200;
  const BB2_FIN = 0x362C4;
  // blocs utiles : [début, longueur] (équipe, dresseur, boîtes 1-24 puis 25-40)
  const BB2_EQUIPE = [0x18E00, 0x534];
  const bb2Boite = (n) => (n < 24 ? 0x400 + n * 0x1000 : 0x25F00 + (n - 24) * 0x1000);
  const texteAscii = (b, o, n) => String.fromCharCode(...b.slice(o, o + n));

  function copieBB2(b, copie) {
    if (u32(b, copie + 0x362BC) !== 0x31053527 || u32(b, copie + 0x362B8) !== BB2_FIN) return false;
    if (crc16(b, copie + BB2_TABLE, 0xB4) !== u16(b, copie + 0x362C2)) return false;
    const [o, n] = BB2_EQUIPE;
    return crc16(b, copie + o, n) === u16(b, copie + o + n + 2);
  }

  function lireBoundless(b) {
    const fichier = b.length === 0x100000 || (b.length === 0x10007A && texteAscii(b, b.length - 16, 16) === '|-DESMUME SAVE-|');
    if (!fichier) return null;
    if (texteAscii(b, 0x80000, 8) !== 'B2DEXEXT' && texteAscii(b, 0xA0000, 8) !== 'B2DEXEXT') return null;
    const a = copieBB2(b, 0);
    const m = copieBB2(b, BB2_MIROIR);
    if (!a && !m) return null;
    const copie = a && (!m || u32(b, 0x362B4) >= u32(b, BB2_MIROIR + 0x362B4)) ? 0 : BB2_MIROIR;
    const s = b.slice(copie, copie + BB2_FIN);
    const pokemon = [];
    const nombre = Math.min(6, s[BB2_EQUIPE[0] + 4]);
    for (let i = 0; i < nombre; i++) {
      const o = BB2_EQUIPE[0] + 8 + i * 220;
      pokemon.push({ gen: 5, bb2: true, lieu: 'Équipe', place: i, partie: true, donnees: s.slice(o, o + 220) });
    }
    for (let boite = 0; boite < 40; boite++) {
      for (let place = 0; place < 30; place++) {
        const o = bb2Boite(boite) + place * 136;
        const donnees = s.slice(o, o + 136);
        if (u32(donnees, 0) === 0 && u16(donnees, 6) === 0) continue;
        pokemon.push({ gen: 5, bb2: true, lieu: `Boîte ${boite + 1}`, place, partie: false, donnees });
      }
    }
    return {
      generation: 5, hack: 'boundless_black_2', choixJeux: ['boundless_black_2'], jeu: 'boundless_black_2', langues: false,
      dresseur: { brut: s.slice(0x19404, 0x19414), tid: u16(s, 0x19414), sid: u16(s, 0x19416) }, pokemon
    };
  }

  // Déchiffre un Pokémon des générations 4 et 5 (136 octets, + 100 ou 84 octets en équipe)
  function dechiffrer45(d) {
    const x = Uint8Array.from(d);
    const pid = u32(x, 0);
    const lcg = (graine, debut, fin) => {
      for (let i = debut; i < fin; i += 2) {
        graine = (Math.imul(0x41C64E6D, graine) + 0x6073) >>> 0;
        const v = u16(x, i) ^ (graine >>> 16);
        x[i] = v & 0xFF; x[i + 1] = v >>> 8;
      }
    };
    lcg(u16(x, 6), 8, 136);
    if (x.length > 136) lcg(pid, 136, x.length);
    const sv = (pid >>> 13) & 31;
    const blocs = x.slice(8, 136);
    for (let i = 0; i < 4; i++) x.set(blocs.slice(ORDRES45[sv * 4 + i] * 32, ORDRES45[sv * 4 + i] * 32 + 32), 8 + i * 32);
    let somme = 0;
    for (let i = 8; i < 136; i += 2) somme = (somme + u16(x, i)) & 0xFFFF;
    return { x, pid, valide: somme === u16(x, 6) };
  }

  function texte16(b, o, longueur, gen) {
    let s = '';
    for (let i = 0; i < longueur; i += 2) {
      const v = u16(b, o + i);
      if (v === 0xFFFF || v === 0) break;
      const c = gen === 4 ? T.c4[v] || '' : String.fromCharCode(v);
      s += c === '\u246D' ? '♂' : c === '\u246E' ? '♀' : c === '\u3000' ? ' ' : c;
    }
    // lettres pleine chasse (Ｎｏｓｍｏ) -> lettres normales
    return s.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();
  }

  function nomLieu45(gen, numero) {
    const tranches = gen === 4 ? T.lieux4 : T.lieux5;
    const bases = Object.keys(tranches).map(Number).sort((a, c) => c - a);
    for (const base of bases) {
      if (numero >= base) {
        const nom = (tranches[String(base)][numero - base] || '').trim();
        return /^[－-]+$/.test(nom) ? '' : nom;
      }
    }
    return '';
  }

  function convertir45(brut, sauvegarde, index) {
    const { x, pid, valide } = dechiffrer45(brut.donnees);
    if (!valide) return { probleme: 'Pokémon abîmé (données invalides)' };
    const bb2 = !!brut.bb2;
    const interne = u16(x, 0x08);
    if (!interne) return { probleme: 'case vide' };
    const national = bb2 ? (BB2.especes[interne] ?? interne) : interne;
    if (national > (bb2 ? 1025 : 649)) return { probleme: 'espèce invalide' };
    // talent : Boundless Black 2 note l'octet haut à 0x43, marqué par « B2A\x01 » à 0x44
    const marqueTalent = bb2 && x[0x44] === 0x42 && x[0x45] === 0x32 && x[0x46] === 0x41 && x[0x47] === 0x01;
    const talentInterne = marqueTalent ? (x[0x43] << 8) | x[0x15] : x[0x15];
    const talent = bb2 ? (BB2.talents[talentInterne] ?? talentInterne) : talentInterne;
    const objetInterne = u16(x, 0x0A);
    const objet = bb2 ? (BB2.objets[objetInterne] ?? objetInterne) : objetInterne;
    const iv = u32(x, 0x38);
    if ((iv >>> 30) & 1) return { probleme: 'œuf (il doit éclore dans son jeu)' };
    const gen = brut.gen;
    const tid = u16(x, 0x0C);
    const sid = u16(x, 0x0E);
    const shiny = (tid ^ sid ^ (pid >>> 16) ^ (pid & 0xFFFF)) < 8;
    const surnomme = (iv >>> 31) & 1;
    const surnom = surnomme ? texte16(x, 0x48, 22, gen) : '';
    const ot = texte16(x, 0x68, 16, gen);
    const exp = u32(x, 0x10);
    const drapeaux = x[0x40];
    const genre = [1, 2, 0][(drapeaux >> 1) & 3] ?? 0;
    const forme = drapeaux >> 3;
    const nature = gen === 5 ? x[0x41] % 25 : pid % 25;
    const version = bb2 ? sauvegarde.jeu : VERSIONS[x[0x5F]] || sauvegarde.jeu;
    const ballePk = balle(gen === 4 ? Math.max(x[0x83], x[0x86]) : x[0x83], index);
    const lieuNumero = gen === 4 ? (u16(x, 0x46) || u16(x, 0x80)) : u16(x, 0x80);
    const niveauRencontre = x[0x84] & 0x7F;
    const annee = x[0x7B];
    const date = x[0x7C] ? Math.floor(Date.UTC(2000 + annee, x[0x7C] - 1, x[0x7D], 12) / 1000) : undefined;
    const lieuTexte = (bb2 && BB2.lieux[lieuNumero]) || nomLieu45(gen, lieuNumero);
    const rencontre = { lieu: lieuTexte, niveau: niveauRencontre, ...(date ? { date } : {}) };
    const empreinte = `g${gen}-${pid}-${tid}-${sid}-${national}`;
    // Feuilles d'Or (Or HeartGold / Argent SoulSilver) : octet 0x41, bits 0-4 = feuilles A à E, bit 5 = Couronne de Feuilles
    const bitsFeuilles = gen === 4 ? x[0x41] : 0;
    const feuilles = [0, 1, 2, 3, 4].filter((b) => (bitsFeuilles >> b) & 1).length;
    const couronne = !!((bitsFeuilles >> 5) & 1);
    const resultat = entreeDe(index, national, (fiche) => ({
      ...(feuilles ? { feuilles } : {}), ...(couronne ? { couronne: true } : {}),
      form: forme, level: brut.partie ? Math.max(1, Math.min(100, x[0x8C])) : niveau(exp, fiche.exp), shiny, gender: genre,
      nature: index.natures[nature], ability: index.talents[String(talent)] || fiche.talents[0],
      item: objet ? index.objets[String(objet)] : undefined,
      name: surnom && !estNomEspece(surnom, fiche) ? surnom : '', ot, tid, loyalty: x[0x14], ball: ballePk, exp,
      ivs: [0, 5, 10, 15, 20, 25].map((s) => (iv >>> s) & 31),
      evs: [0x18, 0x19, 0x1A, 0x1B, 0x1C, 0x1D].map((o) => x[o]),
      moves: [0x28, 0x2A, 0x2C, 0x2E].map((o, i) => {
        const m = u16(x, o);
        return m && index.attaques[String(m)] ? { id: index.attaques[String(m)], pp: x[0x30 + i] } : null;
      }).filter(Boolean)
    }), version, sauvegarde, rencontre);
    return { ...resultat, empreinte };
  }

  // --- GameCube : Colosseum et XD ---------------------------------------------------------------------------------
  const u16be_ = (b, o) => (b[o] << 8) | b[o + 1];
  const u32be = (b, o) => ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
  const s32be = (b, o) => (b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3];
  const TAILLE_COLO = 0x60000;
  const TAILLE_XD = 0x56000;
  const code = (b, o) => String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]);

  // .gci (en-tête de 0x40 octets) ou sauvegarde brute
  function lireGameCube(b) {
    if (b.length === TAILLE_COLO + 0x40 && code(b, 0).startsWith('GC6')) return lireColosseum(b.slice(0x40));
    if (b.length === TAILLE_XD + 0x40 && code(b, 0).startsWith('GXX')) return lireXD(b.slice(0x40));
    if (b.length === TAILLE_COLO && [0, 1, 2].every((i) => u32(b, 0x6000 + i * 0x1E000) === 0x101)) return lireColosseum(b);
    if (b.length === TAILLE_XD && [0, 1].every((i) => (u32(b, 0x6000 + i * 0x28000) & 0xFFFEFFFF) === 0x101)) return lireXD(b);
    return null;
  }

  // Carte mémoire entière : répertoire (blocs 1 et 2) et table d'allocation (blocs 3 et 4), blocs de 0x2000 octets
  function lireCarteMemoire(b) {
    const BLOC = 0x2000;
    if (b.length % BLOC || b.length < 5 * BLOC) return null;
    const repertoire = u16be_(b, BLOC + 0x1FFA) >= u16be_(b, 2 * BLOC + 0x1FFA) ? BLOC : 2 * BLOC;
    const table = u16be_(b, 3 * BLOC + 4) >= u16be_(b, 4 * BLOC + 4) ? 3 * BLOC : 4 * BLOC;
    for (let i = 0; i < 127; i++) {
      const e = repertoire + i * 0x40;
      const jeu = code(b, e);
      if (!jeu.startsWith('GC6') && !jeu.startsWith('GXX')) continue;
      const nombre = u16be_(b, e + 0x38);
      const morceaux = [];
      let bloc = u16be_(b, e + 0x36);
      for (let n = 0; n < nombre && bloc >= 5 && (bloc + 1) * BLOC <= b.length; n++) {
        morceaux.push(b.slice(bloc * BLOC, (bloc + 1) * BLOC));
        bloc = u16be_(b, table + 0x0A + (bloc - 5) * 2);
      }
      const donnees = new Uint8Array(morceaux.length * BLOC);
      morceaux.forEach((m, k) => donnees.set(m, k * BLOC));
      const sauvegarde = jeu.startsWith('GC6') ? (donnees.length >= TAILLE_COLO ? lireColosseum(donnees.slice(0, TAILLE_COLO)) : null)
        : (donnees.length >= TAILLE_XD ? lireXD(donnees.slice(0, TAILLE_XD)) : null);
      if (sauvegarde) return sauvegarde;
    }
    return null;
  }

  // SHA-1 (chiffrement des sauvegardes de Colosseum)
  function sha1(m) {
    const l = m.length;
    const n = ((l + 9 + 63) >> 6) << 6;
    const d = new Uint8Array(n);
    d.set(m);
    d[l] = 0x80;
    const bits = l * 8;
    d[n - 4] = (bits >>> 24) & 0xFF; d[n - 3] = (bits >>> 16) & 0xFF; d[n - 2] = (bits >>> 8) & 0xFF; d[n - 1] = bits & 0xFF;
    let h0 = 0x67452301, h1 = 0xEFCDAB89, h2 = 0x98BADCFE, h3 = 0x10325476, h4 = 0xC3D2E1F0;
    const w = new Int32Array(80);
    for (let o = 0; o < n; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = s32be(d, o + i * 4);
      for (let i = 16; i < 80; i++) { const x = w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16]; w[i] = (x << 1) | (x >>> 31); }
      let a = h0, b2 = h1, c = h2, e = h3, f = h4;
      for (let i = 0; i < 80; i++) {
        let k, g;
        if (i < 20) { g = (b2 & c) | (~b2 & e); k = 0x5A827999; }
        else if (i < 40) { g = b2 ^ c ^ e; k = 0x6ED9EBA1; }
        else if (i < 60) { g = (b2 & c) | (b2 & e) | (c & e); k = 0x8F1BBCDC; }
        else { g = b2 ^ c ^ e; k = 0xCA62C1D6; }
        const t = (((a << 5) | (a >>> 27)) + g + f + k + w[i]) | 0;
        f = e; e = c; c = (b2 << 30) | (b2 >>> 2); b2 = a; a = t;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b2) | 0; h2 = (h2 + c) | 0; h3 = (h3 + e) | 0; h4 = (h4 + f) | 0;
    }
    const r = new Uint8Array(20);
    [h0, h1, h2, h3, h4].forEach((h, i) => { r[i * 4] = h >>> 24; r[i * 4 + 1] = (h >>> 16) & 0xFF; r[i * 4 + 2] = (h >>> 8) & 0xFF; r[i * 4 + 3] = h & 0xFF; });
    return r;
  }

  function lireColosseum(b) {
    let meilleur = -1, compteur = -1;
    for (let i = 0; i < 3; i++) {
      const c = s32be(b, 0x6000 + i * 0x1E000 + 4);
      if (c > compteur) { compteur = c; meilleur = i; }
    }
    if (meilleur < 0) return null;
    const d = b.slice(0x6000 + meilleur * 0x1E000, 0x6000 + (meilleur + 1) * 0x1E000);
    // déchiffrement : clé = SHA-1 inversé, puis SHA-1 de chaque morceau chiffré
    let cle = d.slice(d.length - 20).map((x) => ~x & 0xFF);
    for (let o = 0x18; o + 20 <= d.length - 20; o += 20) {
      const suivante = sha1(d.slice(o, o + 20));
      for (let j = 0; j < 20; j++) d[o + j] ^= cle[j];
      cle = suivante;
    }
    const pokemon = [];
    for (let i = 0; i < 6; i++) {
      const o = 0xA8 + i * 312;
      if (u16be_(d, o)) pokemon.push({ gen: 'colo', lieu: 'Équipe', place: i, partie: true, donnees: d.slice(o, o + 312) });
    }
    for (let boite = 0; boite < 3; boite++) {
      const debut = 0xB90 + (30 * 312 + 0x14) * boite + 0x14;
      for (let place = 0; place < 30; place++) {
        const o = debut + place * 312;
        if (u16be_(d, o)) pokemon.push({ gen: 'colo', lieu: `Boîte ${boite + 1}`, place, partie: false, donnees: d.slice(o, o + 312) });
      }
    }
    return {
      generation: 3, gamecube: true, choixJeux: ['colosseum'], jeu: 'colosseum', langues: false,
      dresseur: { brut: d.slice(0x78, 0x78 + 20), tid: u16be_(d, 0xA6), sid: u16be_(d, 0xA4) }, pokemon
    };
  }

  function lireXD(b) {
    let meilleur = -1, compteur = -1;
    for (let i = 0; i < 2; i++) {
      const c = s32be(b, 0x6000 + i * 0x28000 + 4);
      if (c > compteur) { compteur = c; meilleur = i; }
    }
    if (meilleur < 0) return null;
    const d = b.slice(0x6000 + meilleur * 0x28000, 0x6000 + (meilleur + 1) * 0x28000);
    // déchiffrement : 4 clés de 16 bits, retirées mot par mot, puis brassées
    const cles = [0, 1, 2, 3].map((i) => u16be_(d, 0x08 + i * 2));
    for (let o = 0x10, i = 0; o < 0x27FD8; o += 2, i++) {
      const v = (u16be_(d, o) - cles[i & 3]) & 0xFFFF;
      d[o] = v >> 8; d[o + 1] = v & 0xFF;
      if ((i & 3) === 3) {
        const k3 = cles[3] + 0x13, k2 = cles[2] + 0x17, k1 = cles[1] + 0x29, k0 = cles[0] + 0x43;
        cles[3] = ((k0 >> 12) & 0xf) | ((k1 >> 8) & 0xf0) | ((k2 >> 4) & 0xf00) | (k3 & 0xf000);
        cles[2] = ((k0 >> 8) & 0xf) | ((k1 >> 4) & 0xf0) | (k2 & 0xf00) | ((k3 << 4) & 0xf000);
        cles[1] = ((k0 >> 4) & 0xf) | (k1 & 0xf0) | ((k2 << 4) & 0xf00) | ((k3 << 8) & 0xf000);
        cles[0] = (k0 & 0xf) | ((k1 << 4) & 0xf0) | ((k2 << 8) & 0xf00) | ((k3 << 12) & 0xf000);
      }
    }
    const sous = [];
    const longueurs = [];
    for (let i = 0; i < 16; i++) {
      longueurs.push(u16be_(d, 0x20 + 2 * i));
      sous.push((u16be_(d, 0x40 + 4 * i) | (u16be_(d, 0x40 + 4 * i + 2) << 16)) + 0xA8);
    }
    const dresseur = sous[1];
    const equipe = dresseur + 0x30;
    const boites = sous[2];
    const tailleObscur = longueurs[7] === 0x1E00 ? 60 : 72;
    const obscurs = (id) => {
      const o = sous[7] + id * tailleObscur;
      if (!id || o + tailleObscur > d.length || !u16be_(d, o + 0x1A)) return null; // entrée vide : Pokémon normal
      return { purifie: (d[o] >> 7) === 1, jauge: s32be(d, o + 0x24), exp: u32be(d, o + 4) >>> 12 };
    };
    const pokemon = [];
    for (let i = 0; i < 6; i++) {
      const o = equipe + i * 196;
      if (u16be_(d, o)) pokemon.push({ gen: 'xd', lieu: 'Équipe', place: i, partie: true, donnees: d.slice(o, o + 196), obscurs });
    }
    for (let boite = 0; boite < 8; boite++) {
      const debut = boites + (30 * 196 + 0x14) * boite + 20;
      for (let place = 0; place < 30; place++) {
        const o = debut + place * 196;
        if (o + 196 <= d.length && u16be_(d, o)) pokemon.push({ gen: 'xd', lieu: `Boîte ${boite + 1}`, place, partie: false, donnees: d.slice(o, o + 196), obscurs });
      }
    }
    return {
      generation: 3, gamecube: true, choixJeux: ['xd'], jeu: 'xd', langues: false,
      dresseur: { brut: d.slice(dresseur, dresseur + 20), tid: u16be_(d, dresseur + 0x2E), sid: u16be_(d, dresseur + 0x2C) }, pokemon
    };
  }

  function texteGc(b, o, longueur) {
    let s = '';
    for (let i = 0; i < longueur; i += 2) {
      const v = u16be_(b, o + i);
      if (!v) break;
      s += String.fromCharCode(v);
    }
    return s.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();
  }

  // Lieu de Colosseum ou de XD : la liste commune donne « Lieu (C) / Lieu (XD) »
  function lieuGc(numero, jeu) {
    const nom = (T.lieuxCxd[numero] || '').trim();
    if (!nom || nom.startsWith('(')) return nom.replace(/^\(|\)$/g, '');
    const parties = nom.split(' / ');
    const marque = jeu === 'xd' ? '(XD)' : '(C)';
    const choisie = parties.find((p) => p.includes(marque)) || parties.find((p) => !/\((C|XD)\)/.test(p));
    if (!choisie) return '';
    return choisie.replace(/ ?\((C|XD)\)/g, '').trim();
  }

  function convertirGc(brut, sauvegarde, index) {
    const d = brut.donnees;
    const colo = brut.gen === 'colo';
    const ofs = colo
      ? { pid: 0x04, version: 0x08, lieu: 0x0C, nivLieu: 0x0E, balle: 0x0F, sid: 0x14, tid: 0x16, ot: 0x18, surnom: 0x44, exp: 0x5C,
        niveau: 0x60, attaques: 0x78, objet: 0x88, ev: 0x98, iv: 0xA4, bonheur: 0xB0 }
      : { pid: 0x28, version: 0x34, lieu: 0x08, nivLieu: 0x0E, balle: 0x0F, sid: 0x24, tid: 0x26, ot: 0x38, surnom: 0x64, exp: 0x20,
        niveau: 0x11, attaques: 0x80, objet: 0x02, ev: 0x9C, iv: colo ? 0 : 0xA8, bonheur: 0x06 };
    const oeuf = colo ? d[0xCB] === 1 : (d[0x1D] >> 7) & 1;
    if (oeuf) return { probleme: 'œuf (il doit éclore dans son jeu)' };
    if (colo ? d[0xCD] !== 0 : (d[0x1D] >> 5) & 1) return { probleme: 'Pokémon abîmé (données invalides)' };
    const national = T.g3[u16be_(d, 0)] || 0;
    if (!national) return { probleme: 'espèce invalide' };
    const pid = u32be(d, ofs.pid);
    const tid = u16be_(d, ofs.tid);
    const sid = u16be_(d, ofs.sid);
    const shiny = (tid ^ sid ^ (pid >>> 16) ^ (pid & 0xFFFF)) < 8;
    const version = d[ofs.version] === 11 ? sauvegarde.jeu : VERSIONS_GC[d[ofs.version]] || sauvegarde.jeu;
    const exp = u32be(d, ofs.exp);
    const objet3 = u16be_(d, ofs.objet);
    const moderne = objet3 ? T.objets3[objet3] : null;
    // EV et IV GameCube : PV, Attaque, Défense, Atq. Spé., Déf. Spé., Vitesse -> ordre du projet (Vitesse avant Atq. Spé.)
    const lire6 = (o, pas) => [0, 1, 2, 3, 4, 5].map((i) => (pas === 2 ? u16be_(d, o + i * 2) : d[o + i]) & 0xFF);
    const reordonner = (v) => [v[0], v[1], v[2], v[5], v[3], v[4]];
    const evs = reordonner(lire6(ofs.ev, 2));
    const ivs = reordonner(lire6(ofs.iv, colo ? 2 : 1)).map((v) => Math.min(31, v));
    const abilite = colo ? d[0xCC] === 1 : (d[0x1D] >> 6) & 1;
    const obscuresTable = colo ? OBSCURES_COLO : OBSCURES_XD;
    const attaques = [0, 1, 2, 3].map((i) => ({ id: u16be_(d, ofs.attaques + i * 4), pp: d[ofs.attaques + i * 4 + 2] })).filter((m) => m.id);
    // état Obscur
    let obscur = null;
    let purifie = false;
    const idObscur = u16be_(d, colo ? 0xD8 : 0xBA);
    if (idObscur) {
      if (colo) {
        const purification = s32be(d, 0xDC);
        if (purification === -100) purifie = true;
        else obscur = { jauge: Math.max(0, purification), exp: 0 };
      } else {
        const info = brut.obscurs(idObscur);
        if (info && info.purifie) purifie = true;
        else if (info) obscur = { jauge: Math.max(0, info.jauge), exp: info.exp };
      }
    }
    if (obscur) {
      obscur.id = `${sauvegarde.jeu}_${idObscur}`;
      obscur.moves = attaques.filter((m) => obscuresTable[m.id]).map((m) => obscuresTable[m.id]);
      obscur.saved = attaques.filter((m) => !obscuresTable[m.id] && m.id <= 354 && index.attaques[String(m.id)]).map((m) => index.attaques[String(m.id)]);
    }
    const rencontre = { lieu: lieuGc(u16be_(d, ofs.lieu), version === sauvegarde.jeu ? sauvegarde.jeu : ''), niveau: d[ofs.nivLieu] };
    if (version !== sauvegarde.jeu) rencontre.lieu = '';
    const surnom = texteGc(d, ofs.surnom, 22);
    const empreinte = `gc-${pid}-${tid}-${sid}-${national}`;
    const resultat = entreeDe(index, national, (fiche) => {
      const femelles = fiche.femelles;
      const genre = femelles < 0 ? 0 : femelles === 0 ? 1 : femelles >= 100 ? 2 : ((pid & 0xFF) < Math.round((femelles * 256) / 100) - 1 ? 2 : 1);
      let forme = 0;
      if (national === 201) forme = ((((pid >>> 24) & 3) << 6) | (((pid >>> 16) & 3) << 4) | (((pid >>> 8) & 3) << 2) | (pid & 3)) % 28;
      return {
        form: forme, level: Math.max(1, Math.min(100, d[ofs.niveau] || niveau(exp, fiche.exp))), shiny, gender: genre,
        nature: index.natures[pid % 25], ability: fiche.talents[abilite] || fiche.talents[0],
        item: moderne ? index.objets[String(moderne)] : undefined,
        name: estNomEspece(surnom, fiche) ? '' : surnom, ot: texteGc(d, ofs.ot, 22), tid, loyalty: d[ofs.bonheur + 1],
        ball: BALLS[d[ofs.balle]] || 'poke_ball', exp, ivs, evs,
        moves: attaques.map((m) => {
          const sym = obscuresTable[m.id] || (m.id <= 354 ? index.attaques[String(m.id)] : null);
          return sym ? { id: sym, pp: m.pp } : null;
        }).filter(Boolean),
        ...(obscur ? { obscur } : {}), ...(purifie ? { purifie: true } : {})
      };
    }, version, sauvegarde, rencontre);
    return { ...resultat, empreinte };
  }

  // --- Générations 6 et 7 ---------------------------------------------------------------------------------------
  const FORMATS67 = [
    { taille: 0x65600, gen: 6, jeux: ['x', 'y'], equipe: 0x14200, boites: 0x22600, statut: 0x14000, ot: 0x48, nbBoites: 31 },
    { taille: 0x76000, gen: 6, jeux: ['rubis_omega', 'saphir_alpha'], equipe: 0x14200, boites: 0x33000, statut: 0x14000, ot: 0x48, nbBoites: 31 },
    { taille: 0x6BE00, gen: 7, jeux: ['soleil', 'lune'], equipe: 0x1400, boites: 0x4E00, statut: 0x1200, ot: 0x38, nbBoites: 32 },
    { taille: 0x6CC00, gen: 7, jeux: ['ultra_soleil', 'ultra_lune'], equipe: 0x1600, boites: 0x5200, statut: 0x1400, ot: 0x38, nbBoites: 32 }
  ];

  function lireGen67(b) {
    const f = FORMATS67.find((x) => x.taille === b.length);
    if (!f || u32(b, b.length - 0x1F0) !== 0x42454546) return null; // « BEEF »
    const pokemon = [];
    const nombre = Math.min(6, b[f.equipe + 6 * 260]);
    for (let i = 0; i < nombre; i++) {
      const o = f.equipe + i * 260;
      pokemon.push({ gen: f.gen, lieu: 'Équipe', place: i, partie: true, donnees: b.slice(o, o + 260) });
    }
    for (let boite = 0; boite < f.nbBoites; boite++) {
      for (let place = 0; place < 30; place++) {
        const o = f.boites + (boite * 30 + place) * 232;
        const donnees = b.slice(o, o + 232);
        if (u32(donnees, 0) === 0 && u16(donnees, 6) === 0) continue;
        pokemon.push({ gen: f.gen, lieu: `Boîte ${boite + 1}`, place, partie: false, donnees });
      }
    }
    const version = VERSIONS[b[f.statut + 4]];
    return {
      generation: f.gen, choixJeux: f.jeux, jeu: f.jeux.includes(version) ? version : f.jeux[0], langues: false,
      dresseur: { brut: b.slice(f.statut + f.ot, f.statut + f.ot + 26), tid: u16(b, f.statut), sid: u16(b, f.statut + 2) }, pokemon
    };
  }

  // Déchiffre un Pokémon des générations 6 et 7 (232 octets, 260 en équipe) : clé = constante de chiffrement
  function dechiffrer67(d) {
    const x = Uint8Array.from(d);
    const ec = u32(x, 0);
    const lcg = (graine, debut, fin) => {
      for (let i = debut; i < fin; i += 2) {
        graine = (Math.imul(0x41C64E6D, graine) + 0x6073) >>> 0;
        const v = u16(x, i) ^ (graine >>> 16);
        x[i] = v & 0xFF; x[i + 1] = v >>> 8;
      }
    };
    lcg(ec, 8, 232);
    if (x.length > 232) lcg(ec, 232, x.length);
    const sv = (ec >>> 13) & 31;
    const blocs = x.slice(8, 232);
    for (let i = 0; i < 4; i++) x.set(blocs.slice(ORDRES45[sv * 4 + i] * 56, ORDRES45[sv * 4 + i] * 56 + 56), 8 + i * 56);
    let somme = 0;
    for (let i = 8; i < 232; i += 2) somme = (somme + u16(x, i)) & 0xFFFF;
    return { x, valide: somme === u16(x, 6) };
  }

  function texte67(b, o, longueur) {
    let s = '';
    for (let i = 0; i < longueur; i += 2) {
      const v = u16(b, o + i);
      if (!v || v === 0xFFFF) break;
      s += v === 0xE08E ? '♂' : v === 0xE08F ? '♀' : String.fromCharCode(v);
    }
    return s.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();
  }

  function nomLieuTranches(tranches, numero) {
    const bases = Object.keys(tranches).map(Number).sort((a, c) => c - a);
    for (const base of bases) {
      if (numero >= base) {
        const nom = (tranches[String(base)][numero - base] || '').trim();
        return /^[－-]+$/.test(nom) || nom.startsWith('[~') ? '' : nom;
      }
    }
    return '';
  }

  function convertir67(brut, sauvegarde, index) {
    const { x, valide } = dechiffrer67(brut.donnees);
    if (!valide) return { probleme: 'Pokémon abîmé (données invalides)' };
    const national = u16(x, 0x08);
    if (!national) return { probleme: 'case vide' };
    if (national > 809) return { probleme: 'espèce invalide' };
    const iv = u32(x, 0x74);
    if ((iv >>> 30) & 1) return { probleme: 'œuf (il doit éclore dans son jeu)' };
    const gen = brut.gen;
    const pid = u32(x, 0x18);
    const tid = u16(x, 0x0C);
    const sid = u16(x, 0x0E);
    const shiny = (tid ^ sid ^ (pid >>> 16) ^ (pid & 0xFFFF)) < 16;
    const surnom = (iv >>> 31) & 1 ? texte67(x, 0x40, 26) : '';
    const exp = u32(x, 0x10);
    const drapeaux = x[0x1D];
    const genre = [1, 2, 0][(drapeaux >> 1) & 3] ?? 0;
    const version = VERSIONS[x[0xDF]] || sauvegarde.jeu;
    const annee = x[0xD4];
    const date = x[0xD5] ? Math.floor(Date.UTC(2000 + annee, x[0xD5] - 1, x[0xD6], 12) / 1000) : undefined;
    const lieu = nomLieuTranches(gen === 6 ? T.lieux6 : T.lieux7, u16(x, 0xDA));
    const rencontre = { lieu, niveau: x[0xDD] & 0x7F, ...(date ? { date } : {}) };
    const empreinte = `g${gen}-${u32(x, 0)}-${pid}-${tid}-${sid}-${national}`;
    const resultat = entreeDe(index, national, (fiche) => ({
      form: drapeaux >> 3, level: brut.partie ? Math.max(1, Math.min(100, x[0xEC])) : niveau(exp, fiche.exp), shiny, gender: genre,
      nature: index.natures[x[0x1C] % 25], ability: index.talents[String(x[0x14])] || fiche.talents[0],
      item: u16(x, 0x0A) ? index.objets[String(u16(x, 0x0A))] : undefined,
      name: surnom && !estNomEspece(surnom, fiche) ? surnom : '', ot: texte67(x, 0xB0, 26), tid, loyalty: x[0xCA],
      ball: balle(x[0xDC], index), exp,
      ivs: [0, 5, 10, 15, 20, 25].map((s) => (iv >>> s) & 31),
      evs: [0x1E, 0x1F, 0x20, 0x21, 0x22, 0x23].map((o) => x[o]),
      moves: [0x5A, 0x5C, 0x5E, 0x60].map((o, i) => {
        const m = u16(x, o);
        return m && index.attaques[String(m)] ? { id: index.attaques[String(m)], pp: x[0x62 + i] } : null;
      }).filter(Boolean)
    }), version, sauvegarde, rencontre);
    return { ...resultat, empreinte };
  }

  // --- Générations 8 et 9 (Switch) ---------------------------------------------------------------------------------
  const XORPAD = [0xA0,0x92,0xD1,0x06,0x07,0xDB,0x32,0xA1,0xAE,0x01,0xF5,0xC5,0x1E,0x84,0x4F,0xE3,0x53,0xCA,0x37,0xF4,0xA7,0xB0,0x4D,0xA0,0x18,0xB7,0xC2,0x97,0xDA,0x5F,0x53,0x2B,0x75,0xFA,0x48,0x16,0xF8,0xD4,0x8A,0x6F,0x61,0x05,0xF4,0xE2,0xFD,0x04,0xB5,0xA3,0x0F,0xFC,0x44,0x92,0xCB,0x32,0xE6,0x1B,0xB9,0xB1,0x2E,0x01,0xB0,0x56,0x53,0x36,0xD2,0xD1,0x50,0x3D,0xDE,0x5B,0x2E,0x0E,0x52,0xFD,0xDF,0x2F,0x7B,0xCA,0x63,0x50,0xA4,0x67,0x5D,0x23,0x17,0xC0,0x52,0xE1,0xA6,0x30,0x7C,0x2B,0xB6,0x70,0x36,0x5B,0x2A,0x27,0x69,0x33,0xF5,0x63,0x7B,0x36,0x3F,0x26,0x9B,0xA3,0xED,0x7A,0x53,0x00,0xA4,0x48,0xB3,0x50,0x9E,0x14,0xA0,0x52,0xDE,0x7E,0x10,0x2B,0x1B,0x77,0x6E];
  const TAILLES_TYPE = { 8: 1, 9: 2, 10: 4, 11: 8, 12: 1, 13: 2, 14: 4, 15: 8, 16: 4, 17: 8, 3: 1 };

  // Blocs « SCBlock » d'une sauvegarde Épée/Bouclier, Légendes Arceus, Écarlate/Violet, Légendes Z-A
  function blocsSwitch(b) {
    if (b.length < 0x1000) return null;
    const d = b.slice(0, b.length - 32);
    for (let i = 0; i < d.length; i++) d[i] ^= XORPAD[i % 127];
    const blocs = new Map();
    let o = 0;
    try {
      while (o + 5 <= d.length) {
        const cle = u32(d, o);
        o += 4;
        let etat = cle >>> 0;
        let compteur = 0;
        const avancer = (x) => { x ^= x << 2; x >>>= 0; x ^= x >>> 15; x ^= x << 13; return x >>> 0; };
        let bits = etat; let n = 0; while (bits) { n += bits & 1; bits >>>= 1; }
        for (let i = 0; i < n; i++) etat = avancer(etat);
        const suivant = () => {
          const r = (etat >>> (compteur << 3)) & 0xFF;
          if (compteur === 3) { etat = avancer(etat); compteur = 0; } else compteur++;
          return r;
        };
        const suivant32 = () => (suivant() | (suivant() << 8) | (suivant() << 16) | (suivant() << 24)) >>> 0;
        const type = d[o++] ^ suivant();
        let taille;
        if (type >= 1 && type <= 3) { blocs.set(cle, { type }); continue; }
        if (type === 4) { taille = (u32(d, o) ^ suivant32()) >>> 0; o += 4; }
        else if (type === 5) {
          const nombre = (u32(d, o) ^ suivant32()) >>> 0; o += 4;
          const sous = d[o++] ^ suivant();
          taille = nombre * (TAILLES_TYPE[sous] || 1);
        } else if (TAILLES_TYPE[type]) taille = TAILLES_TYPE[type];
        else return null;
        if (taille > d.length - o) return null;
        const donnees = d.slice(o, o + taille);
        o += taille;
        for (let i = 0; i < donnees.length; i++) donnees[i] ^= suivant();
        blocs.set(cle, { type, donnees });
      }
    } catch (e) {
      return null;
    }
    return blocs.size > 10 ? blocs : null;
  }

  function lireSwitch(b) {
    const blocs = blocsSwitch(b);
    if (!blocs) return null;
    const bloc = (cle) => (blocs.get(cle) || {}).donnees;
    const pokemon = [];
    const lireBoites = (donnees, pas, taille, gen, nb = 40) => {
      if (!donnees) return;
      const boites = Math.min(nb, Math.floor(donnees.length / (pas * 30)));
      for (let boite = 0; boite < boites; boite++) {
        for (let place = 0; place < 30; place++) {
          const o = (boite * 30 + place) * pas;
          const x = donnees.slice(o, o + taille);
          if (u32(x, 0) === 0 && u16(x, 6) === 0) continue;
          pokemon.push({ gen, lieu: `Boîte ${boite + 1}`, place, partie: false, donnees: x });
        }
      }
    };
    const lireEquipe = (donnees, pas, taille, gen, compte) => {
      if (!donnees) return;
      const nombre = Math.min(6, compte === undefined ? 6 : compte);
      for (let i = 0; i < nombre; i++) {
        const x = donnees.slice(i * pas, i * pas + taille);
        if (u32(x, 0) === 0 && u16(x, 6) === 0) continue;
        pokemon.push({ gen, lieu: 'Équipe', place: i, partie: true, donnees: x });
      }
    };
    let statut, jeux, gen, ot, tidOfs;
    if (blocs.has(0x47E1CEAB)) {
      // Légendes Arceus : 0x168 octets par Pokémon (0x178 en équipe)
      gen = '8a'; jeux = ['legendes_arceus'];
      lireEquipe(bloc(0x2985fe5d), 0x178, 0x178, gen, (bloc(0x2985fe5d) || [])[6 * 0x178]);
      lireBoites(bloc(0x47E1CEAB), 0x168, 0x168, gen, 32);
      statut = bloc(0xf25c070e); ot = 0x20; tidOfs = 0x10;
    } else if (blocs.has(0x2985fe5d) && blocs.has(0x0d66012c)) {
      // Épée / Bouclier
      gen = 8; jeux = ['epee', 'bouclier'];
      lireEquipe(bloc(0x2985fe5d), 0x158, 0x158, gen, (bloc(0x2985fe5d) || [])[6 * 0x158]);
      lireBoites(bloc(0x0d66012c), 0x158, 0x158, gen, 32);
      statut = bloc(0xf25c070e); ot = 0xB0; tidOfs = 0xA0;
    } else if (blocs.has(0x3AA1A9AD) && blocs.has(0x0d66012c)) {
      const boites = bloc(0x0d66012c);
      const za = boites && boites.length % (30 * 0x198) === 0 && boites.length % (30 * 0x158) !== 0;
      statut = bloc(0xE3E89BD1); ot = 0x10; tidOfs = 0;
      if (za) {
        // Légendes Z-A : cases de 0x198 octets (Pokémon + 0x40), équipe de 0x1E0
        gen = '9a'; jeux = ['legendes_za'];
        lireEquipe(bloc(0x3AA1A9AD), 0x1E0, 0x158, gen);
        lireBoites(boites, 0x198, 0x158, gen, 32);
      } else {
        gen = 9; jeux = ['ecarlate', 'violet'];
        lireEquipe(bloc(0x3AA1A9AD), 0x158, 0x158, gen, (bloc(0x3AA1A9AD) || [])[6 * 0x158]);
        lireBoites(boites, 0x158, 0x158, gen, 32);
      }
    } else return null;
    const version = statut ? VERSIONS[statut[gen === 8 ? 0xA4 : tidOfs + 4]] : null;
    return {
      generation: String(gen).startsWith('9') ? 9 : 8, choixJeux: jeux, jeu: jeux.includes(version) ? version : jeux[0], langues: false,
      dresseur: { brut: statut ? statut.slice(ot, ot + 26) : new Uint8Array(2), tid: statut ? u16(statut, tidOfs) : 0, sid: statut ? u16(statut, tidOfs + 2) : 0 },
      pokemon
    };
  }

  // Diamant Étincelant / Perle Scintillante : sauvegarde non chiffrée
  function lireBDSP(b) {
    if (![0xE9828, 0xEDC20, 0xEED8C, 0xEF0A4].includes(b.length)) return null;
    const pokemon = [];
    const nombre = Math.min(6, b[0x14098 + 6 * 0x158]);
    for (let i = 0; i < nombre; i++) {
      const o = 0x14098 + i * 0x158;
      pokemon.push({ gen: '8b', lieu: 'Équipe', place: i, partie: true, donnees: b.slice(o, o + 0x158) });
    }
    for (let boite = 0; boite < 40; boite++) {
      for (let place = 0; place < 30; place++) {
        const o = 0x14EF4 + (boite * 30 + place) * 0x158;
        const x = b.slice(o, o + 0x158);
        if (u32(x, 0) === 0 && u16(x, 6) === 0) continue;
        pokemon.push({ gen: '8b', lieu: `Boîte ${boite + 1}`, place, partie: false, donnees: x });
      }
    }
    return {
      generation: 8, choixJeux: ['diamant_etincelant', 'perle_scintillante'], jeu: 'diamant_etincelant', langues: false,
      dresseur: { brut: b.slice(0x79BB4, 0x79BB4 + 26), tid: u16(b, 0x79BB4 + 0x1C), sid: u16(b, 0x79BB4 + 0x1E) }, pokemon
    };
  }

  // Déchiffre un Pokémon des générations 8 et 9 : blocs de 80 octets (88 pour Légendes Arceus)
  function dechiffrer89(d, stocke, bloc) {
    const x = Uint8Array.from(d);
    const ec = u32(x, 0);
    const lcg = (graine, debut, fin) => {
      for (let i = debut; i + 1 < fin; i += 2) {
        graine = (Math.imul(0x41C64E6D, graine) + 0x6073) >>> 0;
        const v = u16(x, i) ^ (graine >>> 16);
        x[i] = v & 0xFF; x[i + 1] = v >>> 8;
      }
    };
    lcg(ec, 8, stocke);
    if (x.length > stocke) lcg(ec, stocke, x.length);
    const sv = (ec >>> 13) & 31;
    const blocs = x.slice(8, stocke);
    for (let i = 0; i < 4; i++) x.set(blocs.slice(ORDRES45[sv * 4 + i] * bloc, ORDRES45[sv * 4 + i] * bloc + bloc), 8 + i * bloc);
    let somme = 0;
    for (let i = 8; i < stocke; i += 2) somme = (somme + u16(x, i)) & 0xFFFF;
    return { x, valide: somme === u16(x, 6) };
  }

  const TYPES_TERA = ['normal', 'fighting', 'flying', 'poison', 'ground', 'rock', 'bug', 'ghost', 'steel', 'fire', 'water',
    'grass', 'electric', 'psychic', 'ice', 'dragon', 'dark', 'fairy'];
  const typeTera = (v) => (v === 99 ? 'stellar' : TYPES_TERA[v]);
  const LIEUX89 = { 8: 'lieux8', '8b': 'lieux8b', '8a': 'lieux8a', 9: 'lieux9', '9a': 'lieux9a' };
  const LIEUX_VERSION = { epee: 'lieux8', bouclier: 'lieux8', legendes_arceus: 'lieux8a', diamant_etincelant: 'lieux8b',
    perle_scintillante: 'lieux8b', ecarlate: 'lieux9', violet: 'lieux9', legendes_za: 'lieux9a' };

  function convertir89(brut, sauvegarde, index) {
    const la = brut.gen === '8a';
    const neuf = String(brut.gen).startsWith('9');
    const { x, valide } = dechiffrer89(brut.donnees, la ? 0x168 : 0x148, la ? 88 : 80);
    if (!valide) return { probleme: 'Pokémon abîmé (données invalides)' };
    const interne = u16(x, 0x08);
    let national = interne;
    if (neuf && interne >= 917) {
      const ecart = T.g9[interne - 917];
      national = ecart === undefined ? interne : interne + ecart;
    }
    if (!national) return { probleme: 'case vide' };
    const ofs = la
      ? { nom: 0x60, attaques: 0x54, pp: 0x5C, iv: 0x94, version: 0xEE, ot: 0x110, bonheur: 0x12A, date: 0x134, balle: 0x137, lieu: 0x13A, nivLieu: 0x13D, niveau: 0x168 }
      : { nom: 0x58, attaques: 0x72, pp: 0x7A, iv: 0x8C, version: neuf ? 0xCE : 0xDE, ot: 0xF8, bonheur: 0x112, date: 0x11C, balle: 0x124, lieu: 0x122, nivLieu: 0x125, niveau: 0x148 };
    const iv = u32(x, ofs.iv);
    if ((iv >>> 30) & 1) return { probleme: 'œuf (il doit éclore dans son jeu)' };
    const pid = u32(x, 0x1C);
    const tid = u16(x, 0x0C);
    const sid = u16(x, 0x0E);
    const shiny = (tid ^ sid ^ (pid >>> 16) ^ (pid & 0xFFFF)) < 16;
    const surnom = (iv >>> 31) & 1 ? texte67(x, ofs.nom, 26) : '';
    const exp = u32(x, 0x10);
    const genre = [1, 2, 0][(x[0x22] >> (neuf ? 1 : 2)) & 3] ?? 0;
    const version = VERSIONS[x[ofs.version]] || sauvegarde.jeu;
    const date = x[ofs.date + 1] ? Math.floor(Date.UTC(2000 + x[ofs.date], x[ofs.date + 1] - 1, x[ofs.date + 2], 12) / 1000) : undefined;
    // lieu : liste du jeu d'origine (Pokémon venu d'un ancien jeu : liste de sa génération si le numéro y est propre)
    const famille = { diamant: 'lieux4', perle: 'lieux4', platine: 'lieux4', or_heartgold: 'lieux4', argent_soulsilver: 'lieux4',
      noir: 'lieux5', blanc: 'lieux5', noir_2: 'lieux5', blanc_2: 'lieux5', x: 'lieux6', y: 'lieux6', rubis_omega: 'lieux6',
      saphir_alpha: 'lieux6', soleil: 'lieux7', lune: 'lieux7', ultra_soleil: 'lieux7', ultra_lune: 'lieux7' };
    const numeroLieu = u16(x, ofs.lieu);
    const liste = LIEUX_VERSION[version] || (numeroLieu < 30000 && famille[version]) || LIEUX89[brut.gen];
    const tranches = T[liste];
    const rencontre = { lieu: nomLieuTranches(tranches, numeroLieu), niveau: x[ofs.nivLieu] & 0x7F, ...(date ? { date } : {}) };
    const empreinte = `g${brut.gen}-${u32(x, 0)}-${pid}-${tid}-${sid}-${national}`;
    // capacités propres aux jeux Switch (plugins gimmicks et overworld_pokemon du projet)
    const extras = {};
    if (brut.gen === 8 || la) {
      if (x[0x16] & 16) extras.gigamax = true;
      const niveauDyna = x[la ? 0x98 : 0x90];
      if (brut.gen === 8 && niveauDyna) extras.niveau_dynamax = Math.min(10, niveauDyna);
    }
    if (la && x[0x16] & 32) extras.rang = 'baron';
    if (la && x[0x16] & 64) extras.rang = 'monarch';
    if (brut.gen === '9a' && x[0x23]) extras.rang = 'baron';
    if (brut.gen === 9) {
      const tera = x[0x95] !== 19 ? typeTera(x[0x95]) : typeTera(x[0x94]);
      if (tera) extras.tera = tera;
    }
    const resultat = entreeDe(index, national, (fiche) => ({
      ...extras,
      form: u16(x, 0x24), level: brut.partie || la ? Math.max(1, Math.min(100, x[ofs.niveau] || niveau(exp, fiche.exp))) : niveau(exp, fiche.exp),
      shiny, gender: genre, nature: index.natures[x[0x20] % 25], ability: index.talents[String(u16(x, 0x14))] || fiche.talents[0],
      item: u16(x, 0x0A) ? index.objets[String(u16(x, 0x0A))] : undefined,
      name: surnom && !estNomEspece(surnom, fiche) ? surnom : '', ot: texte67(x, ofs.ot, 26), tid, loyalty: x[ofs.bonheur],
      ball: balle(x[ofs.balle], index), exp,
      ivs: [0, 5, 10, 15, 20, 25].map((s) => (iv >>> s) & 31),
      evs: [0x26, 0x27, 0x28, 0x29, 0x2A, 0x2B].map((o) => x[o]),
      moves: [0, 2, 4, 6].map((o, i) => {
        const m = u16(x, ofs.attaques + o);
        return m && index.attaques[String(m)] ? { id: index.attaques[String(m)], pp: x[ofs.pp + i] } : null;
      }).filter(Boolean)
    }), version, sauvegarde, rencontre);
    return { ...resultat, empreinte };
  }

  // --- Expérience -----------------------------------------------------------------------------------------------
  function expTotale(n, type) {
    if (n <= 1) return 0;
    const c = n * n * n;
    switch (type) {
      case 0: return Math.floor((4 * c) / 5);
      case 2: return Math.floor((5 * c) / 4);
      case 3: return Math.floor((6 * c) / 5) - 15 * n * n + 100 * n - 140;
      case 4:
        if (n <= 50) return Math.floor((c * (100 - n)) / 50);
        if (n <= 68) return Math.floor((c * (150 - n)) / 100);
        if (n <= 98) return Math.floor((c * Math.floor((1911 - 10 * n) / 3)) / 500);
        return Math.floor((c * (160 - n)) / 100);
      case 5:
        if (n <= 15) return Math.floor((c * (Math.floor((n + 1) / 3) + 24)) / 50);
        if (n <= 36) return Math.floor((c * (n + 14)) / 50);
        return Math.floor((c * (Math.floor(n / 2) + 32)) / 50);
      default: return c;
    }
  }
  function niveau(exp, type) {
    let n = 1;
    while (n < 100 && expTotale(n + 1, type) <= exp) n++;
    return n;
  }

  // --- Divers ---------------------------------------------------------------------------------------------------
  function hasard(graine) {
    let a = 0;
    for (let i = 0; i < graine.length; i++) a = (Math.imul(a ^ graine.charCodeAt(i), 2654435761) + i) >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const simplifier = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9♂♀]/g, '');
  const estNomEspece = (surnom, fiche) => !surnom || [fiche.fr, fiche.en].some((nom) => nom && simplifier(nom) === simplifier(surnom));

  // --- Conversion en entrée de la Banque --------------------------------------------------------------------------
  // @param brut       Pokémon lu par detecter()
  // @param sauvegarde résultat de detecter() (jeu choisi dans sauvegarde.jeu)
  // @param index      index_officiel.json
  // @param options    { langue: 'fr'|'en', ivs: 'officiel'|'dv' }
  // @return { entree, nom, empreinte, probleme }
  function convertir(brut, sauvegarde, index, options = {}) {
    try {
      if (brut.gen === 'colo' || brut.gen === 'xd') return convertirGc(brut, sauvegarde, index);
      if (['8', '8a', '8b', '9', '9a'].includes(String(brut.gen))) return convertir89(brut, sauvegarde, index);
      if (brut.gen >= 6) return convertir67(brut, sauvegarde, index);
      if (brut.gen >= 4) return convertir45(brut, sauvegarde, index);
      return brut.gen === 3 ? convertir3(brut, sauvegarde, index) : convertirGb(brut, sauvegarde, index, options);
    } catch (e) {
      return { probleme: 'données illisibles' };
    }
  }

  // Lieu de rencontre lisible (vide si inconnu)
  const nomLieu = (table, id) => (table[id] || '').trim().replace(/ \((RSE|RS|E|RFVF|FRLG)\)$/, '');

  function entreeDe(index, national, champs, origineJeu, sauvegarde, rencontre) {
    const sym = index.especes[String(national)];
    if (!sym) return { probleme: `espèce n° ${national} absente du projet` };
    const fiche = index.fiches[sym] || { talents: [], formes: [0], exp: 1, femelles: 50 };
    const pokemon = { id: sym, ...champs(fiche) };
    if (!fiche.formes.includes(pokemon.form)) pokemon.form = 0;
    Object.keys(pokemon).forEach((k) => (pokemon[k] === undefined || pokemon[k] === null) && delete pokemon[k]);
    const nomJeu = JEUX[sauvegarde.jeu] || sauvegarde.jeu;
    return {
      entree: {
        v: 1, jeu: 'officiel_' + sauvegarde.jeu, jeu_nom: nomJeu, date: Math.floor(Date.now() / 1000),
        origine: { jeu: 'officiel_' + origineJeu, jeu_nom: JEUX[origineJeu] || nomJeu, officiel: true },
        ...(rencontre ? { rencontre } : {}),
        pokemon
      },
      fiche
    };
  }

  function convertirGb(brut, sauvegarde, index, options) {
    if (brut.oeuf) return { probleme: 'œuf (il doit éclore dans son jeu)' };
    const d = brut.donnees;
    const gen1 = brut.gen === 1;
    const national = gen1 ? T.g1[d[0]] : d[0];
    if (!national || national > 251) return { probleme: 'espèce invalide' };
    const table = tableGb(brut.gen, options.langue);
    const ot = texte(brut.ot, 0, 11, table, 0x50);
    const surnom = texte(brut.surnom, 0, 11, table, 0x50);
    const tid = gen1 ? u16be(d, 0x0C) : u16be(d, 0x06);
    const exp = gen1 ? u24be(d, 0x0E) : u24be(d, 0x08);
    const dv1 = gen1 ? d[0x1B] : d[0x15];
    const dv2 = gen1 ? d[0x1C] : d[0x16];
    const dv = { atk: dv1 >> 4, def: dv1 & 15, spe: dv2 >> 4, spc: dv2 & 15 };
    dv.hp = ((dv.atk & 1) << 3) | ((dv.def & 1) << 2) | ((dv.spe & 1) << 1) | (dv.spc & 1);
    const empreinte = `g${brut.gen}-${tid}-${dv1}-${dv2}-${national}-${ot}`;
    const niv = gen1 ? (brut.partie ? d[0x21] : d[0x03]) : d[0x1F];
    const attaques = gen1 ? [d[8], d[9], d[10], d[11]] : [d[2], d[3], d[4], d[5]];
    const pp = gen1 ? [d[0x1D], d[0x1E], d[0x1F], d[0x20]] : [d[0x17], d[0x18], d[0x19], d[0x1A]];
    const shiny = dv.def === 10 && dv.spe === 10 && dv.spc === 10 && [2, 3, 6, 7, 10, 11, 14, 15].includes(dv.atk);
    let ivs;
    if (options.ivs === 'dv') {
      ivs = [dv.hp, dv.atk, dv.def, dv.spe, dv.spc, dv.spc].map((v) => v * 2 + 1);
    } else {
      // comme Poké Transfert : 3 IV parfaits (5 pour Mew et Celebi), les autres au hasard (toujours les mêmes pour ce Pokémon)
      const alea = hasard(empreinte);
      ivs = Array.from({ length: 6 }, () => Math.floor(alea() * 32));
      const parfaits = national === 151 || national === 251 ? 5 : 3;
      const places = [0, 1, 2, 3, 4, 5];
      for (let i = 0; i < parfaits; i++) ivs[places.splice(Math.floor(alea() * places.length), 1)[0]] = 31;
    }
    // Cristal : niveau et lieu de capture (octets 0x1D-0x1E) ; Rouge / Bleu / Jaune / Or / Argent : rien
    let rencontre = null;
    if (!gen1 && (d[0x1D] || d[0x1E])) {
      const lieu = nomLieu(T.lieux2, d[0x1E] & 0x7F);
      rencontre = { lieu: lieu.startsWith('(') ? '' : lieu, niveau: d[0x1D] & 0x3F };
    }
    let forme = 0;
    if (national === 201) forme = Math.floor((((dv.atk & 6) << 5) | ((dv.def & 6) << 3) | ((dv.spe & 6) << 1) | ((dv.spc & 6) >> 1)) / 10);
    const resultat = entreeDe(index, national, (fiche) => {
      const femelles = fiche.femelles;
      const genre = femelles < 0 ? 0 : femelles === 0 ? 1 : femelles >= 100 ? 2 : (dv.atk <= Math.round((femelles * 16) / 100) - 1 ? 2 : 1);
      return {
        form: forme, level: Math.max(1, Math.min(100, niv || niveau(exp, fiche.exp))), shiny, gender: genre,
        nature: index.natures[exp % 25], ability: fiche.talents[2] || fiche.talents[0], item: undefined,
        name: estNomEspece(surnom, fiche) ? '' : surnom, ot, tid, loyalty: gen1 ? undefined : d[0x1B],
        ball: 'poke_ball', exp, ivs, evs: [0, 0, 0, 0, 0, 0],
        moves: attaques.map((m, i) => (m && index.attaques[String(m)] ? { id: index.attaques[String(m)], pp: pp[i] & 0x3F } : null)).filter(Boolean)
      };
    }, sauvegarde.jeu, sauvegarde, rencontre);
    return { ...resultat, empreinte };
  }

  function convertir3(brut, sauvegarde, index) {
    const d = brut.donnees;
    const x = dechiffrer3(d);
    const interne = u16(x.G, 0);
    if (!x.valide) return { probleme: 'Pokémon abîmé (« Mauvais Œuf »)', empreinte: `g3-${x.pid}-${x.otid}` };
    if (d[0x13] & 1) return { probleme: 'Mauvais Œuf' };
    const national = T.g3[interne] || 0;
    const ivMot = u32(x.M, 4);
    if ((ivMot >>> 30) & 1 || interne === 412) return { probleme: 'œuf (il doit éclore dans son jeu)' };
    if (!national) return { probleme: 'espèce invalide' };
    const origines = u16(x.M, 2);
    const version = VERSIONS3[(origines >> 7) & 0xF] || sauvegarde.jeu;
    const ball = BALLS3[(origines >> 11) & 0xF] || 'poke_ball';
    const tid = d[4] | (d[5] << 8);
    const sid = d[6] | (d[7] << 8);
    const pid = x.pid;
    const shiny = (tid ^ sid ^ (pid >>> 16) ^ (pid & 0xFFFF)) < 8;
    const ot = texte(d, 0x14, 7, T.c3, 0xFF);
    // cartouche japonaise (langue 1) : alphabet non pris en charge, le surnom est oublié
    const surnom = d[0x12] === 1 ? '' : texte(d, 0x08, 10, T.c3, 0xFF);
    const exp = u32(x.G, 4);
    const objet3 = u16(x.G, 2);
    const moderne = objet3 ? T.objets3[objet3] : null;
    const ivs = [0, 5, 10, 15, 20, 25].map((s) => (ivMot >>> s) & 31);
    const evs = [0, 1, 2, 3, 4, 5].map((i) => x.E[i]);
    let forme = 0;
    if (national === 201) forme = ((((pid >>> 24) & 3) << 6) | (((pid >>> 16) & 3) << 4) | (((pid >>> 8) & 3) << 2) | (pid & 3)) % 28;
    const empreinte = `g3-${pid}-${x.otid}-${national}`;
    // lieu et niveau de rencontre (niveau 0 : né d'un œuf)
    const numeroLieu = x.M[1];
    let lieu = nomLieu(version === 'colosseum_xd' ? T.lieuxCxd : T.lieux3, numeroLieu);
    if (lieu.startsWith('(')) lieu = lieu.slice(1, -1);
    const rencontre = { lieu, niveau: origines & 0x7F };
    const resultat = entreeDe(index, national, (fiche) => {
      const femelles = fiche.femelles;
      const genre = femelles < 0 ? 0 : femelles === 0 ? 1 : femelles >= 100 ? 2 : ((pid & 0xFF) < Math.round((femelles * 256) / 100) - 1 ? 2 : 1);
      const emplacement = (ivMot >>> 31) & 1;
      return {
        form: forme, level: brut.partie ? Math.max(1, Math.min(100, d[0x54])) : niveau(exp, fiche.exp), shiny, gender: genre,
        nature: index.natures[pid % 25], ability: fiche.talents[emplacement] || fiche.talents[0],
        item: moderne ? index.objets[String(moderne)] : undefined,
        name: estNomEspece(surnom, fiche) ? '' : surnom, ot, tid, loyalty: x.G[9], ball, exp, ivs, evs,
        moves: [0, 2, 4, 6].map((o, i) => {
          const m = u16(x.A, o);
          return m && index.attaques[String(m)] ? { id: index.attaques[String(m)], pp: x.A[8 + i] } : null;
        }).filter(Boolean)
      };
    }, version, sauvegarde, rencontre);
    return { ...resultat, empreinte };
  }

  // Nom du dresseur de la sauvegarde
  // --- États sauvegardés des émulateurs (savestates) ------------------------------------------------------------
  // mGBA (.ss0 à .ss9, image PNG avec l'état dedans), et l'état brut de mGBA (RetroArch, .state, y compris l'en-tête
  // RASTATE non compressé). Pour Rubis, Saphir, Émeraude, Rouge Feu et Vert Feuille, l'équipe et les boîtes sont lues
  // dans la mémoire de la console au moment de l'état (même sans avoir sauvegardé dans le jeu) ; le dresseur vient de la
  // sauvegarde du jeu rangée dans l'état (mGBA) ou, à défaut, des Pokémon de l'équipe. Pour les autres jeux (Game Boy),
  // on lit la sauvegarde du jeu rangée dans l'état.
  const ETAT_TAILLE = 0x61000;
  const ETAT_IWRAM = 0x19000;
  const ETAT_EWRAM = 0x21000;
  const CODES3 = { BPE: 'emeraude', AXV: 'rubis', AXP: 'saphir', BPR: 'rouge_feu', BPG: 'vert_feuille' };

  async function decompresser(octets) {
    if (typeof DecompressionStream === 'undefined') throw new Error('décompression indisponible');
    const flux = new Blob([octets]).stream().pipeThrough(new DecompressionStream('deflate'));
    return new Uint8Array(await new Response(flux).arrayBuffer());
  }

  const etatGba = (b) => b.length >= ETAT_TAILLE && (u32(b, 0) & 0xFFFFFF00) === 0x01000000 && b[0x1C] >= 0x41 && b[0x1C] <= 0x5A;

  // @return {Promise<{emulateur, etat: Uint8Array|null, sauvegarde: Uint8Array|null}|null>}
  async function extraireEtat(b) {
    if (b.constructor !== Uint8Array) b = new Uint8Array(b);
    const png = b.length > 16 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47;
    if (png) {
      let etat = null;
      let sauvegarde = null;
      for (let o = 8; o + 12 <= b.length;) {
        const taille = ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
        const type = String.fromCharCode(b[o + 4], b[o + 5], b[o + 6], b[o + 7]);
        const corps = b.subarray(o + 8, o + 8 + taille);
        if (type === 'gbAs') etat = await decompresser(corps);
        // données en plus : type 2 = sauvegarde du jeu
        if (type === 'gbAx' && u32(corps, 0) === 2) sauvegarde = await decompresser(corps.subarray(8));
        if (type === 'IEND') break;
        o += 12 + taille;
      }
      if (!etat && !sauvegarde) return null;
      return { emulateur: 'mGBA', etat: etat && etatGba(etat) ? etat : null, sauvegarde };
    }
    // RetroArch : « RASTATE », puis des morceaux (type sur 4 lettres, taille sur 4 octets) ; « MEM  » = état du cœur
    if (b.length > 16 && String.fromCharCode(...b.subarray(0, 7)) === 'RASTATE') {
      for (let o = 8; o + 8 <= b.length;) {
        const type = String.fromCharCode(...b.subarray(o, o + 4));
        const taille = u32(b, o + 4);
        if (type === 'MEM ') {
          const etat = b.slice(o + 8, o + 8 + taille);
          return etatGba(etat) ? { emulateur: 'RetroArch', etat, sauvegarde: null } : null;
        }
        o += 8 + ((taille + 7) & ~7);
      }
      return null;
    }
    if (etatGba(b) && b.length < ETAT_TAILLE + 0x10000) return { emulateur: 'mGBA', etat: b.slice(0, ETAT_TAILLE), sauvegarde: null };
    return null;
  }

  // Pokémon Gen 3 valide à l'adresse o (déchiffrement, somme de contrôle, langue, espèce)
  function pokemon3Valide(d, o) {
    if (o + 80 > d.length || (u32(d, o) === 0 && u32(d, o + 4) === 0)) return false;
    if (d[o + 0x12] < 1 || d[o + 0x12] > 7) return false;
    const x = dechiffrer3(d.subarray(o, o + 80));
    const espece = u16(x.G, 0);
    return x.valide && espece >= 1 && espece <= 411;
  }

  // Équipe et boîtes dans la mémoire de la console
  function memoireGen3(memoire, famille) {
    const valides = [];
    for (let o = 0; o + 80 <= memoire.length; o += 4) if (pokemon3Valide(memoire, o)) valides.push(o);
    const ensemble = new Set(valides);
    // Équipes : suites de Pokémon espacés de 100 octets (gPlayerParty, gEnemyParty, copies)
    const equipes = [];
    const pris = new Set();
    for (const o of valides) {
      if (pris.has(o) || ensemble.has(o - 100)) continue;
      const suite = [];
      for (let p = o; suite.length < 6 && ensemble.has(p); p += 100) { suite.push(p); pris.add(p); }
      if (memoire[o + 0x54] >= 1 && memoire[o + 0x54] <= 100) equipes.push(suite);
    }
    // l'équipe du joueur et celle de l'adversaire se suivent (600 octets) : le joueur est la 1re, sauf dans Rouge Feu
    // et Vert Feuille où l'adversaire est rangé avant
    let equipe = null;
    for (const e of equipes) {
      const suivante = equipes.find((f) => f[0] === e[0] + 600);
      if (suivante) { equipe = famille === 'frlg' ? suivante : e; break; }
    }
    if (!equipe && equipes.length) equipe = equipes[0];
    // Boîtes (PokemonStorage : n° de boîte en cours sur 4 octets, puis 14 × 30 Pokémon de 80 octets) : l'adresse où
    // le plus de Pokémon valides tombent sur une case, et où les autres cases sont vides
    const horsEquipes = valides.filter((o) => !equipes.some((e) => e.includes(o)));
    const comptes = new Map();
    for (const o of horsEquipes) {
      for (let k = 0; k < 420; k++) {
        const base = o - 4 - k * 80;
        if (base < 0) break;
        comptes.set(base, (comptes.get(base) || 0) + 1);
      }
    }
    let boites = null;
    let meilleur = 0;
    for (const [base, n] of comptes) {
      if (n < meilleur || (n === meilleur && base > boites) || memoire[base] > 13 || base + 4 + 420 * 80 > memoire.length) continue;
      let propre = true;
      for (let k = 0; k < 420 && propre; k++) {
        const o = base + 4 + k * 80;
        if (!ensemble.has(o) && (u32(memoire, o) !== 0 || u32(memoire, o + 4) !== 0)) propre = false;
      }
      if (propre) { boites = base; meilleur = n; }
    }
    return { equipe: equipe || [], boites };
  }

  // @param extrait résultat de extraireEtat
  // @return {object|null} comme detecter (avec etat: { emulateur, memoire })
  function depuisEtat(extrait) {
    const { etat, sauvegarde } = extrait;
    const deLaSauvegarde = sauvegarde ? detecter(sauvegarde) : null;
    if (!etat) return deLaSauvegarde ? { ...deLaSauvegarde, etat: { emulateur: extrait.emulateur, memoire: false } } : null;
    const code = String.fromCharCode(etat[0x1C], etat[0x1D], etat[0x1E]);
    const jeu = CODES3[code];
    if (!jeu) return deLaSauvegarde ? { ...deLaSauvegarde, etat: { emulateur: extrait.emulateur, memoire: false } } : null;
    const famille = jeu === 'rouge_feu' || jeu === 'vert_feuille' ? 'frlg' : 'rse';
    // mémoire de travail (EWRAM) puis mémoire interne (IWRAM : équipe de Rubis et Saphir)
    const memoire = new Uint8Array(0x40000 + 0x8000);
    memoire.set(etat.subarray(ETAT_EWRAM, ETAT_EWRAM + 0x40000), 0);
    memoire.set(etat.subarray(ETAT_IWRAM, ETAT_IWRAM + 0x8000), 0x40000);
    const vu = memoireGen3(memoire, famille);
    const base = deLaSauvegarde && deLaSauvegarde.generation === 3 ? deLaSauvegarde : null;
    const pokemon = vu.equipe.map((o, i) => ({ gen: 3, lieu: 'Équipe', place: i, partie: true, donnees: memoire.slice(o, o + 100) }));
    if (vu.boites !== null) {
      for (let k = 0; k < 420; k++) {
        const o = vu.boites + 4 + k * 80;
        if (u32(memoire, o) === 0 && u32(memoire, o + 4) === 0) continue;
        pokemon.push({ gen: 3, lieu: `Boîte ${Math.floor(k / 30) + 1}`, place: k % 30, partie: false, donnees: memoire.slice(o, o + 80) });
      }
    } else if (base) {
      pokemon.push(...base.pokemon.filter((p) => !p.partie));
    }
    let dresseur = base ? base.dresseur : null;
    if (!dresseur) {
      // jamais sauvegardé : le dresseur d'origine du premier Pokémon de l'équipe
      const premier = pokemon.find((p) => p.partie) || pokemon[0];
      if (!premier) return null;
      const d = premier.donnees;
      dresseur = { brut: d.slice(0x14, 0x1B), tid: u16(d, 4), sid: u16(d, 6) };
    }
    const choix = { emeraude: ['emeraude'], rubis: ['rubis', 'saphir'], saphir: ['saphir', 'rubis'], rouge_feu: ['rouge_feu', 'vert_feuille'], vert_feuille: ['vert_feuille', 'rouge_feu'] };
    return {
      generation: 3, choixJeux: choix[jeu], jeu, langues: false, dresseur, pokemon,
      etat: { emulateur: extrait.emulateur, memoire: true, boites: vu.boites !== null || !base ? 'memoire' : 'sauvegarde' }
    };
  }

  function dresseur(sauvegarde, langue) {
    const brut = sauvegarde.dresseur.brut;
    if (sauvegarde.gamecube) return texteGc(brut, 0, 20);
    if (sauvegarde.generation >= 6) return texte67(brut, 0, Math.min(26, brut.length));
    if (sauvegarde.generation >= 4) return texte16(brut, 0, 16, sauvegarde.generation);
    return sauvegarde.generation === 3 ? texte(brut, 0, 7, T.c3, 0xFF) : texte(brut, 0, 11, tableGb(sauvegarde.generation, langue), 0x50);
  }

  return { detecter, extraireEtat, depuisEtat, convertir, dresseur, JEUX, niveau, expTotale };
})();

if (typeof module !== 'undefined') module.exports = { Officiel, TABLES_OFFICIELLES };
