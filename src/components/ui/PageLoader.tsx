'use client';
import { Spinner } from './Spinner';

export function PageLoader({
  label = 'Finding something…',
}: {
  label?: string;
}) {
  return (
    <div className='grid place-items-center py-12'>
      <Spinner label={label} size='lg' className='text-brand-700' />
    </div>
  );
}
