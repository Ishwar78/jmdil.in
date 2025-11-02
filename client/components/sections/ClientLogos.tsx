// ClientLogos.tsx
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

interface Client {
  _id: string;
  client_name: string;
  logo_url: string;      // absolute URL ya /clients/xxx.jpg (public)
  project_title: string;
  status?: boolean;
}

const LOCAL_LOGOS: Array<{ src: string; alt: string }> = [
  { src: "/clients/ntpc.jpg",  alt: "NTPC" },
  { src: "/clients/pspcl.jpg", alt: "PSPCL" },
  { src: "/clients/horizon.jpg",  alt: "Horizon Packs" },
  { src: "/clients/licifer.jpg",  alt: "Lucifer Bikes" },
  { src: "/clients/micro.jpg",    alt: "Micron" },
  { src: "/clients/sugs.jpg",     alt: "Sugs Lloyd" },
  { src: "/clients/tata.jpg",     alt: "TATA" },
  { src: "/clients/adani.jpg",    alt: "Adani" },
  { src: "/clients/belmaks.jpg",  alt: "Belmaks" },
];

export default function ClientLogos() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const railRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const [hoverPause, setHoverPause] = useState(false);

  // drag-to-scroll
  const isDown = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const res = await fetch("/api/projects");
      let apiClients: Client[] = [];

      if (res.ok) {
        const json = await res.json();
        apiClients = (json?.data || [])
          .filter((p: any) => p?.logo_url && p?.status)
          .map((p: any) => ({
            _id: String(p._id || p.logo_url),
            client_name: p.client_name || "",
            logo_url: p.logo_url,
            project_title: p.project_title || "",
            status: Boolean(p.status),
          }));
      }

      const localAsClients: Client[] = LOCAL_LOGOS
        .filter(l => l.src)
        .map((l, i) => ({
          _id: `local-${i}-${l.src}`,
          client_name: l.alt,
          logo_url: l.src,
          project_title: l.alt,
          status: true,
        }));

      setClients((apiClients.length ? apiClients : localAsClients).slice(0, 24));
    } catch (e) {
      const localAsClients: Client[] = LOCAL_LOGOS
        .filter(l => l.src)
        .map((l, i) => ({
          _id: `local-${i}-${l.src}`,
          client_name: l.alt,
          logo_url: l.src,
          project_title: l.alt,
          status: true,
        }));
      setClients(localAsClients);
      console.error("Error fetching clients:", e);
    } finally {
      setIsLoading(false);
    }
  };

  // 🔁 Auto ping-pong scroll (no duplicates)
  useEffect(() => {
    let dir: 1 | -1 = 1;   // 1 => right, -1 => left
    let speed = 0.7;       // px per frame — adjust if needed

    const step = () => {
      const rail = railRef.current;
      const paused = pausedRef.current || hoverPause;
      if (!rail || paused) {
        rafRef.current = requestAnimationFrame(step);
        return;
      }

      rail.scrollLeft += dir * speed;
      const max = Math.max(0, rail.scrollWidth - rail.clientWidth);

      if (rail.scrollLeft <= 0) dir = 1;
      if (rail.scrollLeft >= max) dir = -1;

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [hoverPause]);

  const scrollByAmount = (dir: "left" | "right") => {
    const rail = railRef.current;
    if (!rail) return;
    const amount = Math.min(rail.clientWidth * 0.9, 600);
    rail.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  // pointer drag handlers
  const onPointerDown = (e: React.PointerEvent) => {
    const rail = railRef.current;
    if (!rail) return;
    isDown.current = true;
    startX.current = e.clientX;
    startScroll.current = rail.scrollLeft;
    rail.setPointerCapture(e.pointerId);
    pausedRef.current = true; // pause while dragging
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDown.current) return;
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollLeft = startScroll.current - (e.clientX - startX.current);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const rail = railRef.current;
    if (rail) rail.releasePointerCapture(e.pointerId);
    isDown.current = false;
    pausedRef.current = false; // resume
  };

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header (same) */}
        <div className="text-center mb-12">
          <div className="text-[#757F95] font-medium text-sm uppercase tracking-wider mb-4">
            TRUSTED SOLAR PARTNER
          </div>
          <h2 className="text-3xl font-bold text-[#183351] mb-4">
            Our <span className="text-[#33BDFF]">Project Portfolio</span>
          </h2>
          <p className="text-[#757F95] max-w-2xl mx-auto">
            From universities to industrial facilities, we've delivered reliable solar solutions across diverse sectors with proven results.
          </p>
        </div>

        {/* 👇 UPPER GRID REMOVED as requested */}

        {/* ✅ Bottom Carousel ONLY (auto ping-pong + buttons + drag; NO hover effects, NO duplicates) */}
        {isLoading ? (
          <div className="text-center py-8 text-[#757F95]">Loading client logos...</div>
        ) : clients.length === 0 ? (
          <div className="text-center py-8 text-[#757F95]">No client logos available yet.</div>
        ) : (
          <div className="mt-16 relative">
            {/* buttons (desktop) */}
            <button
              onClick={() => scrollByAmount("left")}
              aria-label="Scroll left"
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full border bg-white/80 backdrop-blur border-gray-200"
            >
              ‹
            </button>
            <button
              onClick={() => scrollByAmount("right")}
              aria-label="Scroll right"
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full border bg-white/80 backdrop-blur border-gray-200"
            >
              ›
            </button>

            <div
              ref={railRef}
              className="overflow-x-auto no-scrollbar scroll-smooth"
              onMouseEnter={() => setHoverPause(true)}
              onMouseLeave={() => setHoverPause(false)}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            >
              <div className="flex gap-8 py-2 pr-6">
                {clients.map((client) => (
                  <div
                    key={`rail-${client._id}`}
                    className="flex-shrink-0 w-40 h-40 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-200 p-5"
                    title={client.client_name || client.project_title}
                  >
                    <img
                      src={client.logo_url}
                      alt={client.client_name || client.project_title}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Stats (same) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#33BDFF] mb-2">100+</div>
            <div className="text-sm text-[#757F95]">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#33BDFF] mb-2">500+</div>
            <div className="text-sm text-[#757F95]">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#33BDFF] mb-2">15+</div>
            <div className="text-sm text-[#757F95]">Industry Sectors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#33BDFF] mb-2">99%</div>
            <div className="text-sm text-[#757F95]">Success Rate</div>
          </div>
        </div>

        {/* CTA (same) */}
        <div className="text-center mt-12">
          <Link
            to="/get-quote"
            className="bg-[#33BDFF] hover:bg-[#105399] text-white px-8 py-3 rounded-full font-semibold transition-all inline-block"
          >
            Start Your Project
          </Link>
        </div>
      </div>

      {/* Hide scrollbar */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `,
        }}
      />
    </section>
  );
}
