export default async function Page({
  params,
}: {
  params: Promise<{ 'lang-country': string }>;
}) {
  const { 'lang-country': langCountry } = await params;
  return <h1>{langCountry}</h1>;
}
