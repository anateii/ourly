import { createContext, useContext } from "react";
import type { Person } from "../types";
import type { ApiMember } from "./goals";

// Where someone lives; both empty until they set it in Settings.
export interface Place {
  city: string | null;
  zone: string | null; // IANA name, e.g. "Europe/Rome"
}

const noPlace: Place = { city: null, zone: null };

// The two people in the space, by their place in it: "owner" started the
// space, "partner" joined with an invite. Names and homes come from the members list.
export interface People {
  owner: string;
  partner: string | null; // null until someone has joined
  places: { owner: Place; partner: Place };
}

const placeOf = (m: ApiMember | undefined): Place =>
  m ? { city: m.homeCity, zone: m.timeZone } : noPlace;

export const peopleFrom = (members: readonly ApiMember[]): People => {
  const owner = members.find((m) => m.role === "owner");
  const partner = members.find((m) => m.role === "partner");
  return {
    owner: owner?.displayName?.trim() || "You",
    partner: partner?.displayName?.trim() || null,
    places: { owner: placeOf(owner), partner: placeOf(partner) },
  };
};

export const PeopleContext = createContext<People>({
  owner: "You",
  partner: null,
  places: { owner: noPlace, partner: noPlace },
});

export function usePeople() {
  const people = useContext(PeopleContext);
  const name = (p: Person) => {
    if (p === "Both") return "Both of us";
    if (p === "owner") return people.owner;
    return people.partner ?? "Your partner";
  };
  return {
    ...people,
    name,
    initial: (p: Exclude<Person, "Both">) => name(p).charAt(0).toUpperCase(),
    // Where they live: city and time zone, each null until set.
    place: (p: Exclude<Person, "Both">) => people.places[p],
    // "Ana & Maria", or just "Ana" until a partner joins
    couple: people.partner ? `${people.owner} & ${people.partner}` : people.owner,
    // Who a task or goal can be for: the partner only once there is one.
    choices: (people.partner ? ["Both", "owner", "partner"] : ["Both", "owner"]) as Person[],
  };
}
