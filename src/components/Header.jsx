import profile from "../assets/profile.jpg";
import { FaLocationDot } from "react-icons/fa6";

export default function Header() {
  return (
    <header className="relative -mt-14 flex flex-col items-center text-center mb-7">
      <ProfileImage imgSrc={profile} />
      <NameTitle name="Evan Rafa Radya Alifian" />
      <Bio
        address="Bangkalan, Jawa Timur"
        bio="Mahasiswa Teknik Informatika yang memiliki minat pada pengembangan web,
        Information Retrieval, Data Analysis, dan Machine Learning."
      />
    </header>
  );
}

function ProfileImage({ imgSrc }) {
  return (
    <div className="w-28 h-28 rounded-full p-1.5 bg-white shadow-md ring-1 ring-slate-200/70">
      <img
        src={imgSrc}
        alt="Evan Rafa Radya Alifian"
        className="w-full h-full rounded-full object-cover bg-slate-100"
      />
    </div>
  );
}

function NameTitle({ name }) {
  return (
    <h1 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
      {name}
    </h1>
  );
}

function Bio({ address, bio }) {
  return (
    <>
      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
        <FaLocationDot />
        {address}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 max-w-sm">
        {bio}
      </p>
    </>
  );
}
