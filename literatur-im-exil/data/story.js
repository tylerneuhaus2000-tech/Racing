export const chapters = [
  {
    id: "februar-33",
    title: "Der Winter der Literatur",
    book: "Februar 33 · Uwe Wittstock",
    date: "Deutschland · Ende Januar bis März 1933",
    summary: "Ein literarisches Netzwerk erlebt, wie Diktatur und Terror den Alltag verändern.",
    teamChoice: true,
    framing: "Die Entscheidung ist eine Spielverdichtung und rekonstruiert nicht das Schicksal einer einzelnen Person.",
    opening: "Berlin, Montag, 30. Januar 1933. Joseph Roth will die Nachrichten nicht in Berlin abwarten und fährt nach Paris. In München arbeitet Thomas Mann zunächst an seinem Vortrag über Richard Wagner. Zwei Reaktionen auf denselben politischen Umbruch: Aufbruch und Zögern.",
    scene: "Die Nachrichten kommen schneller als verlässliche Antworten. Wer kann, warnt andere; wer bleibt, versucht zunächst den Alltag festzuhalten.",
    choices: [
      { label: "Ein Netzwerk warnen", detail: "Information weitergeben", effects: { contacts: 1 } },
      { label: "Texte und Notizen sichern", detail: "Literarische Arbeit bewahren", effects: { literature: 1, money: -1 } }
    ],
    transition: "Die Bedrohung endet nicht an der Grenze. Für viele beginnt ein Leben im Exil: mit verlorener Heimat, unsicherem Einkommen und neuen literarischen Netzwerken."
  },
  {
    id: "sanary",
    title: "Die Sonne von Sanary",
    book: "Wenn die Sonne untergeht · Florian Illies",
    date: "Sanary-sur-Mer · Sommer 1933",
    summary: "Die Familie Mann versucht, in der Fremde einen Alltag aufzubauen.",
    teamChoice: true,
    framing: "Die Entscheidung steht für mögliche Prioritäten im Exil; sie ist keine nachgespielte Entscheidung der Familie Mann.",
    opening: "Im Sommer 1933 ist die Familie Mann in Sanary-sur-Mer. Thomas und Katia Mann sind mit ihren sechs Kindern nach einer Flucht aus Deutschland am Mittelmeer angekommen. Die helle Küste steht neben Trauer um Heimat und Besitz und der Sorge um das Zurückgelassene.",
    scene: "Ein Exilort ist zugleich Zuflucht und Provisorium. Schreiben, Kontakte und die Sorge um zurückgelassene Dinge gehören zum selben Alltag.",
    choices: [
      { label: "Kontakte im Exil pflegen", detail: "Einander Informationen geben", effects: { contacts: 1 } },
      { label: "An einer Publikation arbeiten", detail: "Eine Stimme öffentlich halten", effects: { literature: 2, money: -1 } }
    ],
    transition: "Der Aufenthalt an der Küste ist kein sicherer Endpunkt. 1940 verändert der Krieg die Lage in Frankreich erneut; viele Exilierte müssen weiterfliehen."
  },
  {
    id: "marseille-1940",
    title: "Die große Flucht",
    book: "Marseille 1940 · Uwe Wittstock",
    date: "Frankreich · Juni 1940",
    summary: "Marseille wird zum Knotenpunkt einer gefährdeten Suche nach Ausreisewegen.",
    teamChoice: true,
    framing: "Die Entscheidung steht für Solidarität unter knappen Mitteln. Sie bildet keine konkrete historische Person ab.",
    opening: "Im Juni 1940 ist Frankreich besiegt. Verfolgte, die seit 1933 in Frankreich Schutz gesucht haben, geraten erneut in Gefahr. In Marseille treffen Fluchtwege, Visa, Helfer und Menschen auf der Suche nach einem Ausweg zusammen.",
    scene: "Varian Fry und seine Mitstreiter versuchen, Verfolgte außer Landes zu bringen. Hilfe entsteht durch ein Netzwerk; Dokumente, Zeit und sichere Wege bleiben knapp.",
    choices: [
      { label: "Ein Dokument für die Gruppe zurücklegen", detail: "Eigene Mittel teilen", effects: { documents: -1, helped: 1, literature: 2 } },
      { label: "Einen Kontakt für die Weiterreise nutzen", detail: "Netzwerk aktivieren", effects: { contacts: -1, documents: 1, helped: 1 } }
    ],
    transition: "Die Wege führen weiter über Grenzen und durch gefährliche Situationen. Das Spiel erinnert an diese Geschichte sachlich: Flucht ist kein Abenteuerpreis, sondern eine Suche nach Schutz."
  }
];

export const storyEvents = {
  ev1: {
    id: "january-1933",
    title: "Der Zug nach Paris",
    book: "Februar 33 · Uwe Wittstock",
    text: "Am 30. Januar 1933 fährt Joseph Roth von Berlin nach Paris. Wittstocks Buch zeigt, wie unterschiedlich Schriftsteller auf die Machtübernahme reagieren: manche brechen auf, andere zögern oder hoffen zunächst auf Normalität.",
    choices: [
      { label: "Eine Warnung weitergeben", detail: "+1 Kontakt", effects: { contacts: 1 } },
      { label: "Reisepapiere ordnen", detail: "+1 Dokument, −1 Geld", effects: { documents: 1, money: -1 } }
    ],
    needsVerification: false
  },
  sammlung: {
    id: "publishing-in-exile",
    title: "Eine Zeitschrift im Exil",
    book: "Exilliteratur · Sanary 1933",
    text: "Auch im Exil bleibt die Frage, wie Texte Leserinnen und Leser erreichen. Publizieren bedeutet hier: Kontakte finden, Sprache und Öffentlichkeit bewahren und trotz unsicherer Lebensumstände weiterarbeiten.",
    choices: [
      { label: "Am Text arbeiten", detail: "+2 Literatur", effects: { literature: 2 } },
      { label: "Hilfe im Netzwerk suchen", detail: "+1 Kontakt", effects: { contacts: 1 } }
    ]
  },
  "varian-fry": {
    id: "rescue-network",
    title: "Ein Rettungsnetzwerk in Marseille",
    book: "Marseille 1940 · Uwe Wittstock",
    text: "Varian Fry kommt nach Marseille, um bedrohten Schriftstellerinnen, Schriftstellern und anderen Kulturschaffenden bei der Flucht zu helfen. Wittstocks Darstellung betont die Zusammenarbeit vieler Menschen und die Gefahr, unter der sie handeln.",
    choices: [
      { label: "Ein Dokument für andere einsetzen", detail: "−1 Dokument, +1 Hilfe, +2 Literatur", effects: { documents: -1, helped: 1, literature: 2 } },
      { label: "Kontakte für die Gruppe sammeln", detail: "+1 Kontakt, +1 Hilfe", effects: { contacts: 1, helped: 1 } }
    ]
  },
  "frankreich-1940": {
    id: "france-falls",
    title: "Frankreich 1940",
    book: "Marseille 1940 · Uwe Wittstock",
    text: "Nach der Niederlage Frankreichs geraten viele Menschen, die dort seit 1933 Schutz gesucht hatten, erneut in Gefahr. Marseille wird zu einem Ort, an dem sich Wege zur Ausreise bündeln.",
    choices: [
      { label: "Dokumente prüfen", detail: "+1 Dokument", effects: { documents: 1 } },
      { label: "Unterkunft und Geld teilen", detail: "−1 Geld, +1 Kontakt", effects: { money: -1, contacts: 1 } }
    ]
  }
};

export const placeNotes = {
  berlin: "Berlin steht im Februar 33 für ein literarisches Leben, dessen Alltag sich nach der Machtübernahme in wenigen Wochen grundlegend verändert.",
  sanary: "Sanary-sur-Mer wird 1933 für die Familie Mann zu einem vorläufigen Zufluchtsort. Florian Illies erzählt von Exil, Familienalltag und dem Verlust von Heimat und Besitz.",
  "haus-mann": "Die Familie Mann besteht aus Thomas und Katia Mann und ihren sechs Kindern. Ihr Exilalltag in Sanary verbindet Privates mit der politischen Lage.",
  marseille: "Im Jahr 1940 suchen viele Exilierte in Marseille nach Visa und Wegen aus Frankreich. Uwe Wittstock erzählt von einer kollektiven Fluchtgeschichte.",
  "varian-fry": "Varian Fry und seine Mitstreiter organisieren in Marseille Hilfe für bedrohte Menschen. Die Rettungsarbeit hängt von einem Netzwerk ab.",
  "air-bel": "Die Villa Air-Bel ist in Wittstocks Darstellung ein wichtiger Ort des Wartens und der Begegnung für Menschen, die Marseille verlassen wollen.",
  pyrenaeen: "Die Pyrenäenroute verweist auf reale Gefahr und Flucht unter extremem Druck. Das Spiel behandelt sie als ernste Entscheidung, nicht als lustige Strafe."
};
