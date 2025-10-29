import { use } from "react";

async function getProfile() {
  await new Promise(r => setTimeout(r, 2000)); // delay 2s
  return { name: "Armen Marjinyan" };
}

export default function Profile() {
  const profile = use(getProfile());
  return <h1>ok {profile.name}</h1>;
}
