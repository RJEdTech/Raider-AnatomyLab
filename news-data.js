/* Raider Labs: In the News (data for news.html).
   Newest week first. To add a week: put its stories at the TOP of the array.
   Each story: id, week (YYYY-MM-DD, the Sunday it was added), date (event date),
   title, summary, numbers[] (each with its source link and date), concept{title,html},
   hook{prompt, parts[{label, answer, tol, unit, signHint?}], worked}, hides, evidence,
   investigate, related[{href, label}].
   Rules: every number has a source and date; label company-reported figures;
   name agencies and programs, never parties; no em dashes. */
window.RAIDER_NEWS = [
 {
  "id": "fda-ribitol-lgmd2i-2026",
  "week": "2026-11-29",
  "date": "2026-11-23",
  "title": "FDA approves the first treatment for a form of limb-girdle muscular dystrophy",
  "summary": "On November 23, the FDA approved Welgemda (ribitol, from BridgeBio), an oral solution for people with limb-girdle muscular dystrophy type 2I/R9, an inherited disease that weakens the muscles of the hips, shoulders, heart and breathing. It is the first approved treatment for this disease.",
  "numbers": [
   "Approved November 23, 2026, four days ahead of the FDA's target date of November 27, for adults and children weighing at least 30 kg (<a href=\"https://www.contemporarypediatrics.com/view/fda-approves-oral-ribitol-first-treatment-for-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">Contemporary Pediatrics, Nov 23, 2026</a>).",
   "It was a traditional (full) approval, not an accelerated approval, and BridgeBio says it is the first and only treatment for LGMD2I/R9; company-reported (<a href=\"https://www.biospace.com/press-releases/welgemda-bbp-418-ribitol-receives-traditional-approval-as-the-first-and-only-treatment-for-individuals-living-with-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">BridgeBio press release via BioSpace, Nov 23, 2026</a>).",
   "The phase 3 FORTIFY trial (randomized, double-blind, placebo-controlled) enrolled 112 patients with genetically confirmed LGMD2I/R9; results were reported at a 12-month interim analysis (<a href=\"https://www.contemporarypediatrics.com/view/fda-approves-oral-ribitol-first-treatment-for-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">Contemporary Pediatrics, Nov 23, 2026</a>).",
   "Glycosylated alpha-dystroglycan, the protein the disease damages, rose 1.8-fold from baseline at 3 months, with essentially no change on placebo; company-reported, as cited by <a href=\"https://www.contemporarypediatrics.com/view/fda-approves-oral-ribitol-first-treatment-for-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">Contemporary Pediatrics, Nov 23, 2026</a>.",
   "On a timed 100-meter walk, patients on ribitol were 0.27 meters per second faster than placebo at 12 months; company-reported (<a href=\"https://www.biospace.com/press-releases/welgemda-bbp-418-ribitol-receives-traditional-approval-as-the-first-and-only-treatment-for-individuals-living-with-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">BridgeBio press release via BioSpace, Nov 23, 2026</a>).",
   "Forced vital capacity (how much air you can blow out) improved about 3% from baseline vs about a 2% decline on placebo, roughly a 5-point difference; company-reported (<a href=\"https://www.biospace.com/press-releases/welgemda-bbp-418-ribitol-receives-traditional-approval-as-the-first-and-only-treatment-for-individuals-living-with-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">BridgeBio press release via BioSpace, Nov 23, 2026</a>).",
   "Creatine kinase, a muscle-damage marker in the blood, fell by an average of 82% from baseline (<a href=\"https://www.contemporarypediatrics.com/view/fda-approves-oral-ribitol-first-treatment-for-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">Contemporary Pediatrics, Nov 23, 2026</a>).",
   "The most common side effect was diarrhea, with no serious cases and no one stopping treatment because of side effects; company-reported (<a href=\"https://www.biospace.com/press-releases/welgemda-bbp-418-ribitol-receives-traditional-approval-as-the-first-and-only-treatment-for-individuals-living-with-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">BridgeBio press release via BioSpace, Nov 23, 2026</a>).",
   "About 7,000 people in the US and Europe combined have LGMD2I/R9 or a related alpha-dystroglycan disease; company-reported (<a href=\"https://www.biospace.com/press-releases/welgemda-bbp-418-ribitol-receives-traditional-approval-as-the-first-and-only-treatment-for-individuals-living-with-lgmd2i-r9\" target=\"_blank\" rel=\"noopener\">BridgeBio press release via BioSpace, Nov 23, 2026</a>)."
  ],
  "concept": {
   "title": "The anchor that holds a muscle fiber together",
   "html": "Every time a muscle fiber contracts, its cell membrane is pulled hard. A chain of proteins keeps it from tearing: inside the fiber, the cytoskeleton connects to <b>dystrophin</b>, which connects to <b>dystroglycan</b> in the membrane, which grips <b>laminin</b> in the basement membrane outside. Alpha-dystroglycan can only grip laminin if it carries the right chain of sugars. In LGMD2I/R9, a gene called <i>FKRP</i> has a change that makes its enzyme work poorly, so the sugar chain is not finished. Fibers tear a little with each contraction, the enzyme <b>creatine kinase leaks into the blood</b>, and over years muscle is replaced by scar and fat. Ribitol is a building block that the weak enzyme uses. Flooding the cell with it helps the enzyme do more of its job, so more dystroglycan gets its sugars."
  },
  "hook": {
   "prompt": "Made-up teaching patient, using the trial's reported changes: walks 100 m at 1.00 m/s, has a creatine kinase (CK) level of 5,000 U/L, and a forced vital capacity (FVC) of 3.00 L.",
   "parts": [
    {
     "label": "(a) If walking speed rises by 0.27 m/s, how many seconds faster is the 100-meter walk? (Time = distance &divide; speed.)",
     "answer": 21.3,
     "tol": 0.2,
     "unit": "seconds"
    },
    {
     "label": "(b) If CK falls by 82%, what is the new CK level?",
     "answer": 900,
     "tol": 5,
     "unit": "U/L"
    },
    {
     "label": "(c) After a year, FVC on ribitol rises 3% while on placebo it falls 2%. How many liters apart are the two outcomes?",
     "answer": 0.15,
     "tol": 0.005,
     "unit": "L"
    }
   ],
   "worked": "(a) Before: 100 &divide; 1.00 = 100 s. After: 100 &divide; 1.27 = 78.7 s. Saved: <b>21.3 seconds</b>. (b) 82% lower leaves 18%: 5,000 &times; 0.18 = <b>900 U/L</b>, so far less enzyme is leaking out of damaged fibers. (c) Ribitol: 3.00 &times; 1.03 = 3.09 L. Placebo: 3.00 &times; 0.98 = 2.94 L. Gap: <b>0.15 L</b>. Notice the benefit is the gap between the groups, not just the 3% rise: in a disease that gets worse, slowing the decline counts."
  },
  "hides": "The trial is small, as it must be for a rare disease, and these are 12-month interim results; the trial is planned to run up to 36 months. Most trial numbers here come from the company or from news reports of company releases. A blood marker (CK, dystroglycan) improving is not the same as a person staying able to walk for decades; that will take years to know. The approval covers only this one genetic form of limb-girdle muscular dystrophy, not the others.",
  "evidence": "Moderate to strong: a full FDA approval based on a randomized, double-blind phase 3 trial. The FDA's own release and the trial paper were not read; numbers come from the company's release and a medical news site, and some (112 patients, 1.8-fold, 82%) rest on that site's summary of earlier company releases.",
  "investigate": "Search ClinicalTrials.gov for NCT05775848 (FORTIFY). What are the primary outcome measures, how long does the trial last, and when are final results expected?",
  "related": [
   {
    "href": "index.html#contraction",
    "label": "Muscle contraction and fatigue"
   },
   {
    "href": "index.html#muscles",
    "label": "Major muscles of the body"
   },
   {
    "href": "index.html#spirometry",
    "label": "Lung function: who counts as normal?"
   }
  ]
 },
 {
  "id": "fda-gazyva-membranous-nephropathy-2026",
  "week": "2026-11-22",
  "date": "2026-11-13",
  "title": "FDA approves the first drug for primary membranous nephropathy, a kidney disease where the body attacks its own filters",
  "summary": "The FDA approved obinutuzumab (Gazyva, from Genentech, part of Roche) to bring protein in the urine back toward normal in adults with primary membranous nephropathy who are at risk of getting worse. Until now, doctors had to use drugs approved for other diseases.",
  "numbers": [
   "Approved by the FDA on November 13, 2026; it is the first drug approved specifically for this disease (<a href=\"https://www.pharmacytimes.com/view/fda-approves-obinutuzumab-for-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Pharmacy Times, Nov 16, 2026</a>; <a href=\"https://www.drugtopics.com/view/gazyva-approved-as-first-drug-for-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Drug Topics, Nov 16, 2026</a>).",
   "MAJESTY, a phase 3 randomized trial, compared obinutuzumab with tacrolimus in 142 adults (<a href=\"https://www.pharmacytimes.com/view/fda-approves-obinutuzumab-for-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Pharmacy Times, Nov 16, 2026</a>).",
   "Complete remission at week 104: 26 of 71 patients on obinutuzumab versus 4 of 70 on tacrolimus, reported as 37% vs 6%; the FDA figure is 36% vs 6% (<a href=\"https://www.pharmacytimes.com/view/fda-approves-obinutuzumab-for-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Pharmacy Times, Nov 16, 2026</a>; <a href=\"https://www.healio.com/news/nephrology/20261117/fda-approves-gazyva-for-proteinuria-remission-in-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Healio, Nov 17, 2026</a>).",
   "Complete or partial remission at week 104: 50% vs 12.9% (Genentech, company-reported, via <a href=\"https://www.pharmacytimes.com/view/fda-approves-obinutuzumab-for-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Pharmacy Times, Nov 16, 2026</a>).",
   "Complete remission means a urine protein-to-creatinine ratio of 0.3 g/g or less with stable kidney function (NEJM paper, via <a href=\"https://www.pharmacytimes.com/view/fda-approves-obinutuzumab-for-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Pharmacy Times, Nov 16, 2026</a>).",
   "About 1.2 new cases per 100,000 people a year in the US; up to 30% of untreated patients reach kidney failure within 10 years (Genentech, company-reported, via <a href=\"https://www.pharmacytimes.com/view/fda-approves-obinutuzumab-for-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Pharmacy Times, Nov 16, 2026</a>).",
   "Serious side effects: 17% vs 14%; the label has boxed warnings for hepatitis B reactivation and a rare brain infection (PML) (<a href=\"https://www.pharmacytimes.com/view/fda-approves-obinutuzumab-for-primary-membranous-nephropathy\" target=\"_blank\" rel=\"noopener\">Pharmacy Times, Nov 16, 2026</a>)."
  ],
  "concept": {
   "title": "The kidney's filter, and why protein in urine is a warning sign",
   "html": "Each kidney has about a million <b>glomeruli</b>, tiny tangles of capillaries that filter blood. The filter has three layers: the capillary wall, the <b>glomerular basement membrane</b>, and cells called <b>podocytes</b> whose foot processes leave narrow slits. Water and small molecules pass through; large proteins like albumin should not. In membranous nephropathy, the immune system makes antibodies against a podocyte protein (usually PLA2R, in 70% to 80% of cases). The antibodies pile up in the basement membrane, damage the filter, and protein leaks into urine. Obinutuzumab binds CD20 on B cells, the white blood cells that make antibodies, and removes them. Fewer antibodies, less damage, less protein in the urine. Doctors track this with the urine protein-to-creatinine ratio (UPCR), which corrects for how dilute the urine is."
  },
  "hook": {
   "prompt": "Parts (a) to (c) use the trial counts. Part (d) uses a made-up patient.",
   "parts": [
    {
     "label": "(a) What percent of the 71 obinutuzumab patients reached complete remission?",
     "answer": 36.6,
     "tol": 0.3,
     "unit": "%"
    },
    {
     "label": "(b) How many percentage points higher is that than the tacrolimus group (4 of 70)?",
     "answer": 30.9,
     "tol": 0.4,
     "unit": "points"
    },
    {
     "label": "(c) About how many patients must be treated with obinutuzumab instead of tacrolimus for one extra complete remission?",
     "answer": 3.2,
     "tol": 0.1,
     "unit": "patients"
    },
    {
     "label": "(d) A patient's urine has 450 mg/dL protein and 75 mg/dL creatinine. By what percent must the UPCR fall to reach 0.3 g/g?",
     "answer": 95,
     "tol": 0.3,
     "unit": "%"
    }
   ],
   "worked": "(a) 26 &divide; 71 = 0.366, about <b>36.6%</b>. (b) 4 &divide; 70 = 5.7%, and 36.6 &minus; 5.7 = <b>30.9 points</b>. (c) 1 &divide; 0.309 = <b>about 3.2 patients</b> (the number needed to treat). (d) UPCR = 450 &divide; 75 = 6.0 g/g (the units cancel, mg/dL over mg/dL). (6.0 &minus; 0.3) &divide; 6.0 = 0.95, a <b>95%</b> drop."
  },
  "hides": "The trial was open-label: patients and doctors knew which drug was given. It compared obinutuzumab with tacrolimus, not with rituximab or cyclophosphamide, which many doctors also use. There was no significant difference in loss of kidney function over the trial, which is what patients care about most; remission of proteinuria is a sign of healing, not proof of avoiding kidney failure. The 37% figure uses a statistical method for missing data, so it differs slightly from 26 of 71.",
  "evidence": "Strong: FDA approval based on a phase 3 randomized trial published in the <i>New England Journal of Medicine</i>, read through trade-press coverage of the FDA and company releases, not the FDA page or the paper itself. Incidence and progression figures are company-reported.",
  "investigate": "Look up the trial on <a href=\"https://clinicaltrials.gov/study/NCT04629248\" target=\"_blank\" rel=\"noopener\">ClinicalTrials.gov (NCT04629248)</a>. How long did patients take each drug, and what were the secondary outcomes? Why might a trial measure protein in urine instead of waiting years for kidney failure?",
  "related": [
   {
    "href": "index.html#egfr",
    "label": "Kidney math: eGFR"
   },
   {
    "href": "index.html#homeostasis",
    "label": "Homeostasis"
   }
  ]
 }
];
