"use strict";

const activities = [
  {
    id: "erste-laute",
    subject: "deutsch",
    subjectName: "Deutsch",
    level: "Start",
    title: "Anlaut-Detektive",
    description: "Finde heraus, mit welchem Buchstaben ein Wort beginnt.",
    icon: "🔎",
    questions: [
      { prompt: "Mit welchem Buchstaben beginnt „Maus“?", visual: "🐭", answers: ["M", "S", "L"], correct: 0, hint: "Mmm-maus. Hörst du den Laut am Anfang?" },
      { prompt: "Mit welchem Buchstaben beginnt „Sonne“?", visual: "☀️", answers: ["B", "S", "T"], correct: 1, hint: "Sss-sonne. Hörst du den Laut am Anfang?" },
      { prompt: "Mit welchem Buchstaben beginnt „Ball“?", visual: "⚽", answers: ["F", "P", "B"], correct: 2, hint: "B-b-ball. Hörst du den Laut am Anfang?" }
    ]
  },
  {
    id: "silben-klatschen",
    subject: "deutsch",
    subjectName: "Deutsch",
    level: "Start",
    title: "Silben hüpfen",
    description: "Hör genau hin und entdecke die Silben in Wörtern.",
    icon: "👏",
    questions: [
      { prompt: "Wie viele Silben hat das Wort „Banane“?", visual: "🍌", answers: ["1", "2", "3", "4"], correct: 2, hint: "Ba-na-ne – klatsche bei jedem Wortteil einmal." },
      { prompt: "Wie viele Silben hat „Tiger“?", visual: "🐯", answers: ["1", "2", "3", "4"], correct: 1, hint: "Ti-ger – klatsche bei jedem Wortteil einmal." },
      { prompt: "Wie viele Silben hat „Schokolade“?", visual: "🍫", answers: ["2", "3", "4", "5"], correct: 2, hint: "Scho-ko-la-de – klatsche bei jedem Wortteil einmal." },
      { prompt: "Welches Wort hat zwei Silben?", visual: "👏 👏", answers: ["Haus", "Blume", "Elefant"], correct: 1, hint: "Sprich die Wörter langsam: Blu-me hat zwei Wortteile." }
    ]
  },
  {
    id: "reime-finden",
    subject: "deutsch",
    subjectName: "Deutsch",
    level: "Start",
    title: "Reime finden",
    description: "Lausche auf Wörter, die am Ende gleich klingen.",
    icon: "🎵",
    questions: [
      { prompt: "Was reimt sich auf „Haus“?", visual: "🏠", answers: ["Maus", "Hund", "Baum"], correct: 0, hint: "Haus und Maus klingen am Ende gleich." },
      { prompt: "Welches Wort reimt sich auf „Sonne“?", visual: "☀️", answers: ["Tonne", "Wolke", "Regen"], correct: 0, hint: "Sonne und Tonne haben denselben Klang am Ende." },
      { prompt: "Was reimt sich auf „Ball“?", visual: "⚽", answers: ["Bett", "Fall", "Buch"], correct: 1, hint: "Ball und Fall klingen am Ende gleich." },
      { prompt: "Welches Wort passt als Reim zu „Maus“?", visual: "🐭", answers: ["Laus", "Licht", "Mond"], correct: 0, hint: "Maus und Laus reimen sich." }
    ]
  },
  {
    id: "buchstaben-ordnung",
    subject: "deutsch",
    subjectName: "Deutsch",
    level: "Klasse 1",
    title: "Buchstaben ordnen",
    description: "Erkenne Buchstaben und bringe sie in die richtige Reihenfolge.",
    icon: "🔤",
    questions: [
      { prompt: "Welcher Buchstabe kommt im ABC nach A?", visual: "A  ·  ?", answers: ["B", "C", "D"], correct: 0, hint: "Das ABC beginnt A, B, C." },
      { prompt: "Welcher Buchstabe steht im ABC vor D?", visual: "C  ·  D", answers: ["A", "B", "C"], correct: 2, hint: "Zähle zurück: A, B, C, D." },
      { prompt: "Welches Wort steht im Wörterbuch zuerst?", visual: "ABC", answers: ["Ball", "Apfel", "Maus"], correct: 1, hint: "Im ABC kommt A vor B und M." },
      { prompt: "Welcher Buchstabe kommt nach M?", visual: "L  ·  M  ·  ?", answers: ["L", "N", "O"], correct: 1, hint: "Im ABC folgt auf M der Buchstabe N." }
    ]
  },
  {
    id: "nomen-erkennen",
    subject: "deutsch",
    subjectName: "Deutsch",
    level: "Klasse 1",
    title: "Namenwörter entdecken",
    description: "Finde Menschen, Tiere, Pflanzen und Dinge.",
    icon: "🏷️",
    questions: [
      { prompt: "Welches Wort ist ein Namenwort?", visual: "🐈", answers: ["schnell", "Katze", "laufen"], correct: 1, hint: "Eine Katze ist ein Tier. Namenwörter werden großgeschrieben." },
      { prompt: "Welches Wort ist ein Namenwort?", visual: "🌳", answers: ["Baum", "grün", "wachsen"], correct: 0, hint: "Ein Baum ist eine Pflanze und ein Namenwort." },
      { prompt: "Welcher Artikel passt: ___ Ball?", visual: "⚽", answers: ["der", "die", "das"], correct: 0, hint: "Man sagt: der Ball." },
      { prompt: "Welcher Artikel passt: ___ Blume?", visual: "🌷", answers: ["der", "die", "das"], correct: 1, hint: "Man sagt: die Blume." }
    ]
  },
  {
    id: "saetze-bauen",
    subject: "deutsch",
    subjectName: "Deutsch",
    level: "Klasse 1",
    title: "Sätze bauen",
    description: "Achte auf Satzanfang, Satzzeichen und passende Wörter.",
    icon: "💬",
    questions: [
      { prompt: "Welches Zeichen passt ans Ende einer Frage?", visual: "Wie heißt du __", answers: [".", "?", "!"], correct: 1, hint: "Eine Frage endet mit einem Fragezeichen." },
      { prompt: "Welches Wort beginnt im Satz groß?", visual: "___ spielt im Garten.", answers: ["lena", "Lena", "spielt"], correct: 1, hint: "Das erste Wort im Satz beginnt mit einem Großbuchstaben." },
      { prompt: "Was passt? „Der Hund ___ laut.“", visual: "🐶", answers: ["bellt", "blau", "Hund"], correct: 0, hint: "Ein Hund kann bellen." },
      { prompt: "Welches Satzzeichen passt? „Das macht Spaß__“", visual: "😄", answers: [".", "?", ","], correct: 0, hint: "Das ist eine Aussage. Am Ende steht ein Punkt." }
    ]
  },
  {
    id: "lese-detektive",
    subject: "deutsch",
    subjectName: "Deutsch",
    level: "Ausblick Klasse 2",
    title: "Lese-Detektive",
    description: "Lies kurze Texte und finde wichtige Informationen.",
    icon: "📚",
    questions: [
      { prompt: "Lena trägt einen roten Schal. Welche Farbe hat ihr Schal?", visual: "🧣", answers: ["blau", "rot", "gelb"], correct: 1, hint: "Im Satz steht: Lena trägt einen roten Schal." },
      { prompt: "Tom füttert morgens seinen Hamster. Wann füttert Tom ihn?", visual: "🐹", answers: ["morgens", "abends", "nachts"], correct: 0, hint: "Lies noch einmal: Tom füttert morgens." },
      { prompt: "Es regnet. Mia nimmt einen Schirm mit. Warum nimmt sie den Schirm?", visual: "🌧️ ☂️", answers: ["Damit sie trocken bleibt", "Damit sie schneller läuft", "Damit es schneit"], correct: 0, hint: "Ein Schirm schützt vor dem Regen." },
      { prompt: "Auf dem Tisch liegen zwei Äpfel. Ben legt einen dazu. Wie viele liegen nun dort?", visual: "🍎 🍎 + 🍎", answers: ["zwei", "drei", "vier"], correct: 1, hint: "Zähle die zwei Äpfel und den einen dazu." }
    ]
  },
  {
    id: "zahlen-entdecken",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Start",
    title: "Zahlen bis 20",
    description: "Zähle Dinge und finde die passende Zahl.",
    icon: "🍎",
    questions: [
      { prompt: "Wie viele Äpfel sind das?", visual: "🍎 🍎 🍎 🍎", answers: ["3", "4", "5"], correct: 1, hint: "Zeige mit dem Finger auf jeden Apfel und zähle mit." },
      { prompt: "Wie viele Sterne siehst du?", visual: "⭐ ⭐ ⭐ ⭐ ⭐ ⭐", answers: ["5", "6", "7"], correct: 1, hint: "Zähle die Sterne langsam – jeder zählt nur einmal." },
      { prompt: "Wie viele Fische sind im Teich?", visual: "🐟 🐟 🐟 🐟 🐟 🐟 🐟", answers: ["6", "7", "8"], correct: 1, hint: "Zähle die Fische der Reihe nach." },
      { prompt: "Welche Zahl kommt nach 14?", visual: "12  ·  13  ·  14  ·  ?", answers: ["13", "15", "17"], correct: 1, hint: "Zähle nach 14 noch einen Schritt weiter." }
    ]
  },
  {
    id: "zahlen-vergleichen",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Start",
    title: "Zahlen vergleichen",
    description: "Finde heraus, welche Zahl größer oder kleiner ist.",
    icon: "⚖️",
    questions: [
      { prompt: "Welche Zahl ist größer?", visual: "7  oder  4", answers: ["4", "7", "Beide gleich"], correct: 1, hint: "Zähle weiter: Auf 4 folgen 5, 6 und 7." },
      { prompt: "Welche Zahl ist kleiner?", visual: "2  oder  9", answers: ["2", "9", "Beide gleich"], correct: 0, hint: "Die 2 kommt vor der 9." },
      { prompt: "Welche Zahl liegt zwischen 5 und 7?", visual: "5  ·  ?  ·  7", answers: ["4", "6", "8"], correct: 1, hint: "Zähle der Reihe nach: 5, 6, 7." },
      { prompt: "Was ist mehr: 8 Murmeln oder 6 Murmeln?", visual: "🔵🔵🔵🔵🔵🔵🔵🔵", answers: ["6 Murmeln", "8 Murmeln", "Gleich viel"], correct: 1, hint: "Acht ist größer als sechs." }
    ]
  },
  {
    id: "zahlen-nachbarn",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Klasse 1",
    title: "Zahlennachbarn",
    description: "Finde Vorgänger, Nachfolger und Zahlen auf dem Zahlenstrahl.",
    icon: "🪜",
    questions: [
      { prompt: "Welche Zahl kommt vor 10?", visual: "9  ·  10  ·  11", answers: ["8", "9", "11"], correct: 1, hint: "Der Vorgänger ist die Zahl direkt davor." },
      { prompt: "Welche Zahl kommt nach 16?", visual: "15  ·  16  ·  ?", answers: ["15", "17", "18"], correct: 1, hint: "Zähle von 16 einen Schritt weiter." },
      { prompt: "Welche Zahl liegt genau zwischen 11 und 13?", visual: "11  ·  ?  ·  13", answers: ["10", "12", "14"], correct: 1, hint: "Auf 11 folgt 12 und dann 13." },
      { prompt: "Was ist der Vorgänger von 20?", visual: "?  ·  20", answers: ["18", "19", "21"], correct: 1, hint: "Eine Zahl vor 20 steht 19." }
    ]
  },
  {
    id: "plus-rechnen",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Klasse 1",
    title: "Plus macht Spaß",
    description: "Rechne Plusaufgaben und zähle geschickt weiter.",
    icon: "➕",
    questions: [
      { prompt: "Du hast 3 Murmeln und bekommst 2 dazu. Wie viele sind es?", visual: "🔵 🔵 🔵  +  🔵 🔵", answers: ["4", "5", "6"], correct: 1, hint: "Zähle erst die drei Murmeln, dann noch zwei weiter." },
      { prompt: "Was ist 4 + 3?", visual: "4  +  3  =  ?", answers: ["6", "7", "8"], correct: 1, hint: "Starte bei der 4 und zähle drei Schritte weiter." },
      { prompt: "Auf dem Ast sitzen 5 Vögel. 2 kommen dazu. Wie viele sind es jetzt?", visual: "🐦 🐦 🐦 🐦 🐦  +  🐦 🐦", answers: ["6", "7", "8"], correct: 1, hint: "Fünf Vögel – und zähle noch zwei dazu." },
      { prompt: "Was ist 8 + 5?", visual: "8  +  5  =  ?", answers: ["12", "13", "14"], correct: 1, hint: "Rechne erst bis 10 und zähle dann noch weiter." }
    ]
  },
  {
    id: "minus-rechnen",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Klasse 1",
    title: "Wegnehmen und rechnen",
    description: "Übe Minusaufgaben mit Bildern und Zahlen.",
    icon: "➖",
    questions: [
      { prompt: "Du hast 5 Kekse und isst 2. Wie viele bleiben?", visual: "🍪 🍪 🍪 🍪 🍪  −  🍪 🍪", answers: ["2", "3", "4"], correct: 1, hint: "Nimm zwei von fünf weg. Zähle die übrigen." },
      { prompt: "Was ist 9 − 4?", visual: "9  −  4  =  ?", answers: ["4", "5", "6"], correct: 1, hint: "Zähle von 9 vier Schritte zurück." },
      { prompt: "Auf dem Zaun sitzen 7 Vögel. 3 fliegen weg. Wie viele bleiben?", visual: "🐦 🐦 🐦 🐦 🐦 🐦 🐦", answers: ["3", "4", "5"], correct: 1, hint: "Rechne 7 minus 3." },
      { prompt: "Was ist 13 − 3?", visual: "13  −  3  =  ?", answers: ["9", "10", "11"], correct: 1, hint: "Gehe von 13 drei Schritte zurück." }
    ]
  },
  {
    id: "zehnerfreunde",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Klasse 1",
    title: "Zehnerfreunde",
    description: "Finde Zahlenpaare, die zusammen zehn ergeben.",
    icon: "🔟",
    questions: [
      { prompt: "5 + ? = 10", visual: "5  +  ?  =  10", answers: ["4", "5", "6"], correct: 1, hint: "Fünf und fünf ergeben zusammen zehn." },
      { prompt: "7 + ? = 10", visual: "7  +  ?  =  10", answers: ["2", "3", "4"], correct: 1, hint: "Zähle von 7 noch drei Schritte bis 10." },
      { prompt: "Welche Aufgabe ergibt 10?", visual: "🔟", answers: ["6 + 3", "8 + 2", "5 + 4"], correct: 1, hint: "Acht und zwei sind zusammen zehn." },
      { prompt: "10 − 4 = ?", visual: "🔟  −  4  =  ?", answers: ["5", "6", "7"], correct: 1, hint: "Wenn du von zehn vier wegnimmst, bleiben sechs." }
    ]
  },
  {
    id: "formen-und-muster",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Klasse 1",
    title: "Formen und Muster",
    description: "Entdecke geometrische Formen und setze Muster fort.",
    icon: "🔺",
    questions: [
      { prompt: "Welche Form hat drei Ecken?", visual: "△  ◯  □", answers: ["Kreis", "Dreieck", "Quadrat"], correct: 1, hint: "Ein Dreieck hat drei Ecken." },
      { prompt: "Welche Form hat keine Ecken?", visual: "◯", answers: ["Kreis", "Dreieck", "Rechteck"], correct: 0, hint: "Ein Kreis ist rund und hat keine Ecken." },
      { prompt: "Was kommt als Nächstes? 🔴 🔵 🔴 🔵 ?", visual: "🔴 🔵 🔴 🔵  ?", answers: ["🔴", "🔵", "🟡"], correct: 0, hint: "Rot und Blau wechseln sich immer ab." },
      { prompt: "Ein Rechteck hat vier Ecken. Wie viele Ecken hat ein Quadrat?", visual: "□", answers: ["3", "4", "5"], correct: 1, hint: "Ein Quadrat hat wie ein Rechteck vier Ecken." }
    ]
  },
  {
    id: "groessen-im-alltag",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Klasse 1",
    title: "Größen im Alltag",
    description: "Vergleiche Längen, Uhrzeiten und Geldbeträge.",
    icon: "📏",
    questions: [
      { prompt: "Was ist länger?", visual: "✏️  oder  📏", answers: ["Ein Bleistift", "Ein Lineal", "Gleich lang"], correct: 1, hint: "Ein Lineal ist meist länger als ein Bleistift." },
      { prompt: "Welche Uhrzeit zeigt eine Uhr mit kleinem Zeiger auf 3 und großem Zeiger auf 12?", visual: "🕒", answers: ["3 Uhr", "12 Uhr", "6 Uhr"], correct: 0, hint: "Der kleine Zeiger zeigt die Stunde: Es ist 3 Uhr." },
      { prompt: "Du hast 1 Euro. Ein Apfel kostet 50 Cent. Reicht das Geld?", visual: "€1  ·  50 ct", answers: ["Ja", "Nein", "Das kann man nicht wissen"], correct: 0, hint: "Ein Euro sind 100 Cent, also mehr als 50 Cent." },
      { prompt: "Was ist länger?", visual: "30 cm  oder  1 m", answers: ["30 cm", "1 m", "Beide gleich lang"], correct: 1, hint: "Ein Meter sind 100 Zentimeter." }
    ]
  },
  {
    id: "mathe-sachaufgaben",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Klasse 1",
    title: "Mathegeschichten",
    description: "Höre genau hin und rechne mit kleinen Geschichten.",
    icon: "📖",
    questions: [
      { prompt: "Im Nest liegen 4 Eier. Ein Vogel legt noch 2 dazu. Wie viele Eier sind es?", visual: "🥚 🥚 🥚 🥚  +  🥚 🥚", answers: ["5", "6", "7"], correct: 1, hint: "Rechne 4 plus 2." },
      { prompt: "Nina hat 10 Sticker und verschenkt 3. Wie viele hat sie noch?", visual: "⭐ × 10  −  3", answers: ["6", "7", "8"], correct: 1, hint: "Rechne 10 minus 3." },
      { prompt: "Im Bus sitzen 6 Kinder. An der Haltestelle steigen 4 ein. Wie viele sind es nun?", visual: "🚌  6  +  4", answers: ["9", "10", "11"], correct: 1, hint: "Rechne 6 plus 4." },
      { prompt: "Es stehen 8 Becher auf dem Tisch. 2 werden weggeräumt. Wie viele bleiben?", visual: "🥤 × 8  −  2", answers: ["5", "6", "7"], correct: 1, hint: "Rechne 8 minus 2." }
    ]
  },
  {
    id: "zahlenraum-hundert",
    subject: "mathe",
    subjectName: "Mathe",
    level: "Ausblick Klasse 2",
    title: "Zahlen bis 100",
    description: "Lerne Zehner und Einer kennen und rechne mit Zehnerschritten.",
    icon: "💯",
    questions: [
      { prompt: "Wie viele Zehner stecken in 40?", visual: "40 = ? Zehner", answers: ["2", "4", "40"], correct: 1, hint: "40 besteht aus vier Zehnern." },
      { prompt: "Welche Zahl besteht aus 3 Zehnern und 5 Einern?", visual: "3 Zehner + 5 Einer", answers: ["35", "53", "305"], correct: 0, hint: "Drei Zehner sind 30. Dazu kommen 5 Einer." },
      { prompt: "Was ist 20 + 10?", visual: "20  +  10  =  ?", answers: ["30", "21", "40"], correct: 0, hint: "Ein Zehner mehr als 20 ist 30." },
      { prompt: "Welche Zahl kommt nach 69?", visual: "68  ·  69  ·  ?", answers: ["68", "70", "79"], correct: 1, hint: "Nach 69 kommt 70." }
    ]
  },
  {
    id: "jahreszeiten",
    subject: "hsu",
    subjectName: "Welt entdecken",
    level: "Start",
    title: "Vier Jahreszeiten",
    description: "Entdecke, was sich draußen im Jahr verändert.",
    icon: "🌦️",
    questions: [
      { prompt: "Welche Jahreszeit kommt nach dem Winter?", visual: "❄️  ➜  ?", answers: ["Frühling", "Sommer", "Herbst"], correct: 0, hint: "Nach dem Winter wird es wärmer und die Blumen blühen." },
      { prompt: "In welcher Jahreszeit fallen viele Blätter von den Bäumen?", visual: "🍂", answers: ["Frühling", "Sommer", "Herbst"], correct: 2, hint: "Die Blätter werden bunt, bevor es kalt wird." },
      { prompt: "Wann ist es oft warm und wir können lange draußen spielen?", visual: "☀️ 🏖️", answers: ["Winter", "Sommer", "Herbst"], correct: 1, hint: "In dieser Jahreszeit gibt es oft Sonnenschein und Ferien." }
    ]
  },
  {
    id: "pflanzen",
    subject: "hsu",
    subjectName: "Welt entdecken",
    level: "Start",
    title: "Kleine Pflanzenforscher",
    description: "Was braucht ein Samenkorn, damit es wachsen kann?",
    icon: "🌱",
    questions: [
      { prompt: "Was hilft einer Pflanze beim Wachsen?", visual: "🌱", answers: ["Wasser und Licht", "Schokolade", "Spielzeug"], correct: 0, hint: "Eine Pflanze braucht etwas zu trinken und Sonnenlicht." },
      { prompt: "Welcher Teil der Pflanze ist meistens unter der Erde?", visual: "🌷", answers: ["Die Blüte", "Die Wurzel", "Das Blatt"], correct: 1, hint: "Die Wurzel hält die Pflanze fest und nimmt Wasser auf." },
      { prompt: "Was können wir tun, damit eine Pflanze gut wächst?", visual: "🪴", answers: ["Sie gießen", "Sie in den Schrank stellen", "Sie mit Papier zudecken"], correct: 0, hint: "Pflanzen brauchen regelmäßig Wasser und einen hellen Platz." }
    ]
  },
  {
    id: "mein-koerper",
    subject: "hsu",
    subjectName: "Welt entdecken",
    level: "Klasse 1",
    title: "Mein Körper und meine Sinne",
    description: "Entdecke Körperteile und fünf Sinne.",
    icon: "👀",
    questions: [
      { prompt: "Mit welchem Körperteil hören wir Musik?", visual: "🎵", answers: ["Ohren", "Nase", "Knie"], correct: 0, hint: "Unsere Ohren helfen uns beim Hören." },
      { prompt: "Welcher Sinn hilft dir, eine Blume zu riechen?", visual: "🌼", answers: ["Sehen", "Riechen", "Schmecken"], correct: 1, hint: "Mit der Nase können wir Gerüche wahrnehmen." },
      { prompt: "Womit schmecken wir süße Erdbeeren?", visual: "🍓", answers: ["Mit der Zunge", "Mit den Ohren", "Mit den Händen"], correct: 0, hint: "Die Zunge hilft uns beim Schmecken." },
      { prompt: "Was schützt deinen Kopf beim Fahrradfahren?", visual: "🚲", answers: ["Ein Helm", "Ein Schal", "Ein Handschuh"], correct: 0, hint: "Ein gut sitzender Helm schützt den Kopf." }
    ]
  },
  {
    id: "tiere-und-lebensraeume",
    subject: "hsu",
    subjectName: "Welt entdecken",
    level: "Klasse 1",
    title: "Tiere und ihre Lebensräume",
    description: "Finde heraus, wo heimische Tiere leben.",
    icon: "🦔",
    questions: [
      { prompt: "Welches Tier lebt in einem Bienenstock?", visual: "🐝", answers: ["Biene", "Frosch", "Eichhörnchen"], correct: 0, hint: "Bienen leben gemeinsam in einem Bienenstock." },
      { prompt: "Welches Tier lebt oft in einem Bau unter der Erde?", visual: "🦊", answers: ["Fuchs", "Ente", "Schmetterling"], correct: 0, hint: "Ein Fuchs kann in einem Bau wohnen." },
      { prompt: "Welches Tier lebt im Teich und kann quaken?", visual: "💧", answers: ["Frosch", "Katze", "Pferd"], correct: 0, hint: "Frösche leben am und im Wasser und quaken." },
      { prompt: "Was braucht ein Haustier jeden Tag?", visual: "🐕", answers: ["Wasser und Pflege", "Süßigkeiten", "Einen Fernseher"], correct: 0, hint: "Tiere brauchen Wasser, Futter und gute Pflege." }
    ]
  },
  {
    id: "sicher-unterwegs",
    subject: "hsu",
    subjectName: "Welt entdecken",
    level: "Klasse 1",
    title: "Sicher unterwegs",
    description: "Übe wichtige Regeln für den Schulweg.",
    icon: "🚦",
    questions: [
      { prompt: "Wo überquerst du eine Straße am sichersten?", visual: "🚸", answers: ["Am Zebrastreifen", "Zwischen Autos", "Hinter einem Bus"], correct: 0, hint: "Nutze einen Zebrastreifen oder eine Ampel und achte auf den Verkehr." },
      { prompt: "Was machst du vor dem Überqueren der Straße?", visual: "👀 ↔️", answers: ["Stehen bleiben und in beide Richtungen schauen", "Augen schließen", "Losrennen"], correct: 0, hint: "Halte an, schaue mehrmals nach links und rechts und geh nur los, wenn die Straße frei ist." },
      { prompt: "Was bedeutet das rote Licht an der Fußgängerampel?", visual: "🔴 🚦", answers: ["Warten", "Schnell laufen", "Umkehren und rennen"], correct: 0, hint: "Bei Rot bleibst du stehen und wartest." },
      { prompt: "Wo gehst du als Fußgängerin oder Fußgänger?", visual: "🚶", answers: ["Auf dem Gehweg", "Auf der Fahrbahnmitte", "Auf dem Radweg"], correct: 0, hint: "Benutze den Gehweg und bleib aufmerksam." }
    ]
  },
  {
    id: "gesund-und-sauber",
    subject: "hsu",
    subjectName: "Welt entdecken",
    level: "Klasse 1",
    title: "Gesund und sauber",
    description: "Entdecke Gewohnheiten, die deinem Körper guttun.",
    icon: "🧼",
    questions: [
      { prompt: "Wann solltest du deine Hände waschen?", visual: "👐", answers: ["Vor dem Essen", "Nie", "Nur im Winter"], correct: 0, hint: "Saubere Hände vor dem Essen helfen, gesund zu bleiben." },
      { prompt: "Was hilft deinen Zähnen?", visual: "🦷", answers: ["Zweimal täglich putzen", "Viele Süßigkeiten", "Nie putzen"], correct: 0, hint: "Regelmäßiges Zähneputzen hält die Zähne sauber." },
      { prompt: "Was ist ein guter Durstlöscher?", visual: "🥤", answers: ["Wasser", "Limonade", "Sirup"], correct: 0, hint: "Wasser löscht den Durst gut." },
      { prompt: "Was hilft deinem Körper, sich auszuruhen?", visual: "🌙", answers: ["Genug Schlaf", "Die ganze Nacht spielen", "Das Frühstück auslassen"], correct: 0, hint: "Schlaf gibt deinem Körper Zeit, sich zu erholen." }
    ]
  }
];
