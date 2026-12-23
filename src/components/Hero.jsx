import abstractBG from "../assets/abstract_bg.jpg"

export default function Hero() {
  return (
    <section className="relative h-44 w-full bg-black overflow-hidden">
      <img
        src={abstractBG}
        alt="Abstract Background"
        className="w-full h-full object-cover object-center opacity-95"
      />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/40 to-transparent"></div>
    </section>
  )
}
