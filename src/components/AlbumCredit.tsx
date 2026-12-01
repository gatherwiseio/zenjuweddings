import type { Album } from "@/content/gallery";
import { vendorCategories } from "@/content/vendors";

// Any of her preferred vendors (Red Ring Studio is listed under Videographers).
const vendors = vendorCategories.flatMap((c) => c.vendors);

// An album's place on one line, then "Photos by <photographer> · 56 photos" on the next, on the Gallery
// page and each album page. A photographer from her preferred vendors links to their own website (new tab).
export function AlbumCredit({ album }: { album: Album }) {
  const url = vendors.find((v) => v.name === album.credit)?.url;
  return (
    <p className="text-meta text-pretty text-ink/70">
      <span className="block">{album.place}</span>
      {album.credit && (
        <>
          <span className="whitespace-nowrap">
            Photos by{" "}
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className="link-draw font-medium text-gold-deep">
                {album.credit}
              </a>
            ) : (
              album.credit
            )}
          </span>{" "}
          {/* The "·" stays on the same line as the count, so no line ends on a dot. */}
          <span className="whitespace-nowrap">· {album.photos.length} photos</span>
        </>
      )}
      {!album.credit && `${album.photos.length} photos`}
    </p>
  );
}
