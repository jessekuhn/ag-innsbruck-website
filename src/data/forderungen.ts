/** Die drei Forderungs-Seiten unter /forderungen/<slug>/. */
export type Forderung = {
  slug: string;
  title: string;
  intro: string;
  points: { title: string; text: string[] }[];
};

export const forderungen: Forderung[] = [
  {
    slug: "lebens-werte-freizeit",
    title: "lebens.werte Freizeit",
    intro:
      "Neben dem Studium gehört auch eine ordentliche Portion Freizeit zur Work-Life Balance! Wir stehen für einen Ausbau von Freizeitangebote, damit du die frische Innsbrucker Luft genießen kannst!",
    points: [
      {
        title: "Freizeitticket für 300 €",
        text: [
          "Es kam wie ein Schock: Der Wegfall der FZT-Rabatte für Studierende trafen alle hart. Damit du wieder ganzjährig die Freizeit kostengünstig erleben kannst, wollen wir das Freizeitticket zu einem Studierendentarif.",
          "Wir helfen mit unseren Wintersemester-Gutscheinheften in die richtige Richtung: Rabatte fürs Skifahren sind für alle gut!",
        ],
      },
      {
        title: "Feiern am Campus",
        text: [
          "Damit deine Studienvertretung weiterhin Vernetzungs-Feste und Get-Togethers abhalten kann, stehen wir für einen vereinfachten Ablauf im Hintergrund! Wir kennen als Studierendenvertreter:innen den administrativen Aufwand selber zu gut – das muss nicht sein! Damit die Uni wieder lebt braucht es mehr dieser Feste!",
        ],
      },
    ],
  },
  {
    slug: "wert-volles-studium",
    title: "wert.volles Studium",
    intro:
      "Das Studium entwickelt sich immer weiter – wir wollen, dass es sich in deinem Interesse weiterentwickelt. Denn so wird die Bildung wertvoll!",
    points: [
      {
        title: "ECTS für Praktika und Ehrenamt",
        text: [
          "Viele Studierende engagieren sich in ihrer Freizeit in sozialen Vereinen oder etwa bei der Feuerwehr. Diese Tätigkeit trägt auch maßgeblich zur Reifung und Bildung dazu! Das soll nun auch endlich an der Universität Innsbruck anerkannt werden, viele Unis in Österreich tun dies bereits.",
        ],
      },
      {
        title: "24/7 Lernräume",
        text: [
          "Fällt dir die (Zimmer)-Decke immer auf den Kopf? Uns auch! Wir wollen, dass sich die Gebäude der Universität mit deinem Studi-Ausweis öffnen lassen. Damit du immer Platz zum Lernen hast!",
        ],
      },
      {
        title: "Mehr Online-Angebote, Steckdosen",
        text: [
          "Damit auch die Uni den Sprung ins 21. Jahrhundert schafft – wir stehen für mehr online- und hybride Angebote! Hierfür fordern wir von der Vizerektorin für Digitalisierung Fortschritte in deinem Interesse!",
          "Damit dir in der Vorlesung nicht der Saft ausgeht und du auf der langen (Verlängerungs)leitung stehst fordern wir einen raschen Ausbau der Steckdosen! An der Technik konnten unsere Studienvertreter bereits Teilerfolge erzielen, dort werden zwei Hörsäle im Sommer ausgestattet!",
        ],
      },
      {
        title: "Ausbau Studienbeihilfe",
        text: [
          "Arbeiten und Studium gehören leider zum Alltag von vielen. Damit die vielen Förderungen auch bei dir ankommen, fordern wir einen raschen Austausch mit der Stipendienstelle und den nötigen Gremien – damit du dir das Studium leichter leisten kannst!",
        ],
      },
    ],
  },
  {
    slug: "preis-werter-alltag",
    title: "preis.werter Alltag",
    intro:
      "Das Leben ist in den letzten Jahren immer teurer geworden – vor allem für uns Studierende! Wir stehen dafür, dass man hier für Gegenwind sorgt!",
    points: [
      {
        title: "4 € Mensabon für alle!",
        text: [
          "Damit die Mensa (wo sie auch grad offen haben sollte) wieder leistbar für dich ist, fordern wir eine Erhöhung des Mensabons auf 4 €! Einen ähnlichen Schritt hat die AG Innsbruck bereits vor vielen Jahren getätigt. Damit wir diesen wieder tätigen können, braucht es deine Stimme!",
        ],
      },
      {
        title: "Wiedereröffnung der Mensen",
        text: [
          "Das Debakel kam spontan: Die Mensen sperrten alle zu und stehen brach! Das Campus-Leben lebt von einem Ort des Austauschs – daher fordern wir die rasche Wiedereröffnung der Mensen. Nicht nur zum kosteneffizienten Essen, sondern auch als Lernraum und Ort des Austauschs, damit die Uni lebt!",
        ],
      },
      {
        title: "Gratis Stadtrad-Aktion beibehalten",
        text: [
          "Das Stadtrad kann man sich aus dem Stadtbild Innsbrucks fast nicht mehr wegdenken. Die Prioritätensetzung der aktuellen ÖH lässt dies aber nicht evident werden. Wir fordern einen Erhalt der AG-initiierten Aktion, damit Studierende sich kostengünstig von A nach G bewegen können!",
        ],
      },
      {
        title: "Fahrrad-Reparaturstationen",
        text: [
          "Falls das Stadtrad mal doch nicht verfügbar sein sollte gibt es auch das eigene Rad. Was? Es ist kaputt? Damit du diesen Moment nicht erleben musst, fordern wir als AG niederschwellige Reparaturstationen an allen Uni-Standorten.",
          "Damit du nicht auf dem Schlauch stehst – ein wenig Luft soll schon im Reifen sein!",
        ],
      },
    ],
  },
];
