import { Link } from 'react-router-dom';
import { getPublicStudentMeta, startCaseDate } from '../lib/utils';

function ArtworkCard({ artwork, settings }) {
  return (
    <Link to={`/artworks/${artwork.id}`} className="group block">
      <article className="bg-white">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-container">
          <img
            src={artwork.imageUrl}
            alt={artwork.title}
            className="h-full w-full object-cover grayscale-[8%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-5 py-5 text-white">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
              {startCaseDate(artwork.createdAt)}
            </p>
          </div>
        </div>

        <div className="space-y-2 px-2 py-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-on-surface-variant">
            {getPublicStudentMeta(artwork, settings)}
          </p>
          <h3 className="text-lg font-semibold tracking-tight text-on-surface">{artwork.title}</h3>
          {artwork.description ? (
            <p className="line-clamp-2 text-sm leading-6 text-on-surface-variant">{artwork.description}</p>
          ) : null}
        </div>
      </article>
    </Link>
  );
}

export default ArtworkCard;
