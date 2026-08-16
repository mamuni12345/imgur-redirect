export default function middleware(request) {
  const ua = request.headers.get('user-agent') || '';

  if (ua.toLowerCase().includes('twitterbot') || ua.toLowerCase().includes('twitter')) {
    return Response.redirect('https://imgur.com/a/YOUR_ALBUM_ID', 302);
  }

  return Response.redirect('https://YOUR_ADSTERRA_DIRECT_LINK', 302);
}

export const config = {
  matcher: '/',
};
