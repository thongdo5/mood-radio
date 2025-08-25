'use client';
import { Button } from '@/components/ui/Button';
import { useSuggestMood } from '../hooks/useSuggestMood';
import { PageLoader } from '@/components/ui/PageLoader';
import QuoteCard from './QuoteCard';
import MusicCard from './MusicCard';
import { SUGGEST_TYPES } from '../consts';

export const SuggestCard = ({ mood }: { mood: string }) => {
  const { data, loading, shuffle, switchType } = useSuggestMood(mood);

  const renderContent = () => {
    if (loading) {
      return <PageLoader label='Finding something…' />;
    }

    if (data?.type === SUGGEST_TYPES[0]) {
      return (
        <MusicCard
          title={data.recommendations[0].title}
          artist={data.recommendations[0].artist}
          url={data.url}
        />
      );
    }

    if (data?.type === SUGGEST_TYPES[1]) {
      return (
        <QuoteCard>
          “{data.content}” — {data.author}
        </QuoteCard>
      );
    }

    return null;
  };

  return (
    <div className='max-w-xl space-y-6'>
      <div className='flex gap-2'>
        <Button loading={loading} onClick={shuffle} variant='ghost'>
          Shuffle
        </Button>
        <Button
          loading={loading}
          onClick={() => switchType('music')}
          variant='ghost'
        >
          Music
        </Button>
        <Button
          loading={loading}
          onClick={() => switchType('quote')}
          variant='ghost'
        >
          Quote
        </Button>
      </div>
      {renderContent()}
    </div>
  );
};
