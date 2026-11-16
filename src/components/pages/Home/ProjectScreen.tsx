import { home } from '@/data/home'

type Screen = (typeof home.projects.items)[number]['screen']

// Écrans dessinés en attendant les captures des projets. Ils gardent les couleurs de chaque client.
export default function ProjectScreen({ screen }: { screen: Screen }) {
  const texts = home.screens
  if (screen === 'olive') {
    return (
      <div className="absolute inset-0 bg-[#f4efe2]">
        <p className="flex justify-between px-[6%] py-[4%] font-mono text-[9px] text-[#4d5a2a]">
          <span>Olive Chicken</span> <span>{texts.olive.nav}</span>
        </p>
        <p className="absolute top-[22%] left-[6%] font-serif text-[calc(var(--card-width)*0.085)] leading-[0.95] text-[#33401a]">
          {texts.olive.title[0]}
          <br />
          {texts.olive.title[1]}
        </p>
        <span className="absolute top-[62%] left-[6%] rounded-full bg-[#5b6b2a] px-4 py-2 text-[11px] text-[#f4efe2]">
          {texts.olive.cta}
        </span>
        <span className="absolute top-[16%] right-[7%] aspect-square w-[38%] rounded-full bg-[radial-gradient(circle_at_40%_38%,#f3c46a_0_18%,#d9893a_30%,#a24c1f_46%,#fff_47%_58%,#e8e2d2_59%)] shadow-[0_20px_40px_rgb(80_60_20/0.25)]" />
      </div>
    )
  }
  if (screen === 'chicks') {
    return (
      <div className="absolute inset-0 bg-[#ffcf2e]">
        <p className="absolute top-[10%] left-[5%] font-mono text-[10px] text-[#7a1a12]">
          {texts.chicks.place}
        </p>
        <p className="absolute top-[12%] right-[7%] grid aspect-square w-[22%] -rotate-12 place-items-center rounded-full bg-[#e1251b] text-center text-xs font-semibold text-[#ffcf2e]">
          {texts.chicks.badge[0]}
          <br />
          {texts.chicks.badge[1]}
        </p>
        <p className="absolute bottom-[8%] left-[5%] text-[calc(var(--card-width)*0.2)] leading-[0.8] font-semibold tracking-[-0.06em] text-[#e1251b]">
          {texts.chicks.title}
        </p>
      </div>
    )
  }
  if (screen === 'job') {
    return (
      <div className="absolute inset-0 grid grid-cols-[22%_1fr] bg-[#0f1116] text-[#e9ecf5]">
        <div className="grid content-start gap-2.5 border-r border-[#23262f] p-[10%]">
          <i className="h-2 w-[70%] rounded bg-accent" />
          <i className="h-2 rounded bg-[#2a2e39]" />
          <i className="h-2 rounded bg-[#2a2e39]" />
          <i className="h-2 rounded bg-[#2a2e39]" />
        </div>
        <div className="grid content-start gap-2.5 px-[6%] py-[5%]">
          <p className="text-[15px] font-medium">{texts.job.title}</p>
          {[82, 64, 71, 48].map((score) => (
            <div
              key={score}
              className="grid grid-cols-[1fr_34%] items-center gap-2.5 rounded-lg bg-[#171a22] px-3 py-2.5"
            >
              <i className="h-1.5 rounded bg-[#2f3442]" />
              <i
                className="h-1.5 rounded"
                style={{
                  background: `linear-gradient(90deg, var(--color-horse-blue) ${score}%, #2f3442 ${score}%)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    )
  }
  return (
    <div className="absolute inset-0 bg-horse-white">
      <p className="absolute top-[18%] left-[6%] text-[calc(var(--card-width)*0.052)] leading-[1.05] tracking-[-0.03em]">
        {texts.nemo.title[0]}
        <br />
        {texts.nemo.title[1]}
      </p>
      <span className="absolute top-[60%] -right-[10%] -left-[10%] h-[3px] -rotate-3 bg-horse-blue shadow-[0_0_18px_6px_rgb(143_168_255/0.7)]" />
      <span className="absolute top-[70%] -right-[10%] left-[20%] h-[2px] rotate-6 bg-horse-blue shadow-[0_0_14px_5px_rgb(143_168_255/0.6)]" />
    </div>
  )
}
