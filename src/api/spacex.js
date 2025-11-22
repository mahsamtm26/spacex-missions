
const BASE_URL = "https://api.spacexdata.com/v3";


export async function fetchMissions() {
  const response = await fetch(`${BASE_URL}/missions`);
  if (!response.ok) {
    throw new Error("Failed to fetch missions");
  }
  const data = await response.json();
  return data;
}


export async function fetchMissionById(missionId) {
  const response = await fetch(`${BASE_URL}/missions/${missionId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch mission with id: ${missionId}`);
  }
  const data = await response.json();
  return data;
}
