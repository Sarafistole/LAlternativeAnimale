const locationDescription =
  "Selon les besoins, dans l'environnement quotidien du chien ou dans un lieu adapté.";
const audienceDescription =
  "Pour les personnes souhaitant mieux comprendre leur chien, travailler une difficulté particulière ou faire le point avant de commencer un accompagnement.";
const provisionalDetailDescription =
  "Les modalités de cette prestation sont présentées lors d'un premier échange.";

export const prestations = {
  bilan: {
    slug: "bilan-comportemental",
    title: "Bilan comportemental",
    description:
      "Un premier rendez-vous pour faire connaissance avec votre chien, comprendre son histoire, son environnement et les difficultés rencontrées, puis envisager les premières pistes d'accompagnement.",
    commercial: {
      price: {
        amount: 100,
        unitAmount: 100,
        taxBasis: "HT",
        status: "previsionnel",
      },
      duration: { hours: 1, status: "provisoire" },
      sessions: { count: 1, status: "provisoire" },
    },
    tariffHighlights: [
      "Faire le point sur le contexte de vie de votre chien.",
      "Mieux comprendre les situations qui vous préoccupent.",
      "Envisager des pistes d'accompagnement.",
    ],
    tariffCardDescriptions: [
      "Faire le point sur le contexte de vie de votre chien.",
      "Mieux comprendre les situations qui vous préoccupent.",
      "Envisager des pistes d'accompagnement.",
    ],
    detail: {
      heroDescription:
        "Un premier temps d'échange et d'observation pour mieux comprendre votre chien, ses besoins et les difficultés que vous rencontrez.",
      overviewTitle: "En quoi consiste le bilan ?",
      overviewDescription:
        "Le bilan comportemental est un temps d'échange et d'observation qui permet de faire le point sur votre situation, de mieux comprendre le comportement de votre chien et d'identifier des pistes d'accompagnement adaptées.",
      concretePoints: [
        "Faire le point sur le contexte de vie de votre chien : environnement, habitudes et relation avec ses humains.",
        "Mieux comprendre les situations et comportements qui vous préoccupent.",
        "Identifier des objectifs réalistes et adaptés à votre quotidien.",
        "Envisager, si nécessaire, un accompagnement personnalisé.",
      ],
      durationDescription:
        "Un temps dédié pour échanger sur votre quotidien, observer votre chien et commencer à comprendre les difficultés rencontrées.",
      location: locationDescription,
      audience: audienceDescription,
    },
  },
  education: {
    slug: "forfait-education",
    title: "Forfait d'éducation",
    description:
      "Un accompagnement progressif pour construire des apprentissages utiles au quotidien et développer une communication plus claire entre votre chien et vous.",
    commercial: {
      price: {
        amount: 340,
        unitAmount: 34,
        taxBasis: "HT",
        status: "previsionnel",
      },
      duration: { hours: null, status: "inconnu" },
      sessions: { count: 10, status: "provisoire" },
    },
    tariffHighlights: [
      "Construire des apprentissages utiles au quotidien.",
      "Développer une communication plus claire.",
      "Avancer au rythme de votre duo.",
    ],
    tariffCardDescriptions: [
      "Construire des apprentissages utiles au quotidien.",
      "Développer une communication plus claire.",
      "Avancer au rythme de votre duo.",
    ],
    detail: {
      heroDescription:
        "Un accompagnement progressif pour construire des apprentissages utiles au quotidien et développer une communication plus claire entre votre chien et vous.",
      overviewTitle: "À propos de cet accompagnement",
      overviewDescription: provisionalDetailDescription,
      preparationNote:
        "Les modalités de cet accompagnement sont présentées lors d'un premier échange.",
      durationDescription:
        "La durée dépend des besoins et du déroulement de l'accompagnement.",
      location: locationDescription,
      audience: audienceDescription,
    },
  },
  reeducation: {
    slug: "forfait-reeducation-comportementale",
    title: "Forfait de rééducation comportementale",
    description:
      "Un travail individualisé pour mieux comprendre certaines difficultés, comme les peurs, l'anxiété, la réactivité ou les comportements agressifs, et avancer progressivement dans le respect des besoins du chien et de la sécurité de chacun.",
    commercial: {
      price: {
        amount: 580,
        unitAmount: 58,
        taxBasis: "HT",
        status: "previsionnel",
      },
      duration: { hours: null, status: "inconnu" },
      sessions: { count: 10, status: "provisoire" },
    },
    tariffHighlights: [
      "Mieux comprendre les difficultés rencontrées.",
      "Prendre en compte les besoins du chien.",
      "Avancer dans le respect de la sécurité de chacun.",
    ],
    tariffCardDescriptions: [
      "Identifier les difficultés rencontrées.",
      "Comprendre les besoins de votre chien.",
      "Avancer dans le respect de la sécurité de chacun.",
    ],
    detail: {
      heroDescription:
        "Un travail individualisé pour mieux comprendre les difficultés rencontrées et envisager des pistes de travail respectueuses des besoins du chien.",
      overviewTitle: "À propos de cet accompagnement",
      overviewDescription: provisionalDetailDescription,
      preparationNote:
        "Les modalités de cet accompagnement sont présentées lors d'un premier échange.",
      durationDescription:
        "La durée dépend de la situation, des objectifs et du suivi envisagé.",
      location: locationDescription,
      audience: audienceDescription,
    },
  },
  solitude: {
    slug: "forfait-accompagnement-solitude",
    title: "Forfait d'accompagnement des difficultés liées à la solitude",
    description:
      "Certains chiens vivent difficilement les absences de leurs humains. Cet accompagnement vise à comprendre leur situation et à envisager un travail progressif adapté à leurs besoins.",
    commercial: {
      price: {
        amount: 880,
        unitAmount: 55,
        taxBasis: "HT",
        status: "previsionnel",
      },
      duration: { hours: null, status: "inconnu" },
      sessions: { count: 16, status: "provisoire" },
    },
    tariffHighlights: [
      "Mieux comprendre les difficultés liées aux absences.",
      "Envisager un travail progressif selon les besoins du chien.",
      "Adapter le rythme de travail aux besoins du chien.",
    ],
    tariffCardDescriptions: [
      "Mieux comprendre les difficultés liées aux absences.",
      "Envisager un travail progressif selon les besoins du chien.",
      "Adapter le rythme de travail aux besoins du chien.",
    ],
    detail: {
      heroDescription:
        "Des premiers repères pour mieux comprendre les difficultés que certains chiens rencontrent lorsque leurs humains s'absentent.",
      overviewTitle: "À propos de cet accompagnement",
      overviewDescription: provisionalDetailDescription,
      preparationNote:
        "Le calendrier et les modalités de cet accompagnement sont présentés lors d'un premier échange.",
      durationDescription:
        "La durée dépend de la situation et des modalités de l'accompagnement.",
      location: locationDescription,
      audience: audienceDescription,
    },
  },
};

export const prestationsList = Object.values(prestations);

export const showCommercialPreview = process.env.NODE_ENV === "development";

function formatPrice(price) {
  const formattedAmount = `${price.amount} €`;

  return price.taxBasis
    ? `${formattedAmount} ${price.taxBasis}`
    : formattedAmount;
}

function formatSessionCount(count) {
  return `${count} ${count > 1 ? "séances" : "séance"}`;
}

export function getCommercialDisplay(prestation) {
  const { price, duration, sessions } = prestation.commercial;
  const validPrice = Number.isFinite(price.amount);
  const validDuration = Number.isFinite(duration.hours);
  const validSessions = Number.isFinite(sessions.count);
  const priceIsConfirmed = price.status === "confirme" && validPrice;
  const durationIsConfirmed = duration.status === "confirme" && validDuration;
  const sessionsAreConfirmed = sessions.status === "confirme" && validSessions;
  const priceIsPreview = price.status === "previsionnel" && validPrice;
  const durationIsProvisional =
    duration.status === "provisoire" && validDuration;

  return {
    price: {
      value: priceIsConfirmed
        ? formatPrice(price)
        : showCommercialPreview
          ? priceIsPreview
            ? formatPrice(price)
            : "00 €"
          : "Tarif sur devis",
      note: priceIsConfirmed
        ? null
        : showCommercialPreview
          ? priceIsPreview
            ? "Tarif indicatif HT"
            : "Tarif à définir"
          : "Devis personnalisé après échange.",
    },
    duration: {
      value: durationIsConfirmed
        ? `${duration.hours} h`
        : showCommercialPreview
          ? `${durationIsProvisional ? duration.hours : 0} h`
          : "Durée adaptée",
      note: durationIsConfirmed
        ? null
        : showCommercialPreview
          ? durationIsProvisional
            ? "Durée indicative"
            : "Durée non renseignée"
          : "Durée adaptée à votre situation.",
    },
    sessions: {
      value: sessionsAreConfirmed
        ? formatSessionCount(sessions.count)
        : showCommercialPreview
          ? formatSessionCount(0)
          : "Séances adaptées",
      note: sessionsAreConfirmed
        ? null
        : showCommercialPreview
          ? "Nombre de séances non renseigné"
          : "Nombre de séances adapté à l'accompagnement.",
    },
  };
}

export function getTariffCardDisplay(prestation) {
  const { price, duration, sessions } = prestation.commercial;
  const validAmounts =
    Number.isFinite(price.amount) && Number.isFinite(price.unitAmount);
  const validSessions = Number.isInteger(sessions.count);
  const isPreview =
    showCommercialPreview &&
    price.status === "previsionnel" &&
    sessions.status === "provisoire" &&
    validAmounts &&
    validSessions;
  const isConfirmed =
    price.status === "confirme" &&
    sessions.status === "confirme" &&
    validAmounts &&
    validSessions;

  if (!isPreview && !isConfirmed) {
    return {
      unitPrice: null,
      priceLabel: "Tarif sur devis",
      totalLine: "Devis personnalisé après échange.",
    };
  }

  const sessionCount = formatSessionCount(sessions.count);
  const durationIsVisible =
    Number.isFinite(duration.hours) &&
    (duration.status === "confirme" ||
      (isPreview && duration.status === "provisoire"));

  return {
    unitPrice: `${price.unitAmount} €`,
    priceLabel: null,
    totalLine: durationIsVisible
      ? `Soit ${formatPrice(price)} au total pour ${sessionCount} de ${duration.hours} h`
      : `Soit ${formatPrice(price)} le forfait de ${sessionCount}`,
  };
}
