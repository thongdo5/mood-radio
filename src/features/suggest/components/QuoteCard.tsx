import { ReactNode } from 'react';

interface QuoteCardProps {
  children: ReactNode;
}

const QuoteCard = ({ children }: QuoteCardProps) => {
  return (
    <div className='p-6 bg-purple-50 rounded-xl shadow-sm ring-1 ring-purple-200 italic text-lg text-purple-900'>
      {children}
    </div>
  );
};

export default QuoteCard;
