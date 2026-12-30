import { cp, mkdir, readdir, access, rm } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SIBLINGS = resolve(ROOT, '..');
const DEST = join(ROOT, 'src', 'assets', 'apps');

const exists = async (p) => {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
};

const JOBS = [
  {
    slug: 'my-book-trail',
    files: [
      [join(SIBLINGS, 'MyBookTrail/listing-resources/playstore-graphics/app_icon_512x512.png'), 'icon.png'],
      [join(SIBLINGS, 'MyBookTrail/listing-resources/playstore-graphics/feature_graphic_1024x500.png'), 'feature.png'],
    ],
    dirs: [
      [join(SIBLINGS, 'MyBookTrail/listing-resources/screenshots-mobile-canopy'), 'screens'],
      [join(SIBLINGS, 'MyBookTrail/listing-resources/screenshots-tablet-canopy'), 'screens-tablet'],
    ],
  },
  {
    slug: 'al-pure-mathematics',
    files: [],
    dirs: [
      // Phone mockups only. The tablet set in mockups-2.4/tablet is a phone in a
      // phone frame on a tablet-shaped canvas — fine for a Play tablet slot, but
      // it would add nothing here, and the rail does not render tablet assets.
      [
        join(SIBLINGS, 'PureMathematicsSinhala/listing-resources/mockups-2.4/phone'),
        'screens',
      ],
    ],
    // Play graphics ship as .jfif — JPEG under an extension neither the asset
    // glob nor astro:assets matches. Re-encoded to PNG on import.
    convert: [
      [
        join(SIBLINGS, 'PureMathematicsSinhala/listing-resources/playstore_graphics/app_icon.jfif'),
        'icon.png',
        512,
      ],
      [
        join(
          SIBLINGS,
          'PureMathematicsSinhala/listing-resources/playstore_graphics/feature_graphic.jfif',
        ),
        'feature.png',
        1488,
      ],
    ],
  },
  {
    slug: 'meritly',
    files: [[join(SIBLINGS, 'Meritly/listing-resources/play_store_icon_512.png'), 'icon.png']],
    // Full-resolution master; the 1024x500 Play export is too small for the rail.
    convert: [
      [join(SIBLINGS, 'Meritly/listing-resources/feature_graphic_full.png'), 'feature.png', 1488],
    ],
    // Phone panels only, for the same reason as A/L Pure Mathematics: the rail
    // does not render the tablet sets, so they would ship as dead weight.
    dirs: [[join(SIBLINGS, 'Meritly/listing-resources/screenshots/phone'), 'screens']],
  },
  {
    slug: 'payday-mate',
    files: [],
    // .jfif masters again (JPEG), re-encoded to PNG. The 512px icon export is
    // used as is: it keeps the rounded corners the 2048px JPEG master lacks.
    convert: [
      [join(SIBLINGS, 'PayDayMate/listing-resources/app_icon_512x512.png'), 'icon.png', 512],
      [join(SIBLINGS, 'PayDayMate/listing-resources/feature_graphic.jfif'), 'feature.png', 1488],
    ],
    dirs: [[join(SIBLINGS, 'PayDayMate/listing-resources/store-screenshots/phone'), 'screens']],
  },
  {
    slug: 'vanready',
    // listing-resources/play_store_512.png is really 2752x1536 with the icon
    // floating in transparent space; the true 512px square is in assets/icon.
    files: [[join(SIBLINGS, 'VanReady/assets/icon/play_store_512.png'), 'icon.png']],
    convert: [[join(SIBLINGS, 'VanReady/listing-resources/feature_graphic.png'), 'feature.png', 1488]],
    dirs: [[join(SIBLINGS, 'VanReady/listing-resources/screenshots/phone'), 'screens']],
  },
  {
    slug: 'dronelog',
    files: [[join(SIBLINGS, 'DroneLog/listing-resources/playstore/app_icon_512.png'), 'icon.png']],
    // 2048x1000 master; the 1024x500 Play export is too small for the rail.
    convert: [
      [join(SIBLINGS, 'DroneLog/listing-resources/playstore/feature_graphic_full.png'), 'feature.png', 1488],
    ],
    // Phone mockups only; the tablet set is for the Play listing.
    dirs: [[join(SIBLINGS, 'DroneLog/listing-resources/screenshots/phone'), 'screens']],
  },
  {
    slug: 'spool-and-sell',
    files: [
      [join(SIBLINGS, 'SpoolAndSell/store/listing/icon_512.png'), 'icon.png'],
      [join(SIBLINGS, 'SpoolAndSell/store/listing/feature_graphic_1024x500.png'), 'feature.png'],
    ],
    dirs: [[join(SIBLINGS, 'SpoolAndSell/store/screenshots/phone'), 'screens']],
  },
  {
    slug: 'ownerbook',
    files: [
      [join(SIBLINGS, 'OwnerBook/store/play-icon-512.png'), 'icon.png'],
      [join(SIBLINGS, 'OwnerBook/store/google-play/feature-graphic.png'), 'feature.png'],
    ],
    dirs: [[join(SIBLINGS, 'OwnerBook/store/google-play/phone'), 'screens']],
  },
];

/*
 * Brand artwork and the two hero screenshots. The brand files ship as .jfif and
 * .jpeg, which neither the asset glob nor astro:assets matches, and the hero
 * devices need raw screenshots rather than the pre-framed listing panels.
 */
const SINGLES = [
  ['crucnhcodelabs_banner.jfif', 'src/assets/brand/banner.png'],
  ['crucnhcodelabs_logo.jpeg', 'src/assets/brand/logo.png'],
  [
    join(SIBLINGS, 'MyBookTrail/listing-resources/site/raw-canopy/library.png'),
    'src/assets/hero/my-book-trail.png',
  ],
  [
    join(SIBLINGS, 'PureMathematicsSinhala/listing-resources/screenshots-2.4/01-home.png'),
    'src/assets/hero/al-pure-mathematics.png',
  ],
];

let copied = 0;
const missing = [];

for (const [src, dest] of SINGLES) {
  const from = src.includes(':') ? src : join(ROOT, src);
  if (!(await exists(from))) {
    missing.push(from);
    continue;
  }
  await mkdir(dirname(join(ROOT, dest)), { recursive: true });
  await sharp(from).png().toFile(join(ROOT, dest));
  copied++;
  console.log(`  ${dest}`);
}

for (const job of JOBS) {
  const base = join(DEST, job.slug);
  await mkdir(base, { recursive: true });

  for (const [src, name] of job.files) {
    if (!(await exists(src))) {
      missing.push(src);
      continue;
    }
    await cp(src, join(base, name));
    copied++;
    console.log(`  ${job.slug}/${name}`);
  }

  for (const [src, name, width] of job.convert ?? []) {
    if (!(await exists(src))) {
      missing.push(src);
      continue;
    }
    await sharp(src).resize(width, null, { withoutEnlargement: true }).png().toFile(join(base, name));
    copied++;
    console.log(`  ${job.slug}/${name} (re-encoded from ${src.split(/[\\/]/).pop()})`);
  }

  for (const [src, name] of job.dirs) {
    if (!(await exists(src))) {
      missing.push(src);
      continue;
    }
    const target = join(base, name);
    // Start from empty so a renamed or dropped panel does not linger — the
    // canopy set replaced 07-make-it-yours with 07-set-your-goal.
    await rm(target, { recursive: true, force: true });
    await mkdir(target, { recursive: true });
    for (const f of await readdir(src)) {
      if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
      await cp(join(src, f), join(target, f));
      copied++;
    }
    console.log(`  ${job.slug}/${name}/ (${(await readdir(target)).length} files)`);
  }
}

console.log(`\nCopied ${copied} files.`);
if (missing.length) {
  console.log(`\nNot found (expected for assets that do not exist yet):`);
  for (const m of missing) console.log(`  ${m}`);
}
