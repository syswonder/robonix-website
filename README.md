# Robonix Website

Source repository for the official Robonix website:

- Production: <https://robonix.ai/>
- Documentation: <https://book.robonix.ai/>
- Package catalog: <https://packages.robonix.ai/>
- CI reports: <https://ci-reports.robonix.ai/>

The public static site lives in `website/`. Run `npm run build` to export it
to `site/`, then preview with `python3 -m http.server 8000 --directory site`.
GitHub Pages deploys this export from main. The mainland build passes
`NEXT_PUBLIC_DEFAULT_LOCALE=zh`, `NEXT_PUBLIC_ICP` and `NEXT_PUBLIC_POLICE`
and supplies `public/images/police-filing.png`. Keep the legacy Next.js
sources available for the mainland checkout patch until that step is retired.

The incentive page at `/incentive/` lists the rules and materials. Both sites link to `https://hub.robonix.cn/events/incentive` for registration. The build checks the links in `website/incentive.html`.
