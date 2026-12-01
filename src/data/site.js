export const company = {
  name: "Stillesby Ventilasjon Service AS",
  email: "post@stillesby.no",
  phoneOffice: "69 89 60 10",
  phoneMobile: "950 82 511",
  visit: "Solheimveien 70, 1473 Lørenskog",
  invoice: "Postboks 148, 1871 Ørje",
  orgnr: "894 273 712",
};

export const tel = (n) => "tel:+47" + n.replace(/\s/g, "");

// Main menu — same options as stillesby.no. Only Tjenester and Kontakt get their own pages.
export const nav = [
  { label: "Forside", href: "/" },
  { label: "Om oss", href: null },
  { label: "Tjenester", href: "/tjenester" },
  { label: "Kontakt", href: "/kontakt" },
];

export const team = [
  { name: "Kjell Stillesby", role: "Daglig leder", phone: "950 82 511", email: "kjell@stillesby.no", img: "kjell", group: "ledelse" },
  { name: "Frode Hagen", role: "Økonomiansvarlig", phone: "971 18 600", email: "frode@stillesby.no", img: "frode", group: "ledelse" },
  { name: "June Stillesby Granli", role: "Regnskapsansvarlig", phone: "997 05 731", email: "june.stillesby@stillesby.no", img: "june", group: "ledelse" },
  { name: "Marius Heer", role: "Prosjektleder", phone: "913 36 974", email: "marius@stillesby.no", img: "marius", group: "prosjekt" },
  { name: "Lars Løkke Lindbæk", role: "Prosjektleder", phone: "994 11 592", email: "lars@stillesby.no", img: "lars", group: "prosjekt" },
  { name: "Thomas Ekeberg", role: "Serviceleder", phone: null, email: "thomas@stillesby.no", img: "thomas", group: "service" },
  { name: "Per Hellerud", role: "Servicetekniker", phone: null, email: "per@stillesby.no", img: "per", group: "service" },
];
