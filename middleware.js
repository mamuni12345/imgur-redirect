export default async function middleware(request) {
  const ua = request.headers.get('user-agent') || '';

  // Twitterbot aaya to Imgur ka content fetch karke de do
  if (ua.toLowerCase().includes('twitterbot') || ua.toLowerCase().includes('twitter')) {
    const imgurResponse = await fetch('https://imgur.com/gallery/MmOgFlC');
    const html = await imgurResponse.text();
    return new Response(html, {
      headers: {
        'Content-Type': 'text/html',
      },
    });
  }

  // Normal user ko Adsterra pe bhejo
  return Response.redirect('https://spongeascend.com/wfw7f3ti?key=441258f0eba1792a9835ad74d7607b8f', 302);
}

export const config = {
  matcher: '/',
};
