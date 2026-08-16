export default async function middleware(request) {
  const ua = (request.headers.get('user-agent') || '').toLowerCase();

  // Twitterbot ya Facebook bot aaye to Imgur page ka content de do
  if (ua.includes('twitterbot') || ua.includes('facebookexternalhit') || ua.includes('facebot')) {
    try {
      const response = await fetch('https://imgur.com/gallery/MmOgFlC', {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; Twitterbot/1.0)',
        },
      });
      const html = await response.text();
      return new Response(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
        },
      });
    } catch (e) {
      // Agar fetch fail ho to redirect kar do
      return Response.redirect('https://imgur.com/gallery/MmOgFlC', 302);
    }
  }

  // Normal user ko Adsterra pe bhejo
  return Response.redirect('https://spongeascend.com/wfw7f3ti?key=441258f0eba1792a9835ad74d7607b8f', 302);
}

export const config = {
  matcher: '/',
};
