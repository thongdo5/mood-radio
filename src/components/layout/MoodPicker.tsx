import MoodCard, { MoodData } from '../data-display/MoodCard';

interface MoodPickerProps {
  moods: MoodData[];
}

const MoodPicker = ({ moods }: MoodPickerProps) => {
  return (
    <section
      aria-label='Choose your mood'
      className='grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4'
    >
      {moods.map((mood) => (
        <MoodCard key={mood.key} mood={mood} />
      ))}
    </section>
  );
};

export default MoodPicker;
