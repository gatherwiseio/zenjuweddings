import type { Album } from "@/content/gallery";
import { vendorCategories } from "@/content/vendors";

// Any of her preferred vendors (Red Ring Studio is listed under Videographers).
const vendors = vendorCategories.flatMap((c) => c.vendors);

// An album's place on one line, then "Photo Credit: <photographer> · 56 photos" on the next, on the Gallery
// page and each album page. The photographer links to their own website (new tab): from the album's
// creditUrl, or from her preferred vendors list.
export function AlbumCredit({ album }: { album: Album }) {
  const url = album.creditUrl ?? vendors.find((v) => v.name === album.credit)?.url;
  return (
    <p className="text-meta text-pretty text-ink/70">
      <span className="block">{album.place}</span>
      {album.credit && (
        <>
          <span className="whitespace-nowrap">
            Photo Credit:{" "}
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
