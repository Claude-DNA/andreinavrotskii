type Item = { src: string; width: number; height: number; alt: string; caption?: string };

export default function Gallery({ items, label }: { items: Item[]; label: string }) {
  return (
    <ul aria-label={label} className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
      {items.map(item => (
        <li key={item.src}>
          <figure>
            <a href={item.src} className="block overflow-hidden rounded-lg">
              <img src={item.src} width={item.width} height={item.height} alt={item.alt} loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-105" />
            </a>
            {item.caption && <figcaption className="mt-2 text-sm leading-snug text-warm-200/80">{item.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}
