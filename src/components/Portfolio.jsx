export default function Portfolio() {
  return (
    <section className='mb-7'>
      <a
        href='https://evanalifian.vercel.app/'
        target='_blank'
        rel='noopener noreferrer'
        className='group flex items-center justify-between p-4 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-all duration-200 shadow-sm'>
        <div className='flex items-center gap-3.5'>
          <div className='w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center'>
            <svg
              className='w-5 h-5 text-white'
              fill='none'
              stroke='currentColor'
              stroke-width='2'
              viewBox='0 0 24 24'>
              <path
                stroke-linecap='round'
                stroke-linejoin='round'
                d='M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9'
              />
            </svg>
          </div>
          <div>
            <p className='text-sm font-semibold leading-tight'>
              Visit My Portfolio
            </p>
            <p className='text-xs text-slate-300 mt-0.5'>
              evanalifian.vercel.app
            </p>
          </div>
        </div>

        <span className='w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform'>
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            stroke-width='2'
            viewBox='0 0 24 24'>
            <path
              stroke-linecap='round'
              stroke-linejoin='round'
              d='M7 17L17 7M17 7H7M17 7v10'
            />
          </svg>
        </span>
      </a>
    </section>
  );
}
