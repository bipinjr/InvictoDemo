import { toStyle } from "@/lib/site";
import { TopBar, Header, Footer, StyleSwitcher } from "@/components/Chrome";
import RoomStudio from "@/components/RoomStudio";

export const metadata = { title: "AI room studio | Invicto Design Studio", description: "Upload a photo of your room and see it redesigned four ways in Indian contemporary, Japandi, Scandinavian and more. Free, no sign-up." };

export default async function Studio({ searchParams }: { searchParams: Promise<{ style?: string; preset?: string }> }) {
  const sp = await searchParams;
  const style = toStyle(sp.style);
  const q = style === "a" ? "" : `?style=${style}`;
  return (
    <div className="theme" data-style={style}>
      <TopBar />
      <Header style={style} />
      <main className="wrap">
        <RoomStudio quoteHref={`/${q}#visit`} initialStyle={sp.preset} />
      </main>
      <Footer style={style} />
      <StyleSwitcher style={style} path="/studio" />
    </div>
  );
}
