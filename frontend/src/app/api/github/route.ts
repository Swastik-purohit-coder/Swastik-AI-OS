export async function GET() {
  try {
    const username = "Swastik-purohit-coder";

    const response = await fetch(
      `https://api.github.com/users/${username}`
    );

    const data = await response.json();

    return Response.json(data);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch GitHub data" },
      { status: 500 }
    );
  }
}