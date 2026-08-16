export default function middleware(request) {
  const ua = request.headers.get('user-agent') || '';

  if (ua.toLowerCase().includes('twitterbot') || ua.toLowerCase().includes('twitter')) {
    return Response.redirect('https://imgur.com/gallery/MmOgFlC', 302);
  }

  return Response.redirect('https://spongeascend.com/wfw7f3ti?key=441258f0eba1792a9835ad74d7607b8f', 302);
}

export const config = {
  matcher: '/',
};
