# landing-anotadortruco

Landing estática de portfolio para [AnotadorTruco](https://github.com/LorenGrz/AnotadorTruco): un
anotador de truco minimalista con fósforos en cuadrados de a cinco, partidos a 15 o a 30 con malas
y buenas, y el reglamento completo. Anda sin internet.

No tiene servidor ni lógica propia: muestra capturas reales del juego y enlaza al juego y al repositorio.

- Juego: https://lorengrz.github.io/AnotadorTruco/
- Landing en vivo: https://lorengrz.github.io/landing-anotadortruco/

## Stack

- Next.js 16 (App Router, `output: 'export'`)
- Tailwind CSS 3, TypeScript
- La capa de movimiento de taste (`public/assets/motion`) y un momento (`public/assets/moments`)
- npm, Node 22

## Comandos

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera ./out
npm run lint    # ESLint con eslint-config-next
```

Se despliega a GitHub Pages con GitHub Actions en cada push a `master`.
