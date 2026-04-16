/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    /* SVG placeholder 이미지 허용 */
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
