import { use } from 'react';
import { SuggestCard } from '@/features/suggest';
import { getMoodEmoji } from '@/lib/getMoodEmoji';

const Page = ({ params }: { params: Promise<{ mood: string }> }) => {
  const { mood } = use(params);

  return (
    <main className='min-h-screen bg-gradient-to-b from-purple-100 via-purple-50 to-white text-slate-900 px-4 pt-[max(2rem,env(safe-area-inset-top))] pb-16'>
      <div className='mx-auto max-w-2xl'>
        <header className='mb-6'>
          <h1 className='text-2xl font-semibold text-purple-800'>
            Mood: {mood} {getMoodEmoji(mood)}
          </h1>
          <p className='text-sm text-purple-700 mt-1'>
            Here’s a suggestion tailored to your mood ✨
          </p>
        </header>
        <SuggestCard mood={mood} />
      </div>
    </main>
  );
};

export default Page;
