import Link from 'next/link';

export type MoodData = { key: string; label: string; emoji: string };

export interface MoodCardProps {
  mood: MoodData;
}

const MoodCard = ({ mood }: MoodCardProps) => {
  return (
    <Link
      href={`/suggest/${mood.key}`}
      aria-label={`Choose mood ${mood.label}`}
      className={[
        'flex flex-col items-center justify-center text-center',
        'rounded-2xl p-5 min-h-[72px]',
        'bg-white shadow-sm ring-1 ring-purple-200',
        'hover:bg-purple-50 active:bg-purple-100',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400',
        'select-none touch-manipulation',
        'transition-colors',
      ].join(' ')}
    >
      <span className='text-3xl sm:text-4xl leading-none'>{mood.emoji}</span>
      <span className='mt-2 text-sm sm:text-base text-purple-900'>
        {mood.label}
      </span>
    </Link>
  );
};

export default MoodCard;
