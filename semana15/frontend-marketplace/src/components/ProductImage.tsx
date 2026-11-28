const FALLBACK = '/images/categories/sin-imagen.svg';

export default function ProductImage({ src, className = '' }: { src?: string | null; className?: string }) {
  return (
    // imageUrl puede apuntar a cualquier dominio https, por eso no se usa next/image.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src || FALLBACK}
      alt=""
      loading="lazy"
      className={`aspect-[40/27] w-full bg-paper object-cover ${className}`}
    />
  );
}
