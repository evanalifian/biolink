import profile from "../assets/profile.jpg";

export default function Header() {
  return (
    <header className='relative -mt-14 flex flex-col items-center text-center mb-7'>
      <div className='w-28 h-28 rounded-full p-1.5 bg-white shadow-md ring-1 ring-slate-200/70'>
        <img
          src={profile}
          alt='Evan Rafa Radya Alifian'
          className='w-full h-full rounded-full object-cover bg-slate-100'
        />
      </div>

      <h1 className='mt-4 text-xl font-bold tracking-tight text-slate-900'>
        Evan Rafa Radya Alifian
      </h1>

      <p className='mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500'>
        <svg
          className='w-3.5 h-3.5'
          fill='none'
          stroke='currentColor'
          stroke-width='2'
          viewBox='0 0 24 24'>
          <path
            stroke-linecap='round'
            stroke-linejoin='round'
            d='M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z'
          />
          <circle cx='12' cy='11' r='2' />
        </svg>
        Bangkalan, Jawa Timur
      </p>

      <p className='mt-3 text-sm leading-relaxed text-slate-600 max-w-sm'>
        Mahasiswa Teknik Informatika yang memiliki minat pada pengembangan web,
        Information Retrieval, Data Analysis, dan Machine Learning.
      </p>
    </header>
  );
}
