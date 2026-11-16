import { useRef } from 'react'

import RevealLines from '@/components/pages/Home/RevealLines'
import SectionLabel from '@/components/pages/Home/SectionLabel'
import { swirlShader } from '@/components/pages/Home/swirlShader'
import useShaderCanvas, { cssColor } from '@/components/pages/Home/useShaderCanvas'
import { contact } from '@/data/contact'
import { home } from '@/data/home'

export default function ClosingSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 })

  useShaderCanvas(
    canvasRef,
    swirlShader,
    (gl, uniform, { seconds }) => {
      const p = pointer.current
      p.x += (p.targetX - p.x) * 0.05
      p.y += (p.targetY - p.y) * 0.05
      gl.uniform1f(uniform('uTime'), seconds)
      gl.uniform2f(uniform('uMouse'), p.x, p.y)
      gl.uniform3fv(uniform('cBlack'), cssColor('--color-horse-black'))
      gl.uniform3fv(uniform('cWhite'), cssColor('--color-horse-white'))
      gl.uniform3fv(uniform('cBlue'), cssColor('--color-horse-blue'))
      gl.uniform3fv(uniform('cAura'), cssColor('--color-horse-aura'))
    },
    0.5,
  )

  return (
    <section
      id="contact"
      data-theme="dark"
      aria-labelledby="contact-title"
      className="relative grid min-h-svh place-items-center overflow-hidden bg-inverse text-center text-on-inverse"
      onPointerMove={(event) => {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        pointer.current.targetX = (event.clientX - left) / width
        pointer.current.targetY = 1 - (event.clientY - top) / height
      }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      <div className="absolute inset-x-0 top-24 z-10">
        <SectionLabel label={home.closing.label} />
      </div>
      <div className="relative z-10 px-6 py-[24vh]">
        <h2 id="contact-title" className="type-display">
          <RevealLines lines={home.closing.title} />
        </h2>
        <p className="mt-6 mb-10 type-body text-on-inverse-muted">{home.closing.text}</p>
        <a
          href={contact.email.href}
          className="border-b border-current pb-1 type-heading transition-opacity duration-300 ease-studio hover:opacity-50"
        >
          {contact.email.label}
        </a>
        <ul className="mt-10 flex justify-center gap-8 type-body text-on-inverse-muted">
          <li>
            <a
              href={contact.phone.href}
              className="transition-colors duration-300 ease-studio hover:text-on-inverse"
            >
              {contact.phone.label}
            </a>
          </li>
          <li>
            <a
              href={contact.whatsapp.href}
              className="transition-colors duration-300 ease-studio hover:text-on-inverse"
            >
              {contact.whatsapp.label}
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
