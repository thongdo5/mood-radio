import { MOODS } from '@/consts/moods';
import AppHeader from '@/components/layout/AppHeader';
import MoodPicker from '@/components/layout/MoodPicker';

const Home = () => {
  return (
    <main className='min-h-screen text-slate-900 bg-gradient-to-b from-purple-100 via-purple-50 to-white'>
      <div className='mx-auto max-w-md md:max-w-2xl px-4 pt-[max(2rem,env(safe-area-inset-top))] pb-16'>
        <AppHeader />
        <MoodPicker moods={MOODS} />
      </div>
    </main>
  );
};

export default Home;
