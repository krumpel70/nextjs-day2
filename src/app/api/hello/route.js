export async function GET() {
  return new Response(JSON.stringify({ message: "Working" }), {
    headers: { "Content-Type": "application/json" },
  });
}
