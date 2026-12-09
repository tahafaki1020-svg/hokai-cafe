import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COFFEE_ORIGINS,
  FARM_TO_CUP_STAGES,
  HOKAI_IMAGES,
} from '../data/hokaiData';
import { EditorialImage } from './EditorialImage';

export function CoffeeOriginsSection() {
  const [selectedId, setSelectedId] = useState<string>(COFFEE_ORIGINS[0].id);
  const selectedOrigin =
    COFFEE_ORIGINS.find((origin) => origin.id === selectedId) ?? COFFEE_ORIGINS[0];

  return (
    <section
      id="origins"
      aria-labelledby="origins-heading"
      className="bg-[#F3EDE3] py-24 text-[#211713] md:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.24em] text-[#92734C] uppercase">
              Indian Highland Provenance
            </p>
            <h2
              id="origins-heading"
              className="mt-4 font-serif text-[clamp(2.5rem,4.5vw,4.15rem)] leading-[1.06] font-light text-[#211713]"
            >
              Coffee Origins
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-[1.8] text-[#211713]/75">
            Beneath India’s ancient Western and Eastern Ghats forest canopies,
            monsoon mist, spice vines, and high-altitude estates compose shade-grown
            Arabica harvests unlike anywhere else on earth.
          </p>
        </div>

        {/* Interactive Indian Highland Atlas + Origin Dossier */}
        <div className="grid grid-cols-1 gap-10 border-y border-[#211713]/15 py-12 lg:grid-cols-12 lg:gap-12">
          {/* Custom Architectural SVG Map of India's Coffee Belt (7 cols) */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="relative overflow-hidden border border-[#211713]/12 bg-[#151515] p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between text-[11px] tracking-[0.22em] text-[#D6C1A1]/70 uppercase">
                <span>HOKAI Indian Terroir Atlas</span>
                <span className="tabular-nums">Western &amp; Eastern Ghats</span>
              </div>

              <svg
                viewBox="0 0 1000 500"
                className="h-auto w-full select-none"
                role="img"
                aria-label="Interactive map of HOKAI Indian coffee-growing origins across Chikmagalur, Coorg, Araku Valley, and the Nilgiris converging on Mumbai"
              >
                {/* Latitude Reference Hairlines */}
                <line
                  x1="24"
                  y1="184"
                  x2="976"
                  y2="184"
                  stroke="#D6C1A1"
                  strokeOpacity="0.14"
                  strokeDasharray="4 6"
                />
                <line
                  x1="24"
                  y1="306"
                  x2="976"
                  y2="306"
                  stroke="#92734C"
                  strokeOpacity="0.35"
                  strokeDasharray="4 6"
                />
                <line
                  x1="24"
                  y1="426"
                  x2="976"
                  y2="426"
                  stroke="#D6C1A1"
                  strokeOpacity="0.14"
                  strokeDasharray="4 6"
                />

                {/* Highland Coffee Belt Subtle Warm Tint Band */}
                <rect
                  x="24"
                  y="184"
                  width="952"
                  height="242"
                  fill="#92734C"
                  fillOpacity="0.05"
                />

                {/* Minimalist Architectural Peninsular & Central India Silhouette */}
                <path
                  d="M276,42 L386,38 L528,36 L724,42 L746,92 L714,132 L686,174 L634,228 L576,274 L542,324 L526,382 L494,442 L468,472 L442,442 L416,386 L390,322 L364,254 L344,194 L334,148 L294,142 L262,116 L284,84 L258,64 Z"
                  fill="#211713"
                  stroke="#D6C1A1"
                  strokeOpacity="0.28"
                  strokeWidth="1.25"
                />

                {/* Subtle Western & Eastern Ghats Topographic Ridges */}
                <path
                  d="M366,216 Q392,310 452,422"
                  fill="none"
                  stroke="#92734C"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="2 5"
                />
                <path
                  d="M642,198 Q580,264 516,368"
                  fill="none"
                  stroke="#92734C"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  strokeDasharray="2 5"
                />

                {/* Sea & Latitude Editorial Labels */}
                <text
                  x="36"
                  y="176"
                  fill="#D6C1A1"
                  fillOpacity="0.4"
                  fontSize="10"
                  letterSpacing="2"
                >
                  20° N · DECCAN PLATEAU
                </text>
                <text
                  x="36"
                  y="298"
                  fill="#92734C"
                  fillOpacity="0.7"
                  fontSize="10"
                  letterSpacing="2"
                >
                  14° N · WESTERN GHATS BELT
                </text>
                <text
                  x="36"
                  y="418"
                  fill="#D6C1A1"
                  fillOpacity="0.4"
                  fontSize="10"
                  letterSpacing="2"
                >
                  10° N · SOUTHERN HIGHLANDS
                </text>
                <text
                  x="196"
                  y="356"
                  fill="#D6C1A1"
                  fillOpacity="0.26"
                  fontSize="11"
                  letterSpacing="4"
                  textAnchor="middle"
                >
                  ARABIAN SEA
                </text>
                <text
                  x="756"
                  y="344"
                  fill="#D6C1A1"
                  fillOpacity="0.26"
                  fontSize="11"
                  letterSpacing="4"
                  textAnchor="middle"
                >
                  BAY OF BENGAL
                </text>

                {/* Delicate Harvest Journey Arcs converging on Mumbai Roastery (348, 194) */}
                <g fill="none" stroke="#92734C" strokeOpacity="0.48" strokeWidth="1.1">
                  <path d="M414,314 Q366,260 348,194" strokeDasharray="3 5" />
                  <path d="M418,356 Q356,286 348,194" strokeDasharray="3 5" />
                  <path d="M604,224 Q478,164 348,194" strokeDasharray="3 5" />
                  <path d="M456,396 Q372,312 348,194" strokeDasharray="3 5" />
                </g>

                {/* Mumbai Flagship Roastery Anchor */}
                <g>
                  <rect
                    x="343.5"
                    y="189.5"
                    width="9"
                    height="9"
                    transform="rotate(45 348 194)"
                    fill="#D6C1A1"
                    stroke="#151515"
                    strokeWidth="1.5"
                  />
                  <text
                    x="332"
                    y="198"
                    textAnchor="end"
                    fill="#D6C1A1"
                    fillOpacity="0.82"
                    fontSize="10"
                    fontFamily="Manrope, sans-serif"
                    letterSpacing="1.8"
                  >
                    MUMBAI ATELIER
                  </text>
                </g>

                {/* Interactive Indian Origin Coordinates */}
                {COFFEE_ORIGINS.map((origin) => {
                  const isSelected = origin.id === selectedOrigin.id;
                  return (
                    <g
                      key={origin.id}
                      onClick={() => setSelectedId(origin.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${origin.region}, ${origin.state}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(origin.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle
                          cx={origin.mapX}
                          cy={origin.mapY}
                          r="18"
                          fill="#92734C"
                          fillOpacity="0.24"
                          stroke="#D6C1A1"
                          strokeOpacity="0.78"
                          strokeWidth="1"
                        />
                      )}
                      <circle
                        cx={origin.mapX}
                        cy={origin.mapY}
                        r={isSelected ? '6.5' : '4.5'}
                        fill={isSelected ? '#F3EDE3' : '#92734C'}
                        stroke="#151515"
                        strokeWidth="1.5"
                      />
                      <text
                        x={origin.mapX + origin.labelDx}
                        y={origin.mapY + origin.labelDy}
                        textAnchor={origin.labelAnchor}
                        fill={isSelected ? '#F3EDE3' : '#D6C1A1'}
                        fillOpacity={isSelected ? '1' : '0.78'}
                        fontSize="11"
                        fontFamily="Manrope, sans-serif"
                        letterSpacing="1.8"
                      >
                        {origin.shortLabel.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Origin Selector Strip below map */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#D6C1A1]/15 pt-5">
                {COFFEE_ORIGINS.map((origin) => {
                  const isSelected = origin.id === selectedOrigin.id;
                  return (
                    <button
                      key={origin.id}
                      type="button"
                      onClick={() => setSelectedId(origin.id)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap pb-1 text-xs tracking-[0.18em] uppercase transition-colors duration-200 ${
                        isSelected
                          ? 'border-b border-[#D6C1A1] font-medium text-[#F3EDE3]'
                          : 'text-[#D6C1A1]/55 hover:text-[#D6C1A1]'
                      }`}
                    >
                      <span className="mr-2 text-[#92734C] tabular-nums">
                        {origin.code}
                      </span>
                      {origin.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Active Origin Provenance Card */}
          <div className="flex flex-col justify-center lg:col-span-5 lg:pl-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedOrigin.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 text-[12px] tracking-[0.2em] text-[#92734C] uppercase">
                  <span className="tabular-nums">{selectedOrigin.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedOrigin.coordinates}</span>
                </div>

                <h3 className="mt-3 font-serif text-[2.25rem] leading-tight font-normal text-[#211713] md:text-[2.65rem]">
                  {selectedOrigin.region}
                </h3>
                <p className="font-serif text-lg italic text-[#211713]/65">
                  {selectedOrigin.state}
                </p>

                <p className="mt-6 text-[15px] leading-[1.82] text-[#211713]/82">
                  {selectedOrigin.story}
                </p>

                <dl className="mt-8 divide-y divide-[#211713]/12 border-y border-[#211713]/12 text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[11px] tracking-[0.18em] text-[#92734C] uppercase">
                      Elevation
                    </dt>
                    <dd className="text-right font-medium text-[#211713] tabular-nums">
                      {selectedOrigin.elevation}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[11px] tracking-[0.18em] text-[#92734C] uppercase">
                      Harvest Window
                    </dt>
                    <dd className="text-right text-[#211713]">
                      {selectedOrigin.harvestWindow}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[11px] tracking-[0.18em] text-[#92734C] uppercase">
                      Terroir
                    </dt>
                    <dd className="text-right text-[#211713]">
                      {selectedOrigin.terroir}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[11px] tracking-[0.18em] text-[#92734C] uppercase">
                      Cup Signature
                    </dt>
                    <dd className="text-right italic text-[#211713]/85">
                      {selectedOrigin.flavourSignature}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Wide Editorial Highland Terroir Plate + Farm to Cup Ledger */}
        <div className="mt-16">
          <div className="group border border-[#211713]/10">
            <EditorialImage
              src={HOKAI_IMAGES.highlandTerroir}
              alt="Shade-grown Indian highland Arabica coffee estates across the Western Ghats in golden morning mist with ripe crimson coffee cherries"
              aspectClassName="aspect-[16/8] sm:aspect-[21/9]"
              fallbackTitle="Indian Highland Terroir"
              hoverZoom
            />
          </div>
          <p className="mt-3.5 font-serif text-sm italic text-[#211713]/65">
            Plate II — First light above shade-grown Arabica terraces along Karnataka’s Western Ghats ridge.
          </p>

          {/* 4-Stage Farm-to-Cup Journey Ledger */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#211713]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {FARM_TO_CUP_STAGES.map((stage) => (
              <div key={stage.step} className="space-y-3">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium tracking-[0.2em] text-[#92734C] tabular-nums">
                    {stage.step}
                  </span>
                  <h4 className="font-serif text-2xl font-normal text-[#211713]">
                    {stage.title}
                  </h4>
                </div>
                <p className="text-sm leading-[1.75] text-[#211713]/75">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
