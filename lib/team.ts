const PERSONS = "/images/Persons";

function personImage(file: string) {
  return `${PERSONS}/${encodeURI(file)}`;
}

export type TeamMember = {
  id: string;
  image: string;
  nameKey: string;
  roleKey: string;
};

export const TEAM_DIRECTOR: TeamMember = {
  id: "roshell",
  image: personImage("Director-Roshell.webp"),
  nameKey: "members.roshell.name",
  roleKey: "members.roshell.role",
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ama",
    image: personImage("Ama-HR Manager.webp"),
    nameKey: "members.ama.name",
    roleKey: "members.ama.role",
  },
  {
    id: "shanika",
    image: personImage("Shanika - HR Assistant.webp"),
    nameKey: "members.shanika.name",
    roleKey: "members.shanika.role",
  },
  {
    id: "hashini",
    image: personImage("Hashini - Sales Person.webp"),
    nameKey: "members.hashini.name",
    roleKey: "members.hashini.role",
  },
  {
    id: "prashan",
    image: personImage("Prashan- Sales Person.webp"),
    nameKey: "members.prashan.name",
    roleKey: "members.prashan.role",
  },
  {
    id: "lochana",
    image: personImage("Lochana - Sales Executive.webp"),
    nameKey: "members.lochana.name",
    roleKey: "members.lochana.role",
  },
  {
    id: "mahesh",
    image: personImage("Mahesh- Sales Executive.webp"),
    nameKey: "members.mahesh.name",
    roleKey: "members.mahesh.role",
  },
  {
    id: "vishwa",
    image: personImage("Vishwa - Tele sales.webp"),
    nameKey: "members.vishwa.name",
    roleKey: "members.vishwa.role",
  },
  {
    id: "sanduni",
    image: personImage("Sanduni-Telecomunication Assistant.webp"),
    nameKey: "members.sanduni.name",
    roleKey: "members.sanduni.role",
  },
  {
    id: "ajith",
    image: personImage("Ajith - Social media Executive.webp"),
    nameKey: "members.ajith.name",
    roleKey: "members.ajith.role",
  },
  {
    id: "sachintha",
    image: personImage("Sachintha - Social media Designer.webp"),
    nameKey: "members.sachintha.name",
    roleKey: "members.sachintha.role",
  },
];
