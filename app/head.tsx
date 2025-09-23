export default function RootHead() {
  return (
    <>
      <meta name="theme-color" content="#ffffff" />
      {/* Preload Cinzel font if used (update href to match your font file) */}
      <link rel="preload" href="/fonts/Cinzel-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    </>
  );
}
