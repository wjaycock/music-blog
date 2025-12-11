let accessToken = "";
let tokenExpirationTime = 0;

const CLIENT_ID = "5522d9edd23d495a8c07382b79aa4ddb";
const CLIENT_SECRET = "df2b7074e0ac40c8ba4523dda03ec2e2";

async function getAccessToken() {
  if (accessToken && Date.now() < tokenExpirationTime) {
    return accessToken;
  }

  const credentials = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`);

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${credentials}`,
    },
    body: "grant_type=client_credentials",
  });

  const data = await response.json();

  accessToken = data.access_token;
  tokenExpirationTime = Date.now() + data.expires_in * 1000;

  return accessToken;
}

export async function getAlbumData(albumId) {
  try {
    const token = await getAccessToken();

    const response = await fetch(
      `https://api.spotify.com/v1/albums/${albumId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch album data");
    }

    const data = await response.json();

    return {
      albumName: data.name,
      artistName: data.artists[0].name,
      albumArt: data.images[0].url,
      albumId: data.id,
    };
  } catch (error) {
    console.error("Error fetching album data:", error);
    throw error;
  }
}
