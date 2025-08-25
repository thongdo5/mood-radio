interface MusicCard {
  title: string;
  artist: string;
  url: string | undefined;
}

const MusicCard = ({ title, artist, url }: MusicCard) => {
  return (
    <div className='p-5 bg-purple-50 rounded-xl shadow-sm ring-1 ring-purple-200'>
      <div className='text-lg font-semibold text-purple-900'>{title}</div>
      {artist && <div className='opacity-80 text-purple-700'>by {artist}</div>}
      {url && (
        <a
          className='inline-block mt-3 text-sm text-purple-600 hover:underline'
          target='_blank'
          rel='noreferrer'
          href={url as string}
        >
          Open
        </a>
      )}
    </div>
  );
};

export default MusicCard;
