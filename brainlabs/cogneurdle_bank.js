/* =====================================================================
   CogNeurdle term bank — PSY 4480 Cognitive Neuroscience (Cal Poly)
   =====================================================================
   HOW TO ADD CONTENT
   - Each term is one object in `terms`. Copy any entry as a template.
   - `clues` must have exactly 5 strings, hardest first:
       1 expert-level (history, etymology, a detail beyond lecture)
       2 technical property
       3 key fact from lecture
       4 contrast with the nearest sibling term
       5 near-definition / study-guide phrasing
   - `aliases` are other accepted answers (case, accents and punctuation
     are ignored automatically; small typos are tolerated). Don't list
     the answer itself.
   - `cat` must be a key of `categories`; `unit` a key of `units`.
   - A unit's optional `short` label (one word) is shown under its button
     in the endless-mode lecture filter.
   - To put a new unit in play, set `released: true` (it is then in the
     endless pool and the unit filter immediately) and give it a
     `dailyFrom: 'YYYY-MM-DD'` date: from that day the daily puzzle cycles
     through the new unit's terms first, then everything released. Days
     before that date keep the schedule they already had, so never change
     `dailyFrom` once a unit is live. (Units with no `dailyFrom` count as
     live since the epoch.)
   - `id` must be unique and never change once students have played
     (it is what the daily schedule and local stats key on).
   - `lab` (optional) links the learn card to a Brain Lab page.
   ===================================================================== */
window.COGNEURDLE = {
  version: 8,
  epoch: '2026-09-04',            // date of CogNeurdle #1 (local time)
  units: {
    L1: { name: 'Lecture 1 · Intro & neuroanatomy', short: 'Anatomy',   released: true },
    L2: { name: 'Lecture 2 · Methods',              short: 'Methods',   released: true },
    L3: { name: 'Lecture 3 · Neural decoding',      short: 'Decoding',  released: true },
    L4: { name: 'Lecture 4 · Attention',            short: 'Attention', released: true, dailyFrom: '2026-09-17' },
    L5: { name: 'Lecture 5 · Memory',               short: 'Memory',    released: true, dailyFrom: '2026-10-02' },
    L6: { name: 'Lecture 6 · Language',             short: 'Language',  released: true, dailyFrom: '2026-10-02' },
    L7: { name: 'Lecture 7 · Connectivity',         short: 'Networks',  released: true, dailyFrom: '2026-10-20' },
    L8: { name: 'Lecture 8 · High-level perception', short: 'Perception', released: true, dailyFrom: '2026-10-20' },
    L9: { name: 'Lecture 9 · Brain stimulation',    short: 'Brain stim', released: true, dailyFrom: '2026-10-20' },
    L10: { name: 'Lecture 10 · Aging',              short: 'Aging',     released: true, dailyFrom: '2026-11-02' },
    L11: { name: 'Lecture 11 · Neuroeconomics', short: 'Decisions', released: true, dailyFrom: '2026-12-10' },
    L12: { name: 'Lecture 12 · Consciousness', short: 'Awareness', released: true, dailyFrom: '2026-12-10' },
    L13: { name: 'Lecture 13 · Psychedelics & critical periods', short: 'Plasticity', released: true, dailyFrom: '2026-12-14' },
    L14: { name: 'Lecture 14 · Sleep & dreams', short: 'Sleep', released: true, dailyFrom: '2026-12-10' },
  },
  categories: {
    history:     'People & history',
    neuron:      'Neurons & signaling',
    anatomy:     'Neuroanatomy',
    orientation: 'Orientation & planes',
    lesion:      'Brain damage & dissociations',
    methods:     'Methods',
    decoding:    'fMRI & decoding',
    attention:   'Attention',
    memory:      'Memory',
    language:    'Language',
    vision:      'Vision & perception',
    connectivity:'Connectivity & networks',
    aging:       'Aging & dementia',
    decision:    'Decisions & reward',
    consciousness: 'Consciousness & sleep',
    drugs:       'Drugs & psychedelics',
  },
  terms: [
  /* ---------------------------- LECTURE 1 ---------------------------- */
  { id:'phrenology', answer:'Phrenology', aliases:[], cat:'history', unit:'L1', source:'Lecture 1 study guide',
    clues:[
      'Flourens\'s ablation experiments on pigeons in the 1820s were designed specifically to refute it, and for the next forty years his "aggregate field" view was taken to have won.',
      'Its practitioners assumed the skull faithfully followed the shape of the organ beneath it, so the surface of the head could be read like a map.',
      'It proposed some 27 or more mental "faculties," from amativeness to veneration, each with a fixed location in the brain.',
      'It was wrong about the skull and wrong about the faculties, but its core intuition, that different brain regions do different things, survives as localization of function.',
      'The 19th-century pseudoscience of reading personality from the bumps on a person\'s head.'],
    learn:'A 19th-century theory (Gall, Spurzheim) claiming that mental faculties are localized in specific brain "organs" whose size could be read from bumps on the skull. Discredited, but historically important as an early statement of localization of function.' },

  { id:'penfield', answer:'Wilder Penfield', aliases:['Penfield'], cat:'history', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'He trained under Sherrington at Oxford and founded the Montreal Neurological Institute in 1934.',
      'His patients were awake during surgery, under local anesthetic only, which is why they could report what they felt.',
      'He was mapping cortex to find the source of epileptic seizures; the famous map was a by-product of trying to spare healthy tissue.',
      'Broca inferred function from damage; this man inferred it directly, by electrically stimulating the exposed cortex of living patients.',
      'The neurosurgeon whose electrical stimulation of the cortex in awake patients produced the sensory and motor "homunculus" maps.'],
    learn:'Canadian neurosurgeon (1891–1976) who, while operating on awake epilepsy patients, stimulated the cortical surface with an electrode and recorded what patients felt or did. This produced the somatotopic maps of motor and somatosensory cortex (the homunculus) and showed that different cortical regions have different functions.' },

  { id:'cajal', answer:'Santiago Ramón y Cajal', aliases:['Cajal','Ramon y Cajal','Santiago Cajal','Ramon Cajal'], cat:'history', unit:'L1', source:'Lecture 1 study guide',
    clues:[
      'He published his early findings in a journal he founded and paid for himself, the Revista Trimestral de Histología Normal y Patológica, because almost nobody outside Spain read Spanish.',
      'He shared the 1906 Nobel Prize with the man whose technique he used, though the two disagreed bitterly, in their Nobel lectures, about what the technique showed.',
      'He refined a silver staining method so that only a few cells at a time were blackened in their entirety, which let him see single cells clearly.',
      'Where Golgi saw a continuous net (a reticulum), he saw separate cells that touched without fusing.',
      'The Spanish neuroanatomist whose drawings of stained neurons established that the nervous system is made of discrete cells: the neuron doctrine.'],
    learn:'Spanish neuroanatomist (1852–1934). Using an improved Golgi stain, he showed that neurons are separate cells that contact but do not fuse, establishing the neuron doctrine. He also proposed that signals flow in one direction (dendrite to axon). Nobel Prize 1906, shared with Golgi.' },

  { id:'neuron_doctrine', answer:'Neuron doctrine', aliases:['neuron theory','the neuron doctrine'], cat:'history', unit:'L1', source:'Lecture 1 study guide',
    clues:[
      'His\'s embryological observation that nerve fibers grow out from single cells, and Forel\'s degeneration studies, were its two main lines of evidence before the decisive histology arrived.',
      'One of its tenets, the law of dynamic polarization, says signals flow one way through a cell: dendrites in, axon out.',
      'Its rival, reticular theory, held that nerve cells fuse into one continuous network.',
      'Electron microscopy in the 1950s finally settled it by showing a gap of a few tens of nanometers where cells meet.',
      'The principle that the nervous system is built from individual, discrete cells that communicate across gaps rather than forming a continuous net; Cajal\'s central claim.'],
    learn:'The principle that the nervous system is made of discrete cells (neurons) that are structurally, functionally and developmentally independent, communicating across synapses. Established by Cajal against Golgi\'s reticular theory; confirmed by electron microscopy in the 1950s.' },

  { id:'golgi_stain', answer:'Golgi stain', aliases:['Golgi staining','Golgi method','the Golgi stain','silver stain','Golgi\'s stain','Golgi technique'], cat:'history', unit:'L1', source:'Lecture 1 study guide',
    clues:[
      'Its inventor called it "la reazione nera," the black reaction, and discovered it in 1873 in a hospital kitchen he had turned into a laboratory.',
      'It impregnates tissue with silver chromate, and to this day nobody fully understands why it stains only a small fraction of cells.',
      'Because it stains only about 1–5% of neurons, each stained cell appears complete and alone against a clear background, dendrites and axon included.',
      'A Nissl stain marks every cell body; this method reveals the entire shape of a small random sample of neurons.',
      'The silver-based staining method Cajal used to see individual neurons in their entirety, making the neuron doctrine possible.'],
    learn:'A silver-chromate staining method (Camillo Golgi, 1873) that stains a small random subset of neurons completely, in black, so their full shape can be seen. Cajal used it to show that neurons are separate cells.' },

  { id:'axon', answer:'Axon', aliases:['axons','nerve fiber'], cat:'neuron', unit:'L1', source:'Lecture 1 study guide', lab:'Action_Potential_Explorer.html',
    clues:[
      'Its initial segment is marked by a dense ankyrin-G scaffold that clusters voltage-gated sodium channels at up to fifty times the density of the surrounding membrane.',
      'A neuron has exactly one of these (though it may branch), and it emerges from a cone-shaped region called the hillock.',
      'In many neurons it is wrapped in myelin, with small gaps (nodes of Ranvier) where the signal is regenerated.',
      'Dendrites carry signals toward the cell body; this carries the signal away from it.',
      'The long, thin output fiber of a neuron that conducts action potentials from the cell body to the presynaptic terminals.'],
    learn:'The single output fiber of a neuron. Action potentials are generated at the axon hillock and travel along the axon (often myelinated) to presynaptic terminals, where neurotransmitter is released.' },

  { id:'dendrite', answer:'Dendrite', aliases:['dendrites'], cat:'neuron', unit:'L1', source:'Lecture 1 study guide', lab:'Action_Potential_Explorer.html',
    clues:[
      'Rall\'s cable theory of the 1960s showed how to collapse its entire branching tree into a single equivalent cylinder, provided the branch diameters obey a 3/2-power rule at every fork.',
      'Its membrane is studded with receptors and, in many cortical neurons, with thousands of tiny protrusions.',
      'A single cortical pyramidal neuron may carry several millimeters of these in total, all packed within a fraction of a cubic millimeter.',
      'The axon is a neuron\'s single output; these are its many inputs.',
      'The branching extensions of a neuron that receive synaptic input from other neurons and carry it toward the cell body.'],
    learn:'Branching input extensions of a neuron. Their membranes carry the receptors that neurotransmitters bind to, so most synaptic input arrives on dendrites (often on dendritic spines).' },

  { id:'synapse', answer:'Synapse', aliases:['synapses'], cat:'neuron', unit:'L1', source:'Lecture 1 study guide', lab:'Action_Potential_Explorer.html',
    clues:[
      'Sherrington coined the word in 1897, from the Greek for "to clasp together," before anyone had seen one.',
      'The gap at its center is about 20–40 nanometers, far too small for a light microscope, which is why the neuron doctrine stayed controversial for decades.',
      'Electrical ones exist (gap junctions), but the great majority in the human brain are chemical.',
      'The action potential is an electrical signal; at this point the signal is usually converted into a chemical one.',
      'The junction where one neuron communicates with another, typically by releasing neurotransmitter from a presynaptic terminal onto a postsynaptic cell.'],
    learn:'The junction between two neurons: a presynaptic terminal, a narrow cleft, and a postsynaptic membrane. In a chemical synapse, an arriving action potential triggers neurotransmitter release; the transmitter binds receptors on the postsynaptic cell and produces a postsynaptic potential.' },

  { id:'dendritic_spine', answer:'Dendritic spine', aliases:['spine','spines','dendritic spines'], cat:'neuron', unit:'L1', source:'Lecture 1 study guide',
    clues:[
      'Cajal first drew them in 1888 and insisted they were real; many contemporaries dismissed them as artifacts of the stain.',
      'They come in shapes named thin, stubby and mushroom, and can appear or vanish within hours during learning.',
      'A single cortical pyramidal neuron carries on the order of ten thousand of them.',
      'The presynaptic terminal is on the sending neuron\'s axon; this is its usual partner on the receiving neuron.',
      'The tiny knob-like protrusion on a dendrite that receives a single excitatory synapse.'],
    learn:'A small protrusion on a dendrite that forms the postsynaptic side of (usually) one excitatory synapse. Spines are plastic: they change shape, appear and disappear with experience.' },

  { id:'presynaptic_terminal', answer:'Presynaptic terminal', aliases:['axon terminal','synaptic terminal','terminal button','terminal bouton','bouton','presynaptic terminals','axon terminals','terminal'], cat:'neuron', unit:'L1', source:'Lecture 1 study guide', lab:'Action_Potential_Explorer.html',
    clues:[
      'Inside it, proteins called SNAREs zip together to fuse vesicles with the membrane, a process triggered by calcium entering through voltage-gated channels.',
      'It is packed with small membrane-bound spheres, each holding a few thousand molecules of transmitter.',
      'When an action potential arrives here, calcium rushes in and vesicles dump their contents into the synaptic cleft.',
      'The dendritic spine is the receiving side of a synapse; this is the sending side.',
      'The swelling at the end of an axon branch where neurotransmitter is stored and released onto the next neuron.'],
    learn:'The specialized ending of an axon branch at a synapse. It contains vesicles filled with neurotransmitter; an arriving action potential opens calcium channels, and calcium triggers vesicle fusion and transmitter release.' },

  { id:'action_potential', answer:'Action potential', aliases:['spike','spikes','nerve impulse','AP','action potentials'], cat:'neuron', unit:'L1', source:'Lecture 1 study guide', lab:'Action_Potential_Explorer.html',
    clues:[
      'Hodgkin and Huxley described it with four differential equations in 1952, solved by hand on a mechanical calculator, and won the 1963 Nobel Prize.',
      'During it the membrane voltage swings from about −70 mV to about +40 mV and back in roughly a millisecond.',
      'It is all-or-none: once threshold is crossed, its size does not depend on how strong the stimulus was.',
      'Postsynaptic potentials are small, graded, and fade with distance; this is large, fixed in size, and regenerates itself along the axon.',
      'The brief electrical spike that travels down an axon; the neuron\'s basic output signal.'],
    learn:'A brief (~1 ms), all-or-none electrical impulse produced when a neuron\'s membrane is depolarized past threshold. Driven by voltage-gated sodium then potassium channels, it propagates without decrement down the axon to the presynaptic terminals. Key features: threshold, all-or-none amplitude, propagation, refractory period.' },

  { id:'neurotransmitter', answer:'Neurotransmitter', aliases:['neurotransmitters','transmitter'], cat:'neuron', unit:'L1', source:'Lecture 1 study guide', lab:'Action_Potential_Explorer.html',
    clues:[
      'Dale\'s principle, as restated by Eccles, held that a neuron releases the same one of these at every terminal; the discovery of peptide co-release in the 1980s forced the rewrite.',
      'Glutamate and GABA account for most fast signaling in the cortex; dopamine, serotonin and acetylcholine act more like volume knobs.',
      'After release it is cleared from the cleft by reuptake transporters or enzymes; many drugs act by blocking that clearance.',
      'The action potential carries the signal along the axon; this carries it across the synapse.',
      'A chemical released from a presynaptic terminal that binds receptors on the next neuron, exciting or inhibiting it.'],
    learn:'A chemical messenger stored in vesicles in the presynaptic terminal and released into the synaptic cleft when an action potential arrives. It binds receptors on the postsynaptic neuron, producing excitatory or inhibitory postsynaptic potentials. Examples: glutamate, GABA, dopamine, serotonin, acetylcholine.' },

  { id:'cns', answer:'Central nervous system', aliases:['CNS'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'It develops from the neural tube, and every part of it is wrapped in three membranes: dura, arachnoid and pia mater.',
      'It is bathed in cerebrospinal fluid and protected by a barrier that keeps most blood-borne molecules out.',
      'In humans it contains roughly 86 billion neurons, most of them in a part that is not the cerebral cortex.',
      'The nerves running to your fingertips belong to the peripheral nervous system; the tissue those nerves report to is this.',
      'The brain and the spinal cord, considered together.'],
    learn:'The brain and spinal cord. Contrast with the peripheral nervous system (nerves and ganglia outside the brain and spinal cord).' },

  { id:'pns', answer:'Peripheral nervous system', aliases:['PNS'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide',
    clues:[
      'Its myelin uses protein zero (P0) rather than proteolipid protein as the main structural protein, and its Wallerian degeneration clears debris in days rather than years.',
      'It includes 12 pairs of cranial nerves and 31 pairs of spinal nerves.',
      'It is divided into a somatic branch and an autonomic branch.',
      'Everything encased in skull and spine is the central nervous system; this is everything else.',
      'The nerves and ganglia outside the brain and spinal cord that connect the CNS to the rest of the body.'],
    learn:'All nervous tissue outside the brain and spinal cord: cranial and spinal nerves and their ganglia. Subdivided into the somatic nervous system (voluntary movement, conscious sensation) and the autonomic nervous system (involuntary control of organs).' },

  { id:'somatic', answer:'Somatic nervous system', aliases:['somatic'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide',
    clues:[
      'Its motor neurons have their cell bodies in the ventral horn of the spinal cord and connect directly to muscle, with no intervening ganglion.',
      'Its motor output uses a single neurotransmitter, acetylcholine, acting at the neuromuscular junction.',
      'Its sensory side carries touch, pain, temperature and body position; its motor side commands skeletal muscle.',
      'The autonomic nervous system runs your heart and gut without asking; this branch handles what you can feel and do on purpose.',
      'The part of the peripheral nervous system for voluntary movement and conscious sensation from skin, muscles and joints.'],
    learn:'The division of the peripheral nervous system that carries sensory information from skin, muscles and joints to the CNS and motor commands from the CNS to skeletal muscle; associated with voluntary action and conscious sensation.' },

  { id:'autonomic', answer:'Autonomic nervous system', aliases:['autonomic','ANS'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide',
    clues:[
      'Its two branches use different neurotransmitters at their targets: acetylcholine for one and mostly norepinephrine for the other.',
      'Its pathways always involve two neurons in series, with a synapse in a ganglion outside the CNS.',
      'Its sympathetic branch dilates the pupils and speeds the heart; its parasympathetic branch does the opposite.',
      'The somatic nervous system moves skeletal muscle under voluntary control; this one controls smooth muscle, cardiac muscle and glands, mostly without awareness.',
      'The "involuntary" division of the peripheral nervous system, with fight-or-flight (sympathetic) and rest-and-digest (parasympathetic) branches.'],
    learn:'The division of the peripheral nervous system that regulates internal organs, glands and smooth muscle largely outside conscious control. Its sympathetic branch mobilizes the body (fight or flight); its parasympathetic branch conserves and restores (rest and digest).' },

  { id:'dorsal', answer:'Dorsal', aliases:[], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'In the developing neural tube it is the side patterned by BMP signals from the roof plate; the opposite side receives Sonic hedgehog from the floor plate.',
      'In the spinal cord it is unambiguous: it points toward the back. In the human brain the axis bends by about 90 degrees.',
      'Because the human neuraxis bends, in the brain this direction means the same as "superior."',
      'Ventral is toward the belly; this is its opposite.',
      'The anatomical direction meaning toward the back of the body, and toward the top of the human brain.'],
    learn:'Toward the back (of an animal). Because the human brain sits at a right angle to the spinal cord, dorsal in the brain means toward the top (superior). Opposite of ventral.' },

  { id:'ventral', answer:'Ventral', aliases:[], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'In the embryo it is the side of the neural tube nearest the notochord, whose Sonic hedgehog signal induces motor neurons there.',
      'In the human brain this direction coincides with "inferior," toward the base of the skull.',
      'The visual pathway named for this direction runs from occipital cortex into the temporal lobe and handles object identity ("what").',
      'Dorsal is toward the back; this is its opposite.',
      'The anatomical direction meaning toward the belly, and toward the bottom of the human brain.'],
    learn:'Toward the belly (of an animal). In the human brain, ventral means toward the bottom (inferior). Opposite of dorsal.' },

  { id:'lateral', answer:'Lateral', aliases:[], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'Of the six standard anatomical directions, it is the one Penfield\'s homunculus moves toward as the map runs from the leg representation to the face.',
      '"Ipsilateral" and "contralateral" describe whether two things are on the same or opposite sides; this word on its own describes distance from the midline.',
      'The temporal lobes are the most extreme example of this direction in the cerebral cortex.',
      'Medial is toward the midline; this is away from it.',
      'The anatomical direction meaning toward the side, away from the midline.'],
    learn:'Away from the midline, toward the side. Opposite of medial.' },

  { id:'medial', answer:'Medial', aliases:[], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'It is the direction in which the homunculus\'s leg and foot representations lie, tucked onto the paracentral lobule inside the interhemispheric fissure.',
      'Structures with this label are best seen on a sagittal slice through the middle of the brain.',
      'The corpus callosum is the most obvious structure in this position in the brain.',
      'Lateral is away from the midline; this is toward it.',
      'The anatomical direction meaning toward the midline of the body or brain.'],
    learn:'Toward the midline. Opposite of lateral.' },

  { id:'anterior', answer:'Anterior', aliases:['rostral'], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'The commissure that carries this name is a small bundle linking the two temporal lobes, and it is usually spared in a callosotomy.',
      'The commissure with this name is a small bundle of fibers connecting the two temporal lobes, far smaller than the corpus callosum.',
      'The frontal lobe is the most extreme example of this direction in the brain.',
      'Posterior is toward the back of the head; this is toward the face.',
      'The anatomical direction meaning toward the front.'],
    learn:'Toward the front. In the brain, equivalent to rostral. Opposite of posterior (caudal).' },

  { id:'posterior', answer:'Posterior', aliases:['caudal'], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'The cingulate region that carries this name is the highest-metabolism node of the default mode network at rest.',
      'Combined with "parietal" it names the cortex most implicated in spatial attention and in reaching for what you see.',
      'The occipital lobe is the most extreme example of this direction in the brain.',
      'Anterior is toward the face; this is toward the back of the head.',
      'The anatomical direction meaning toward the back or rear.'],
    learn:'Toward the back. In the brain, equivalent to caudal. Opposite of anterior (rostral).' },

  { id:'coronal', answer:'Coronal', aliases:['coronal plane','coronal slice','coronal section','frontal plane','coronal view'], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'The cranial suture that shares this name joins the frontal bone to the two parietal bones; its premature fusion produces brachycephaly.',
      'In the skull, the suture with this name joins the frontal bone to the two parietal bones.',
      'It is the plane in which you see both hemispheres and both temporal lobes at once, like a slice of bread cut from a loaf.',
      'A sagittal slice separates left from right; this plane separates front from back.',
      'The slice plane that divides the brain into front and back portions: a vertical cut from ear to ear.'],
    learn:'A vertical slice plane running from ear to ear, dividing the brain into anterior and posterior portions. Compare sagittal (left/right) and axial (top/bottom).' },

  { id:'sagittal', answer:'Sagittal', aliases:['sagittal plane','sagittal slice','sagittal section','midsagittal','sagittal view'], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'The superior venous sinus that carries this name runs the length of the falx cerebri and is where most cerebrospinal fluid drains back into the blood through arachnoid granulations.',
      'The "mid-" version passes exactly through the interhemispheric fissure and shows the corpus callosum in its full arch.',
      'On this slice you see one hemisphere in profile, with the frontal lobe at one edge and the occipital lobe at the other.',
      'A coronal slice separates front from back; this plane separates left from right.',
      'The slice plane that divides the brain into left and right portions: a vertical cut from front to back.'],
    learn:'A vertical slice plane running from front to back, dividing the brain into left and right portions. A midsagittal slice runs exactly down the midline. Compare coronal (front/back) and axial (top/bottom).' },

  { id:'axial', answer:'Axial', aliases:['horizontal','transverse','axial plane','axial slice','horizontal plane','transverse plane','horizontal slice','transverse slice','axial view','axial section'], cat:'orientation', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'Talairach\'s stereotaxic atlas defines its reference version as the plane through the anterior and posterior commissures.',
      'It is the native slice plane of CT scanners and of most clinical MRI, so it is the view radiologists read first.',
      'Its most common name refers to the long axis of the body: the plane cuts across that axis.',
      'Coronal and sagittal slices are both vertical; this is the one that is horizontal.',
      'The slice plane that divides the brain into upper and lower portions: a horizontal cut.'],
    learn:'A horizontal slice plane dividing the brain into upper and lower portions. Also called horizontal or transverse. Compare coronal (front/back) and sagittal (left/right).' },

  { id:'frontal_lobe', answer:'Frontal lobe', aliases:['frontal','frontal cortex','frontal lobes'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Its area 4 is the only cortical region containing Betz cells, giant layer V pyramidal neurons whose axons run all the way to spinal motor neurons.',
      'Its posterior boundary is the central sulcus; its inferior boundary is the lateral (Sylvian) fissure.',
      'The strip along its back edge is primary motor cortex, the motor half of Penfield\'s map.',
      'The parietal lobe sits just behind the central sulcus; this lobe sits just in front of it.',
      'The largest lobe of the human brain, home to motor cortex, Broca\'s area, and the prefrontal cortex involved in planning and decision-making.'],
    learn:'The lobe anterior to the central sulcus and above the lateral fissure. Contains primary motor cortex (precentral gyrus), premotor areas, Broca\'s area, and prefrontal cortex (planning, working memory, decision-making).' },

  { id:'parietal_lobe', answer:'Parietal lobe', aliases:['parietal','parietal cortex','parietal lobes'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Bálint\'s syndrome, with its optic ataxia and simultanagnosia, follows bilateral damage to it.',
      'Its anterior strip, just behind the central sulcus, is primary somatosensory cortex.',
      'Damage to its right side can cause hemispatial neglect, in which patients ignore the left half of space.',
      'The occipital lobe processes what you see; this lobe helps you know where it is and how to reach for it.',
      'The lobe at the top-back of the brain, behind the central sulcus, handling touch and spatial processing.'],
    learn:'The lobe posterior to the central sulcus and above the temporal lobe. Contains primary somatosensory cortex (postcentral gyrus) and association areas for spatial attention, spatial perception and sensorimotor integration.' },

  { id:'temporal_lobe', answer:'Temporal lobe', aliases:['temporal','temporal cortex','temporal lobes'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Klüver–Bucy syndrome, seen in monkeys after bilateral removal of it, combines hyperorality, loss of fear and "psychic blindness."',
      'Its inner (medial) surface folds around to become the hippocampus.',
      'Heschl\'s gyrus, buried on its upper surface, is primary auditory cortex.',
      'The frontal lobe sits above the lateral (Sylvian) fissure; this lobe sits below it.',
      'The lobe on the side of the brain, beneath the lateral fissure, involved in hearing, language comprehension and memory.'],
    learn:'The lobe below the lateral (Sylvian) fissure. Contains primary auditory cortex, Wernicke\'s area (in the left hemisphere), the ventral visual stream for object and face recognition, and medial structures for memory (hippocampus).' },

  { id:'occipital_lobe', answer:'Occipital lobe', aliases:['occipital','occipital cortex','occipital lobes'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Anton syndrome, in which cortically blind patients insist they can see, follows bilateral damage to it.',
      'Its boundary with the parietal lobe is a clear sulcus on the medial surface and an arbitrary line on the lateral surface.',
      'Primary visual cortex lies along a sulcus on its medial surface (the calcarine sulcus), and each half sees the opposite visual field.',
      'The temporal lobe handles hearing; this lobe handles vision.',
      'The lobe at the very back of the brain, devoted almost entirely to vision.'],
    learn:'The most posterior lobe. Contains primary visual cortex (V1, along the calcarine sulcus) and surrounding visual areas. Each hemisphere\'s occipital lobe represents the contralateral half of the visual field.' },

  { id:'gray_matter', answer:'Gray matter', aliases:['grey matter'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'Its volume peaks in late childhood and then declines through adolescence, a thinning attributed mostly to synaptic pruning rather than cell death.',
      'Its darker color comes from the absence of the fatty insulation that makes the other tissue type pale.',
      'In the cerebrum it forms a sheet a few millimeters thick on the outside, plus clusters (nuclei) deep inside.',
      'White matter is the wiring; this is where the cell bodies, dendrites and synapses are.',
      'Brain tissue made mostly of neuron cell bodies, dendrites and synapses; the cortex is made of it.'],
    learn:'Nervous tissue rich in neuron cell bodies, dendrites, synapses and unmyelinated fibers. Forms the cerebral cortex and subcortical nuclei. Contrast with white matter (myelinated axons).' },

  { id:'white_matter', answer:'White matter', aliases:[], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'MRI_Explorer.html',
    clues:[
      'On a T1-weighted scan it appears bright because the lipids of myelin shorten the relaxation time of nearby water protons.',
      'In humans it occupies nearly half the volume of the cerebrum, a far larger share than in small-brained mammals.',
      'DTI images it by following the direction in which water diffuses most easily.',
      'Gray matter does the computing; this is the cabling that connects one gray region to another.',
      'Brain tissue made mostly of myelinated axons, connecting different regions of gray matter.'],
    learn:'Nervous tissue made mostly of myelinated axons, whose fatty myelin gives it a pale color. It forms the connections (tracts) between gray-matter regions, e.g. the corpus callosum. Imaged with DTI.' },

  { id:'sulcus', answer:'Sulcus', aliases:['sulci'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Van Essen\'s tension-based theory holds that these form where axonal pulling draws strongly connected areas together, leaving weakly connected areas at the bottom of the fold.',
      'About two-thirds of the human cortical surface is hidden inside these.',
      'Cortical folding is thought to arise because the outer layers of cortex expand faster than the layers beneath them.',
      'A gyrus is the ridge of cortex that sticks out; this is the groove between ridges.',
      'A groove or valley on the surface of the cerebral cortex.'],
    learn:'A groove in the folded surface of the cerebral cortex. Sulci separate gyri (ridges); a particularly deep sulcus is called a fissure. Folding lets a large cortical sheet fit inside the skull.' },

  { id:'gyrus', answer:'Gyrus', aliases:['gyri'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Heschl\'s, the transverse one on the superior temporal plane, is often doubled on the left and holds the tonotopic maps of primary auditory cortex.',
      'The precentral and postcentral ones are the primary motor and somatosensory strips, respectively.',
      'Many are named by position on a lobe: superior, middle and inferior temporal, for instance.',
      'A sulcus is the groove; this is the ridge between grooves.',
      'A ridge or bump on the surface of the cerebral cortex.'],
    learn:'A ridge of the folded cerebral cortex, bounded by sulci. Examples: precentral gyrus (motor), postcentral gyrus (somatosensory), superior temporal gyrus (auditory).' },

  { id:'fissure', answer:'Fissure', aliases:['fissures'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'The longitudinal one runs the full length of the brain and is occupied by a fold of dura mater called the falx cerebri.',
      'The lateral one is also named for the 17th-century anatomist Franciscus Sylvius.',
      'It is deep enough to serve as a boundary between lobes, or between the two hemispheres.',
      'A sulcus is a groove; this is a groove deep enough to divide major parts of the brain.',
      'A very deep sulcus, such as the one separating the two hemispheres or the one separating the temporal lobe from the frontal lobe.'],
    learn:'A very deep sulcus. The longitudinal (interhemispheric) fissure separates the hemispheres; the lateral (Sylvian) fissure separates the temporal lobe from the frontal and parietal lobes.' },

  { id:'central_sulcus', answer:'Central sulcus', aliases:['rolandic fissure','fissure of rolando','rolandic sulcus','sulcus of rolando','central fissure'], cat:'anatomy', unit:'L1', source:'Lecture 1 (lobes)', lab:'Cortex_Explorer.html',
    clues:[
      'On axial T2-weighted MRI, the cortex of its anterior bank is visibly thicker and darker than that of its posterior bank, one of the radiologist\'s tricks for identifying it.',
      'A distinctive hook-shaped "omega" in it marks the hand area of motor cortex on an axial MRI.',
      'Primary motor cortex lies on its anterior bank; primary somatosensory cortex lies on its posterior bank.',
      'The lateral fissure separates the temporal lobe from the frontal lobe; this groove separates the frontal lobe from the parietal lobe.',
      'The prominent groove running down the side of the brain that divides the frontal lobe from the parietal lobe.'],
    learn:'The deep sulcus separating the frontal lobe (anterior) from the parietal lobe (posterior). Motor cortex (precentral gyrus) lies in front of it, somatosensory cortex (postcentral gyrus) behind it.' },

  { id:'topographic', answer:'Topographic organization', aliases:['topographic map','topographic mapping','topographically organized','topography','topographic'], cat:'anatomy', unit:'L1', source:'Lecture 1 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'In V1 its mathematical form is roughly a log-polar map: the fovea gets a hugely disproportionate share of cortex, a property called cortical magnification.',
      'Neighboring neurons in such an area respond to neighboring points in the input space, whether that space is the retina, the skin, or the cochlea\'s frequency axis.',
      'In V1 it is called retinotopy; in S1, somatotopy; in A1, tonotopy.',
      'Instead of scattering inputs randomly, cortex preserves the spatial layout of the sensory surface; the homunculus is the classic picture of it.',
      'The principle that a cortical area contains an orderly map of the sensory surface or body it represents, so that nearby neurons handle nearby locations.'],
    learn:'The organization of a cortical area as an orderly map of its input: adjacent locations on the retina, skin or cochlea are represented by adjacent locations in cortex (retinotopy, somatotopy, tonotopy). Penfield\'s homunculus is the classic example.' },

  { id:'homunculus', answer:'Homunculus', aliases:['motor homunculus','sensory homunculus','somatosensory homunculus','cortical homunculus','the homunculus'], cat:'anatomy', unit:'L1', source:'Lecture 1 (Penfield)', lab:'Cortex_Explorer.html',
    clues:[
      'The famous cartoon was drawn by medical illustrator Hortense Cantlie for a 1950 book on the cerebral cortex of man.',
      'Its proportions are distorted: the lips, tongue and hands are enormous and the trunk is tiny.',
      'There are two of them, roughly mirror images, on the front and back banks of the central sulcus.',
      'Retinotopy is the visual map; this is the name for the body map along motor and somatosensory cortex.',
      'Penfield\'s "little man": the distorted map of the body laid out along the motor and somatosensory strips of cortex.'],
    learn:'The map of the body along primary motor cortex (precentral gyrus) and primary somatosensory cortex (postcentral gyrus), discovered by Penfield\'s stimulation studies. Body parts are represented in proportion to their motor precision or sensory density, not their size.' },

  { id:'cortex', answer:'Cerebral cortex', aliases:['cortex','neocortex','the cortex'], cat:'anatomy', unit:'L1', source:'Lecture 1 (gross anatomy)', lab:'Cortex_Explorer.html',
    clues:[
      'Its layer IV is nearly absent in area 4 and thickest in area 17, where it is itself divided into sublayers a, b and c.',
      'Most of it has six layers, and layer 4 is where input from the thalamus arrives.',
      'It holds only about 16 billion of the brain\'s 86 billion neurons; the cerebellum, tucked beneath it, has far more.',
      'The cerebellum has more neurons, but this structure is where sensation, language and planning are computed.',
      'The folded outer sheet of gray matter covering the cerebral hemispheres, divided into four lobes.'],
    learn:'The thin (2–4 mm), highly folded outer layer of gray matter of the cerebral hemispheres, divided into frontal, parietal, temporal and occipital lobes. Most of it is six-layered neocortex.' },

  /* ---------------------------- LECTURE 2 ---------------------------- */
  { id:'ischemic', answer:'Ischemic stroke', aliases:['ischemia','ischemic','ischaemic stroke'], cat:'lesion', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Its core and penumbra are told apart on diffusion–perfusion mismatch imaging, and its thrombolysis window is 4.5 hours.',
      'It accounts for roughly 85% of all strokes.',
      'The dead tissue is called an infarct, and the surrounding at-risk zone the penumbra.',
      'A hemorrhagic stroke is a vessel bursting; this is a vessel being blocked.',
      'A stroke caused by a blood clot or other blockage cutting off the blood supply to part of the brain.'],
    learn:'A stroke caused by blockage of a blood vessel (by a clot or embolus), starving downstream tissue of oxygen and glucose. The most common type of stroke. Contrast with hemorrhagic stroke (bleeding).' },

  { id:'hemorrhagic', answer:'Hemorrhagic stroke', aliases:['hemorrhage','haemorrhagic stroke','brain hemorrhage','hemorrhagic','bleed'], cat:'lesion', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Its subarachnoid form classically announces itself with a "thunderclap" headache and is most often caused by a ruptured berry aneurysm on the circle of Willis.',
      'Its two main subtypes are named by where the blood goes: into the brain tissue itself or into the space beneath the arachnoid membrane.',
      'Its damage comes as much from the pressure and toxicity of pooled blood as from lost supply downstream.',
      'An ischemic stroke is a blocked vessel; this is a ruptured one.',
      'A stroke caused by bleeding in or around the brain when a blood vessel bursts.'],
    learn:'A stroke caused by the rupture of a blood vessel, with bleeding into brain tissue or the surrounding space. Less common than ischemic stroke but often more dangerous.' },

  { id:'lesion', answer:'Lesion', aliases:['lesions','lesion method','lesion studies','lesion study','brain lesion','brain damage'], cat:'lesion', unit:'L2', source:'Lecture 2 (methods)',
    clues:[
      'Muscimol and lidocaine produce reversible versions of it; ibotenic acid produces the permanent kind while sparing fibers of passage.',
      'In animals it can be made deliberately with heat, chemicals or surgery; in humans it comes from stroke, tumor, injury or surgery for epilepsy.',
      'Its logic is the closest cognitive neuroscience gets to a true test of necessity: remove the region and see what fails.',
      'fMRI can show a region is active during a task; only this approach (or TMS) can show the region is necessary for it.',
      'Damage to a region of the brain; studying patients with such damage is the oldest method for linking brain regions to functions.'],
    learn:'Damage to a circumscribed region of brain tissue (from stroke, injury, surgery, or deliberately in animals). Comparing what patients with a lesion can and cannot do reveals what the damaged region is necessary for; single and double dissociations formalize this logic.' },

  { id:'single_dissociation', answer:'Single dissociation', aliases:['single dissociations','dissociation'], cat:'lesion', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Shallice\'s "resource artifact" is the standard objection to it: one damaged resource, drawn on unequally by two tasks, can mimic a selective deficit.',
      'It has the form "patient A is impaired on task X but performs normally on task Y."',
      'It shows two abilities can come apart, but not that they depend on different brain systems.',
      'A double dissociation needs a second patient with the reverse pattern; this needs only one pattern.',
      'A pattern in which brain damage impairs one ability while leaving another intact, suggesting the two are at least partly independent.'],
    learn:'A finding that damage to a brain region impairs one function (task X) while sparing another (task Y). It suggests the functions are separable, but is open to the objection that X is simply harder than Y.' },

  { id:'double_dissociation', answer:'Double dissociation', aliases:['double dissociations'], cat:'lesion', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Dunn and Kirsner argued in 1988 and again in 2003 that even this cannot logically guarantee two separate systems, since a single nonlinear system can produce crossover patterns.',
      'Prosopagnosia versus object agnosia is a textbook example: some patients cannot recognize faces but can recognize objects, and others show the reverse.',
      'It rules out the "one task is just harder" explanation, because each task is the harder one for somebody.',
      'A single dissociation is one patient with one pattern; this requires two patients (or groups) with opposite patterns of sparing and impairment.',
      'The pattern where lesion A impairs task X but not Y, and lesion B impairs Y but not X: the gold-standard evidence that two functions rely on different brain regions.'],
    learn:'Two complementary single dissociations: damage to region A impairs function X but not Y, while damage to region B impairs Y but not X. This is the strongest lesion evidence that X and Y depend on different brain systems, since it cannot be explained by one task being harder.' },

  { id:'tms', answer:'TMS', aliases:['transcranial magnetic stimulation'], cat:'methods', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Anthony Barker\'s group in Sheffield first demonstrated it in 1985 by making a volunteer\'s hand twitch.',
      'A figure-eight coil concentrates the field so the induced current is strongest just under the coil\'s center, a few centimeters deep.',
      'It works by Faraday induction: a rapidly changing magnetic field induces an electrical current in the cortex beneath it.',
      'fMRI and EEG only observe; this method briefly disrupts (or excites) a region, so it can test whether the region is necessary.',
      'A non-invasive method that uses a magnetic coil held against the scalp to create a temporary "virtual lesion" or to stimulate cortex.'],
    learn:'Transcranial magnetic stimulation: a coil on the scalp produces brief magnetic pulses that induce electrical currents in the underlying cortex, transiently disrupting or exciting it. Because it manipulates brain activity, it can test whether a region is necessary for a function (a reversible "virtual lesion").' },

  { id:'eeg', answer:'EEG', aliases:['electroencephalography','electroencephalogram','electroencephalograph'], cat:'methods', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Hans Berger recorded the first human trace in 1924 and sat on the result for five years before publishing, fearing ridicule.',
      'Its signal is thought to come mostly from summed postsynaptic potentials in aligned cortical pyramidal neurons, not from action potentials.',
      'The skull and scalp smear the signal, so working out where it came from is mathematically ill-posed (the "inverse problem").',
      'MEG measures the magnetic side of the same neural currents; this method measures the electrical side, through electrodes on the scalp.',
      'Recording the brain\'s electrical activity with electrodes on the scalp: millisecond timing, poor spatial resolution.'],
    learn:'Electroencephalography: recording voltage fluctuations at the scalp produced by the summed postsynaptic potentials of large populations of cortical neurons. Excellent temporal resolution (milliseconds), poor spatial resolution. ERPs are derived from it by averaging.' },

  { id:'erp', answer:'ERP', aliases:['event related potential','event-related potential','evoked potential','event related potentials','evoked potentials','erps'], cat:'methods', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Its N400 component, discovered by Kutas and Hillyard in 1980 with sentences ending in semantic anomalies, has been used more than any other measure to study meaning in the brain.',
      'Components are named by polarity and latency (N170, P300) or by function (mismatch negativity).',
      'It is invisible in a single trial; it emerges only after averaging tens or hundreds of trials aligned to the event.',
      'Raw EEG is a continuous wiggle; this is the piece of it that is time-locked to a specific stimulus or response.',
      'The averaged EEG response to a particular event, obtained by aligning many trials to the event\'s onset.'],
    learn:'Event-related potential: the brain\'s electrical response to a specific stimulus or event, extracted from EEG by averaging many trials time-locked to the event so that random background activity cancels out. Components (e.g. N170, P300) are named by polarity and latency.' },

  { id:'psp', answer:'Postsynaptic potential', aliases:['PSP','EPSP','IPSP','postsynaptic potentials','excitatory postsynaptic potential','inhibitory postsynaptic potential','post-synaptic potential'], cat:'neuron', unit:'L2', source:'Lecture 2 study guide', lab:'Action_Potential_Explorer.html',
    clues:[
      'Eccles won the 1963 Nobel Prize partly for recording these inside spinal motor neurons with microelectrodes.',
      'They sum in space and time: many small ones arriving close together can add up to cross threshold.',
      'They come in an excitatory kind that depolarizes the cell and an inhibitory kind that hyperpolarizes it.',
      'The action potential is all-or-none and travels down the axon; this is graded, local, and happens on the receiving side of a synapse.',
      'The small change in a neuron\'s membrane voltage caused by neurotransmitter binding to receptors on its dendrites or cell body (EPSP or IPSP).'],
    learn:'A graded change in the membrane potential of the receiving neuron caused by neurotransmitter binding at a synapse. Excitatory PSPs depolarize (toward threshold), inhibitory PSPs hyperpolarize. They summate; if the sum at the axon hillock crosses threshold, an action potential fires. Summed PSPs are the main source of the EEG signal.' },

  { id:'meg', answer:'MEG', aliases:['magnetoencephalography','magnetoencephalogram'], cat:'methods', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Its sensors, SQUIDs, must be bathed in liquid helium and operate at about −269 °C.',
      'The brain\'s magnetic fields are hundreds of millions of times weaker than Earth\'s, so the recording is done inside a magnetically shielded room.',
      'The skull barely distorts magnetic fields, which gives it better source localization than its electrical counterpart.',
      'EEG picks up the electrical potentials of neural currents through the scalp; this method picks up the magnetic fields those same currents produce.',
      'Recording the tiny magnetic fields produced by neural activity, with millisecond timing.'],
    learn:'Magnetoencephalography: recording the very weak magnetic fields generated by neuronal currents, using superconducting sensors (SQUIDs). Same millisecond temporal resolution as EEG, with somewhat better spatial localization because magnetic fields pass through the skull undistorted.' },

  { id:'pet', answer:'PET', aliases:['positron emission tomography','pet scan','pet scanning'], cat:'methods', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Its workhorse tracer is a glucose analog that is trapped after phosphorylation by hexokinase, so it accumulates in proportion to metabolic demand.',
      'Its tracers decay so quickly (fluorine-18 has a half-life of about 110 minutes) that a cyclotron usually has to be nearby.',
      'It can image specific molecules, such as dopamine receptors or amyloid plaques, which MRI cannot.',
      'fMRI infers activity from blood oxygenation without injecting anything; this method requires a radioactive tracer.',
      'Imaging brain function or chemistry by injecting a radioactive tracer and detecting where in the brain it accumulates.'],
    learn:'Positron emission tomography: a radioactive tracer (e.g. labeled glucose or water, or a receptor ligand) is injected and its distribution imaged by detecting the gamma rays produced when emitted positrons annihilate. Measures blood flow, metabolism or neurochemistry; low temporal resolution and requires radiation.' },

  { id:'mri', answer:'MRI', aliases:['magnetic resonance imaging','structural MRI','structural mri scan','mri scan'], cat:'methods', unit:'L2', source:'Lecture 2 & 3 study guides', lab:'MRI_Explorer.html',
    clues:[
      'Lauterbur\'s 1973 Nature paper produced its first image, two tubes of water, by superimposing a gradient on the main field so that resonance frequency encoded position.',
      'It excites hydrogen nuclei with a radio-frequency pulse and listens to the signal they emit as they relax back into alignment.',
      'A typical research scanner\'s magnet is 3 tesla, about 60,000 times the strength of Earth\'s magnetic field.',
      'CT uses X-rays and shows bone well; this method uses magnets and radio waves and shows soft tissue in fine detail.',
      'Producing detailed anatomical pictures of the brain using a strong magnetic field and radio waves.'],
    learn:'Magnetic resonance imaging: a strong magnetic field aligns hydrogen nuclei (protons) in tissue; radio-frequency pulses knock them out of alignment, and the signal they emit as they relax is used to build an image. Different tissues (gray matter, white matter, CSF) relax at different rates, giving contrast. Structural MRI shows anatomy; fMRI uses the same scanner to measure BOLD signal.' },

  { id:'fmri', answer:'fMRI', aliases:['functional mri','functional magnetic resonance imaging'], cat:'decoding', unit:'L2', source:'Lecture 2 & 3 study guides', lab:'Decoder_Playground.html',
    clues:[
      'Seiji Ogawa first reported its oxygenation-sensitive contrast in rats in 1990; the first human activation maps followed within two years.',
      'Its signal responds slowly, peaking about 5–6 seconds after a brief burst of neural activity.',
      'It does not measure neurons directly; it measures a change in the blood.',
      'EEG tells you when, with millisecond precision; this method tells you where, with millimeter precision.',
      'Mapping brain activity by measuring the BOLD signal in an MRI scanner.'],
    learn:'Functional MRI: measuring brain activity indirectly through the BOLD signal, which rises when active tissue receives a surge of oxygenated blood. Good spatial resolution (millimeters), poor temporal resolution (seconds), non-invasive. The basis for both subtraction-logic experiments and decoding (MVPA).' },

  { id:'bold', answer:'BOLD signal', aliases:['BOLD','blood oxygen level dependent','blood-oxygen-level-dependent signal','bold response','bold contrast','bold signal'], cat:'decoding', unit:'L2', source:'Lecture 2 & 3 study guides', lab:'Decoder_Playground.html',
    clues:[
      'Linus Pauling discovered the underlying physics in 1936: hemoglobin\'s magnetic properties change when it lets go of oxygen.',
      'Its rise is caused, paradoxically, by an oversupply: active regions receive more oxygenated blood than they consume.',
      'Deoxygenated hemoglobin is paramagnetic and disturbs the local magnetic field, weakening the MRI signal; when it is flushed out, the signal rises.',
      'PET needs an injected tracer; here the contrast agent is the body\'s own hemoglobin.',
      'The fMRI signal that increases when active brain tissue receives a surge of oxygenated blood.'],
    learn:'Blood-oxygen-level-dependent signal: the fMRI signal. Neural activity triggers an increase in local blood flow that overshoots oxygen demand, raising the ratio of oxyhemoglobin to deoxyhemoglobin. Because deoxyhemoglobin is paramagnetic and suppresses MRI signal, less of it means a stronger signal. Higher BOLD = higher oxy/deoxy ratio.' },

  { id:'dti', answer:'DTI', aliases:['diffusion tensor imaging','diffusion mri','diffusion imaging','tractography','diffusion weighted imaging','DWI'], cat:'methods', unit:'L2', source:'Lecture 2 study guide',
    clues:[
      'Basser, Mattiello and Le Bihan introduced it in 1994, replacing the scalar apparent diffusion coefficient with a full 3×3 matrix estimated from at least six gradient directions.',
      'Its key summary number, fractional anisotropy, is near zero in cerebrospinal fluid and high in tightly bundled fibers.',
      'Water diffuses more freely along axons than across them, and the method exploits that asymmetry.',
      'fMRI maps where gray matter is active; this method maps the white-matter pathways that connect those regions.',
      'An MRI technique that tracks the diffusion of water to map white-matter fiber tracts.'],
    learn:'Diffusion tensor imaging: an MRI technique that measures the direction-dependence of water diffusion. Because water moves more easily along myelinated axons than across them, DTI can reconstruct the orientation and course of white-matter tracts (tractography). It shows structural connectivity, not activity.' },

  { id:'temporal_resolution', answer:'Temporal resolution', aliases:['time resolution'], cat:'methods', unit:'L2', source:'Lecture 2 (comparing methods)',
    clues:[
      'For fMRI it is limited less by the scanner than by physiology: the hemodynamic response is sluggish no matter how fast you sample.',
      'EEG and MEG have it in abundance (milliseconds); PET has almost none (tens of seconds to minutes).',
      'A method with a good value of it can tell whether a face is recognized before or after 200 ms.',
      'Spatial resolution asks "where, how precisely?"; this asks "when, how precisely?"',
      'How precisely a method can tell when something happened in the brain.'],
    learn:'The precision with which a method can resolve the timing of brain events. EEG and MEG: milliseconds. fMRI: seconds (limited by the slow hemodynamic response). PET: tens of seconds or more. Usually traded off against spatial resolution.' },

  { id:'spatial_resolution', answer:'Spatial resolution', aliases:[], cat:'methods', unit:'L2', source:'Lecture 2 (comparing methods)',
    clues:[
      'For EEG it is worse than the electrode spacing suggests, because the skull blurs the currents before they reach the scalp.',
      'Single-unit recording has it at the level of one cell; fMRI at a millimeter or two; EEG at centimeters at best.',
      'In fMRI it is set by the size of the voxel.',
      'Temporal resolution asks "when, how precisely?"; this asks "where, how precisely?"',
      'How precisely a method can tell where in the brain something happened.'],
    learn:'The precision with which a method can localize brain activity. fMRI and structural MRI: millimeters. PET: several millimeters to a centimeter. EEG/MEG: centimeters, and uncertain. Usually traded off against temporal resolution.' },

  /* ---------------------------- LECTURE 3 ---------------------------- */
  { id:'voxel', answer:'Voxel', aliases:['voxels'], cat:'decoding', unit:'L3', source:'Lecture 3 study guide', lab:'MRI_Explorer.html',
    clues:[
      'Partial-volume effects arise because a single one can straddle gray matter, white matter and cerebrospinal fluid, its signal being an average of all three.',
      'In a typical fMRI scan it is 2–3 mm on a side and there are about 100,000 of them covering the brain.',
      'One measuring 3 mm on a side contains something on the order of a million neurons and billions of synapses.',
      'A pixel is a square element of a 2-D picture; this is the 3-D equivalent.',
      'The smallest unit of an MRI image: a tiny cube of brain tissue with a single measured value.'],
    learn:'A volume element: the 3-D equivalent of a pixel. Each voxel in an MRI or fMRI image is a small cube of tissue (typically 1–3 mm on a side) with one signal value. A 3 mm cubic voxel contains roughly a million neurons, so fMRI measures the pooled activity of very large populations.' },

  { id:'subtraction', answer:'Subtraction logic', aliases:['subtraction','subtraction method','cognitive subtraction','subtraction design','subtraction analysis','the subtraction method'], cat:'decoding', unit:'L3', source:'Lecture 3 study guide', lab:'Decoder_Playground.html',
    clues:[
      'Its founding assumption, pure insertion, was named by Sternberg in 1969 in the same paper that introduced the additive-factors method as a way around it.',
      'Its hidden assumption is "pure insertion": adding one process to a task leaves all the other processes unchanged.',
      'Its output is a statistical map of where one condition produced more activation than another.',
      'Decoding asks whether the pattern of activity predicts the condition; this asks whether a region is more active in one condition than in a control.',
      'Comparing brain activity in two conditions that differ in only one process, so that whatever activation survives the comparison is attributed to that process.'],
    learn:'The design logic of most classic fMRI experiments: compare activity in an experimental condition with a control condition that differs in only one cognitive process (e.g. intact objects vs. scrambled objects). Activation that survives the subtraction is attributed to that process. Assumes the added process does not change the others (pure insertion). Associated with forward inference.' },

  { id:'roi', answer:'Region of interest', aliases:['ROI','ROIs','regions of interest'], cat:'decoding', unit:'L3', source:'Lecture 3 study guide', lab:'Decoder_Playground.html',
    clues:[
      'Choosing it after looking at the same data you then test it on is a form of "double dipping," a circularity flagged in a well-known 2009 critique.',
      'It can be drawn from anatomy, defined by a separate "localizer" scan, or taken from an atlas.',
      'Analyzing only the voxels inside it means far fewer statistical tests than a whole-brain search.',
      'A whole-brain analysis tests every voxel; this restricts attention to a chosen set of voxels.',
      'The set of voxels (an anatomical or functional area) that an fMRI analysis focuses on, usually abbreviated with three letters.'],
    learn:'A predefined set of voxels (an anatomical region or a functionally localized area) on which an fMRI analysis is focused, rather than testing every voxel in the brain. Common in both subtraction and decoding analyses.' },

  { id:'mvpa', answer:'MVPA', aliases:['multivariate pattern analysis','multi-voxel pattern analysis','multivoxel pattern analysis','decoding','neural decoding','pattern classification','pattern analysis','multivariate decoding'], cat:'decoding', unit:'L3', source:'Lecture 3 study guide', lab:'Decoder_Playground.html',
    clues:[
      'Haxby\'s 2001 study of ventral temporal cortex is usually cited as its debut in fMRI: object categories could be told apart from distributed patterns even after removing each category\'s "peak" region.',
      'Its classifiers, often linear support vector machines, must be tested on held-out data or their accuracy is meaningless.',
      'It can find information in a region whose overall activation does not differ between conditions at all.',
      'A subtraction analysis asks how much a region activates; this asks what the pattern across its voxels can tell you.',
      'Using the pattern of activity across many voxels to decode which condition a person is experiencing.'],
    learn:'Multivariate (multi-voxel) pattern analysis: a classifier is trained to predict the experimental condition from the pattern of activity across many voxels, then tested on new trials. Above-chance accuracy shows the region carries information about the condition, even when its mean activation does not differ. Associated with reverse inference; applicable to EEG, MEG and single-unit data as well as fMRI.' },

  { id:'forward_inference', answer:'Forward inference', aliases:['forward inferences'], cat:'decoding', unit:'L3', source:'Lecture 3 study guide',
    clues:[
      'Poldrack\'s 2006 critique treated it as neuroimaging\'s default logic: the direction in which an experiment actually estimates a conditional probability.',
      'Its form is "if mental process X is engaged, then brain region Y is active."',
      'It is what a standard subtraction experiment delivers when it works.',
      'Reverse inference reads mind from brain; this reads brain from mind.',
      'Reasoning from a manipulated mental state to the brain activity it produces: "when people do X, region Y activates."'],
    learn:'Inference from a manipulated cognitive state to brain activity: "engaging process X activates region Y." The logic of subtraction-design experiments. Contrast with reverse inference.' },

  { id:'reverse_inference', answer:'Reverse inference', aliases:['reverse inferences','backward inference'], cat:'decoding', unit:'L3', source:'Lecture 3 study guide', lab:'Decoder_Playground.html',
    clues:[
      'Its validity depends on how selective the region is: the more different things a region does, the weaker the inference (Poldrack\'s 2006 critique).',
      '"The amygdala lit up, so the participant was afraid" is a textbook example of doing it too loosely.',
      'Decoding methods make it rigorous by measuring how well brain activity actually predicts the mental state.',
      'Forward inference goes from mental state to brain activity; this goes the other way.',
      'Reasoning from observed brain activity back to the mental state that caused it: "region Y is active, so the person must be doing X."'],
    learn:'Inference from observed brain activity back to a cognitive state: "region Y is active, therefore process X is engaged." Weak when a region is engaged by many processes; decoding methods make it quantitative by testing how well activity predicts the state. Contrast with forward inference.' },

  { id:'deoxyhemoglobin', answer:'Deoxyhemoglobin', aliases:['deoxygenated hemoglobin','deoxy-hemoglobin','deoxyhaemoglobin','deoxygenated haemoglobin','deoxy hemoglobin'], cat:'decoding', unit:'L3', source:'Lecture 3 study guide', lab:'Decoder_Playground.html',
    clues:[
      'Its iron is in a high-spin state with four unpaired electrons, which is what makes it paramagnetic.',
      'Because it distorts the local magnetic field, MRI signal is lower wherever there is more of it.',
      'Active brain tissue ends up with less of it, not more, because blood flow overshoots demand.',
      'Oxyhemoglobin is magnetically almost invisible; this form of the molecule is what fMRI actually "sees."',
      'Hemoglobin that has given up its oxygen; a lower ratio of it to oxyhemoglobin means a higher BOLD signal.'],
    learn:'Hemoglobin without bound oxygen. It is paramagnetic, so it distorts the local magnetic field and reduces MRI signal. Neural activity increases blood flow more than oxygen use, lowering the local concentration of deoxyhemoglobin and raising the BOLD signal.' },

  { id:'block_design', answer:'Block design', aliases:['blocked design','block designs','blocked'], cat:'decoding', unit:'L3', source:'Lecture 3 (subtraction demo)', lab:'Decoder_Playground.html',
    clues:[
      'It is statistically more efficient for detecting activation than an event-related design, at the cost of being unable to separate individual trials.',
      'Typical epochs last 15–30 seconds, long enough for the sluggish hemodynamic response to reach a plateau.',
      'The lecture example alternated intact objects, scrambled objects and fixation in repeating stretches.',
      'An event-related design presents brief, intermixed trials; this presents the same condition repeatedly for an extended stretch.',
      'An fMRI experimental design in which conditions are presented in alternating extended periods rather than as individual trials.'],
    learn:'An fMRI design in which each condition is presented continuously for a block of time (often 15–30 s), alternating with other conditions or rest. The BOLD signal in each block is compared across conditions (subtraction logic). Contrast with event-related designs.' },

  { id:'loc', answer:'Lateral occipital complex', aliases:['LOC','lateral occipital cortex','lateral occipital','lateral occipital area'], cat:'decoding', unit:'L3', source:'Lecture 3 (subtraction demo)', lab:'Cortex_Explorer.html',
    clues:[
      'Malach and colleagues named it in 1995 using exactly the contrast shown in lecture: objects versus scrambled versions of the same objects.',
      'It responds to object shape regardless of whether the shape is defined by luminance, texture or motion.',
      'It lies on the lateral surface at the boundary of the occipital and temporal lobes.',
      'Early visual cortex responds just as strongly to scrambled pictures; this region responds only when the pieces form an object.',
      'The region of visual cortex that responds more to intact objects than to scrambled objects, usually abbreviated with three letters.'],
    learn:'A region on the lateral surface of the occipito-temporal cortex that responds more strongly to intact objects than to scrambled versions of the same images, implicating it in object-shape processing. Defined with the intact-vs-scrambled subtraction shown in lecture.' },

  { id:'cross_validation', answer:'Cross-validation', aliases:['cross validation','crossvalidation','k-fold cross-validation','k fold','leave one out','train test split','train/test split'], cat:'decoding', unit:'L3', source:'Lecture 3 (decoding)', lab:'Decoder_Playground.html',
    clues:[
      'Its "leave-one-run-out" form is standard in fMRI because trials within a run share slow drifts that would otherwise leak into the test set.',
      'With k partitions of the data, each partition takes one turn as the held-out set and the k accuracies are averaged.',
      'Without it, a classifier can score 100% on data it has already seen, even when the labels are random.',
      'A single train/test split throws away test data for training; this rotates the split so every trial is tested exactly once.',
      'Training a decoder on some trials and testing it on held-out trials, repeated so that accuracy is measured only on data the decoder never saw.'],
    learn:'The procedure of measuring a decoder\'s accuracy only on trials it was not trained on, typically by dividing the data into folds and rotating which fold is held out. Prevents the classifier from getting credit for memorizing noise.' },

  { id:'classifier', answer:'Classifier', aliases:['decoder','support vector machine','svm','pattern classifier','linear classifier','classifiers'], cat:'decoding', unit:'L3', source:'Lecture 3 (decoding)', lab:'Decoder_Playground.html',
    clues:[
      'Vapnik\'s version, built on the principle of structural risk minimization, became the fMRI default in the 2000s because it copes with many voxels and few trials.',
      'Linear ones compute a weighted sum of voxel values and compare it with a threshold.',
      'Its accuracy is compared with chance, 50% for two conditions, usually with a permutation test.',
      'A subtraction map shows where activation differs; this is the algorithm that turns a pattern of activity into a prediction.',
      'In decoding, the algorithm trained to predict the experimental condition from a pattern of brain activity.'],
    learn:'An algorithm (e.g. a linear support vector machine) trained to predict a category label from a pattern of brain activity. In MVPA, its accuracy on held-out trials, compared with chance, measures how much information the pattern carries.' },

  /* ---------------------------- LECTURE 4 ---------------------------- */
  { id:'selective_attention', answer:'Selective attention', aliases:['selection','attentional selection','attention'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Cherry\'s 1953 dichotic-listening experiments, in which people shadowed one ear and noticed almost nothing about the other, launched the "cocktail party" literature that Broadbent\'s filter theory tried to explain five years later.',
      'It has been called the flexible control of limited computational resources: the brain cannot process everything that reaches its receptors, so some inputs must win over others.',
      'Its effects show up at every level of measurement: faster reaction times, larger sensory ERPs, higher firing rates and stronger BOLD responses for the attended input, with weaker responses for the ignored one.',
      'Non-selective attention is a matter of overall alertness or arousal; this is the choosing of some inputs, locations or features over others.',
      'The gating of perception so that some of the information arriving at the senses is processed preferentially while the rest is suppressed; James called it "withdrawal from some things in order to deal effectively with others."'],
    learn:'The prioritization of some sensory inputs, locations, objects or features over others, because the brain\'s processing capacity is limited. Defining properties: it is selective (some things win, others lose), capacity-limited, and can be deployed voluntarily (endogenous) or captured by stimuli (exogenous), overtly (with receptor orienting) or covertly (without). It enhances behavioral performance and neural responses for attended inputs and suppresses the unattended.' },

  { id:'william_james', answer:'William James', aliases:['James'], cat:'history', unit:'L4', source:'Lecture 4 (definition of attention)',
    clues:[
      'He took twelve years to write his two-volume magnum opus, which Henry Holt had contracted for two, and his younger brother Henry became the more famous writer in the family.',
      'He taught the first psychology course in the United States, at Harvard, and later remarked that the first lecture on the subject he ever heard was his own.',
      'His 1890 textbook opens its chapter on our topic with the line "Everyone knows what attention is."',
      'Helmholtz demonstrated covert attention with a physics experiment; this American philosopher gave the classic verbal definition of attention.',
      'The author of Principles of Psychology (1890), who described attention as "the taking possession of the mind, in clear and vivid form, of one out of what seem several simultaneously possible objects or trains of thought."'],
    learn:'American psychologist and philosopher (1842–1910), author of Principles of Psychology (1890). His definition of attention as "focalization, concentration of consciousness" that "implies withdrawal from some things in order to deal effectively with others" captures the two core properties of selective attention: enhancement of the selected and suppression of the rest.' },

  { id:'helmholtz', answer:'Hermann von Helmholtz', aliases:['Helmholtz','von Helmholtz','Herman von Helmholtz'], cat:'history', unit:'L4', source:'Lecture 4 (covert attention)',
    clues:[
      'He invented the ophthalmoscope in 1851, formulated the law of conservation of energy, and measured the speed of nerve conduction in a frog, all before turning to the psychology of perception.',
      'In his famous demonstration he used a brief electric spark to illuminate a screen of letters in a dark room, too briefly for the eyes to move.',
      'He found he could choose in advance which part of the screen he would read, without moving his eyes, and that the letters there were perceived while the rest were not.',
      'Posner measured covert attention with reaction times; this 19th-century physicist and physiologist first demonstrated it on himself.',
      'The German scientist who showed in the 1890s that one can "concentrate attention on the sensation from a particular part" of the visual field "without eye movements," the first clear demonstration of covert spatial attention.'],
    learn:'German physicist and physiologist (1821–1894). In a self-experiment using a spark-illuminated array of letters, he showed that attention could be directed to a peripheral region of the visual field without moving the eyes, and that letters in the attended region were perceived while others were not. This is the classic early demonstration of covert visual-spatial attention.' },

  { id:'overt_attention', answer:'Overt attention', aliases:['overt','overt orienting','overt selective attention'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'The premotor theory of attention (Rizzolatti, 1987) holds that a covert shift is really a saccade that was planned but not executed, tying this form of attention to its hidden twin at the level of the motor system.',
      'In vision it is typically accomplished about three times a second, by saccades that bring a target onto the fovea.',
      'Its telltale signs, eye movements and head turns, mean it can be measured directly with an eye tracker.',
      'Covert attention leaves the sensory receptors where they are; this kind moves them.',
      'Attention that can be observed externally because it involves orienting the sense organs (eyes, head, ears) toward the selected input.'],
    learn:'Attention accompanied by orienting of the receptors, most obviously eye movements that bring the attended location onto the fovea, or turning the head toward a sound. Observable from the outside, and in vision it is measured with eye tracking. Contrast with covert attention.' },

  { id:'covert_attention', answer:'Covert attention', aliases:['covert','covert orienting','covert selective attention','covert spatial attention','covert visual-spatial attention','covert visuospatial attention'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Its usual metaphor, a "spotlight" that can be moved without moving the eyes, was popularized by Posner in 1980, and the rival "zoom lens" model (Eriksen and St. James, 1986) added that its size can change too.',
      'Every experiment on it must control for eye position, typically by requiring fixation on a central cross and monitoring the eyes.',
      'It is the kind of attention the lecture focused on: the visual receptors stay put, yet processing at the attended location improves.',
      'Overt attention turns the eyes toward the target; this shifts processing priority without any change in the receptors.',
      'Attention directed to a location or object without orienting the sense organs, so it cannot be observed from the outside; Helmholtz demonstrated it with a spark and a screen of letters.'],
    learn:'Attention deployed without moving the eyes or other receptors, so that it is not externally observable. Demonstrated by Helmholtz and measured with Posner cuing: the same physical stimulus is processed faster and more accurately, and evokes larger neural responses, when it appears at the covertly attended location. The main focus of the lecture was voluntary covert visual-spatial attention.' },

  { id:'endogenous_attention', answer:'Endogenous attention', aliases:['endogenous','voluntary attention','goal-directed attention','top-down attention','goal directed attention','top down attention','voluntary'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'From the Greek endon, "within," and genes, "born": Posner adopted the term to mark orienting that is generated by the observer rather than by the world.',
      'In cuing studies it is typically driven by a central symbolic cue such as an arrow, and it takes a few hundred milliseconds to reach its full effect.',
      'The lecture summed it up in four words: voluntary, slow, effortful, interruptible.',
      'Exogenous attention is captured by a salient stimulus; this form is directed by the observer\'s goals.',
      'Voluntary, goal-driven attention that you deploy deliberately, associated with the dorsal attention network.'],
    learn:'Voluntary attention directed according to the observer\'s goals (top-down). Characterized as slow to deploy, effortful, sustainable and interruptible. Studied with central symbolic cues (e.g. an arrow) in Posner cuing tasks, and controlled by the dorsal attention network (intraparietal sulcus and frontal eye fields). Contrast with exogenous (reflexive) attention.' },

  { id:'exogenous_attention', answer:'Exogenous attention', aliases:['exogenous','reflexive attention','stimulus-driven attention','bottom-up attention','stimulus driven attention','bottom up attention','reflexive','attentional capture'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Jonides\'s 1981 chapter showed that a peripheral flash summons it even when observers know the flash is uninformative, which was the first strong evidence that it cannot simply be switched off.',
      'Its benefit peaks within roughly 100–150 ms of a peripheral cue and then fades, and after about 300 ms it reverses into inhibition of return.',
      'The lecture summed it up in four words: involuntary, fast, effortless, disruptive.',
      'Endogenous attention is directed by the observer\'s goals; this form is captured by a salient but task-irrelevant stimulus.',
      'Reflexive, involuntary attention drawn to a sudden or salient event in the environment, associated with the ventral attention network.'],
    learn:'Reflexive attention captured by a salient, often task-irrelevant stimulus (bottom-up). Fast, effortless, involuntary and short-lived; the enhanced processing near the cue is followed by inhibition of return. Studied with peripheral cues (a flash near the target location) in reflexive cuing paradigms, and linked to the ventral attention network. Contrast with endogenous (voluntary) attention.' },

  { id:'spatial_attention', answer:'Spatial attention', aliases:['visual-spatial attention','visuospatial attention','visual spatial attention','spatial selective attention','location-based attention','location based attention','attention to location'], cat:'attention', unit:'L4', source:'Lecture 4 (covert visual-spatial attention)',
    clues:[
      'Its neural signature in early visual cortex is retinotopically specific: in Silver, Ress and Heeger (2007), the region of V1 representing the attended location showed sustained activity throughout a delay period while a peripheral V1 region did not.',
      'Its two main features, as the lecture put it, are preparatory attention (voluntary, covert) and selective processing that is visual and tied to a location.',
      'Because it can be measured with the same physical stimulus attended or ignored, differences in the response can only be due to the observer\'s state.',
      'Feature-based attention selects a property such as motion or color wherever it occurs; this selects a place in the visual field.',
      'Attention directed to a particular location in space, the kind of attention measured in Posner cuing experiments and often described as a spotlight.'],
    learn:'Attention directed to a location in the visual field (or in space generally). Studied with Posner cuing tasks and with sustained-attention designs. Its effects in visual cortex are retinotopically specific: the parts of V1 and extrastriate cortex that represent the attended location show enhanced, sustained activity, even before a target appears. Often described with the spotlight metaphor.' },

  { id:'feature_attention', answer:'Feature-based attention', aliases:['feature based attention','feature attention','attention to features','attention to visual features','feature-based','feature selective attention'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Treue and Martínez-Trujillo\'s 1999 recordings in monkey MT led to the feature-similarity gain model, and Sáenz, Buracas and Boynton (2002) showed in human fMRI that its effect spreads to stimuli at unattended locations.',
      'Unlike its spatial cousin, it is not tied to a place: it enhances the selected property across the whole visual field.',
      'In the lecture example, attending to motion modulated the human motion area MT/V5, while attending to color modulated ventral V4, for physically identical stimuli.',
      'Spatial attention selects where; this selects what property, such as motion or color.',
      'Attention directed to a particular stimulus attribute (e.g. color, motion, orientation) rather than to a location, which boosts activity in the cortical area specialized for that attribute.'],
    learn:'Selective attention to a stimulus attribute such as motion or color, rather than to a location. Attending to a feature enhances responses in the visual area specialized for it (attend motion: MT/V5; attend color: V4), as shown with fMRI and MEG using physically identical displays, and the enhancement spreads across the visual field rather than being confined to one location.' },

  { id:'posner_cuing', answer:'Posner cuing', aliases:['Posner cueing','Posner cuing task','Posner cueing task','Posner cuing paradigm','Posner cueing paradigm','Posner task','Posner paradigm','cuing paradigm','cueing paradigm','spatial cuing','spatial cueing','cuing experiment','cueing experiment','Posner'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Michael Posner introduced it in the late 1970s and called the enterprise "mental chronometry": using reaction time to expose mental operations that cannot be seen directly.',
      'In its endogenous version the cue is valid on about 80% of trials, so it pays to trust it; in its exogenous version the cue is uninformative and still works.',
      'Its two key numbers are computed against a neutral cue: the benefit on valid trials and the cost on invalid trials.',
      'An eye tracker measures overt attention; this behavioral method measures covert attention by holding the eyes still and timing responses.',
      'The reaction-time paradigm in which a cue directs attention to a location before a target appears; targets at the cued location are detected faster than targets elsewhere.'],
    learn:'The classic behavioral measure of covert attention (Posner et al., 1978; Posner, 1980). The participant fixates centrally; a cue (a central arrow for endogenous, a peripheral flash for exogenous attention) indicates a likely target location; the target then appears at the cued (valid) or uncued (invalid) location. Reaction times are faster on valid than invalid trials. Compared with a neutral cue, valid cues produce benefits and invalid cues produce costs. The eyes never move, so the effect is attentional, not visual.' },

  { id:'ior', answer:'Inhibition of return', aliases:['IOR','inhibition-of-return'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Posner and Cohen described it in 1984, and Klein\'s 2000 review in Trends in Cognitive Sciences argued it evolved as a "foraging facilitator" that keeps search from revisiting old ground.',
      'It appears only after reflexive (exogenous) cues; a voluntary central cue does not produce it.',
      'The crossover happens at roughly 300 ms: before that, the cued location is faster; after that, it is slower.',
      'The immediate effect of a peripheral cue is a benefit at the cued location; this is the later reversal, in which the cued location is disadvantaged.',
      'The slowing of responses to targets at a previously cued location when more than about 300 ms have passed since an exogenous cue.'],
    learn:'After an exogenous (reflexive) cue draws attention to a location, the early benefit at that location reverses: from roughly 300 ms onward, targets there are detected more slowly than targets elsewhere. Thought to bias attention toward novel locations and to keep salient but irrelevant events from capturing attention for long, helping keep endogenous and exogenous attention in balance.' },

  { id:'neglect', answer:'Hemispatial neglect', aliases:['neglect','hemineglect','hemi-spatial neglect','unilateral neglect','spatial neglect','visual neglect','hemispatial neglect syndrome','neglect syndrome','left neglect','contralateral neglect'], cat:'lesion', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Bisiach and Luzzatti (1978) asked two Milanese patients to describe the Piazza del Duomo from memory; each omitted the left side of the square, and when asked to imagine standing at the opposite end, omitted the other side.',
      'It is not blindness: the visual fields can be intact, yet the patient behaves as if one half of space did not exist, and often denies anything is wrong.',
      'On the bedside tests it is unmistakable: lines are bisected far to the right, the left-side targets on a cancellation sheet go unmarked, and all twelve numbers of a clock face are crowded onto the right.',
      'Extinction is the milder cousin, in which the contralesional stimulus is missed only when a competing stimulus appears on the other side; in this syndrome it is missed even on its own.',
      'The failure to attend to or respond to stimuli on the side of space opposite a brain lesion, typically neglect of the left side after damage to the right hemisphere.'],
    learn:'A syndrome in which the patient fails to attend to, respond to or orient toward stimuli on the side of space opposite the lesion (contralesional), usually the left side after damage to the right hemisphere (especially right inferior parietal cortex and the temporoparietal junction, the territory of the ventral attention network). Tested with line bisection, line cancellation and clock drawing. It is an attentional deficit rather than a sensory one, and it can extend to imagined scenes (representational neglect, Bisiach and Luzzatti, 1978).' },

  { id:'extinction', answer:'Extinction', aliases:['visual extinction','sensory extinction','double simultaneous stimulation','extinction to double simultaneous stimulation'], cat:'lesion', unit:'L4', source:'Lecture 4 (neglect examination)',
    clues:[
      'Morris Bender\'s 1952 monograph established the bedside test still used today and called the phenomenon "extinction to double simultaneous stimulation."',
      'It can be found in touch and hearing as well as vision, which argues that it is a disorder of attention rather than of any one sense.',
      'It is checked in the attention section of the mental status exam: the examiner wiggles a finger on the left, then on the right, then both at once.',
      'Neglect is the failure to notice the left side even when nothing competes with it; this is the failure to notice it only when something appears on the right at the same time.',
      'A milder form of neglect in which a patient detects a single stimulus on the affected side but misses it when a second stimulus is presented simultaneously on the unaffected side.'],
    learn:'A sign of attentional impairment after (usually right-hemisphere) damage: a patient can detect a single stimulus on the contralesional (usually left) side, but when stimuli are presented on both sides at once, only the ipsilesional one is reported. It is tested with double simultaneous stimulation during the neurological exam and is considered a mild form of neglect, showing that the deficit is one of competition for attention rather than of sensation.' },

  { id:'line_bisection', answer:'Line bisection', aliases:['line bisection test','line bisection task','bisection','line-bisection'], cat:'lesion', unit:'L4', source:'Lecture 4 (neglect examination)',
    clues:[
      'Schenkenberg, Bradford and Ajax standardized it in 1980 with lines of several lengths placed left, center and right on the page, and found errors grow with line length.',
      'Its companion tests are line cancellation, in which the patient crosses out every line on a cluttered page, and clock drawing.',
      'The error is a deviation of the mark toward the side of the lesion, away from the neglected side.',
      'Cancellation tests count how many targets are missed; this test measures how far the patient\'s sense of the midpoint has shifted.',
      'The bedside test for neglect in which the patient marks the middle of a horizontal line; patients with left neglect mark far to the right of center.'],
    learn:'A standard clinical test for hemispatial neglect. The patient is asked to mark the midpoint of a horizontal line; a patient with left neglect places the mark well to the right of center, as if the left part of the line were not there. Used alongside line cancellation (crossing out all targets on a page) and clock drawing.' },

  { id:'dan', answer:'Dorsal attention network', aliases:['DAN','dorsal network','dorsal frontoparietal network','dorsal attention system','dorsal fronto-parietal network'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Corbetta and Shulman proposed it in 2002 by noticing that the frontoparietal regions active during cued attention tasks in PET and fMRI were reliably distinct from those active when an unexpected target appeared.',
      'Its two core nodes are the intraparietal sulcus and the frontal eye fields, and it is organized bilaterally and largely retinotopically.',
      'Hopfinger, Buonocore and Mangun (2000) caught it in action: cue-related activity in frontal and parietal cortex preceded the modulation of visual cortex before any target appeared.',
      'The ventral attention network reorients you to something unexpected; this one keeps you focused on what you chose.',
      'The bilateral frontoparietal system for voluntary, goal-directed (endogenous) attention: focusing and sustaining attention on a chosen location or feature.'],
    learn:'A bilateral frontoparietal network centered on the intraparietal sulcus (IPS) and frontal eye fields (FEF), proposed by Corbetta and Shulman (2002). It is the source of top-down, endogenous (voluntary) attention: it prepares for and sustains attention on chosen locations and features and sends biasing signals to sensory cortex (the sites of attention). Contrast with the ventral attention network.' },

  { id:'van', answer:'Ventral attention network', aliases:['VAN','ventral network','ventral frontoparietal network','ventral attention system','ventral fronto-parietal network','reorienting network'], cat:'attention', unit:'L4', source:'Lecture 4 study guide',
    clues:[
      'Corbetta and Shulman likened it to a "circuit breaker" that interrupts the dorsal network, and its lateralization to the right hemisphere is their explanation for why neglect follows right- but rarely left-sided lesions.',
      'Its core nodes are the temporoparietal junction and ventral frontal cortex, and unlike its dorsal partner it is not retinotopically organized.',
      'It responds to salient, unexpected, behaviorally relevant events, especially targets that appear where attention was not directed.',
      'The dorsal attention network sustains attention where you have aimed it; this one yanks attention to something you did not expect.',
      'The right-lateralized system for stimulus-driven (exogenous) attention: reorienting attention to salient or unexpected events, and damaged in hemispatial neglect.'],
    learn:'A right-lateralized network including the temporoparietal junction (TPJ) and ventral frontal cortex (VFC), proposed by Corbetta and Shulman (2002). It supports stimulus-driven, exogenous reorienting of attention to salient and unexpected events, acting as a circuit breaker on the dorsal network. Damage to its right-hemisphere nodes is associated with hemispatial neglect. Contrast with the dorsal attention network.' },

  { id:'lfp', answer:'Local field potential', aliases:['LFP','LFPs','local field potentials','field potential'], cat:'methods', unit:'L4', source:'Lecture 4 (effects of attention on neural activity)',
    clues:[
      'Its low-frequency components mostly reflect summed synaptic currents rather than spikes, which is why it can be recorded from the cortical surface with an electrode grid (ECoG) without penetrating the tissue.',
      'In the study shown in lecture, the 60–80 Hz gamma band of this signal was used as a marker of feedforward processing in visual cortex.',
      'Attention increased the gamma-band coherence of this signal between V1 and V4 for the neurons representing the attended stimulus, suggesting that attention routes information up the hierarchy by synchronizing areas.',
      'A single-unit recording captures the spikes of one neuron; this captures the summed electrical activity of the local population, essentially EEG measured on the brain itself.',
      'The population-level electrical signal recorded from an electrode in or on cortex, whose gamma-band synchrony between visual areas increases with attention.'],
    learn:'The summed extracellular electrical activity of a local population of neurons, recorded from an electrode in or on the cortex (essentially EEG at the surface of the brain). Its oscillations are analyzed by frequency band; gamma (60–80 Hz) reflects feedforward processing in visual cortex. The lecture\'s example: in monkeys attending to one of two gratings, gamma-band coherence between V1 and V4 increased for the attended stimulus, showing that attention alters effective connectivity to route relevant information.' },

  { id:'v4', answer:'Area V4', aliases:['V4','visual area V4','extrastriate area V4','ventral V4','V4v'], cat:'anatomy', unit:'L4', source:'Lecture 4 (animal model of attention)',
    clues:[
      'Zeki first mapped it in the macaque in the early 1970s and argued it was the cortical color center, a claim that has been debated ever since.',
      'Its receptive fields are large enough to hold two stimuli at once, which is exactly what made the classic 1985 experiment possible.',
      'Moran and Desimone (1985) found that when a monkey attended to one of two stimuli inside a neuron\'s receptive field, the response to the ignored stimulus was sharply reduced, as if the receptive field had shrunk around the attended one.',
      'MT/V5 is the extrastriate area modulated by attention to motion; this ventral extrastriate area is modulated by attention to color.',
      'The extrastriate visual area, downstream of V1 and V2, where Moran and Desimone first showed that attention modulates single neurons\' responses.'],
    learn:'An extrastriate visual area in the ventral stream, involved in color and shape processing. Moran and Desimone (1985) showed in monkeys that attention modulates its neurons: with two stimuli in a receptive field, the response to the unattended one was suppressed. In humans, ventral V4 is modulated by attention to color, and gamma-band coherence between V1 and V4 increases with attention.' },

  { id:'p1', answer:'P1 component', aliases:['P1','P1 wave','P1 effect','P1 attention effect','the P1','P100','sensory ERP'], cat:'methods', unit:'L4', source:'Lecture 4 (effects of attention on neural activity)',
    clues:[
      'Its enhancement by attention was a central finding of Hillyard and Mangun\'s work in the 1980s and 1990s, and its early latency was the main evidence for "early selection" in the ERP literature.',
      'It peaks at roughly 100 ms after a visual stimulus over lateral occipital electrodes, and it is followed by the N1.',
      'In the sustained-attention design shown in lecture, the same flash evoked a larger version of it when it appeared at the attended location than when it was ignored.',
      'Later components index decision and memory processes; this early positive wave indexes sensory processing, which is why its modulation shows attention acting at an early stage.',
      'The early positive ERP wave over visual cortex whose amplitude is larger for stimuli at attended locations, evidence that attention amplifies sensory processing.'],
    learn:'A positive ERP component peaking about 100 ms after a visual stimulus over occipital scalp. Its amplitude is larger when the eliciting stimulus appears at an attended location than when the identical stimulus is ignored, showing that spatial attention acts as a sensory gain control at an early stage of visual processing. The negative N1 that follows it shows the same effect.' },

  { id:'preparatory_attention', answer:'Preparatory attention', aliases:['baseline shift','delay period activity','delay-period activity','anticipatory attention','preparatory activity','attentional baseline shift','pretarget activity','pre-target activity','sustained attention'], cat:'attention', unit:'L4', source:'Lecture 4 (Silver et al., 2007; Hopfinger et al., 2000)',
    clues:[
      'Kastner and colleagues (1999) called its fMRI signature a "baseline increase" and Luck and colleagues (1997) saw it in the spontaneous firing of V2 and V4 neurons before any stimulus appeared.',
      'It is strongest in the cortical representation of the attended location and absent from representations of the periphery, even when the target has not yet appeared.',
      'Silver, Ress and Heeger (2007) had subjects hold attention at a location across a variable delay and found sustained activity in the corresponding region of V1 throughout the wait.',
      'Target-evoked modulation is attention acting on a stimulus that is present; this is attention acting on visual cortex before the stimulus arrives.',
      'The sustained, voluntary, covert deployment of attention to a location in advance of a target, visible as elevated activity in retinotopic visual cortex before anything appears there.'],
    learn:'Attention deployed in advance of a stimulus. In fMRI, holding attention at a location during a delay period produces sustained activity in the retinotopically corresponding regions of visual cortex (including V1) before any target appears, and this activity is spatially specific (attended region yes, peripheral unattended region no). Hopfinger et al. (2000) showed that cue-related frontoparietal activity precedes this visual-cortex modulation. Illustrates the sources (control networks) vs. sites (sensory cortex) distinction.' },

  { id:'eye_tracking', answer:'Eye tracking', aliases:['eyetracking','eye tracker','eye-tracking','eye tracker','eye movement recording','eye movement tracking','oculomotor recording'], cat:'methods', unit:'L4', source:'Lecture 4 (measuring overt attention)',
    clues:[
      'Yarbus\'s 1967 recordings with suction-cup contact lenses showed that the same painting is scanned completely differently depending on the question the viewer has been asked.',
      'Modern video-based systems locate the pupil and the reflection of an infrared light on the cornea, and use the geometry between them to compute gaze direction.',
      'It reveals a pattern of fixations lasting a few hundred milliseconds each, separated by fast saccades, rather than a smooth sweep.',
      'Posner cuing measures covert attention while the eyes are held still; this method measures overt attention by recording where the eyes go.',
      'The method of recording where a person is looking, used to measure overt attention.'],
    learn:'Recording gaze position over time, usually with a video camera that tracks the pupil and a corneal reflection. Because overt attention involves moving the eyes to the attended location, eye tracking measures it directly, revealing fixations and saccades. In covert-attention experiments it serves the opposite purpose: confirming that the eyes stayed on the fixation point.' },

  { id:'change_blindness', answer:'Change blindness', aliases:['change detection','change-blindness','flicker paradigm'], cat:'attention', unit:'L4', source:'Lecture 4 (how much reaches awareness?)',
    clues:[
      'Simons and Levin (1998) had an experimenter ask pedestrians for directions and swapped in a different person while a door was carried between them; about half never noticed.',
      'It largely disappears if the change occurs without a global disruption, because the local motion signal of the change captures attention by itself.',
      'In the flicker paradigm, a scene alternates with a changed version, separated by a brief blank, and large changes can go unnoticed for many seconds.',
      'Inattentional blindness is failing to see an unexpected object in plain view; this is failing to see that something already in view has changed.',
      'The failure to notice even large changes in a visual scene when the change coincides with a brief interruption, showing how little of what stimulates the retina reaches awareness without attention.'],
    learn:'The failure to detect changes in a scene when the transient produced by the change is masked (by a blank, an eye movement, a cut or a flicker). Demonstrates that only attended parts of a scene are encoded richly enough to notice a change, and that far less of what stimulates the receptors reaches awareness than it feels like. Used in lecture as an opening demonstration of the need for selective attention.' },

  { id:'visual_search', answer:'Visual search', aliases:['search','searching','visual search task','search task'], cat:'attention', unit:'L4', source:'Lecture 4 (Wolfe & Horowitz, 2017)',
    clues:[
      'Treisman and Gelade\'s 1980 feature integration theory divided it into a parallel stage, in which single features pop out, and a serial stage, in which attention is needed to bind features into objects.',
      'Its efficiency is measured as the slope of reaction time against the number of items in the display, in milliseconds per item.',
      'Wolfe and Horowitz (2017) listed five factors that guide it: bottom-up salience, top-down feature guidance, scene structure and meaning, the previous history of search, and the relative value of targets and distractors.',
      'A Posner cuing task tells attention where to go; in this task, attention must find the target on its own among distractors.',
      'Looking for a target object among distractors, as when hunting for a toothbrush in a cluttered scene; it involves directing attention to candidate objects one after another.'],
    learn:'The task of finding a target among distractors. Search involves directing attention to objects that might be the target, and its efficiency depends on what guides attention. Wolfe and Horowitz (2017) identified five guiding factors: bottom-up salience, top-down feature guidance, scene structure and meaning, previous history of search, and the relative value of targets and distractors.' },

  /* ---------------------------- LECTURE 5 ---------------------------- */
  { id:'encoding', answer:'Encoding', aliases:['encoding stage','encode'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Craik and Lockhart\'s 1972 levels-of-processing framework argued that how well it works depends on depth: judging a word\'s meaning beats judging its typeface.',
      'In the lecture\'s scheme it has two parts: acquisition, the sensory registration of the input, and consolidation, its strengthening over time.',
      'Imaging showed that the hippocampus and medial temporal lobe are engaged during this stage as well as at retrieval, and activity here predicts what will later be remembered.',
      'Retrieval gets information back out of memory; this is the first stage, getting it in.',
      'The first stage of memory: taking in and initially processing new information so that it can be stored.'],
    learn:'The first of the three stages of learning and memory (encoding, storage, retrieval). In the lecture\'s scheme it includes acquisition (sensory registration of the input) and consolidation (strengthening over time). Deeper, meaning-based processing produces better memory (levels of processing), and the subsequent memory paradigm studies encoding by sorting brain activity recorded at study according to later memory. The hippocampus and medial temporal lobe are engaged during encoding as well as retrieval.' },

  { id:'storage', answer:'Storage', aliases:['storage stage','retention'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Ebbinghaus\'s 1885 "savings" measure revealed it even when recall failed: relearning a forgotten list of nonsense syllables took fewer repetitions than learning it the first time.',
      'The lecture lists consolidation under this stage as well as under encoding, because traces keep being strengthened and reorganized long after learning.',
      'Plato pictured it as an impression pressed into a block of wax in the soul, lasting as long as the image lasts: the lecture\'s "classical view" of memory.',
      'Encoding gets information in and retrieval gets it out; this is the stage in between.',
      'The second stage of memory: the maintenance of acquired information over time.'],
    learn:'The middle stage of learning and memory: maintaining encoded information over time, between encoding and retrieval. Consolidation (the strengthening and reorganization of memory traces) continues during storage. Information can remain stored even when it cannot be recalled, as Ebbinghaus\'s savings method and cued-recall studies show.' },

  { id:'retrieval', answer:'Retrieval', aliases:['retrieval stage','retrieve','retrieving'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Tulving and Pearlstone (1966) showed that category cues brought back words that free recall had missed, separating what is available in memory from what is accessible.',
      'For recognition it can take two forms: re-experiencing the original event with its details, or a bare feeling that the item is old.',
      'Scanning people during this stage, while they judged words as old or new, showed hippocampal activity only for items they truly recollected, not for those that merely felt familiar.',
      'Encoding gets information into memory; this is the final stage, getting it back out.',
      'The third stage of memory: accessing stored information when it is needed.'],
    learn:'The final stage of learning and memory: accessing stored information. Recognition can be based on recollection (retrieving the episode with its details) or familiarity (a feeling of pastness without detail). Information can be stored but inaccessible, as when a cue brings back what free recall missed. The hippocampus and medial temporal lobe are involved in retrieval as well as encoding, the hippocampus specifically for recollection.' },

  { id:'consolidation', answer:'Consolidation', aliases:['systems consolidation','synaptic consolidation','consolidate'], cat:'memory', unit:'L5', source:'Lecture 5 (stages of learning and memory)',
    clues:[
      'Müller and Pilzecker coined the term in 1900, after finding that learning a second list soon after the first impaired memory for the first, as if the earlier trace had not yet set.',
      'It works at two scales: within hours at individual synapses, which requires new protein synthesis, and over weeks to years across brain regions.',
      'Temporally graded retrograde amnesia, in which older memories survive while recent ones are lost, was the lecture\'s main evidence that memories keep changing after they are first learned.',
      'Acquisition first registers the information; this is the slower process that strengthens and stabilizes the trace afterward.',
      'The strengthening and stabilizing of a memory over time after it is first acquired, listed in the lecture under both encoding and storage.'],
    learn:'The process by which a newly acquired memory is strengthened and stabilized over time. Synaptic consolidation takes hours and depends on protein synthesis; systems consolidation takes weeks to years and involves reorganization between the hippocampus and neocortex. Temporally graded retrograde amnesia is evidence for it. How systems consolidation works is debated: the standard consolidation theory says memories eventually become independent of the hippocampus, while the transformation hypothesis says detailed episodic memories always need it.' },

  { id:'sensory_memory', answer:'Sensory memory', aliases:['sensory store','sensory register','sensory buffer','sensory memories'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Sperling\'s 1960 partial-report experiments showed that observers briefly hold most of a 12-letter display, but that the trace fades within about a second, faster than they can report it.',
      'It has a large capacity but lasts only milliseconds to a few seconds, and each modality has its own; Neisser (1967) called the visual one iconic and the auditory one echoic.',
      'Its auditory form explains the "…sure I heard you…you said…" moment: you can replay the last second or two of speech you were not really listening to.',
      'Short-term memory holds information for seconds to minutes; this is the even briefer, modality-specific trace that comes before it.',
      'The briefest form of memory, lasting milliseconds to seconds: a high-capacity record of what just stimulated the receptors, iconic for vision and echoic for hearing.'],
    learn:'The briefest memory store, lasting from milliseconds to a few seconds: a high-capacity, modality-specific record of sensory input. Its visual form is called iconic memory and its auditory form echoic memory (Neisser, 1967). Sperling\'s partial-report experiments (1960) showed that much more is briefly available than can be reported before the trace fades. Contrast with short-term and working memory.' },

  { id:'short_term_memory', answer:'Short-term memory', aliases:['STM','primary memory','immediate memory','short-term store'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Peterson and Peterson (1959) found that when rehearsal was blocked by counting backward by threes, recall of three consonants fell to about 10% within 18 seconds.',
      'Miller\'s 1956 paper put its capacity at "seven, plus or minus two" items, and grouping items into chunks lets each slot carry more information.',
      'The lecture\'s example is a phone number (867-5309) kept in mind by repeating it, an ability that amnesic patients like H.M. and Clive Wearing still have.',
      'Working memory adds active manipulation of what is held; this is the simple holding of information for seconds to minutes.',
      'The limited-capacity store that holds information for seconds to a minute or so, such as a phone number you repeat until you dial it.'],
    learn:'A limited-capacity store that holds a small amount of information for seconds to minutes, usually kept alive by rehearsal (William James\'s "primary memory"). Its capacity is classically about seven items (Miller, 1956), and without rehearsal its contents fade within seconds (Peterson and Peterson, 1959). It is intact in medial temporal lobe amnesia, which instead impairs the formation of lasting new memories. Contrast with sensory memory (briefer) and working memory (active manipulation).' },

  { id:'working_memory', answer:'Working memory', aliases:['WM'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Baddeley and Hitch\'s 1974 model split it into a central executive and two slave systems, a phonological loop and a visuospatial sketchpad; an episodic buffer was added in 2000.',
      'Its contents last only as long as they are actively maintained, its capacity is a handful of items, and it depends heavily on prefrontal and parietal cortex.',
      'The lecture defined it by one word, manipulation: holding information in mind while doing something with it, for seconds to minutes.',
      'Short-term memory passively holds a phone number; this holds it while you operate on it, such as adding the digits or reversing their order.',
      'The short-duration system for holding and manipulating information in mind to guide ongoing thought, as in mental arithmetic.'],
    learn:'A limited-capacity system for temporarily holding and manipulating information in the service of ongoing tasks (mental arithmetic, following directions, comparing options). In Baddeley and Hitch\'s (1974) model it includes a central executive that controls attention, a phonological loop, a visuospatial sketchpad and (since 2000) an episodic buffer. It depends heavily on prefrontal and parietal cortex. Contrast with short-term memory, which emphasizes storage rather than manipulation.' },

  { id:'episodic_memory', answer:'Episodic memory', aliases:['episodic','event memory','episodic memories'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Endel Tulving drew the distinction that defines it in 1972, and later described it as "mental time travel," accompanied by a self-knowing (autonoetic) awareness.',
      'Each memory is bound to its context, the what, where and when of a single occasion, which makes it the kind most vulnerable to hippocampal damage.',
      'Sue Corkin reported that H.M. could tell you about his schools and his love of roller skating, but could not give a single detailed memory of one particular occasion, with one exception.',
      'Semantic memory is knowing that Paris is the capital of France; this is remembering your own trip there.',
      'Long-term memory for personal experiences tied to a specific time and place, such as the details of your 8th birthday party.'],
    learn:'Long-term declarative memory for personally experienced events, bound to their context (what happened, where and when). Tulving (1972) distinguished it from semantic memory. It is especially dependent on the hippocampus: H.M. retained general knowledge from before his surgery but could not recall specific past episodes in detail, which the transformation hypothesis takes as evidence that detailed episodic memories always require the hippocampus.' },

  { id:'semantic_memory', answer:'Semantic memory', aliases:['semantic knowledge','fact memory','factual memory'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Collins and Quillian\'s 1969 model stored it as a hierarchy, predicting correctly that people verify "a canary can sing" faster than "a canary has skin."',
      'A neurodegenerative syndrome centered on the anterior temporal lobes erodes it progressively, so patients lose the meanings of words and objects while memory for recent events is relatively spared.',
      'H.M. kept plenty of it from before his surgery: he could tell you about the 1929 stock market crash and many public events.',
      'Episodic memory is remembering your trip to Paris; this is simply knowing that Paris is the capital of France.',
      'Long-term memory for facts and general knowledge about the world, independent of when and where you learned it, such as the capitals of countries.'],
    learn:'Long-term declarative memory for facts, concepts and general knowledge, not tied to the occasion on which it was learned (Tulving, 1972). Examples: word meanings, the capitals of countries. H.M. retained much semantic knowledge acquired before his surgery. On the transformation hypothesis, episodic memories become more semantic-like (gist without context) over time as the neocortex develops schematic versions of them.' },

  { id:'procedural_memory', answer:'Procedural memory', aliases:['procedural','procedural learning','skill learning','motor skill learning','skill memory','habit learning','habit memory','procedural memories'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Knowlton, Mangels and Squire (1996) found that patients with Parkinson\'s disease failed to pick up a probabilistic "weather prediction" habit that amnesic patients learned normally, tying it to the striatum.',
      'It builds up gradually with practice and shows itself in faster, smoother performance of a motor or perceptual routine, rather than in anything you can consciously recall.',
      'Clive Wearing can still play the piano and conduct a choir, and H.M. improved at tracing a star in a mirror over three days while denying he had ever done it.',
      'Episodic and semantic memories can be put into words; this kind, knowing how rather than knowing that, mostly cannot.',
      'Long-term memory for how to do things, such as riding a bike or snowboarding, built up by practice and spared in amnesia.'],
    learn:'Long-term nondeclarative memory for skills and habits ("knowing how"), such as riding a bike, playing an instrument or typing. It is acquired gradually through practice, expressed through performance rather than conscious recollection, and depends on the striatum (basal ganglia), cerebellum and motor cortex rather than the medial temporal lobe. It is preserved in amnesia: H.M. improved at mirror tracing across days, and Clive Wearing can still play the piano and conduct.' },

  { id:'conditioning', answer:'Conditioning', aliases:['classical conditioning','Pavlovian conditioning','fear conditioning','Pavlovian','conditioned response','eyeblink conditioning','associative conditioning'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Bechara and colleagues (1995) found a double dissociation in it: a patient with amygdala damage knew which slide predicted a loud horn yet showed no skin-conductance response to it, while a patient with hippocampal damage showed the reverse.',
      'Its eyeblink version, in which a tone comes to predict a puff of air to the eye, depends on the cerebellum (McCormick and Thompson, 1984).',
      'The lecture\'s example: developing a fear of dogs after being bitten by one.',
      'Procedural memory is a learned how-to; this is a learned association, in which one stimulus comes to predict another and trigger a response.',
      'A long-duration form of nondeclarative memory in which a neutral stimulus, after pairing with a meaningful one, comes to evoke a response on its own, as with Pavlov\'s dogs.'],
    learn:'Learning an association between stimuli, as in classical (Pavlovian) conditioning: a neutral stimulus paired with a biologically significant one comes to evoke a conditioned response. A form of nondeclarative memory that can be preserved in amnesia. Emotional (fear) conditioning depends on the amygdala, and conditioning of skeletal responses such as the eyeblink depends on the cerebellum. The lecture\'s example: fear of dogs after being bitten.' },

  { id:'priming', answer:'Priming', aliases:['repetition priming','priming effect','primed'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Schacter and Buckner (1998) linked it to "repetition suppression": reduced fMRI activity for a repeated item in the very cortical regions that process it, as if processing had become more efficient.',
      'It can follow a single exposure, outlasts short-term memory, and happens with no intent to remember and often no awareness of the earlier encounter.',
      'In the lecture, amnesic patients showed both of its forms, perceptual and conceptual, normally, despite failing tests of recall.',
      'Recognition is consciously judging that you have seen an item before; this is an unconscious boost in processing an item because you have.',
      'An intermediate-duration form of nondeclarative memory: easier processing of a stimulus because of a recent encounter with it or something related, even without awareness.'],
    learn:'A change in the processing of a stimulus caused by prior exposure to the same or a related stimulus, usually without awareness of the earlier encounter. Perceptual priming depends on the form of the stimulus; conceptual priming depends on its meaning. It is a form of nondeclarative memory preserved in amnesia (e.g. normal word-stem completion despite impaired recall), and it is associated with reduced activity (repetition suppression) in the cortical regions that process the item.' },

  { id:'perceptual_priming', answer:'Perceptual priming', aliases:['visual priming','form-based priming','perceptual repetition priming'], cat:'memory', unit:'L5', source:'Lecture 5 (forms of memory)',
    clues:[
      'Gabrieli and colleagues (1995) described patient M.S., whose right occipital lesion abolished it for visually presented words while his recognition memory stayed normal, the mirror image of amnesia.',
      'It is sensitive to surface form: changing modality (hearing a word at study, seeing it at test) or typeface reduces it, but thinking hard about the item\'s meaning does little to increase it.',
      'The lecture\'s example: you recognize an object more easily because you saw that object, or a similar one, recently; word-stem completion is a classic test of it.',
      'Conceptual priming depends on meaning; this kind depends on what a stimulus looks or sounds like.',
      'Priming based on the form of a stimulus: easier identification of an item because you recently saw or heard the same or a similar one.'],
    learn:'Priming that depends on the physical (sensory) form of a stimulus: having recently seen or heard an item makes it easier to identify again, even without remembering the earlier encounter. It is largely modality-specific, is tested with tasks such as word-stem completion and perceptual identification, is preserved in amnesia, and depends on sensory cortex rather than the medial temporal lobe. Contrast with conceptual priming.' },

  { id:'conceptual_priming', answer:'Conceptual priming', aliases:['semantic priming','meaning-based priming','conceptual repetition priming'], cat:'memory', unit:'L5', source:'Lecture 5 (forms of memory)',
    clues:[
      'It is usually measured with tasks such as generating examples of a category or answering general-knowledge questions, and unlike its perceptual cousin it grows when studied items are processed for meaning.',
      'It transfers across modalities and formats: hearing a word can speed a later decision about a picture of the same thing.',
      'The lecture\'s example: an object is recognized more easily because it was mentioned earlier, as when hearing "dog" or "animal" helps you identify a dog.',
      'Perceptual priming depends on what a stimulus looks or sounds like; this kind depends on what it means.',
      'Priming based on meaning: easier processing of an item because something related in meaning was encountered recently, regardless of physical form.'],
    learn:'Priming based on meaning rather than physical form: a prior encounter with a word, picture or idea makes related meaning-based processing easier (e.g. hearing "dog" speeds recognition of a dog picture or of the concept "animal"). It transfers across modalities, benefits from meaning-based study, and is preserved in amnesia. Contrast with perceptual priming.' },

  { id:'declarative_memory', answer:'Declarative memory', aliases:['explicit memory','declarative','explicit','declarative knowledge'], cat:'memory', unit:'L5', source:'Lecture 5 (can amnesic patients learn?)',
    clues:[
      'Cohen and Squire (1980) borrowed the philosopher Gilbert Ryle\'s distinction between "knowing that" and "knowing how" to name it, after amnesic patients learned to read mirror-reversed words they could not remember having seen.',
      'Its contents can be consciously brought to mind and stated, and it comes in two forms, memory for events and memory for facts.',
      'Medial temporal lobe amnesics like H.M. fail to acquire new knowledge of this kind, even though their procedural learning and priming are preserved.',
      'Implicit forms of memory are expressed through performance without awareness; this kind can be consciously recalled and put into words.',
      'Long-term memory that can be consciously recalled and verbally reported, comprising episodic and semantic memory and depending on the medial temporal lobe.'],
    learn:'Long-term memory that is accessible to conscious recollection and can be "declared": episodic memory (events) and semantic memory (facts). Also called explicit memory. It depends on the medial temporal lobe (hippocampus and surrounding cortex) and the diencephalon, and it is what is lost in amnesia. Contrast with nondeclarative memory.' },

  { id:'nondeclarative_memory', answer:'Nondeclarative memory', aliases:['non-declarative memory','implicit memory','nondeclarative','non-declarative','implicit','implicit learning','nondeclarative learning','non-declarative learning'], cat:'memory', unit:'L5', source:'Lecture 5 (can amnesic patients learn?)',
    clues:[
      'Kandel\'s studies of habituation and sensitization of the gill-withdrawal reflex in the sea slug Aplysia (Nobel Prize, 2000) explored its simplest, nonassociative form.',
      'It is an umbrella for systems with different neural bases: the striatum for habits, sensory cortex for priming, the amygdala and cerebellum for conditioning, and reflex pathways for nonassociative learning.',
      'The lecture\'s answer to "Can amnesic patients learn?" was yes, this kind: procedural learning, perceptual and conceptual priming, and conceptual learning.',
      'Explicit memory can be consciously recalled and stated; this kind is expressed through changes in performance without awareness of what was learned.',
      'Long-term memory expressed through performance rather than conscious recollection, including skills, priming and conditioning, and largely spared in amnesia.'],
    learn:'Memory that is expressed through behavior without conscious access to its content (also called implicit memory). It includes procedural memory (skills and habits; striatum), priming (sensory and association cortex), classical conditioning (amygdala, cerebellum) and nonassociative learning such as habituation (reflex pathways). These forms are preserved in medial temporal lobe amnesia, the main evidence that they are separate from declarative memory.' },

  { id:'anterograde_amnesia', answer:'Anterograde amnesia', aliases:['anterograde','anterograde memory loss'], cat:'lesion', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Claparède (1911) pricked a patient with this condition using a pin hidden in his hand; minutes later she had forgotten it, yet pulled her hand back when he reached for it again, unable to say why.',
      'Patients can hold a conversation and keep a number in mind by rehearsing it, but the information is gone soon after their attention moves on.',
      'After his 1953 surgery H.M. had it permanently, and in the lecture\'s prose-recall data such patients forgot a story within minutes despite intact short-term memory.',
      'Retrograde amnesia erases memories from before the brain damage; this blocks forming new ones after it.',
      'The inability to form new long-term memories after the brain injury or illness that caused the amnesia.'],
    learn:'Amnesia for events after the onset of the brain damage (the "insult"): the inability to form new lasting declarative memories, while short-term memory, intelligence and previously learned skills can be intact. Caused by bilateral damage to the medial temporal lobe or diencephalon (e.g. H.M.\'s surgery, herpes simplex encephalitis, Korsakoff\'s syndrome, anoxia). Nondeclarative learning such as procedural learning and priming is preserved. Contrast with retrograde amnesia.' },

  { id:'retrograde_amnesia', answer:'Retrograde amnesia', aliases:['retrograde','temporally graded amnesia','temporally graded retrograde amnesia','retrograde memory loss'], cat:'lesion', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Ribot\'s 1881 "law of regression" described its usual pattern: the newest memories go first and the oldest are the most resistant.',
      'A concussion can produce a brief version of it, wiping out the minutes before the blow, while a course of electroconvulsive therapy can reach back months or more.',
      'In the lecture\'s data it was temporally graded: older memories were well preserved and more recent ones less so, the key evidence for consolidation.',
      'Anterograde amnesia blocks forming new memories after the damage; this erases memories formed before it.',
      'The loss of memories acquired before the brain injury or illness that caused the amnesia.'],
    learn:'Amnesia for information acquired before the onset of brain damage. It is often temporally graded (Ribot\'s law): remote memories are better preserved than recent ones, which suggests that memories change, or consolidate, after initial learning. Its extent ranges from minutes (concussion) to years or decades. Contrast with anterograde amnesia; most amnesic patients, including H.M. and Clive Wearing, have some of both.' },

  { id:'korsakoff', answer:'Korsakoff\'s syndrome', aliases:['Korsakoff syndrome','Korsakoff','Korsakoffs','Korsakoff amnesia','Korsakoff\'s amnesia','Korsakoff\'s disease','Korsakov syndrome','Korsakov\'s syndrome','Korsakov'], cat:'lesion', unit:'L5', source:'Lecture 5 (causes of amnesic syndrome)',
    clues:[
      'The Russian psychiatrist who described it in 1887 later named it a "polyneuritic psychosis," because it came with damage to the peripheral nerves.',
      'Besides amnesia, its hallmark is confabulation: confidently reporting false memories with no intent to deceive.',
      'The lecture listed it as a cause of amnesia from thiamine (vitamin B1) deficiency, which damages the thalamus and mammillary bodies.',
      'H.M.\'s amnesia came from removal of medial temporal lobe tissue; this amnesia comes from damage to diencephalic structures, usually after years of heavy drinking.',
      'An amnesic syndrome caused by thiamine deficiency, most often in chronic alcoholism, with profound anterograde amnesia and confabulation.'],
    learn:'A chronic amnesic syndrome caused by thiamine (vitamin B1) deficiency, most often with chronic alcohol use, damaging the mammillary bodies and medial thalamus. Features include severe anterograde amnesia, some retrograde amnesia, and confabulation. Like other amnesic patients, people with Korsakoff\'s syndrome show preserved nondeclarative learning, such as implicit sequence learning (Nissen et al., 1989). Described by Sergei Korsakoff in 1887.' },

  { id:'hippocampus', answer:'Hippocampus', aliases:['hippocampi','hippocampal formation','hippocampal','hippocampus proper','HC'], cat:'anatomy', unit:'L5', source:'Lecture 5 study guide', lab:'MRI_Explorer.html',
    clues:[
      'Aranzi named it in 1587, comparing its curled shape to a seahorse (and, less memorably, to a white silkworm).',
      'Patient R.B. (Zola-Morgan, Squire and Amaral, 1986) became amnesic after an ischemic episode, and his autopsy found damage confined to its CA1 field, showing that a lesion of this structure alone is enough.',
      'Largely removed on both sides in H.M., it is needed for recollection but not familiarity, and its place cells fire when a rat is in one particular location.',
      'The perirhinal cortex next to it supports familiarity; this structure supports recollection of the episode itself.',
      'The curved structure in the medial part of the temporal lobe that is essential for forming new episodic memories.'],
    learn:'A curved, seahorse-shaped structure in the medial temporal lobe, along the floor of the lateral ventricle\'s temporal horn. It is essential for forming new declarative (especially episodic) memories, supports recollection rather than familiarity, contains place cells, and is reciprocally connected with widespread neocortex, mainly via the entorhinal cortex. Bilateral removal of much of it (with surrounding cortex and amygdala) caused H.M.\'s amnesia.' },

  { id:'mtl', answer:'Medial temporal lobe', aliases:['MTL','medial temporal lobes','medial temporal lobe memory system','MTL memory system','medial temporal cortex','medial temporal'], cat:'anatomy', unit:'L5', source:'Lecture 5 study guide', lab:'MRI_Explorer.html',
    clues:[
      'Mishkin (1978) showed that in monkeys, removing the hippocampus and amygdala together produced a far worse recognition deficit than removing either alone; later work traced much of the effect to the adjacent cortex.',
      'It includes the hippocampus plus the entorhinal, perirhinal and parahippocampal cortices, and it is reciprocally connected with widespread neocortex.',
      'Imaging in the lecture showed it is involved in both encoding and retrieval, with different subregions supporting recollection and familiarity.',
      'The diencephalon (thalamus and mammillary bodies) is the other region whose damage causes amnesia; this is the region removed in H.M.',
      'The inner part of the lobe beneath the lateral fissure, containing the hippocampus and surrounding cortex: the brain\'s system for declarative memory.'],
    learn:'The medial (inner) portion of the temporal lobe, comprising the hippocampus and the adjacent entorhinal, perirhinal and parahippocampal cortices (with the amygdala nearby). Together these form the medial temporal lobe memory system for declarative memory, involved in both encoding and retrieval; the hippocampus supports recollection while the perirhinal cortex supports familiarity. Bilateral damage causes amnesia, as in H.M.' },

  { id:'entorhinal', answer:'Entorhinal cortex', aliases:['entorhinal','EC','MEC','medial entorhinal cortex','entorhinal area','Brodmann area 28','BA 28'], cat:'anatomy', unit:'L5', source:'Lecture 5 (place and grid cells)', lab:'Cortex_Explorer.html',
    clues:[
      'Braak and Braak (1991) found that the neurofibrillary tangles of Alzheimer\'s disease appear in and around it first, before spreading to the hippocampus and neocortex.',
      'It is the main gateway between the hippocampus and neocortex: its perforant path delivers most cortical input to the hippocampus, and hippocampal output returns through it.',
      'Grid cells, which fire at the vertices of a repeating triangular lattice as an animal moves, were discovered in it by the Moser lab, along with border cells.',
      'The hippocampus contains place cells; this neighboring cortex contains grid cells and border cells.',
      'The cortex of the medial temporal lobe that relays information between the neocortex and the hippocampus, and where grid cells are found.'],
    learn:'Cortex of the anterior parahippocampal gyrus (Brodmann area 28) that serves as the main interface between the hippocampus and the neocortex: most cortical input reaches the hippocampus through it (the perforant path), and hippocampal output returns through it. Its medial part contains grid cells and border cells (Moser lab). It is among the first regions affected by Alzheimer\'s disease.' },

  { id:'perirhinal', answer:'Perirhinal cortex', aliases:['perirhinal','PRC','perirhinal area','rhinal cortex'], cat:'anatomy', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Bowles and colleagues (2007) studied a patient whose surgery removed this region but spared the hippocampus: recollection was intact while the sense of familiarity was impaired.',
      'It lies at the front of the parahippocampal gyrus, in Brodmann areas 35 and 36, and is important for recognizing objects.',
      'In the lecture\'s fMRI studies its activity tracked recognition confidence (familiarity), while hippocampal activity tracked recollection.',
      'The hippocampus beside it supports recollection with details; this cortex supports a bare sense that an item is old.',
      'The medial temporal lobe cortex surrounding the hippocampus that is associated with familiarity-based recognition memory.'],
    learn:'Cortex of the anterior parahippocampal gyrus along the rhinal sulcus (Brodmann areas 35 and 36). It processes complex object information and supports familiarity-based recognition: in the lecture\'s fMRI studies its activity tracked recognition confidence, while the hippocampus was engaged specifically for recollection. Damage that includes it but spares the hippocampus can impair familiarity while sparing recollection.' },

  { id:'parahippocampal', answer:'Parahippocampal cortex', aliases:['parahippocampal','PHC','parahippocampal gyrus','posterior parahippocampal cortex','parahippocampal area'], cat:'anatomy', unit:'L5', source:'Lecture 5 (encoding and the hippocampus)', lab:'Cortex_Explorer.html',
    clues:[
      'Epstein and Kanwisher (1998) found a patch of it that responds strongly to scenes and places but hardly to faces or objects, and named the patch after it.',
      'It occupies the back part of the gyrus running beneath the hippocampus, and it carries spatial and contextual information toward the hippocampus by way of the entorhinal cortex.',
      'In the lecture\'s subsequent-memory study, activity in its posterior part during encoding, along with hippocampal activity, predicted later recollection of a word\'s color.',
      'The perirhinal cortex in front of it is tied to object familiarity; this region behind it is tied to scenes and spatial context.',
      'The medial temporal lobe cortex beside and behind the hippocampus that processes scenes and spatial context and feeds them into the hippocampus.'],
    learn:'Cortex of the posterior parahippocampal gyrus, on the ventral surface of the medial temporal lobe. It processes spatial layout and context (it contains the scene-selective "parahippocampal place area") and projects to the hippocampus via the entorhinal cortex. In the lecture\'s subsequent-memory study (Ranganath et al.), posterior parahippocampal activity at encoding, together with hippocampal activity, predicted later recollection (correct source judgments). A mark from one of H.M.\'s surgical clips was found on his right parahippocampal gyrus.' },

  { id:'hm', answer:'Patient H.M.', aliases:['HM','H.M.','patient HM','Henry Molaison','Molaison','Henry Gustav Molaison','Henry M'], cat:'history', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'After his death in 2008, his brain was frozen and cut into about 2,400 thin sections in a 53-hour session that was streamed live online.',
      'Brenda Milner found that over three days he got steadily better at tracing a star seen only in a mirror, while insisting each time that he had never done it before.',
      'He had above-average intelligence (IQ 112) and enjoyed crossword puzzles, yet surgery at age 27 left him with profound, permanent anterograde amnesia.',
      'Clive Wearing\'s amnesia came from a viral infection; this patient\'s came from an operation to treat epilepsy.',
      'The most famous patient in memory research, whose bilateral medial temporal lobe removal in 1953 left him unable to form new long-term memories (Scoville and Milner, 1957).'],
    learn:'Henry Molaison (1926–2008), known in the literature as H.M. To treat intractable epilepsy, surgeon William Scoville removed the front half of his hippocampus, most of his amygdala and the surrounding medial temporal cortex on both sides in 1953. He was left with profound anterograde amnesia; his knowledge of facts from before the surgery survived, but he could recall few detailed personal episodes. His intelligence and short-term memory were intact, and he could still learn new skills (e.g. mirror tracing) and show priming. Studied for decades by Brenda Milner and Suzanne Corkin, his case established that the medial temporal lobe is essential for forming new declarative memories and that memory is separable from other cognitive abilities.' },

  { id:'milner', answer:'Brenda Milner', aliases:['Milner','Dr. Milner','Professor Milner'], cat:'history', unit:'L5', source:'Lecture 5 (anatomy of memory)',
    clues:[
      'Born in Manchester in 1918, she did her PhD at McGill under Donald Hebb and spent her career at Penfield\'s Montreal Neurological Institute.',
      'Her studies of epilepsy patients after one-sided temporal-lobe surgery showed that left removals impaired verbal memory while right removals impaired memory for faces, designs and mazes.',
      'She coauthored the classic 1957 paper with surgeon William Scoville analyzing a young man\'s memory loss after bilateral medial temporal lobe removal.',
      'Suzanne Corkin studied H.M.\'s life and memory in later decades; this neuropsychologist tested him first, and showed in 1962 that he could learn mirror tracing.',
      'The neuropsychologist whose testing of patient H.M. established the role of the medial temporal lobe in memory.'],
    learn:'British-Canadian neuropsychologist (born 1918) at the Montreal Neurological Institute and a founder of neuropsychology. With William Scoville she described H.M.\'s amnesia (1957), showed that he could still learn a motor skill (mirror tracing) without remembering the practice (1962), and showed that left and right temporal-lobe lesions produce verbal and nonverbal memory deficits, respectively.' },

  { id:'clive_wearing', answer:'Clive Wearing', aliases:['Wearing','Clive','patient Clive Wearing'], cat:'history', unit:'L5', source:'Lecture 5 (amnesia)',
    clues:[
      'His wife Deborah wrote about their life together in the 2005 memoir Forever Today, and a documentary called him "the man with the seven-second memory."',
      'Before his illness he was a conductor who worked for BBC Radio 3 and an authority on the Renaissance composer Orlande de Lassus.',
      'His diary is filled with entries like "Now I am really, completely awake," each crossed out as he forgets writing the last; his memory lasts roughly 7 to 30 seconds.',
      'H.M.\'s amnesia was caused by surgery; this musician\'s was caused by herpes simplex encephalitis in 1985.',
      'The British musician with profound anterograde and retrograde amnesia after a viral brain infection, who can still play the piano and conduct a choir.'],
    learn:'British musician (born 1938) who in 1985 developed herpes simplex encephalitis, which destroyed much of his hippocampi and surrounding tissue. He has profound anterograde amnesia (new information lasts seconds) and extensive retrograde amnesia, yet intact short-term memory and preserved procedural memory: he can still sight-read, play the piano and conduct. He greets his wife joyfully each time as if after a long absence. A vivid example of the dissociation between declarative and procedural memory.' },

  { id:'standard_consolidation', answer:'Standard consolidation theory', aliases:['standard consolidation model','standard model of consolidation','standard consolidation','standard model','standard theory','consolidation theory','consolidation model','standard consolidation hypothesis'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Kim and Fanselow (1992) supported it in rats: hippocampal lesions made one day after fear conditioning erased the memory of the context, but lesions made 28 days after left it intact.',
      'Alvarez and Squire (1994) modeled it as the hippocampus temporarily binding the scattered cortical pieces of a memory until direct cortical connections are strong enough to hold it alone.',
      'It predicts temporally graded amnesia: patients with hippocampal damage should keep their remote memories, even detailed episodic ones, but lose recent ones.',
      'The transformation hypothesis says detailed episodic memories always depend on the hippocampus; this view says every memory eventually becomes independent of it.',
      'The view (Squire et al., 1984) that the hippocampus is needed for a memory only temporarily, until over years the memory comes to reside entirely in the neocortex.'],
    learn:'The view (Squire and colleagues) that the hippocampus binds together the neocortical components of a new memory during learning, and that over time (years, in humans) connections among the cortical components strengthen until the memory no longer depends on the hippocampus. It predicts temporally graded retrograde amnesia with preserved, fully detailed remote memories after hippocampal damage. It is challenged by findings that patients like H.M. lack detailed remote episodic memories and by very long or absent gradients (Nadel and Moscovitch, 1997).' },

  { id:'transformation_hypothesis', answer:'Transformation hypothesis', aliases:['transformation theory','transformation model','transformation account','trace transformation theory','trace transformation','transformation'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'It grew out of Nadel and Moscovitch\'s 1997 multiple trace theory, which argued that a consolidation process as long as a human life span made little adaptive sense.',
      'On this view the neocortex gradually builds a schematic, gist-like version of a memory, while the detailed, context-rich original stays in the hippocampus for as long as it exists.',
      'Proposed by Winocur and colleagues (2010), it predicts that hippocampal patients can retrieve the gist of remote events but not their contextual details, which is what patients like H.M. show.',
      'The standard consolidation theory says memories leave the hippocampus and become independent of it; this view says episodic memories never do, they only give rise to semantic-like copies.',
      'The alternative to standard consolidation in which episodic memories always depend on the hippocampus, while over time the neocortex develops a less detailed, semantic-like version of them.'],
    learn:'An alternative to the standard consolidation theory (Winocur, Moscovitch and Bontempi, 2010). Memories are not transferred from the hippocampus to the neocortex. Instead, the initial episodic, context-bound memory always depends on the hippocampus, and over time it supports the development in neocortex of a schematic version that keeps the gist but few contextual details: episodic memories give rise to semantic-like memories. It explains why patients like H.M. recall facts and gist from their past but not specific, detailed episodes.' },

  { id:'sequence_learning', answer:'Implicit sequence learning', aliases:['sequence learning','serial reaction time task','serial reaction time','SRT task','SRTT','SRT','implicit sequence','sequence task'], cat:'memory', unit:'L5', source:'Lecture 5 (procedural learning in amnesia)',
    clues:[
      'Nissen and Bullemer introduced its standard task in 1987, and found that adding a distracting tone-counting task largely wiped out the learning.',
      'Participants press one of four keys to match where an asterisk appears; unknown to them, the positions follow a repeating order, and reaction times drop until a random block slows them back down.',
      'In the lecture\'s data, Korsakoff\'s amnesics sped up on the repeating 10-item pattern as much as controls did, yet did not remember having done the task at all.',
      'Stem completion shows preserved priming in amnesia; this shows preserved procedural learning, measured by reaction time.',
      'Procedural learning in which reaction times get faster for a repeating pattern of target locations, even when people do not notice the repeat.'],
    learn:'Learning a repeating sequence without awareness, measured with the serial reaction time task (Nissen and Bullemer, 1987): participants respond to a target appearing at one of four locations; when the locations follow a hidden repeating sequence, responses speed up, and they slow again when a random block is introduced. Amnesic patients (e.g. Korsakoff\'s; Nissen et al., 1989) show normal learning and retain it, despite not remembering the task, showing that procedural learning does not depend on the brain systems damaged in amnesia.' },

  { id:'stem_completion', answer:'Stem completion', aliases:['word stem completion','stem completion task','word stem completion task','stem completion test','word completion'], cat:'memory', unit:'L5', source:'Lecture 5 (memory without awareness)',
    clues:[
      'Graf, Squire and Mandler (1984) showed that instructions are everything: amnesic patients did normally when asked for the first word that came to mind, but poorly when told to use the cue to recall studied words.',
      'Its cues are the first few letters of a word, such as MOT___, which could be finished many ways; the measure is how often people finish them with recently studied words.',
      'In the lecture\'s three-test comparison, amnesic patients were impaired at free recall and category-cued recall but showed no deficit on this test of perceptual priming.',
      'Free recall asks people to report the studied words they consciously remember; this test asks them to finish the first letters of words with whatever comes to mind.',
      'The priming test in which people see the first few letters of a word and fill in the first word that comes to mind; amnesic patients do it normally.'],
    learn:'An implicit memory test: participants see word beginnings (e.g. MOT___) and fill in the first word that comes to mind. Priming is shown when they produce recently studied words more often than unstudied ones. Amnesic patients show normal priming on this test despite impaired free recall and cued recall (Warrington and Weiskrantz, 1970; Graf, Squire and Mandler, 1984), evidence that perceptual priming does not depend on the medial temporal lobe.' },

  { id:'recollection', answer:'Recollection', aliases:['recollect','recollecting','recollective memory','recollection memory'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'In Yonelinas\'s dual-process signal-detection model it is a threshold process that either succeeds or fails, which is why it makes recognition ROC curves asymmetric.',
      'In recognition memory, it feels like mentally traveling back to the moment of the encounter, and it comes bundled with details: who, where, when, what else was happening.',
      'In the lecture\'s fMRI studies the hippocampus was active only for items retrieved this way, and hippocampal and posterior parahippocampal activity at encoding predicted later correct source (color) judgments.',
      'Familiarity is the bare feeling that something is old, marked by "I know..."; this is the detailed re-experiencing marked by "I remember..."',
      'The form of recognition memory in which you retrieve specific contextual details of the original episode, supported by the hippocampus.'],
    learn:'One of the two processes in dual-process theories of recognition memory: retrieving qualitative details of the study episode (where, when, with whom, what else happened), experienced as mentally traveling back ("I remember..."). In the lecture\'s fMRI studies it engaged the hippocampus at retrieval, and hippocampal and posterior parahippocampal activity at encoding predicted it later. Contrast with familiarity, supported by perirhinal cortex.' },

  { id:'familiarity', answer:'Familiarity', aliases:['familiarity-based recognition','sense of familiarity','familiar','knowing','know response'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Mandler\'s 1980 example was the "butcher on the bus": you are sure you know the man, but cannot say from where until you picture him behind the meat counter.',
      'It varies continuously in strength, which is why it is measured with confidence ratings, and it is faster than its partner process.',
      'In the lecture\'s fMRI studies, perirhinal activity at encoding and anterior parahippocampal activity at retrieval scaled with recognition confidence, while the hippocampus did not.',
      'Recollection brings back the details of the episode ("I remember..."); this is the bare feeling that something is old ("I know...").',
      'The form of recognition memory in which an item simply feels old, a sense of pastness without any retrieved detail, associated with perirhinal cortex.'],
    learn:'The second process in dual-process theories of recognition: a sense that an item has been encountered before, without retrieval of contextual details ("I know..."). It varies in strength and is indexed by recognition confidence. It is supported by perirhinal cortex rather than the hippocampus, as shown in the lecture\'s fMRI studies of encoding (Ranganath et al.) and retrieval (Montaldi et al., 2006). Contrast with recollection.' },

  { id:'subsequent_memory', answer:'Subsequent memory paradigm', aliases:['subsequent memory effect','subsequent memory','subsequent memory analysis','subsequent memory design','subsequent memory task','subsequent memory procedure'], cat:'memory', unit:'L5', source:'Lecture 5 (encoding and the hippocampus)',
    clues:[
      'Its ERP version goes back to Sanquist and colleagues (1980), and in 1998 two fMRI papers in the same issue of Science (Wagner et al.; Brewer et al.) used it to locate the brain regions that predict remembering.',
      'It studies encoding using information from retrieval: brain activity is recorded during study, and the trials are sorted afterward by whether each item was later remembered.',
      'In the lecture\'s version (Ranganath et al.), participants judged words for size or animacy depending on ink color, and were later tested on recognition confidence and on which color each word had been.',
      'A standard recognition test measures memory at retrieval; this method looks back at encoding activity to find what predicts successful memory.',
      'The fMRI method of scanning people while they study items, testing their memory afterward, and comparing encoding activity for items later remembered versus forgotten.'],
    learn:'A method for studying encoding: record brain activity (fMRI or EEG) while participants study items, test their memory afterward, then sort the encoding trials by later memory outcome (remembered vs. forgotten, or recollected vs. merely familiar). Regions more active for later-remembered items show a "subsequent memory effect." In the lecture\'s study (Ranganath et al.), hippocampal and posterior parahippocampal encoding activity predicted later recollection, and perirhinal activity predicted familiarity.' },

  { id:'place_cell', answer:'Place cell', aliases:['place cells','hippocampal place cell','hippocampal place cells','place neuron','place neurons'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'O\'Keefe and Dostrovsky discovered them in 1971, and O\'Keefe and Nadel\'s 1978 book argued from them that the hippocampus is a "cognitive map," a phrase borrowed from Tolman.',
      'When an animal is moved to a new environment, the whole population "remaps," each neuron firing in a new, unrelated location or falling silent.',
      'They are identified with single-unit recording: a rat explores an arena while each neuron\'s spikes are plotted against its position, giving a heat map with a single hot spot.',
      'Grid cells in entorhinal cortex fire at many locations arranged in a lattice; these hippocampal neurons fire at just one location.',
      'A hippocampal neuron that fires whenever an animal is in one particular location in its environment.'],
    learn:'A neuron in the hippocampus that fires when an animal occupies a particular location (its place field) and is quiet elsewhere. Discovered by John O\'Keefe (1971; Nobel Prize 2014). Identified with single-unit recording by plotting each cell\'s firing rate against the animal\'s position as it explores. Populations of place cells form a map of the environment and remap in new environments. Contrast with grid cells and border cells in entorhinal cortex.' },

  { id:'grid_cell', answer:'Grid cell', aliases:['grid cells','entorhinal grid cell','entorhinal grid cells','grid neuron','grid neurons'], cat:'memory', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Their spacing increases in steps from the dorsal to the ventral end of medial entorhinal cortex, so different modules tile space at different scales, like rulers of different sizes.',
      'Human fMRI shows a six-fold (hexadirectional) signal consistent with them, even when people "navigate" an abstract space of stretchy bird shapes (Constantinescu et al., 2016).',
      'Each one fires at many locations arranged at the vertices of equilateral triangles, tiling the whole arena; they were discovered by the Moser lab (Nobel Prize 2014).',
      'Place cells in the hippocampus fire at a single location; these entorhinal neurons fire at many locations in a regular repeating pattern.',
      'A neuron in entorhinal cortex whose firing locations form a regular hexagonal lattice across the environment.'],
    learn:'A neuron in medial entorhinal cortex that fires at multiple locations forming a regular triangular (hexagonal) lattice that tiles the environment. Discovered by the Moser lab (Fyhn et al., 2004; Hafting et al., 2005; Nobel Prize 2014). Grid cells with different spacings may combine to specify positions, providing a metric for the hippocampal place map, and grid-like codes have been found in humans even for abstract conceptual spaces. Identified with single-unit recording during free exploration.' },

  { id:'border_cell', answer:'Border cell', aliases:['border cells','boundary cell','boundary cells','border neuron','border neurons'], cat:'memory', unit:'L5', source:'Lecture 5 (place, grid and border cells)',
    clues:[
      'Their existence was predicted by a model from O\'Keefe and Burgess\'s group (Hartley et al., 2000) in which place fields are built from inputs tuned to the distance and direction of walls.',
      'Solstad and colleagues in the Moser lab reported them in medial entorhinal cortex in 2008; each fires along one or more walls of the enclosure.',
      'In the lecture\'s demonstration, one kept firing at the wall when the wall was moved, when the enclosure was stretched, and along a newly inserted wall.',
      'Grid cells fire in a lattice across the whole floor; these entorhinal neurons fire only along the edges of the environment.',
      'An entorhinal neuron that fires when an animal is next to a wall or edge of its environment.'],
    learn:'A neuron, found in medial entorhinal cortex (Solstad et al., 2008), that fires when the animal is close to a boundary of the environment, such as a wall or drop-off. Its firing follows the boundary when it is moved, stretched or added, so these cells anchor the spatial map to the layout of the environment. They work alongside grid cells and hippocampal place cells.' },

  { id:'single_unit', answer:'Single-unit recording', aliases:['single-unit recordings','single unit','single-neuron recording','single-cell recording','unit recording','extracellular recording','single-unit electrophysiology','microelectrode recording'], cat:'methods', unit:'L5', source:'Lecture 5 study guide',
    clues:[
      'Hubel\'s 1957 electrolytically sharpened tungsten microelectrode made it practical to hold on to one neuron for hours in an awake animal.',
      'An electrode tip placed just outside a neuron picks up its action potentials as brief spikes, and spike sorting separates nearby cells by the shapes of their waveforms.',
      'Place cells and grid cells are identified this way: each neuron\'s firing is recorded while a rat explores an arena and is plotted against the rat\'s position.',
      'The local field potential sums the activity of many neurons around an electrode; this method isolates the spikes of individual neurons.',
      'The invasive method of recording the action potentials of individual neurons with a microelectrode, used to identify place cells and grid cells.'],
    learn:'Recording the action potentials (spikes) of individual neurons with a fine microelectrode placed in or next to the cell, usually extracellularly. It has the best spatial and temporal resolution of any method but is invasive, so it is used mainly in animals (and occasionally in patients with implanted electrodes). Place cells, grid cells and border cells were discovered by recording single units while rats explored, then plotting firing rate as a function of location.' },

  { id:'hebbian', answer:'Hebbian learning', aliases:['Hebbian','Hebbian plasticity','Hebbian rule','Hebbian theory','Hebb rule','Hebbs rule','Hebbs law','Hebb\'s postulate','Hebbian synapse','Hebb learning'], cat:'neuron', unit:'L5', source:'Lecture 5 (circuit mechanisms of learning)',
    clues:[
      'Its catchiest slogan is usually credited not to its originator but to neuroscientist Carla Shatz, who popularized it in a 1992 Scientific American article on the developing visual system.',
      'Long-term potentiation, discovered by Bliss and Lømo in 1973 in the rabbit hippocampus, is its best-known physiological example: coincident pre- and postsynaptic activity strengthens a synapse for hours or longer.',
      'The lecture listed ways it could be implemented: changes in receptor density, creation of new synapses, elimination of synapses, and changes in neurotransmitter release.',
      'Long-term potentiation is a measured change at real synapses; this is the 1949 principle from The Organization of Behavior that anticipated it.',
      'The principle that a synapse strengthens when the neurons on both sides of it are active together: "neurons that fire together, wire together."'],
    learn:'The learning rule proposed by Donald Hebb in The Organization of Behavior (1949): when neuron A repeatedly takes part in firing neuron B, the strength of A\'s action on B increases. In short, connections between neurons that are active together are strengthened ("neurons that fire together, wire together"). Long-term potentiation is a physiological mechanism of this kind. In circuits it could be implemented through changes in receptor density, new synapses, synapse elimination or changes in transmitter release.' },

  { id:'bartlett', answer:'Frederic Bartlett', aliases:['Bartlett','Frederick Bartlett','Sir Frederic Bartlett','Sir Frederick Bartlett','Frederic C. Bartlett','Frederick C. Bartlett','F. C. Bartlett','Frederic Charles Bartlett'], cat:'history', unit:'L5', source:'Lecture 5 (what is memory?)',
    clues:[
      'He was knighted in 1948, and his best-known stimulus was a Native American folk tale, "The War of the Ghosts," which his English participants retold again and again.',
      'His method of "serial reproduction" passed a story from one person to the next, like the game of telephone, revealing how it shrank and was reshaped to fit the reteller\'s expectations, or schemas.',
      'The first professor of experimental psychology at Cambridge (1931), he wrote in Remembering (1932) that recall is "an imaginative reconstruction, or construction," hardly ever really exact.',
      'Plato pictured memories as fixed impressions in wax; this British psychologist replaced that picture with remembering as active reconstruction.',
      'The psychologist who showed that people\'s recall of stories changes over repeated retellings, and concluded that remembering is reconstructive rather than a replay of fixed traces.'],
    learn:'British psychologist (1886–1969), the first professor of experimental psychology at Cambridge. In Remembering (1932) he showed, using stories such as "The War of the Ghosts," that recall changes with each retelling, losing details and conforming to the person\'s schemas. He concluded that remembering is an active reconstruction rather than the re-excitation of fixed traces, overturning the classical "wax tablet" view.' },

  /* ---------------------------- LECTURE 6 ---------------------------- */
  { id:'aphasia', answer:'Aphasia', aliases:['aphasias','dysphasia','aphasic','acquired language disorder'], cat:'lesion', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Armand Trousseau gave it its modern name in 1864, objecting that Broca\'s preferred term, "aphémie," meant "infamy" in Greek.',
      'It can appear in any channel that carries language: speaking and understanding speech, reading and writing, even signing and braille.',
      'About 40% of all strokes produce some form of it, which is why stroke patients have been the main window onto language in the brain.',
      'Dysarthria and hypophonia are disturbances of speech, the motor act; this is a disturbance of language itself.',
      'A disorder of language caused by brain damage or disease, independent of general cognitive abilities such as memory, attention and perception.'],
    learn:'An acquired disorder of language caused by brain damage (most often stroke) or disease, affecting the production and/or comprehension of language in any modality (speech, writing, sign) while general cognition can be intact. About 40% of strokes produce some language deficit. It typically involves breakdowns of grammar and syntax and is often accompanied by anomia and paraphasias. Called dysphasia in some parts of the world. Contrast with speech disorders such as dysarthria and hypophonia.' },

  { id:'brocas_aphasia', answer:'Broca\'s aphasia', aliases:['Broca aphasia','expressive aphasia','nonfluent aphasia','non-fluent aphasia','motor aphasia','Broca\'s type aphasia'], cat:'lesion', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Mohr and colleagues (1978) found that a lasting case of it requires a large lesion including the underlying white matter and insula; damage confined to the classic frontal area produces only a milder, transient disorder.',
      'Patients often understand simple sentences but are at chance on reversible passives like "The horse was kicked by the cow," and many can still sing familiar songs they cannot speak.',
      'Its speech is nonfluent, labored and hesitant, missing function words, while comprehension is relatively intact; most patients also have weakness on the right side of the body.',
      'Wernicke\'s aphasia is fluent but empty, with poor comprehension; this one is effortful and halting, with comprehension relatively spared.',
      'The halting, effortful aphasia caused by damage to the left inferior frontal lobe, first described in the patient "Tan."'],
    learn:'A nonfluent, expressive aphasia after damage to the left inferior frontal region (Broca\'s area, Brodmann areas 44 and 45) and, for lasting deficits, surrounding cortex and white matter. Speech is slow, effortful and telegraphic (function words omitted), often with anomia and articulation problems; comprehension is relatively intact for simple sentences but impaired for syntactically complex ones such as reversible passives. Automatic speech and singing may be spared, and right hemiplegia is common. Patients are typically aware of their deficit.' },

  { id:'wernickes_aphasia', answer:'Wernicke\'s aphasia', aliases:['Wernicke aphasia','receptive aphasia','sensory aphasia','jargon aphasia','Wernicke\'s type aphasia'], cat:'lesion', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Because its patients often seem unaware that their speech makes no sense, they have sometimes been mistaken for psychotic or confused rather than recognized as having a language disorder.',
      'Speech keeps a normal rate, melody and grammar but is full of paraphasias and made-up words, sometimes reaching "word salad."',
      'It follows damage to the posterior left superior temporal gyrus extending into adjacent parietal cortex: patients cannot understand what they hear or read and cannot repeat, but usually have no paralysis.',
      'Broca\'s aphasia is halting with relatively good comprehension; this one is fluent and empty, with poor comprehension.',
      'The fluent aphasia with impaired comprehension caused by damage to the posterior left temporal lobe, with errors like "girl" for "curl" and "bread" for "cake."'],
    learn:'A fluent aphasia after damage to the posterior left superior temporal gyrus (Wernicke\'s area) and underlying white matter, often extending into parietal cortex. Speech is fluent, with normal grammar and prosody, but filled with paraphasias and neologisms and short on meaning; comprehension of spoken and written language and repetition are impaired. Patients are often unaware of their errors, and there is usually no paralysis.' },

  { id:'brocas_area', answer:'Broca\'s area', aliases:['Broca area','Broca\'s region','Broca region','left inferior frontal gyrus','LIFG','inferior frontal gyrus','IFG'], cat:'anatomy', unit:'L6', source:'Lecture 6 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Its rear part, the pars opercularis, is named for the "little lid" (operculum) of cortex it forms over the insula; its front part is the pars triangularis.',
      'MRI of the two preserved brains that originally defined it (Dronkers et al., 2007) showed lesions extending deep into medial regions and the superior longitudinal fasciculus, well beyond the region now given its name.',
      'It sits in the left inferior frontal lobe, Brodmann areas 44 and 45, just in front of the motor cortex that controls the face and mouth.',
      'Wernicke\'s area in the posterior temporal lobe was linked to comprehension; this frontal region was linked to speech production.',
      'The region of the left frontal lobe, damaged in patient "Tan," classically associated with speech production.'],
    learn:'A region of the left inferior frontal gyrus (pars opercularis and pars triangularis; Brodmann areas 44 and 45) named after Paul Broca, who in 1861 linked damage here to loss of fluent speech in patient Leborgne ("Tan"). Classically the center for speech production, later linked to syntax. Modern work shows it contains distinct subregions, some language-selective and some serving domain-general working memory and cognitive control, and lasting Broca\'s aphasia requires damage beyond it.' },

  { id:'wernickes_area', answer:'Wernicke\'s area', aliases:['Wernicke area','Wernicke\'s region','posterior superior temporal gyrus','left posterior superior temporal gyrus','pSTG','posterior STG'], cat:'anatomy', unit:'L6', source:'Lecture 6 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'When Tremblay and Dick (2016) surveyed 159 language researchers, they found wide disagreement about where it even is; definitions in the literature range from the superior temporal gyrus to the supramarginal and angular gyri.',
      'Its classic definition comes from an 1874 monograph by a 26-year-old German neurologist, who argued that it stores the "sound images" of words.',
      'It lies in the back part of the left superior temporal gyrus (around area 22), next to auditory cortex, and connects to the frontal lobe through the arcuate fasciculus.',
      'Broca\'s area in the inferior frontal lobe was linked to speech production; this temporal region was linked to comprehension.',
      'The region of the left temporal lobe classically associated with understanding speech, whose damage causes fluent aphasia with poor comprehension.'],
    learn:'A region of the posterior left superior temporal gyrus (around Brodmann area 22), next to auditory cortex, named after Carl Wernicke (1874). Classically considered the store of word sound forms and the center for speech comprehension, connected to Broca\'s area by the arcuate fasciculus. Damage to it and the underlying white matter is associated with Wernicke\'s aphasia. Its exact boundaries are debated.' },

  { id:'anomia', answer:'Anomia', aliases:['anomic aphasia','anomic','dysnomia','word-finding difficulty','word-finding deficit','naming deficit','word retrieval deficit'], cat:'lesion', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Damasio and colleagues (1996) found that failures to name people, animals and tools mapped onto different parts of the left temporal lobe, from the temporal pole backward.',
      'Everyone has a brief, harmless version of it in the tip-of-the-tongue state (Brown and McNeill, 1966), knowing a word\'s first letter or number of syllables but unable to produce it.',
      'Patients\' speech fills with vague stand-ins like "thing" ("That thing is for writing" for a pencil), and in the lecture most of Broca\'s patients had it too.',
      'A paraphasia is producing the wrong word or sound; this is failing to come up with the word at all.',
      'Difficulty finding words, especially the names of objects, in speech and writing.'],
    learn:'Difficulty retrieving words, especially nouns (the names of objects and people), in speaking and writing, while comprehension can be intact. It occurs in nearly all aphasias and is the main symptom of anomic aphasia. Patients talk around the missing word or use vague words ("thing"). The tip-of-the-tongue state is a normal, transient version.' },

  { id:'paraphasia', answer:'Paraphasia', aliases:['paraphasias','paraphasic error','paraphasic errors','paraphasic'], cat:'lesion', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Researchers also count "formal" errors, a real word similar only in sound, and "mixed" errors similar in both sound and meaning, such as "rat" for "cat."',
      'They are classified by how the error relates to the target: a word related in meaning, a near miss in sound, or a word that does not exist.',
      'They are a hallmark of Wernicke\'s aphasia ("girl" for "curl," "bread" for "cake"), and the lecture listed three types: neologistic, semantic and phonemic.',
      'Anomia is failing to come up with a word; this is producing the wrong word or sound in place of the intended one.',
      'An error in speech production in which an unintended word, sound or nonword is substituted for the intended word.'],
    learn:'The production of unintended syllables, words or nonwords during speech, a common feature of aphasia (especially Wernicke\'s and conduction aphasia). Types: semantic (a word related in meaning, "knife" for "spoon"), phonemic (a sound substitution, "scoon" for "spoon") and neologistic (a nonword, "glypt").' },

  { id:'semantic_paraphasia', answer:'Semantic paraphasia', aliases:['semantic paraphasias','semantic substitution','semantic error','semantic errors'], cat:'lesion', unit:'L6', source:'Lecture 6 (paraphasias)',
    clues:[
      'In Dell and colleagues\' 1997 two-step model of naming, these errors arise at the first step, selecting a word from its meaning (the lemma), before any sounds are chosen.',
      'Healthy speakers make them as slips of the tongue; in aphasia, lesion mapping ties them to damage in the left anterior temporal lobe (Schwartz et al., 2009).',
      'The lecture\'s example: saying "knife" when you mean "spoon."',
      'A phonemic paraphasia gets the sounds wrong ("scoon"); this gets the word wrong, swapping in one related in meaning.',
      'A speech error in which a word related in meaning is substituted for the intended word.'],
    learn:'A paraphasia in which a real word related in meaning to the target replaces it (e.g. "knife" for "spoon", "table" for "chair"). A type of verbal (real-word) paraphasia, common in Wernicke\'s aphasia and after left temporal lesions. Contrast with phonemic paraphasias (sound errors) and neologistic paraphasias (nonwords).' },

  { id:'phonemic_paraphasia', answer:'Phonemic paraphasia', aliases:['phonemic paraphasias','phonological paraphasia','phonological paraphasias','literal paraphasia','literal paraphasias','phonemic error','phonemic errors'], cat:'lesion', unit:'L6', source:'Lecture 6 (paraphasias)',
    clues:[
      'Patients with conduction aphasia, who make many of them, often show "conduite d\'approche": repeated, increasingly close attempts to hit the target word.',
      'The output usually keeps the target\'s rhythm and most of its sounds; the error is an added, dropped, swapped or substituted speech sound.',
      'The lecture\'s example: saying "scoon" for "spoon."',
      'A semantic paraphasia swaps in a word related in meaning; this swaps sounds, leaving something that sounds like the target.',
      'A speech error in which sounds within a word are substituted, added or rearranged, so the word comes out sounding similar to the intended one.'],
    learn:'A paraphasia in which speech sounds (phonemes) in a word are substituted, added, omitted or transposed, so the result resembles the target in sound (e.g. "scoon" for "spoon"). Also called literal paraphasia. Common in conduction and Wernicke\'s aphasia. Contrast with semantic paraphasias (meaning-related word swaps) and neologistic paraphasias (nonwords).' },

  { id:'neologism', answer:'Neologistic paraphasia', aliases:['neologism','neologisms','neologistic','neologistic paraphasias','nonword paraphasia','neologistic jargon'], cat:'lesion', unit:'L6', source:'Lecture 6 (paraphasias)',
    clues:[
      'When they dominate a patient\'s fluent, well-intoned speech, clinicians call the result "jargon," which can sound like a foreign language with normal sentence melody.',
      'They are built from legal sound combinations of the patient\'s language, sometimes from the target\'s sounds mangled beyond recognition and sometimes with no identifiable target at all.',
      'The lecture\'s examples were "glypt" and "crint."',
      'Semantic and phonemic paraphasias leave a real or recognizable word; this produces something that is not a word at all.',
      'A paraphasia in which the patient produces a made-up nonword in place of the intended word.'],
    learn:'A paraphasia in which the patient produces a nonword (e.g. "glypt", "crint") that bears little or no resemblance to the target. Typical of severe Wernicke\'s aphasia, where they can dominate fluent speech ("neologistic jargon"). Contrast with semantic and phonemic paraphasias.' },

  { id:'dysarthria', answer:'Dysarthria', aliases:['dysarthric','dysarthrias'], cat:'lesion', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Darley, Aronson and Brown\'s Mayo Clinic system (1969) sorted it into types by what was damaged: flaccid, spastic, ataxic, hypokinetic, hyperkinetic and mixed.',
      'Its name is Greek for "bad articulation," and it can arise from damage anywhere in the motor system for speech: cortex, basal ganglia, cerebellum, brainstem, cranial nerves or the muscles themselves.',
      'The lecture classed it, with hypophonia, as a disturbance of speech, not language: patients cannot control their tongue or voice box well and may slur words.',
      'Aphasia is a breakdown of language itself; this is a breakdown in the muscular execution of speech, with word choice and grammar intact.',
      'A motor speech disorder of poor articulation, in which the muscles used for speech are weak, paralyzed or uncoordinated.'],
    learn:'A motor speech disorder in which weakness, paralysis or incoordination of the speech muscles (lips, tongue, palate, larynx, breathing) produces poorly articulated, slurred speech. It is a disorder of speech, not language: word choice, grammar and comprehension are intact, and writing is unaffected. It can result from damage to motor cortex, basal ganglia, cerebellum, brainstem or cranial nerves.' },

  { id:'hypophonia', answer:'Hypophonia', aliases:['hypophonic','soft voice','reduced voice volume','low voice volume'], cat:'lesion', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'The Lee Silverman Voice Treatment, developed in 1987 and named for a patient, trains people with it to "think loud."',
      'It is a classic feature of Parkinson\'s disease, whose patients often do not perceive that they are speaking too quietly.',
      'The lecture grouped it with dysarthria as a disturbance of speech, not of language.',
      'Dysarthria is slurred, poorly articulated speech; this is speech that is too quiet.',
      'Abnormally soft, weak speech output: a motor disorder of speech rather than of language.'],
    learn:'Abnormally soft, low-volume speech due to reduced vocal output, most characteristic of Parkinson\'s disease (reflecting reduced movement amplitude). Like dysarthria, it is a disorder of speech production, not of language. Treatments such as LSVT LOUD train patients to speak with more effort and loudness.' },

  { id:'arcuate_fasciculus', answer:'Arcuate fasciculus', aliases:['arcuate','arcuate fascicle','AF','arcuate tract','arcuate fasciculi'], cat:'anatomy', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Comparative diffusion imaging (Rilling et al., 2008) found it far larger in humans than in chimpanzees or macaques, reaching much farther into the temporal lobe.',
      'Tractography (Catani et al., 2005) split it into a direct long segment and an indirect route that relays through inferior parietal cortex.',
      'In the classic model it originates in Wernicke\'s area, arches around the end of the lateral fissure past the angular gyrus, and ends in Broca\'s area.',
      'The corpus callosum connects the two hemispheres; this white-matter bundle connects language regions within the left hemisphere.',
      'The curved white-matter tract connecting Wernicke\'s area to Broca\'s area, whose damage is classically linked to conduction aphasia.'],
    learn:'A curved ("arcuate" means arched) white-matter tract that runs from the posterior temporal lobe (Wernicke\'s area), around the end of the lateral fissure, to the frontal lobe (Broca\'s area). It belongs to the superior longitudinal fasciculus system and is visualized with DTI tractography. In the classic Wernicke–Lichtheim–Geschwind model, damage to it disconnects comprehension from production, producing conduction aphasia (impaired repetition).' },

  { id:'conduction_aphasia', answer:'Conduction aphasia', aliases:['conduction','conduction aphasias','Leitungsaphasie'], cat:'lesion', unit:'L6', source:'Lecture 6 (types of aphasia)',
    clues:[
      'It was predicted from a diagram before it was observed: in 1874 Wernicke reasoned that cutting the connection between his area and Broca\'s should produce it.',
      'Patients make many phonemic paraphasias and approach targets in repeated attempts, while understanding both speech and print well.',
      'The lecture described it as a mild and rare disconnection syndrome: patients understand and speak fluently but have great difficulty repeating words and phrases said to them.',
      'The transcortical aphasias leave repetition intact; this aphasia impairs repetition while sparing comprehension.',
      'The aphasia classically caused by damage to the arcuate fasciculus, marked by impaired repetition.'],
    learn:'A fluent aphasia in which comprehension is good and speech is fluent (with phonemic paraphasias), but repetition is disproportionately impaired. Predicted by Wernicke (1874) as a disconnection between the posterior and anterior language areas, and classically attributed to damage to the arcuate fasciculus, although damage to the supramarginal gyrus and auditory cortex also contributes. Patients are aware of their errors and try to correct them.' },

  { id:'global_aphasia', answer:'Global aphasia', aliases:['global','total aphasia','global aphasias'], cat:'lesion', unit:'L6', source:'Lecture 6 (types of aphasia)',
    clues:[
      'It usually follows a large stroke from blockage of the left middle cerebral artery, which supplies nearly the whole perisylvian language region.',
      'Over months, some patients evolve into a severe Broca\'s-type aphasia as comprehension recovers more than production.',
      'The lecture described patients who may produce and understand only a handful of words and may not read or write at all.',
      'Broca\'s aphasia spares comprehension and Wernicke\'s spares fluency; this aphasia spares neither.',
      'The most severe aphasia, with loss of both production and comprehension of language, from large lesions affecting both Broca\'s and Wernicke\'s areas.'],
    learn:'The most severe aphasia: profound impairment of speech production, comprehension, repetition, reading and writing. Usually caused by a large left middle cerebral artery stroke damaging both anterior (Broca\'s) and posterior (Wernicke\'s) language regions. Patients may produce only a few words or stereotyped utterances; automatic speech and singing are sometimes spared.' },

  { id:'transcortical_motor', answer:'Transcortical motor aphasia', aliases:['transcortical motor','TCMA','TMA','transcortical motor aphasias'], cat:'lesion', unit:'L6', source:'Lecture 6 (types of aphasia)',
    clues:[
      'Lichtheim predicted it in 1885 from his "house" diagram, as the result of cutting the path from the concept center to the center for speech output.',
      'It often follows strokes in the anterior cerebral artery territory or the watershed zones, sparing Broca\'s area itself but damaging the frontal regions above or in front of it.',
      'The lecture described patients whose speech is halting, with many starts and stops, yet who repeat well.',
      'Broca\'s aphasia impairs both spontaneous speech and repetition; this nonfluent aphasia leaves repetition intact.',
      'A nonfluent aphasia with poor spontaneous speech but preserved repetition and comprehension.'],
    learn:'A nonfluent aphasia in which spontaneous speech is sparse and halting but repetition (and usually comprehension) is preserved. Caused by lesions that spare Broca\'s area and the perisylvian circuit but damage frontal regions above or in front of it (e.g. the supplementary motor area, in anterior cerebral artery or watershed territory), disconnecting conceptual processing from speech output. One of the syndromes predicted by the Wernicke–Lichtheim model.' },

  { id:'transcortical_sensory', answer:'Transcortical sensory aphasia', aliases:['transcortical sensory','TCSA','TSA','transcortical sensory aphasias'], cat:'lesion', unit:'L6', source:'Lecture 6 (types of aphasia)',
    clues:[
      'Lichtheim predicted it in 1885: a lesion cutting the path from the auditory word center to the concept center should abolish comprehension but leave repetition intact.',
      'Patients often show echolalia, automatically repeating the examiner\'s words, and lesions typically lie in the posterior watershed zone, sparing Wernicke\'s area itself.',
      'The lecture described patients with impaired auditory comprehension but intact repetition and fluent speech.',
      'Wernicke\'s aphasia impairs comprehension and repetition; this fluent aphasia impairs comprehension but spares repetition.',
      'A fluent aphasia with poor comprehension but preserved repetition.'],
    learn:'A fluent aphasia in which comprehension is impaired but repetition is preserved, often with echolalia (repeating what is heard). Caused by lesions that spare the perisylvian circuit (Wernicke\'s area, arcuate fasciculus, Broca\'s area) but isolate it from conceptual regions, typically in the posterior watershed region. Predicted by the Wernicke–Lichtheim model.' },

  { id:'wlg_model', answer:'Wernicke–Lichtheim–Geschwind model', aliases:['Wernicke-Lichtheim-Geschwind','Wernicke-Geschwind model','Geschwind model','Wernicke-Lichtheim model','Lichtheim model','Lichtheim\'s model','WLG model','classic model','classical model','classic language model','Lichtheim\'s house'], cat:'language', unit:'L6', source:'Lecture 6 (classic model of language)',
    clues:[
      'An American neurologist revived it in his 1965 paper "Disconnexion syndromes in animals and man," after decades in which holistic views of language had dominated.',
      'Its 1885 diagram, often called a "house," joins an auditory word center, a motor word center and a concept center, and predicts a different aphasia for a lesion of each center or connection.',
      'The lecture called it a useful first map: it predicts the classic aphasia syndromes from lesion sites and remains the bedside shorthand, but it oversimplifies the frontal "speech center" and leaves out the right hemisphere.',
      'The dual-stream model describes ventral and dorsal pathways through a broad network; this older model has two centers joined by a single white-matter tract.',
      'The 19th-century model of language, later revived, in which a posterior temporal comprehension area and a frontal production area are connected by the arcuate fasciculus.'],
    learn:'The classic model of language organization developed by Wernicke (1874) and Lichtheim (1885) and revived by Geschwind (1965): Wernicke\'s area stores the sound images of words (comprehension), Broca\'s area holds their motor programs (production), the arcuate fasciculus connects the two, and both connect to a distributed concept center. It predicts Broca\'s, Wernicke\'s, conduction and transcortical aphasias and remains clinically useful, but is now considered too simple: language relies on a broader left-hemisphere network with dorsal and ventral streams, and the right hemisphere contributes too.' },

  { id:'telegraphic_speech', answer:'Telegraphic speech', aliases:['agrammatism','agrammatic speech','agrammatic','telegraphic','telegrammatic speech','telegram style','agrammatic aphasia'], cat:'lesion', unit:'L6', source:'Lecture 6 (Broca\'s aphasia)',
    clues:[
      'Cross-language studies (Menn and Obler, 1990) found that in heavily inflected languages patients do not simply drop grammatical endings, which would leave nonwords, but substitute wrong ones.',
      'The words that disappear are the small, frequent, closed-class ones that carry structure, like "the," "to," "is" and verb endings, while content nouns survive.',
      'The lecture described Broca\'s aphasia output this way: slow and effortful and lacking function words, like a message paid for by the word.',
      'Paraphasias substitute wrong words or sounds; this pattern omits the grammatical words altogether and keeps the content words.',
      'Speech consisting mostly of content words, with function words and grammatical endings left out ("Walk dog… park"), characteristic of Broca\'s aphasia.'],
    learn:'Speech that omits function words (articles, prepositions, auxiliaries) and grammatical endings while keeping content words, like an old telegram ("Mother… hospital… yesterday"). Also called agrammatism. Characteristic of Broca\'s aphasia, and one reason Broca\'s aphasia was reinterpreted as a deficit of syntax.' },

  { id:'reversible_passive', answer:'Reversible passive', aliases:['reversible passives','reversible passive sentence','reversible passive sentences','reversible sentence','reversible sentences','passive sentence','passive sentences'], cat:'language', unit:'L6', source:'Lecture 6 (Caramazza & Zurif, 1976)',
    clues:[
      'Grodzinsky\'s trace-deletion hypothesis (1986) explained chance-level performance on them: the patient cannot link a moved noun phrase back to its original position, so must guess who did what.',
      'In these sentences either noun could plausibly do the action, so word knowledge cannot rescue you; only the syntax tells you who did it to whom.',
      'In the lecture\'s example, Broca\'s aphasics understood "The horse kicked the cow" but were at chance on "The horse was kicked by the cow": the syntax-dependent deficit Caramazza and Zurif (1976) reported.',
      'In "The apple was eaten by the boy," meaning alone tells you who ate what; in this kind of sentence, the roles could go either way.',
      'A sentence like "The horse was kicked by the cow," in which either noun could be the actor, so understanding it depends on syntax.'],
    learn:'A passive sentence in which both nouns could plausibly perform the action ("The horse was kicked by the cow"), so meaning and world knowledge cannot reveal who did what; only syntax can. Caramazza and Zurif (1976) showed that Broca\'s aphasics, whose everyday comprehension seemed intact, performed at chance on semantically reversible sentences whose meaning depends on syntax (they used center-embedded sentences; reversible passives show the same pattern), suggesting a syntactic deficit. Later work (e.g. Blank et al., 2016) showed that syntactic complexity engages the whole language network.' },

  { id:'paul_broca', answer:'Paul Broca', aliases:['Broca','Pierre Paul Broca','Dr. Broca'], cat:'history', unit:'L6', source:'Lecture 6 (Broca\'s aphasia)',
    clues:[
      'He founded the Société d\'Anthropologie de Paris in 1859, and in 1878 he named the "great limbic lobe" on the medial surface of the brain.',
      'In 1865 he summed up his conclusion in a famous line: "Nous parlons avec l\'hémisphère gauche," we speak with the left hemisphere.',
      'In 1861 he examined a patient at the Bicêtre hospital who could say only one syllable, and at autopsy six days later found a lesion in the left inferior frontal lobe.',
      'Carl Wernicke linked posterior temporal damage to loss of comprehension; this French physician linked frontal damage to loss of speech.',
      'The French physician whose patient "Tan" established that speech production depends on a region of the left frontal lobe now named after him.'],
    learn:'French physician and anthropologist (1824–1880). In 1861 he examined Louis Victor Leborgne ("Tan"), who could produce only a single syllable but understood speech; the autopsy showed a lesion of the left inferior frontal lobe. With further cases he concluded that articulate speech depends on the left frontal lobe ("we speak with the left hemisphere"), the first convincing evidence for localization of a cognitive function. Broca\'s area and Broca\'s aphasia are named after him.' },

  { id:'carl_wernicke', answer:'Carl Wernicke', aliases:['Wernicke','Karl Wernicke','Dr. Wernicke'], cat:'history', unit:'L6', source:'Lecture 6 (Wernicke\'s aphasia)',
    clues:[
      'An encephalopathy caused by thiamine deficiency, which often precedes Korsakoff\'s syndrome, also bears his name; he died in 1905 after a bicycling accident.',
      'He published his landmark monograph, The Aphasic Symptom Complex, in 1874 at age 26, proposing that a posterior area stores the "sound images" of words.',
      'From his model he predicted that cutting the link between the posterior and anterior speech areas would spare comprehension but fill speech with errors: conduction aphasia.',
      'Paul Broca linked frontal damage to loss of speech; this German neurologist linked posterior temporal damage to loss of comprehension.',
      'The German neurologist who described the fluent aphasia with impaired comprehension that bears his name, along with the temporal-lobe area named after him.'],
    learn:'German neurologist and psychiatrist (1848–1905). In 1874 he described patients with fluent but meaningless speech and impaired comprehension after posterior left temporal damage, and proposed a model linking a posterior auditory word area (Wernicke\'s area) to Broca\'s frontal motor area, predicting conduction aphasia. Extended by Lichtheim and later Geschwind, it became the classic Wernicke–Lichtheim–Geschwind model.' },

  { id:'tan', answer:'Patient Tan', aliases:['Tan','Leborgne','Louis Leborgne','Louis Victor Leborgne','Monsieur Leborgne','patient Leborgne','Tan Tan'], cat:'history', unit:'L6', source:'Lecture 6 (Broca\'s aphasia)',
    clues:[
      'A 2013 archival study identified him as a maker of shoe lasts born in 1809 in Moret-sur-Loing, overturning the legend that he was an illiterate, uneducated man from the lower class.',
      'His brain is preserved in Paris, and high-resolution MRI in 2007 showed that his lesion extended deep into medial regions and the superior longitudinal fasciculus.',
      'Admitted to the Bicêtre hospital in 1840 after losing the ability to speak, he could utter only one syllable, which became his nickname, though he understood speech.',
      'H.M. became the defining case for memory; this man became the defining case for speech production.',
      'Broca\'s first aphasic patient, whose only utterance gave him his nickname and whose left frontal lesion defined Broca\'s area.'],
    learn:'Louis Victor Leborgne (1809–1861), Paul Broca\'s first aphasic patient, known as "Tan" because it was nearly the only syllable he could produce. He understood speech. After his death in 1861 Broca found a lesion of the left inferior frontal lobe, establishing the link between that region and speech production. His preserved brain was imaged with MRI in 2007 (Dronkers et al.), revealing more extensive damage than Broca could see.' },

  { id:'split_brain', answer:'Split-brain', aliases:['split-brain patient','split-brain patients','callosotomy','corpus callosotomy','commissurotomy','split-brain surgery','split-brain syndrome'], cat:'lesion', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'When patient P.S.\'s left hemisphere saw a chicken claw and his right a snow scene, he explained his left hand\'s choice of a shovel by saying you need one to clean out the chicken shed: Gazzaniga\'s left-hemisphere "interpreter."',
      'Roger Sperry shared the 1981 Nobel Prize for studies of these patients, whose surgery was meant to keep epileptic seizures from spreading between the hemispheres.',
      'In the lecture, patient J.W. said he saw only "ring," the word flashed to his left hemisphere, yet his left hand picked out a key, the word flashed to his right.',
      'The Wada test silences one hemisphere temporarily with a drug; here the hemispheres are permanently disconnected by cutting the main fiber bundle between them.',
      'The condition after surgical cutting of the corpus callosum, which lets researchers test each hemisphere separately by flashing stimuli to one visual field.'],
    learn:'The condition of patients whose corpus callosum (and sometimes other commissures) was cut to treat intractable epilepsy, so the two hemispheres can no longer share information directly. By flashing stimuli to one visual field, researchers (Sperry, Gazzaniga) could test each hemisphere alone: the left hemisphere can name what it sees, while the right hemisphere cannot speak but can understand simple words and respond with the left hand. Split-brain studies showed that speech production is left-lateralized and that the right hemisphere has some language comprehension.' },

  { id:'corpus_callosum', answer:'Corpus callosum', aliases:['callosum','callosal','callosal fibers','corpora callosa','CC'], cat:'anatomy', unit:'L6', source:'Lecture 6 (split-brain studies)', lab:'MRI_Explorer.html',
    clues:[
      'Its name is Latin for "tough body," and with roughly 200 million axons it is the largest white-matter tract in the brain.',
      'From front to back its parts are the rostrum, genu, body and splenium; fibers through the splenium link the occipital lobes.',
      'Cutting it to stop the spread of epileptic seizures produced the split-brain patients in the lecture, whose hemispheres can be tested separately.',
      'The arcuate fasciculus connects language areas within one hemisphere; this connects the two hemispheres to each other.',
      'The large band of white matter connecting the left and right cerebral hemispheres.'],
    learn:'The largest commissure of the brain, a thick band of roughly 200 million axons connecting corresponding regions of the left and right hemispheres (rostrum, genu, body and splenium, from front to back). Surgically cutting it (callosotomy) to control epilepsy produces split-brain patients, whose hemispheres can be tested independently.' },

  { id:'visual_hemifield', answer:'Visual hemifield', aliases:['hemifield','hemifields','visual hemifields','left visual field','right visual field','divided visual field','divided visual field paradigm','visual half-field','lateralized presentation','hemifield presentation','LVF','RVF'], cat:'anatomy', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Because a saccade can begin about 150 ms after a stimulus appears, experiments that exploit it flash stimuli very briefly, typically under 200 ms, while the participant fixates a central cross (Bourne, 2006).',
      'At the optic chiasm the fibers from the nasal half of each retina cross, so one side of space, seen by both eyes, reaches only the opposite side of the brain.',
      'The lecture\'s retinotopy slide: everything to the right of fixation projects to the left hemisphere, and everything to the left projects to the right hemisphere.',
      'A receptive field is the small patch of space that one neuron sees; this is the entire half of space on one side of the fixation point.',
      'One half of the visual field, left or right of fixation, which is processed by the opposite hemisphere; flashing a word to one is how split-brain studies reach a single hemisphere.'],
    learn:'One half (left or right) of the visual field relative to the point of fixation. Because fibers from the nasal half of each retina cross at the optic chiasm, the right visual hemifield projects to the left hemisphere and the left hemifield to the right hemisphere. Flashing a stimulus briefly (too fast for an eye movement) to one side of fixation therefore delivers it to one hemisphere only, which is how split-brain experiments test each hemisphere separately.' },

  { id:'wada_test', answer:'Wada test', aliases:['Wada','Wada procedure','Wada testing','Wada technique','intracarotid amobarbital test','intracarotid amobarbital procedure','intracarotid sodium amobarbital test','IAT','IAP','amobarbital test','sodium amytal test','amytal test'], cat:'methods', unit:'L6', source:'Lecture 6 (Wada testing)',
    clues:[
      'Its inventor first performed it in Japan in 1948, reported it in 1949, and later refined it at the Montreal Neurological Institute; today fMRI language mapping increasingly replaces it.',
      'A barbiturate, sodium amobarbital, is injected into one internal carotid artery, boosting GABA inhibition and anesthetizing one hemisphere for a few minutes.',
      'In the lecture, the patient holds up both hands and squeezes; when the injected hemisphere goes to sleep the opposite hand goes limp, and the team then tests speech and memory.',
      'Split-brain surgery disconnects the hemispheres permanently; this procedure silences one hemisphere temporarily to see what the other can do alone.',
      'The presurgical test that determines which hemisphere controls language by temporarily anesthetizing one hemisphere with a drug injected into the carotid artery.'],
    learn:'A presurgical procedure (Juhn Wada, first performed in 1948) in which a barbiturate (sodium amobarbital) is injected into one internal carotid artery, temporarily anesthetizing that hemisphere. Language and memory are tested while it is "asleep" to determine which hemisphere is dominant for language and whether the other can support memory, before epilepsy or tumor surgery. Wada testing of patients provided classic estimates of how often language is left-lateralized. Increasingly replaced by fMRI.' },

  { id:'planum_temporale', answer:'Planum temporale', aliases:['planum','plana temporalia','PT'], cat:'anatomy', unit:'L6', source:'Lecture 6 (anatomical asymmetries)', lab:'Cortex_Explorer.html',
    clues:[
      'Geschwind and Levitsky (1968) measured it in 100 postmortem brains and found it larger on the left in 65, larger on the right in 11, and equal in 24.',
      'It is a flat triangle of auditory association cortex on the upper surface of the temporal lobe, just behind Heschl\'s gyrus, hidden inside the lateral fissure.',
      'The lecture cited it as the best-known anatomical asymmetry related to language: slightly larger on the left in humans and great apes, but otherwise no gross differences.',
      'Heschl\'s gyrus is primary auditory cortex; this is the flat region just behind it, part of Wernicke\'s area.',
      'The region on the upper surface of the temporal lobe, behind primary auditory cortex, that tends to be larger in the left hemisphere: a classic structural asymmetry linked to language.'],
    learn:'A triangular region on the superior surface of the temporal lobe, behind Heschl\'s gyrus (primary auditory cortex), inside the lateral fissure; part of auditory association cortex and of Wernicke\'s area. It is larger in the left hemisphere in about two-thirds of brains (Geschwind and Levitsky, 1968), one of the few gross anatomical asymmetries related to language; a similar leftward tendency exists in great apes.' },

  { id:'lateralization', answer:'Language lateralization', aliases:['lateralization','lateralisation','language lateralisation','hemispheric specialization','hemispheric lateralization','hemispheric dominance','cerebral dominance','language dominance','left hemisphere dominance','left lateralization','lateralization of language','hemispheric asymmetry'], cat:'language', unit:'L6', source:'Lecture 6 study guide',
    clues:[
      'Knecht and colleagues (2000) measured it with blood-flow ultrasound in healthy people and found the atypical pattern in about 4% of strong right-handers but 27% of strong left-handers.',
      'Its anatomical correlates are subtle: a larger planum temporale, greater dendritic complexity, more white-matter connectivity and larger neurons in specific layers, all on one side.',
      'The lecture\'s numbers: it favors the left hemisphere in 98% of right-handed men and 90–95% of right-handed women, and it is more variable in left-handers.',
      'Prosody and pragmatics lean on the right hemisphere; this term describes the overall dominance of one hemisphere, usually the left, for core linguistic functions.',
      'The specialization of one cerebral hemisphere, usually the left, for language.'],
    learn:'The dominance of one hemisphere for language. Core language functions (speech production, word finding, grammar, comprehension) are left-lateralized in the great majority of people: about 98% of right-handed men and 90–95% of right-handed women in the lecture\'s figures, with more variability in left-handers. The right hemisphere contributes prosody, pragmatics, discourse, metaphor and humor. Evidence comes from lesions, Wada tests, split-brain studies and brain imaging.' },

  { id:'prosody', answer:'Prosody', aliases:['prosodic','speech melody','intonation','emotional prosody','affective prosody','linguistic prosody'], cat:'language', unit:'L6', source:'Lecture 6 (right hemisphere and language)',
    clues:[
      'Ross (1981) proposed that right-hemisphere lesions disrupt it in patterns that mirror the left hemisphere\'s aphasias, with "motor" and "sensory" forms.',
      'It is carried by pitch, loudness, timing and rhythm, and it signals emotion, emphasis, and whether a sentence is a question or a statement.',
      'The lecture\'s example was "Ann went to the store" said with different stresses; patients with right-hemisphere lesions may be unable to produce or appreciate it.',
      'Syntax is the structure of the words; this is the melody and stress of how they are said.',
      'The melody, rhythm and stress of speech, which depends heavily on the right hemisphere.'],
    learn:'The "music" of speech: pitch (intonation), loudness, stress and timing, which convey emphasis, sentence type (question vs. statement) and emotion. Producing and perceiving prosody depend heavily on the right hemisphere; right-hemisphere lesions can cause aprosodia (flat, unexpressive speech or failure to grasp emotional tone).' },

  { id:'pragmatics', answer:'Pragmatics', aliases:['pragmatic','pragmatic language','pragmatic knowledge','pragmatic inference','conversational implicature','implicature'], cat:'language', unit:'L6', source:'Lecture 6 (what is language?)',
    clues:[
      'The philosopher Paul Grice (1975) argued it rests on shared "maxims" of conversation (quantity, quality, relation and manner) that listeners assume speakers are following.',
      'It explains how "It\'s cold in here" can be a request to close the window: the intended meaning goes beyond the literal one.',
      'In the lecture\'s example, a right-hemisphere patient asked "Can you open the door?" answers "Yes" and does nothing.',
      'Semantics is the literal meaning of words and sentences; this is what a speaker actually means by them in context.',
      'The aspect of language concerned with how we understand what someone actually means, which can differ from the literal meaning of their words.'],
    learn:'The use and interpretation of language in context: understanding what a speaker intends (requests, sarcasm, jokes, metaphors, implications) beyond the literal meaning of the words. One of the components of language in the lecture, alongside phonology, semantics and syntax, and one that depends substantially on the right hemisphere: right-hemisphere patients may interpret indirect requests literally.' },

  { id:'phonology', answer:'Phonology', aliases:['phonological','phonological system','phonological structure'], cat:'language', unit:'L6', source:'Lecture 6 (what is language?)',
    clues:[
      'Werker and Tees (1984) showed that English-learning infants can distinguish Hindi and Salish speech sounds at 6–8 months but have mostly lost that ability by 10–12 months.',
      'Its basic units distinguish meaning, like /p/ and /b/ in "pat" and "bat"; English uses roughly 44 of them, and languages range from about a dozen to over a hundred.',
      'The first component in the lecture\'s list of what language is: the sounds of language.',
      'Semantics deals with meaning and syntax with structure; this deals with sound.',
      'The sound system of a language: its inventory of speech sounds and the rules for combining them.'],
    learn:'The sound structure of language: the inventory of phonemes (sound units that distinguish meaning, like /p/ vs. /b/) and the rules for combining them into syllables and words. One of the four components of language in the lecture, with semantics, syntax and pragmatics. Infants tune their speech perception to their native language within the first year.' },

  { id:'semantics', answer:'Semantics', aliases:['lexical semantics','sentence semantics','compositional semantics'], cat:'language', unit:'L6', source:'Lecture 6 (what is language?)',
    clues:[
      'Kutas and Hillyard (1980) discovered an ERP wave, peaking about 400 ms after a word, that is much larger at the end of "He spread the warm bread with socks."',
      'It applies at two levels: the meanings of individual words in the mental lexicon, and how those meanings combine into the meaning of a sentence.',
      'The lecture\'s second component of language: the meaning of words and word combinations.',
      'Phonology is the sound of language and syntax its structure; this is its meaning.',
      'The aspect of language concerned with the meaning of words and of the sentences they form.'],
    learn:'The meaning of words and of their combinations into phrases and sentences. One of the four components of language (with phonology, syntax and pragmatics). Violations of meaning ("He spread the warm bread with socks") evoke the N400 ERP component. In the early linguistic revision of aphasia, Wernicke\'s area was associated with semantics and the lexicon, but modern work finds that every language region tracks both meaning and structure.' },

  { id:'syntax', answer:'Syntax', aliases:['grammar','syntactic','syntactic structure','sentence structure','grammatical structure','syntactic processing'], cat:'language', unit:'L6', source:'Lecture 6 (what is language?)',
    clues:[
      'Chomsky\'s 1957 sentence "Colorless green ideas sleep furiously" was built to show that it is independent of meaning: the sentence is nonsense yet perfectly well formed.',
      'Sentences that break it, or lead the reader down the wrong structural path ("The broker persuaded to sell the stock…"), evoke a late positive ERP wave around 600 ms (Osterhout and Holcomb, 1992).',
      'The lecture\'s example: "Shark bites man" and "Man bites shark" use the same words, but the order changes who does what to whom.',
      'Semantics is what the words mean; this is the set of rules for how they are arranged into sentences.',
      'The structure of a language: the rules governing word order and how sentences are built, which determine their meaning.'],
    learn:'The rules that govern the structure of sentences in a language, including word order and how words combine into phrases, which determine relationships of meaning ("Shark bites man" vs. "Man bites shark"). One of the four components of language. Broca\'s aphasia was reinterpreted as a syntactic deficit after Caramazza and Zurif (1976), but syntactic processing turns out to be distributed across the whole left-hemisphere language network (Blank et al., 2016).' },

  { id:'mental_lexicon', answer:'Mental lexicon', aliases:['lexicon','mental dictionary','lexical memory','mental lexicons'], cat:'language', unit:'L6', source:'Lecture 6 (neural circuits for language)',
    clues:[
      'In Marslen-Wilson\'s cohort model (1978), hearing "cap…" briefly activates every matching entry, like "captain" and "capital," until later sounds rule all but one out.',
      'In Levelt\'s model each entry has a lemma (its meaning and grammatical properties) and a word form (its sounds), and a tip-of-the-tongue state is having the first without the second.',
      'It is not merely a list of words: each entry includes phonological, morphological, semantic and syntactic information, and similar concepts sit "close" together; a typical 20-year-old knows about 42,000 lemmas.',
      'Syntax is the set of rules for combining words; this is the store of the words themselves.',
      'The store of words in long-term memory and the information about each of them, organized as a semantic network.'],
    learn:'The mental store of words and everything a speaker knows about each one: its sound (phonological), parts (morphological), meaning (semantic) and grammatical (syntactic) properties. It is organized as a network in which related words are linked and activation spreads between them. Adults know tens of thousands of words (about 42,000 lemmas by age 20).' },

  { id:'language_network', answer:'Language network', aliases:['core language network','language system','left hemisphere language network','frontotemporal language network','fronto-temporal language network','perisylvian language network','perisylvian network','high-level language network','language regions','language areas'], cat:'language', unit:'L6', source:'Lecture 6 (conclusions)',
    clues:[
      'Its standard functional localizer contrasts reading sentences with reading lists of pronounceable nonwords (Fedorenko et al., 2010).',
      'Its regions respond when people understand sentences, spoken or written, but not during mental arithmetic, working-memory tasks, cognitive-control tasks or music (Fedorenko et al., 2011).',
      'Each person\'s version sits in a slightly different place, so group averages blur it; precision fMRI has mapped it in 1,199 individual brains.',
      'The Wernicke–Lichtheim–Geschwind model had two centers and one tract; this modern view is a set of left frontal and temporal regions that handle words and grammar together.',
      'The set of left-hemisphere frontal and temporal regions that respond selectively to words and sentences, but not to math or music.'],
    learn:'A set of left-lateralized frontal and temporal regions around the lateral (Sylvian) fissure that respond selectively during language comprehension and production, whether spoken, written or signed, and that process word meanings and sentence structure together. Its regions are not engaged by arithmetic, working memory, cognitive control or music (Fedorenko et al., 2011), supporting the view that language is distinct from other thought. Its precise location varies across individuals, so it is best mapped in each person with a functional localizer.' },

  { id:'dual_stream', answer:'Dual-stream model', aliases:['dual-stream','dual-stream model of speech','two-stream model','two streams model','dual pathway model','Hickok and Poeppel model','Hickok & Poeppel model','dorsal and ventral streams','ventral and dorsal streams'], cat:'language', unit:'L6', source:'Lecture 6 (conclusions)',
    clues:[
      'It borrowed its layout from vision\'s "what" and "where" pathways (Ungerleider and Mishkin), and in its speech version one pathway is largely bilateral while the other is strongly left-dominant.',
      'One route runs from auditory cortex down and forward through the temporal lobe to meaning; the other runs up through the temporal–parietal boundary to frontal articulation areas.',
      'In the lecture\'s modern view of language, a ventral pathway maps sound to meaning and a dorsal pathway maps sound to speech.',
      'The Wernicke–Lichtheim–Geschwind model links two centers with one tract; this model describes two parallel pathways for processing speech sounds.',
      'The model of speech processing with a ventral pathway (sound to meaning) and a dorsal pathway (sound to articulation).'],
    learn:'The model of speech processing proposed by Hickok and Poeppel (2000; fullest version 2007): after early auditory analysis in superior temporal cortex, a ventral stream through the temporal lobe maps speech sounds onto meaning (comprehension; largely bilateral), and a dorsal stream through the temporal–parietal boundary to frontal cortex maps sounds onto articulation (production and repetition; left-dominant). It replaced the two-center classic model as a description of language pathways.' },

  { id:'speech_arrest', answer:'Speech arrest', aliases:['speech arrests','arrest of speech','stimulation-induced speech arrest'], cat:'methods', unit:'L6', source:'Lecture 6 (Broca\'s region)',
    clues:[
      'In a 1989 study of 117 patients, Ojemann, Berger and colleagues found that the cortical sites where stimulation disrupted language were small, often a square centimeter or two, and that their locations varied widely between patients.',
      'It is elicited in awake patients by brief, low-current pulses through an electrode on the cortical surface while they count or name pictures, and it ends the moment the current stops.',
      'The lecture traced it from Penfield\'s 1950s maps to modern awake surgery by Mitch Berger: stimulating frontal language cortex suddenly stops a patient mid-sentence.',
      'A lesion causes lasting aphasia; this is a temporary, reversible halt in talking caused by electrically stimulating the cortex.',
      'The sudden inability to keep talking while a site of language cortex is electrically stimulated during awake brain surgery, used to map areas that must be spared.'],
    learn:'A sudden, temporary inability to continue speaking while a cortical site is electrically stimulated in an awake patient. Mapped systematically by Wilder Penfield and used today in awake neurosurgery (e.g. by Mitch Berger at UCSF) to identify language cortex that must be spared. Sites that produce it are often found in the posterior inferior frontal region (Broca\'s area and ventral premotor cortex), but their locations vary between individuals.' },

  /* ---------------------------- LECTURE 7 ---------------------------- */
  { id:'receptive_field', answer:'Receptive field', aliases:['receptive fields','RF','RFs','visual receptive field','visual receptive fields'], cat:'vision', unit:'L7', source:'Lecture 7 study guide',
    clues:[
      'Sherrington coined the term in 1906 for the patch of skin that triggers a dog\'s scratch reflex; Hartline (1938) carried it over to single optic-nerve fibers of the frog.',
      'It is smallest for neurons that represent the center of gaze, and it grows toward the periphery and at each step up the visual hierarchy.',
      'In the lecture\'s first clip, a spot wandered across the screen and one LGN neuron fired only when the spot crossed its own small patch; rotating a bar there made no difference.',
      'An fMRI voxel\'s patch of the visual field pools many neurons; this patch belongs to a single neuron.',
      'The region of the visual field (or of the skin) in which a stimulus changes a particular neuron\'s firing.'],
    learn:'The region of the sensory surface (for vision, the part of the visual field) where a stimulus changes a given neuron\'s firing. LGN neurons have small, circular center-surround receptive fields; V1 simple and complex cells have elongated ones tuned to orientation. Receptive fields are smallest at the center of gaze, grow with eccentricity, and grow at each stage of the visual hierarchy. Neighboring neurons have neighboring receptive fields, which is what produces retinotopic maps.' },

  { id:'center_surround', answer:'Center-surround receptive field', aliases:['center-surround','centre-surround','center-surround organization','center-surround antagonism','on-center off-surround','on-center','off-center','concentric receptive field'], cat:'vision', unit:'L7', source:'Lecture 7 study guide',
    clues:[
      'Kuffler described it in 1953 from single ganglion cells in the intact cat eye, and Barlow reported a similar arrangement in the frog the same year.',
      'It is modeled as a difference of Gaussians, a narrow Gaussian minus a broader, shallower one, so a uniform field of light barely drives the cell.',
      'The lecture\'s LGN neurons had round fields like this (the clips drew only the middle), which is why the orientation of a bar did not matter to them.',
      'A simple cell\'s field is elongated and prefers one orientation; this circular field has no preferred orientation.',
      'The circular field of retinal ganglion cells and LGN neurons, in which light in the middle and light in the ring around it have opposite effects.'],
    learn:'The receptive field organization of retinal ganglion cells and LGN neurons: a small circular center and a surrounding ring with opposite effects (on-center/off-surround or off-center/on-surround). Such cells respond best to a spot or edge of the right size and poorly to uniform light, and they are insensitive to orientation. Hubel and Wiesel proposed that V1 simple cells get their orientation preference by combining several of these inputs lined up in a row.' },

  { id:'simple_cell', answer:'Simple cell', aliases:['simple cells','V1 simple cell','V1 simple cells','simple-type cell'], cat:'vision', unit:'L7', source:'Lecture 7 study guide',
    clues:[
      'Hubel and Wiesel (1962) chose its name because small spots of light divided its field into separate excitatory and inhibitory zones, from which its response to any bar could be predicted.',
      'To a drifting grating it fires in bursts, one per cycle, as light and dark stripes cross its zones; this modulation is a standard test for it.',
      'In the lecture\'s model, five LGN neurons in a vertical line were wired to one V1 neuron: only a vertical bar drove all five at once and pushed the summed input past threshold.',
      'A complex cell responds to its preferred orientation anywhere in its receptive field; this cell responds only when the bar falls in one exact position.',
      'A V1 neuron with an elongated receptive field, built from LGN inputs arranged in a line, that responds to a bar of one orientation at one position.'],
    learn:'A type of neuron in primary visual cortex (V1), described by Hubel and Wiesel, with an elongated receptive field divided into excitatory and inhibitory zones. It responds best to a bar or edge of a particular orientation at a particular position. Its orientation preference is thought to come from its wiring: it sums input from several center-surround LGN neurons whose receptive fields lie in a row, so only a bar with that orientation activates enough of them at once to cross threshold. Rewiring the same inputs changes the preferred orientation.' },

  { id:'complex_cell', answer:'Complex cell', aliases:['complex cells','V1 complex cell','V1 complex cells','complex-type cell'], cat:'vision', unit:'L7', source:'Lecture 7 study guide',
    clues:[
      'Hubel and Wiesel gave it its name because, unlike its partner type, its response to a moving bar could not be predicted by mapping its field with small spots of light.',
      'To a drifting grating it gives a steady rise in firing rather than a burst each cycle, a standard test that sets it apart from its partner type.',
      'In the lecture\'s model it pooled five neurons that each preferred a vertical bar at a different position, so it stayed selective for orientation but tolerated changes in position.',
      'A simple cell responds to its preferred bar at only one position; this cell responds to it anywhere in its receptive field.',
      'A V1 neuron that responds to a bar of one orientation regardless of its exact position, thought to pool the outputs of several simple cells.'],
    learn:'A type of V1 neuron, described by Hubel and Wiesel, that responds to a line or edge of a particular orientation anywhere within its receptive field (position tolerance), often preferring motion in one direction. In their hierarchical model it pools several simple cells with the same preferred orientation at different positions. Convergence builds selectivity; pooling builds tolerance. Convolutional neural networks borrow this two-step design.' },

  { id:'hubel_wiesel', answer:'Hubel and Wiesel', aliases:['Hubel & Wiesel','David Hubel','Torsten Wiesel','Hubel','Wiesel','David Hubel and Torsten Wiesel'], cat:'history', unit:'L7', source:'Lecture 7 (computation is connectivity)',
    clues:[
      'Their half of the 1981 Nobel Prize in Physiology or Medicine honored discoveries about information processing in the visual system; Roger Sperry won the other half.',
      'Their first strongly orientation-selective neuron was found by accident in 1958, when the edge of a glass slide sliding into their projector swept a faint line across the cat\'s retina.',
      'The lecture credited them with the wiring diagram behind simple and complex cells (1962): line up LGN inputs to get orientation, then pool those cells to get tolerance to position.',
      'Penfield stimulated human cortex to see what it does; this pair recorded single neurons in the visual cortex of cats and monkeys to see what they respond to.',
      'The two neurophysiologists who discovered orientation-selective simple and complex cells in primary visual cortex.'],
    learn:'David Hubel and Torsten Wiesel, neurophysiologists who recorded single neurons in the visual cortex of cats and monkeys from the late 1950s on. They discovered that V1 neurons respond to oriented bars and edges, classified simple and complex cells (1962), proposed that these properties arise from the way inputs are wired (LGN cells in a row make a simple cell; simple cells pooled make a complex cell), and described ocular dominance columns and critical periods in development. They shared the 1981 Nobel Prize with Roger Sperry.' },

  { id:'cnn', answer:'Convolutional neural network', aliases:['CNN','CNNs','convolutional neural networks','convolutional neural net','convolutional network','convolutional networks','convnet','deep convolutional neural network','DCNN'], cat:'connectivity', unit:'L7', source:'Lecture 7 (computation is connectivity)',
    clues:[
      'Its ancestor was Kunihiko Fukushima\'s 1980 neocognitron, and the version that won the 2012 ImageNet image-recognition contest (AlexNet) set off the deep-learning boom.',
      'Each of its filtering layers slides the same small set of learned weights across the image, so a detector for an edge or texture works at every position; pooling layers then add tolerance to shifts.',
      'The lecture tied it to V1: it alternates layers modeled on simple and complex cells, and training changes its connection weights while the units themselves stay the same.',
      'Simple and complex cells are neurons in V1; this is an artificial system built by stacking many layers of units modeled on them.',
      'A deep learning architecture for recognizing images, built from alternating layers that detect local features and pool them, inspired by V1 simple and complex cells.'],
    learn:'An artificial neural network for vision built from stacked layers. Convolutional layers apply the same small filter at every image position (like many simple cells tuned to the same feature), and pooling layers combine neighboring outputs (like complex cells), giving tolerance to position. Stacking these steps yields units that respond to increasingly complex shapes and objects. Inspired by Hubel and Wiesel through Fukushima\'s neocognitron (1980); learning changes the connection weights, not the units.' },

  { id:'connectome', answer:'Connectome', aliases:['connectomes','connectomics','wiring diagram','complete wiring diagram','synaptic wiring diagram','neural wiring diagram'], cat:'connectivity', unit:'L7', source:'Lecture 7 (fly connectome)',
    clues:[
      'The first complete one, for the roundworm C. elegans (302 neurons), was traced by hand from electron micrographs and published by White, Southgate, Thomson and Brenner in 1986.',
      'Mapping one at synapse resolution takes electron microscopy, because synaptic clefts and the finest branches are only tens of nanometers wide, then AI tracing of every neuron and years of human proofreading.',
      'The lecture\'s 2026 example covered a male fruit fly\'s whole central nervous system: about 166,000 neurons, 125 million synaptic connections and 11,710 cell types.',
      'Tractography estimates bundles between millimeter-sized regions; this is the map of which individual neurons connect to which.',
      'A complete map of the neural connections in a nervous system, ideally down to every synapse.'],
    learn:'A complete map of the connections in a nervous system. At the finest scale it lists every neuron and synapse, which requires electron microscopy, AI-based reconstruction and extensive human proofreading. Synapse-level maps exist for the worm C. elegans (302 neurons), the adult female fruit fly brain (2024) and, as of 2026, the whole male fruit fly central nervous system (about 166,000 neurons and 125 million connections; Berg et al., 2026). A human connectome at that resolution is far out of reach (86 billion neurons, roughly a zettabyte of data), so human connectivity is studied at the millimeter scale with MRI.' },

  { id:'electron_microscopy', answer:'Electron microscopy', aliases:['EM','electron microscope','electron microscopes','FIB-SEM','focused ion beam scanning electron microscopy','volume electron microscopy','serial section electron microscopy','scanning electron microscopy'], cat:'methods', unit:'L7', source:'Lecture 7 (fly connectome)',
    clues:[
      'Ernst Ruska built the first working instrument of this kind with Max Knoll in 1931 and received a Nobel Prize for it 55 years later.',
      'It forms images with a beam of charged particles instead of light; their far shorter wavelength resolves structures only a few nanometers across.',
      'For the fly connectome, seven of these instruments imaged the tissue surface while an ion beam shaved off a few nanometers at a time, for 13 months at 8 nm resolution.',
      'MRI resolves millimeters in a living person; this method resolves individual synapses, but only in dead, fixed tissue.',
      'The imaging method needed to map synapses, which are too small for light microscopes, and used to build synapse-level connectomes.'],
    learn:'Imaging with a beam of electrons rather than light, which resolves structures down to a few nanometers: synaptic vesicles, synaptic clefts and the thinnest axons. Volume methods such as FIB-SEM (an ion beam mills away the surface a few nanometers at a time between images) produce 3-D image stacks from which every neuron and synapse can be traced. It requires fixed, stained tissue, so it cannot be used in living people. It is the basis of synapse-level connectomes such as the 2026 fruit fly map.' },

  { id:'structural_connectivity', answer:'Structural connectivity', aliases:['anatomical connectivity','structural connection','structural connections','anatomical connections','structural connectome','white matter connectivity','structural network'], cat:'connectivity', unit:'L7', source:'Lecture 7 (types of connectivity)',
    clues:[
      'Before MRI it could be studied in humans only after death, by dissecting fiber bundles; in animals it is still measured most directly by injecting tracers that neurons carry along their axons.',
      'In living people it is estimated with diffusion MRI and tractography, which infer fiber bundles from the direction water diffuses, and the reconstructions include many tracts that do not exist.',
      'The lecture defined it as the physical tracts between brain areas, and showed it guiding deep brain stimulation for depression and changing after people learned to juggle.',
      'Functional connectivity is correlated activity between areas; this is the set of physical pathways that link them.',
      'Connectivity defined by the physical, anatomical links between brain regions, such as white-matter tracts.'],
    learn:'The physical, anatomical connections between brain regions: axons and the white-matter tracts they form. In living humans it is estimated with diffusion MRI (DTI and tractography); in animals it can be measured directly with tracer injections; at the finest scale it is a synapse-level connectome. It constrains but does not determine functional connectivity: strongly correlated regions need not be directly connected. Lecture examples: tractography-guided DBS for depression, and white-matter changes after juggling training.' },

  { id:'functional_connectivity', answer:'Functional connectivity', aliases:['FC','functional connection','functional connections','functional coupling','fcMRI','functional connectivity MRI','functional connectome','BOLD correlation'], cat:'connectivity', unit:'L7', source:'Lecture 7 study guide', lab:'Network_Explorer.html',
    clues:[
      'The idea came from correlating spike trains recorded with many electrodes; Friston and colleagues (1993) carried it over to whole-brain PET scans.',
      'It is usually computed as the Pearson correlation between two regions\' BOLD time series: +1 means they rise and fall in step, 0 that they are unrelated, -1 that they move in opposite directions.',
      'In the lecture\'s real resting scan, one voxel in the posterior cingulate and one in medial prefrontal cortex, 10 cm apart, correlated at r = 0.78.',
      'Structural connectivity is the physical wiring between regions; this is the statistical relationship between their activity, which can exist without any direct wire.',
      'Correlation in activity (usually the BOLD signal) between brain regions over time, taken as evidence that they work together.'],
    learn:'Statistical dependence, usually correlation, between the activity time series of different brain regions, most often measured with fMRI (BOLD) at rest or during a task. Regions whose signals rise and fall together are said to be functionally connected or coupled; a negative correlation suggests opposing activity; zero suggests no coupling. Seed-based maps and connectivity matrices are built from it. Correlation is not causation: a shared input, an indirect route, head motion or breathing can all produce it, and it says nothing about direction.' },

  { id:'brownian_motion', answer:'Brownian motion', aliases:['Brownian movement','Brownian diffusion','pedesis','random thermal motion'], cat:'methods', unit:'L7', source:'Lecture 7 (diffusion tensor imaging)',
    clues:[
      'Jan Ingenhousz described it in charcoal dust in 1784 and 1785, four decades before the observer whose name it now carries.',
      'The average distance a molecule wanders grows only with the square root of time: in the tens of milliseconds of an MRI measurement, water in tissue moves about ten micrometers, the width of several axons.',
      'The lecture named it after a Scottish botanist who in 1827 watched tiny particles from pollen grains of Clarkia pulchella jitter endlessly in water under his microscope.',
      'Diffusion tensor imaging measures which way water spreads; this is the random jiggling of individual molecules that makes it spread in the first place.',
      'The random, jittery movement of particles suspended in a fluid, caused by collisions with its molecules; the physical basis of diffusion MRI.'],
    learn:'The random motion of small particles or molecules in a fluid, driven by thermal collisions. Jan Ingenhousz saw it in charcoal dust in the 1780s and Robert Brown in particles from pollen grains in 1827; Einstein explained it in 1905, and Perrin\'s measurements of it helped confirm that atoms exist. Water molecules in the brain wander this way, and diffusion MRI measures how far and in which directions they spread: equally in all directions in free fluid (isotropic), mainly along the fibers in white matter (anisotropic).' },

  { id:'isotropic_diffusion', answer:'Isotropic diffusion', aliases:['isotropic','isotropy','isotropic water diffusion','free diffusion','unrestricted diffusion'], cat:'methods', unit:'L7', source:'Lecture 7 study guide',
    clues:[
      'Gray matter comes close to it at the scale of an MRI voxel, because its fibers run every which way; crossing fiber bundles in white matter can mimic it too.',
      'In the tensor model its ellipsoid is a perfect sphere, with all three axes equal, and its FA is 0.',
      'The lecture\'s animation showed it on the left: a drop of water molecules spreading out as an expanding circle in free fluid such as cerebrospinal fluid.',
      'In white matter, axon membranes make water spread mainly along the fibers; here nothing stands in the way, so it spreads equally in every direction.',
      'Movement of water that is equal in all directions, as in cerebrospinal fluid, where there are no barriers.'],
    learn:'Diffusion that is the same in all directions, so that a drop of labeled water molecules spreads as a sphere. It occurs in free fluid such as cerebrospinal fluid, where there are no barriers, and its fractional anisotropy is 0. Gray matter is nearly isotropic at MRI resolution. Contrast with anisotropic diffusion in white matter, where water moves more easily along axons than across them.' },

  { id:'anisotropic_diffusion', answer:'Anisotropic diffusion', aliases:['anisotropic','anisotropy','diffusion anisotropy','directional diffusion','anisotropic water diffusion'], cat:'methods', unit:'L7', source:'Lecture 7 study guide',
    clues:[
      'Beaulieu\'s 2002 review concluded that it comes mainly from the axon membranes themselves: myelin strengthens it, but nerves without myelin show it too.',
      'Fit with a tensor, it gives an elongated ellipsoid whose long axis points along the local fibers; DTI color maps show that axis as red (left-right), green (front-back) or blue (up-down).',
      'The lecture\'s animation showed it on the right: water molecules in white matter bounce off the axon walls and spread mainly along the fibers.',
      'In cerebrospinal fluid water spreads equally in all directions; in white matter it spreads much farther along the axons than across them.',
      'Movement of water that is greater in one direction than in others, as in white matter, where axons act as barriers.'],
    learn:'Diffusion that differs by direction. In white matter, axon membranes (and myelin) block water moving across the fibers, so it spreads mainly along them and a drop spreads as an elongated ellipsoid. DTI measures this in each voxel: the direction of the long axis indicates fiber orientation (used for tractography), and the degree of elongation is summarized as fractional anisotropy (FA). Contrast with isotropic diffusion in cerebrospinal fluid.' },

  { id:'fractional_anisotropy', answer:'Fractional anisotropy', aliases:['FA','FA value','fractional anisotropy index'], cat:'methods', unit:'L7', source:'Lecture 7 (learning to juggle changes white matter)',
    clues:[
      'Basser and Pierpaoli defined it in the mid-1990s as a rotation-invariant index, so its value does not depend on how the head or the fibers are oriented in the scanner.',
      'Computed from the tensor\'s three eigenvalues, it is their spread around the mean scaled by their overall size; the corpus callosum has some of the highest values in the brain.',
      'In the lecture\'s juggling study (Scholz et al., 2009), it rose in white matter beneath the right intraparietal sulcus after six weeks of training and was still raised four weeks after practice stopped.',
      'The color in a DTI map shows which way fibers run; this single number shows how strongly the spread of water is directional, and is often read as "integrity."',
      'The DTI measure, from 0 to 1, of how directional water diffusion is in a voxel, often used as an index of white-matter integrity.'],
    learn:'A number from 0 to 1 computed from the diffusion tensor in each voxel: 0 when water diffuses equally in all directions (isotropic, as in cerebrospinal fluid), approaching 1 when it diffuses along a single axis (as in tightly packed parallel axons). It is often described as white-matter "integrity," though it is also affected by crossing fibers, axon density and myelination. Scholz et al. (2009) found it increased in parietal white matter after juggling training, and the increase did not track how well people juggled.' },

  { id:'seed_based', answer:'Seed-based connectivity', aliases:['seed-based correlation','seed-based analysis','seed-based mapping','seed-based connectivity mapping','seed-based functional connectivity','seed-based correlation analysis','seed map','seed correlation','seed region','seed voxel'], cat:'connectivity', unit:'L7', source:'Lecture 7 study guide',
    clues:[
      'Biswal and colleagues (1995) introduced it: from voxels in motor cortex found with a finger-tapping task, they mapped which other resting voxels fluctuated in step.',
      'Its result depends entirely on the starting point chosen: another starting region in the same network gives a similar map, while one in a different network gives a different map.',
      'In the lecture\'s real scan, one voxel in the posterior cingulate was correlated with every voxel in the brain (34,418 correlations), and keeping the strong ones revealed the default mode network.',
      'A connectivity matrix correlates every region with every other region at once; this approach correlates one chosen region with the rest of the brain.',
      'Mapping connectivity by correlating the time series of one chosen voxel or region with that of every other voxel in the brain.'],
    learn:'A functional connectivity method: choose a starting voxel or region (the seed), extract its BOLD time series, and correlate it with the time series of every other voxel. Coloring each voxel by its correlation gives a map of the regions that fluctuate with the seed, that is, the seed\'s functional network. Different seeds reveal different networks (default mode, somatomotor, visual). Introduced by Biswal et al. (1995) for resting motor cortex.' },

  { id:'resting_state', answer:'Resting-state fMRI', aliases:['resting state','resting-state','rs-fMRI','rsfMRI','resting-state functional connectivity','RSFC','resting-state functional MRI','rest fMRI','resting-state scan','resting-state networks','intrinsic connectivity'], cat:'connectivity', unit:'L7', source:'Lecture 7 (functional connectivity)', lab:'Network_Explorer.html',
    clues:[
      'Analyzing 1,147 of these scans, Tagliazucchi and Laufs (2014) concluded that about a third of participants lose wakefulness within the first three minutes.',
      'Its correlations come from slow, spontaneous BOLD fluctuations below about 0.1 Hz, so the data are filtered to that band and cleaned of head-motion, white-matter and fluid signals.',
      'The lecture\'s explainer clips used a 7-minute scan of one person lying still with no task: 210 brain volumes, one every 2 seconds.',
      'Task fMRI compares activity between the conditions of an experiment; this records spontaneous activity while the person does nothing in particular.',
      'Brain scanning while a person lies quietly with no task, used to measure functional connectivity from spontaneous fluctuations in activity.'],
    learn:'Functional MRI recorded while a person lies in the scanner without performing a task (eyes closed or fixating), typically for 5 to 15 minutes. Correlations among the slow, spontaneous BOLD fluctuations reveal reproducible networks such as the default mode, somatomotor and visual networks (Biswal et al., 1995; Yeo et al., 2011). It is easy to collect, even in patients, but "rest" is uncontrolled: people mind-wander, move and often fall asleep.' },

  { id:'dmn', answer:'Default mode network', aliases:['DMN','default network','default mode','task-negative network','default mode system','default system'], cat:'connectivity', unit:'L7', source:'Lecture 7 study guide', lab:'Network_Explorer.html',
    clues:[
      'Shulman and colleagues (1997) first noticed it by pooling nine PET studies of visual tasks against passive viewing; Raichle et al. (2001) gave it its name.',
      'Greicius and colleagues (2003) showed that its regions also fluctuate together at rest, using seeds in the posterior cingulate and ventral anterior cingulate cortex.',
      'In the lecture, it was active at rest and during mind-wandering and "turned off" during tasks, and its disruption has been linked to ADHD, autism, Alzheimer\'s disease, depression and schizophrenia.',
      'The dorsal attention network rises when you focus on an external task; this network falls then, and rises when your mind wanders.',
      'The network of medial prefrontal, posterior cingulate, precuneus and inferior parietal regions that is active at rest and during mind-wandering and deactivates during tasks.'],
    learn:'A large-scale brain network including medial prefrontal cortex, posterior cingulate cortex and precuneus, inferior parietal lobule, lateral temporal cortex and the hippocampal formation. It is most active at rest and during internally directed thought (mind-wandering, remembering, imagining the future, thinking about others) and decreases during externally focused tasks. It was discovered from task-induced decreases in PET (Shulman et al., 1997; named by Raichle et al., 2001) and confirmed with resting-state functional connectivity (Greicius et al., 2003). It is altered in ADHD, autism, Alzheimer\'s disease, depression and other disorders.' },

  { id:'anticorrelation', answer:'Anticorrelation', aliases:['anticorrelations','anticorrelated','anti-correlation','anti-correlated','negative correlation','negatively correlated','inverse correlation','negative functional connectivity'], cat:'connectivity', unit:'L7', source:'Lecture 7 study guide',
    clues:[
      'Fox and colleagues (2005) reported it at rest between the default network and attention regions, after regressing out the whole-brain average signal.',
      'Murphy and colleagues (2009) showed that global signal regression mathematically guarantees some of these, starting a long debate over which ones are real.',
      'In the lecture\'s critique of psychedelic studies, added noise weakened these between networks, which made the networks look more connected as the values moved toward zero.',
      'A correlation of 0 means two regions are unrelated; this means they are related, but move in opposite directions.',
      'A correlation below zero between two regions\' activity over time: when one goes up, the other goes down.'],
    learn:'A negative correlation between the activity time series of two regions (r between 0 and -1): when one is above its average, the other tends to be below. In resting-state fMRI the default mode network is often anticorrelated with task-positive networks such as the dorsal attention network, although global signal regression can create or exaggerate such negative values (Murphy et al., 2009). Added noise moves every correlation toward zero, so anticorrelations weaken, which can look like increased connectivity. The SAINT depression treatment targets the prefrontal site most anticorrelated with the subgenual cingulate.' },

  { id:'connectivity_matrix', answer:'Connectivity matrix', aliases:['connectivity matrices','correlation matrix','correlation matrices','functional connectivity matrix','FC matrix','adjacency matrix','connectome matrix'], cat:'connectivity', unit:'L7', source:'Lecture 7 (functional connectivity)',
    clues:[
      'Finn and colleagues (2015) showed that one of these, a 268-by-268 table from a single scan session, could pick out which of 126 people it came from.',
      'It is symmetric: for 100 regions it holds 4,950 unique correlations, each shown twice, one on each side of the diagonal.',
      'In the lecture\'s scan, sorting its rows and columns by network made blocks appear: regions in the same network correlated 0.38 on average, regions in different networks 0.12.',
      'A seed map shows one region\'s correlations with the whole brain; this table shows every region\'s correlation with every other region.',
      'A table (often a heat map) of the correlations between every pair of brain regions, with one row and one column per region.'],
    learn:'A square table whose rows and columns are brain regions and whose cells hold the connectivity (usually the correlation of BOLD time series) between each pair. It is symmetric, with N(N-1)/2 unique values. Sorting the regions by network reveals blocks of strong within-network correlation, and thresholding it gives a graph of nodes and edges for network analysis. Individual matrices are distinctive enough to identify people (Finn et al., 2015).' },

  { id:'common_input', answer:'Common input', aliases:['common driver','hidden driver','third variable','third-variable problem','common cause','shared input','common-input problem','third-area problem'], cat:'connectivity', unit:'L7', source:'Lecture 7 (the problem with functional connectivity)',
    clues:[
      'Adachi and colleagues (2012) combined macaque tract-tracing data with fMRI and found that areas with no direct anatomical link were correlated mainly because they received from, and unexpectedly projected to, the same areas.',
      'Partial correlation can expose it: regress the suspected source out of both time series, and their correlation drops toward zero.',
      'In the lecture\'s animation, area C sent its signal to areas A and B: A and B correlated at r = 0.80, and when C\'s connections were cut the correlation fell to 0.00.',
      'Head motion is a source of shared signal from outside the brain; this is a third brain area that drives both regions.',
      'The problem that two brain regions can be correlated without being connected, because a third region drives both of them.'],
    learn:'One reason functional connectivity does not imply a direct connection: if a third region (or any shared source) drives two regions, their activity will be correlated even though neither communicates with the other. This is the third-variable problem of correlation. Correlation also cannot reveal direction (A to B or B to A) or distinguish a direct link from a detour through another area. Testing causation requires intervening, for example by stimulating or inactivating a region.' },

  { id:'head_motion', answer:'Head motion', aliases:['head movement','head movements','motion artifact','motion artifacts','subject motion','in-scanner motion','in-scanner head motion','movement artifact'], cat:'connectivity', unit:'L7', source:'Lecture 7 (the problem with functional connectivity)',
    clues:[
      'Power and colleagues (2012) found that it weakens many long-distance correlations and strengthens short-distance ones, forcing them to revise earlier conclusions about how brain networks develop in childhood.',
      'It is usually summarized as framewise displacement, the shift from one brain image to the next, and images with large values are often discarded ("scrubbing").',
      'In the lecture\'s simulation, six brief jolts made two unconnected areas correlate at r = 0.40, and in one psychedelic study it was about 1.7 times as large on psilocybin as on placebo.',
      'Breathing adds a slow, brain-wide drift through blood CO2; this adds sudden jolts to the signal whenever the person moves.',
      'A source of spurious functional connectivity from outside the brain: the participant moving in the scanner, which can make unconnected regions look correlated.'],
    learn:'Movement of the participant\'s head during scanning. It shifts which tissue each voxel samples and changes the signal across many regions at once, so it can create false correlations (especially between nearby regions) and weaken real long-distance ones (Power et al., 2012; Van Dijk et al., 2012). Groups that move more, such as children, some patient groups and people on psychedelics, can therefore show connectivity differences that are partly artifact. Analyses regress out motion estimates and remove high-motion images.' },

  { id:'physiological_noise', answer:'Physiological noise', aliases:['physiological artifact','physiological artifacts','breathing artifact','respiratory artifact','respiration artifact','respiratory noise','cardiac noise','cardiac and respiratory noise'], cat:'connectivity', unit:'L7', source:'Lecture 7 (the problem with functional connectivity)',
    clues:[
      'Birn and colleagues (2006) showed that natural changes in breathing depth and rate produce BOLD fluctuations in a map that overlaps the default mode network.',
      'Slower or shallower breaths raise carbon dioxide in the blood, which widens blood vessels and lifts the BOLD signal almost everywhere at once; heartbeats add faster pulsations near large vessels.',
      'In the lecture\'s animation, a slow wave of blood CO2 added on top of the head movements brightened the whole brain and raised the correlation from 0.40 to 0.60.',
      'Head motion jolts the signal when the person moves; this comes from the body\'s own rhythms, even when the head is perfectly still.',
      'Fluctuations in the fMRI signal caused by the body\'s rhythms rather than by neural activity, which can create false functional connectivity.'],
    learn:'Changes in the BOLD signal caused by the body rather than by neural activity. Breathing alters blood CO2, which dilates or constricts vessels and shifts the signal across the brain, and the cardiac pulse moves tissue and fluid near large vessels. Because these effects are shared by many regions, they can make regions look functionally connected (Birn et al., 2006). Analyses record breathing and heart rate, or regress out signals from white matter and ventricles.' },

  { id:'network_disintegration', answer:'Network disintegration', aliases:['disintegration','loss of network integrity','reduced network integrity','reduced within-network connectivity','decreased within-network connectivity'], cat:'connectivity', unit:'L7', source:'Lecture 7 (psychedelics)',
    clues:[
      'Girn and colleagues\' 2026 mega-analysis (11 datasets, 5 drugs, 267 people) found it was mostly small, under 0.1 in correlation units, and consistent mainly in visual and somatomotor networks.',
      'Carhart-Harris et al. (2016) found it in all 12 resting-state networks they tested, significantly in 10, with drops of roughly 15 to 35%.',
      'In the lecture\'s LSD study (75 µg, 15 usable scans), a bigger drop in parahippocampal-retrosplenial connectivity went with stronger ego dissolution (r = -0.73).',
      'Desegregation is the between-network change, some pairs of networks moving together more; this is the within-network change, a network\'s own regions moving together less.',
      'The reported psychedelic effect in which regions within the same resting-state network become less correlated with one another.'],
    learn:'A claim from psychedelic fMRI research (Carhart-Harris et al., 2016, LSD): within resting-state networks, the regions\' BOLD signals move together less on the drug. It is paired with "desegregation," in which some pairs of networks become more coupled. Critics note that people move more on psychedelics, and that added noise shrinks within-network correlations and weakens anticorrelations, mimicking the pattern. A 2026 mega-analysis (Girn et al.) found only small, selective drops, consistent mainly in visual and somatomotor networks.' },


  /* ---------------------------- LECTURE 8 ---------------------------- */
  { id:'sensation', answer:'Sensation', aliases:['sensations','sensory transduction','sensing'], cat:'vision', unit:'L8', source:'Lecture 8 (sensation and perception)',
    clues:[
      'Gustav Fechner\'s psychophysics (1860) set out to measure its lawful relation to physical stimulus intensity, building on Weber\'s work on just-noticeable differences.',
      'Its receptors adapt: a steady stimulus, like the pressure of clothing on the skin, soon produces a weaker and weaker signal.',
      'The lecture\'s primrose, photographed as a bee sees it, showed that what we can take in is limited by our receptors: its ultraviolet markings are invisible to humans.',
      'Perception is awareness of the input and its link to stored knowledge; this is the earlier step of translating physical energy into neural codes.',
      'The translation of external information (light, sound, touch, odor) into neural signals by the sense organs.'],
    learn:'The detection of physical energy (light, sound, chemicals, pressure) by sensory receptors and its translation into neural codes. In the lecture\'s definition, sensation is the input stage and perception is the awareness and interpretation of that input, linked to stored knowledge. Sensation constrains perception (we cannot see the ultraviolet patterns that bees see on flowers), but cognitive factors also shape what we perceive.' },

  { id:'perception', answer:'Perception', aliases:['perceptions','perceiving','perceptual experience','percept','percepts'], cat:'vision', unit:'L8', source:'Lecture 8 (sensation and perception)',
    clues:[
      'Helmholtz described it as "unconscious inference": the brain\'s best guess about what in the world caused the pattern on the senses.',
      'Because the same image on the retina could come from many different scenes, it depends on assumptions and context as well as on the input itself.',
      'The lecture\'s example was "the dress": one photo looked blue and black to some people and white and gold to others, depending on their implicit assumptions about the lighting.',
      'Sensation translates physical energy into neural codes; this is the awareness of that input and its link to stored knowledge.',
      'The awareness and interpretation of sensory input, linked to stored knowledge and shaped by expectations and context.'],
    learn:'The awareness and interpretation of sensory input, linking it to stored knowledge. Perception is constrained by sensation but also shaped by cognitive factors such as expectations, context and attention, which is why one stimulus can look different to different people (the blue-and-black or white-and-gold dress, explained by different assumptions about the illumination; Witzel et al., 2017). High-level perception includes recognizing objects, faces, places, motion and color, with specialized regions along the visual hierarchy.' },

  { id:'multimodal_area', answer:'Multimodal association cortex', aliases:['multimodal area','multimodal areas','multimodal cortex','multimodal association area','association cortex','association areas','polymodal cortex','multisensory cortex','multisensory area'], cat:'anatomy', unit:'L8', source:'Lecture 8 (how are sensory systems organized?)',
    clues:[
      'Examples include the superior temporal sulcus, where some neurons respond to faces and to voices and change their firing when the two are paired, and parts of the intraparietal and prefrontal cortex.',
      'It fills much of the cortex between the sensory areas, in the parietal, temporal and frontal lobes, and its neurons can fire more to a sight plus a sound than to either alone.',
      'On the lecture\'s map of how sensory systems are organized, it was the stage beyond the primary and secondary (higher) sensory areas: regions that receive input from several senses.',
      'Primary and secondary sensory areas each handle one sense; this cortex combines information from several.',
      'Cortex that receives and integrates input from more than one sensory modality.'],
    learn:'Regions of cortex that receive input from more than one sensory modality and integrate it. They lie beyond the primary sensory areas (the first cortical stage for each sense) and the secondary or higher sensory areas (still mostly one sense). Examples include parts of the superior temporal sulcus, posterior parietal cortex and prefrontal cortex. Their neurons can respond more strongly to combined inputs, such as a face and a voice, than to either alone.' },

  { id:'retina', answer:'Retina', aliases:['retinas','retinae','retinal','neural retina'], cat:'anatomy', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Ramón y Cajal\'s drawings of its stacked layers of cells, in animals from fish to mammals, helped him argue that signals flow through neurons in one direction.',
      'Its output neurons, the ganglion cells, send their axons out through the optic disc, creating the blind spot; about a million of them form each optic nerve.',
      'In the lecture it was the first stage of the ascending visual pathway, sending input to the LGN and also directly to the superior colliculus for the visuomotor system.',
      'The LGN is the thalamic relay for vision; this is the sheet of tissue at the back of the eye where light is first turned into neural signals.',
      'The layer of light-sensitive tissue lining the back of the eye, containing the photoreceptors (rods and cones) and the neurons that send visual signals to the brain.'],
    learn:'The light-sensitive layer at the back of the eye, actually part of the central nervous system. Photoreceptors (rods and cones) transduce light; bipolar and ganglion cells process it, and ganglion cell axons form the optic nerve. Each retina sees both visual hemifields: its nasal half receives light from the same-side field and its temporal half from the opposite field. Its main targets are the LGN of the thalamus (on the way to V1) and the superior colliculus.' },

  { id:'lgn', answer:'Lateral geniculate nucleus', aliases:['LGN','lateral geniculate','lateral geniculate body','lateral geniculate nuclei','dorsal lateral geniculate nucleus','dLGN'], cat:'anatomy', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Its name means "knee-shaped," for its bend; in primates its layers divide into magnocellular layers 1 and 2, carrying motion and coarse form, and parvocellular layers 3 to 6, carrying color and fine detail.',
      'Each of its layers receives input from only one eye, and each one (left or right) represents only the opposite half of the visual field.',
      'In the lecture its layers alternated between the eyes: the opposite eye feeds layers 1, 4 and 6, and the same-side eye layers 2, 3 and 5.',
      'The superior colliculus receives retinal input for guiding eye movements; this thalamic nucleus relays retinal input to primary visual cortex.',
      'The visual relay nucleus of the thalamus, between the retina and primary visual cortex.'],
    learn:'The thalamic nucleus that relays visual signals from the retina to primary visual cortex (V1), forming the retino-geniculo-striate pathway. Each LGN represents the contralateral visual hemifield. It has six layers, each receiving input from one eye (contralateral eye: layers 1, 4 and 6; ipsilateral eye: 2, 3 and 5); layers 1 and 2 are magnocellular and 3 to 6 parvocellular. Its neurons have center-surround receptive fields like those of retinal ganglion cells, and it receives strong feedback from cortex.' },

  { id:'thalamus', answer:'Thalamus', aliases:['thalami','thalamic','thalamic nuclei','thalamic relay','dorsal thalamus'], cat:'anatomy', unit:'L8', source:'Lecture 8 study guide', lab:'MRI_Explorer.html',
    clues:[
      'To stop the shaking of essential tremor, surgeons destroy a tiny spot in it (the ventral intermediate nucleus), today often with focused ultrasound instead of an incision.',
      'Most senses have their own relay nucleus here: the lateral geniculate for vision, the medial geniculate for hearing, and the ventral posterior nuclei for touch.',
      'The lecture called it the gateway to the cortex: every sensory input reaches cortex through it except smell.',
      'The LGN is one of its nuclei, dedicated to vision; this is the whole paired structure that relays nearly all sensory input to cortex.',
      'The paired structure at the center of the brain that relays sensory signals (all except olfaction) to the cortex.'],
    learn:'A paired gray-matter structure above the brainstem, made of many nuclei, that relays and regulates information reaching the cortex. Every sensory system except olfaction passes through a thalamic relay nucleus on its way to cortex (vision: LGN; hearing: medial geniculate nucleus; touch: ventral posterior nuclei). It also takes part in motor loops, attention and arousal, and receives massive feedback from cortex. Destroying a small part of it (thalamotomy) relieves tremor.' },

  { id:'superior_colliculus', answer:'Superior colliculus', aliases:['superior colliculi','SC','optic tectum','tectum'], cat:'anatomy', unit:'L8', source:'Lecture 8 (thalamus: gateway to the cortex)',
    clues:[
      'In blindsight, where patients with V1 damage can point to objects they say they cannot see, its pathway from the retina is one of the routes thought to carry the information.',
      'Its layers hold a map of visual space aligned with maps of sound and touch, and stimulating a point in it moves the eyes toward the matching location.',
      'In the lecture it was the example of retinal input that bypasses the thalamus: the retina projects to it directly, for the visuomotor system.',
      'The LGN relays visual input to cortex for seeing; this midbrain structure uses visual input to orient the eyes and head.',
      'The midbrain structure that receives direct input from the retina and controls eye movements toward visual targets.'],
    learn:'A layered structure on the roof of the midbrain (tectum). It receives direct input from the retina and from cortex, contains aligned maps of visual, auditory and body space, and drives orienting movements of the eyes and head, such as saccades. In the lecture it was the example of a sensory pathway that reaches a subcortical target directly rather than through the thalamus to cortex.' },

  { id:'retinogeniculostriate', answer:'Retino-geniculo-striate pathway', aliases:['retinogeniculostriate pathway','retino-geniculo-striate','geniculostriate pathway','geniculostriate','retinogeniculate pathway','retinogeniculocortical pathway','primary visual pathway','ascending visual pathway'], cat:'vision', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Damage anywhere along it after the optic chiasm causes loss on the same side of the visual field in both eyes (a homonymous defect), a pattern neurologists use to locate the lesion.',
      'About 90% of the optic nerve\'s fibers take this route; the rest go to targets such as the superior colliculus.',
      'In the lecture it was the main route from the eye to cortex, with one relay in the thalamus before the first cortical stage.',
      'The route from the retina to the superior colliculus serves eye movements; this route through the thalamus serves conscious seeing.',
      'The main visual pathway from the eye, through the thalamic relay, to primary visual cortex.'],
    learn:'The main ascending visual pathway. Retinal ganglion cells send axons through the optic nerve, the optic chiasm (where fibers from the nasal half of each retina cross) and the optic tract to the lateral geniculate nucleus (LGN) of the thalamus, whose axons travel in the optic radiations to striate cortex (V1). As a result each hemisphere receives the opposite visual hemifield from both eyes.' },

  { id:'v1', answer:'Primary visual cortex', aliases:['V1','striate cortex','BA17','primary visual area','calcarine cortex','area V1','visual area V1'], cat:'anatomy', unit:'L8', source:'Lecture 8 (retinotopy in primary visual cortex)', lab:'Cortex_Explorer.html',
    clues:[
      'Its other name comes from a stripe of myelinated fibers visible to the naked eye in cut tissue, noticed by the medical student Francesco Gennari in 1776.',
      'It lies on the inner surface of the occipital lobe, wrapped around a deep horizontal fold, with the upper visual field below the fold and the lower field above it.',
      'Tootell and colleagues (1982) injected a monkey with radioactive deoxyglucose while it viewed a target pattern, then "developed" this area like a photograph and found the pattern laid out on it.',
      'Extrastriate areas lie beyond it and specialize in features like color and motion; this area is the first cortical stage, receiving its input from the LGN.',
      'The first cortical stage of visual processing, in the occipital lobe, which receives input from the LGN and holds a retinotopic map of the opposite visual field.'],
    learn:'The first cortical area for vision (Brodmann area 17, striate cortex), along the calcarine sulcus in the occipital lobe. It receives input from the LGN, contains a precise retinotopic map of the contralateral visual hemifield with a magnified fovea, and has neurons tuned to orientation, spatial frequency, color, binocular disparity and direction of motion (simple and complex cells). Its output goes to extrastriate areas along the dorsal and ventral streams. Damage causes blindness in the corresponding part of the visual field.' },

  { id:'extrastriate', answer:'Extrastriate cortex', aliases:['extrastriate','extrastriate visual cortex','extrastriate areas','extrastriate visual areas','prestriate cortex','visual association cortex','higher visual areas'], cat:'anatomy', unit:'L8', source:'Lecture 8 (multiple visual areas in extrastriate cortex)',
    clues:[
      'Felleman and Van Essen\'s classic 1991 diagram arranged its areas in the monkey into a hierarchy many levels deep, linked by hundreds of connections.',
      'Many of its areas hold their own map of the visual field, with receptive fields that grow larger and maps that grow coarser at each step up from V1.',
      'The lecture\'s flat map of a macaque\'s right hemisphere showed about 32 visual areas, spread across the occipital, parietal, temporal and even frontal lobes.',
      'Striate cortex (V1) is the first cortical stage for vision; this term covers the visual areas beyond it, such as V2, V3, V4 and MT.',
      'The visual areas outside primary visual cortex, including V2, V3, V4 and MT.'],
    learn:'All the visual cortical areas beyond primary visual cortex (striate cortex, V1): V2, V3, V4, MT and many more, about 30 in the macaque, extending into parietal and temporal cortex. They form a hierarchy along the dorsal and ventral streams, with larger receptive fields and coarser, less retinotopic maps at higher levels, and some specialize in particular features such as color (V4) or motion (MT).' },

  { id:'retinotopy', answer:'Retinotopy', aliases:['retinotopic map','retinotopic maps','retinotopic mapping','retinotopic organization','retinotopic','visuotopy','visuotopic map','visual field map','visual field maps'], cat:'vision', unit:'L8', source:'Lecture 8 (retinotopic mapping)',
    clues:[
      'Tatsuji Inouye (1909) and Gordon Holmes (1918) made the first accurate charts of it in humans, from the blind regions of soldiers with bullet wounds to the occipital lobe.',
      'Mapping it with fMRI uses a slowly moving stimulus, such as a rotating wedge, an expanding ring or a drifting bar, so that the time each voxel responds reveals the part of the visual field it represents.',
      'In the lecture, recordings from neighboring sites in visual cortex found neighboring receptive fields, and fMRI with a moving bar revealed several such maps side by side: V1, V2 and V3.',
      'Topographic organization is the general principle of orderly maps (somatotopy, tonotopy); this is the version for vision.',
      'The orderly mapping of the visual field onto visual cortex, so that neighboring points in the visual field are represented by neighboring neurons.'],
    learn:'The orderly mapping of the visual field (and thus the retina) onto a visual structure, so that neighboring locations in space are represented by neighboring neurons. V1, V2, V3 and many higher areas each contain a map of the contralateral visual field; maps in neighboring areas are mirror images, and the reversals mark the borders between areas. It is measured in animals with recordings or deoxyglucose (Tootell et al., 1982) and in humans with fMRI using moving bars, wedges and rings (population receptive field mapping). Maps become coarser in higher areas.' },

  { id:'foveal_magnification', answer:'Foveal magnification', aliases:['cortical magnification','cortical magnification factor','magnification factor','foveal magnification factor','foveal overrepresentation','foveal over-representation'], cat:'vision', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Daniel and Whitteridge (1961) first quantified it in monkey V1 as the millimeters of cortex devoted to each degree of visual angle.',
      'It follows roughly an inverse relation with distance from the center of gaze: moving twice as far out roughly halves the amount of cortex per degree.',
      'In the lecture\'s pRF clips, the central 4 degrees of vision filled about as much of V1 as everything from 4 to 8 degrees.',
      'Receptive fields grow toward the periphery; this is the complementary fact that the center of gaze gets far more cortex per degree of visual field.',
      'The over-representation of the center of gaze in visual cortex: much more cortex per degree of visual field at the center than in the periphery.'],
    learn:'The disproportionate amount of visual cortex devoted to the center of gaze (the fovea). In V1 the cortical magnification factor (millimeters of cortex per degree of visual field) is highest at the fovea and falls with eccentricity, so the central few degrees occupy a large fraction of V1. It parallels the dense packing of cones and ganglion cells in the fovea and the small receptive fields there, and it is why vision is sharpest where we look.' },

  { id:'prf', answer:'Population receptive field', aliases:['pRF','pRFs','population receptive fields','pRF mapping','population receptive field mapping','population receptive field model','pRF model'], cat:'vision', unit:'L8', source:'Lecture 8 (mapping visual areas in humans with fMRI)',
    clues:[
      'Kay and colleagues (2013) added a compressive exponent to its model, because a voxel\'s response grows less than linearly as the stimulus covers more of its field.',
      'Dumoulin and Wandell\'s 2008 model predicts a voxel\'s time series from where the stimulus was at every moment, delayed and smoothed by the hemodynamic response, and searches thousands of positions and sizes for the best match.',
      'In the lecture\'s clips a checkerboard bar swept the screen in eight directions, and each voxel\'s estimate grew larger with distance from the center of gaze and from V1 to V2 to V3.',
      'A single neuron responds to its own small patch of space; this is the combined patch covered by the hundreds of thousands of neurons in one fMRI voxel.',
      'The region of the visual field that drives the neurons within one fMRI voxel, estimated by fitting a model to responses to a moving bar.'],
    learn:'The region of the visual field that drives the population of neurons in one fMRI voxel. Dumoulin and Wandell (2008) model it as a 2-D Gaussian with a center and a size, and estimate it by finding the Gaussian whose predicted response (the stimulus overlap, delayed and smoothed by the hemodynamic response) best matches the voxel\'s measured time series during a moving-bar experiment. Mapping every voxel\'s pRF center gives polar angle and eccentricity maps, and its size shows how receptive fields grow with eccentricity and up the visual hierarchy.' },

  { id:'polar_angle', answer:'Polar angle', aliases:['polar angle map','polar angle maps','polar angle mapping','polar angle reversal','polar angle reversals','angle map','phase reversal','meridian reversal'], cat:'vision', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Sereno and colleagues (1995) mapped it with a slowly rotating, flickering checkerboard and computed "visual field sign" to draw the borders of several human visual areas for the first time.',
      'Its full range is 360 degrees around fixation, and the maps in each hemisphere cover only the 180 degrees on the opposite side.',
      'In the lecture\'s flattened maps, the colors coding it ran in bands that reversed direction, and each reversal marked a border between V1, V2 and V3.',
      'Eccentricity is distance from the center of gaze; this is the direction around it, like the hands of a clock.',
      'The direction of a location in the visual field around the center of gaze; reversals in its cortical map mark the borders between visual areas.'],
    learn:'One of the two coordinates of a retinotopic map: the angle of a location around the fixation point (eccentricity, the distance from fixation, is the other). In fMRI it is mapped with a rotating wedge or a pRF model. On the cortical surface the representation of polar angle reverses at the vertical and horizontal meridians, so neighboring visual areas are mirror images, and the reversals are used to draw the borders between V1, V2 and V3 (Sereno et al., 1995).' },

  { id:'dorsal_stream', answer:'Dorsal stream', aliases:['dorsal pathway','dorsal visual stream','dorsal visual pathway','where pathway','how pathway','where/how pathway','where stream','how stream','occipitoparietal pathway','parietal pathway'], cat:'vision', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Ungerleider and Mishkin (1982) defined it in monkeys: lesions of posterior parietal cortex impaired a landmark task (choosing the cover nearer a marker) but not object discrimination.',
      'Neurons along it in posterior parietal cortex fire as an animal prepares to reach, grasp or move its eyes, coding locations relative to the eyes, head or hand.',
      'In the lecture it carried spatial perception, motion and vision for action from occipital cortex up into the parietal lobe; damage to it causes optic ataxia.',
      'The ventral stream into the temporal lobe identifies what an object is; this stream into the parietal lobe works out where it is and how to act on it.',
      'The visual pathway from occipital to parietal cortex specialized for spatial location, motion and guiding actions.'],
    learn:'The visual pathway running from V1 through occipital cortex into the posterior parietal lobe: the "where" pathway (Ungerleider and Mishkin) or "how" pathway (Goodale and Milner). It processes spatial location, motion (including area MT) and the visual guidance of actions such as reaching and grasping. Damage produces deficits such as optic ataxia, Bálint\'s syndrome and akinetopsia, while object recognition can be spared. Receptive fields grow and retinotopy weakens along it.' },

  { id:'ventral_stream', answer:'Ventral stream', aliases:['ventral pathway','ventral visual stream','ventral visual pathway','what pathway','what stream','what system','occipitotemporal pathway','temporal pathway'], cat:'vision', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'In Ungerleider and Mishkin\'s monkeys, lesions of inferior temporal cortex impaired learning which of two objects hid a reward, but spared the landmark task.',
      'Its neurons grow more selective and more tolerant at each step, ending in inferotemporal cells that respond to a face or object across changes in position, size and viewpoint.',
      'In the lecture it carried shape, color, texture, object recognition and categorization, with links to memory, into the temporal lobe; damage to it causes visual agnosia.',
      'The dorsal stream into the parietal lobe handles where things are and how to act on them; this stream into the temporal lobe identifies what they are.',
      'The visual pathway from occipital to inferior temporal cortex specialized for recognizing objects, faces, colors and shapes.'],
    learn:'The visual pathway running from V1 through V2, V4 and lateral occipital cortex into the inferior temporal lobe: the "what" pathway. It supports recognition of shape, color, texture, objects, faces and places, with links to memory, and contains category-selective regions such as the FFA and PPA. Receptive fields grow and selectivity becomes more abstract along it. Damage causes visual agnosia, prosopagnosia or achromatopsia, while visually guided action can be spared.' },

  { id:'mt', answer:'Area MT', aliases:['MT','V5','MT+','hMT+','hMT','MT/V5','V5/MT','area V5','visual area V5','middle temporal area','visual area MT','middle temporal visual area','MT complex'], cat:'anatomy', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Dubner and Zeki (1971) found that most of its neurons in the macaque prefer one direction of motion, in a patch on the back bank of the superior temporal sulcus.',
      'Its neurons are tuned to the direction and speed of motion, are largely indifferent to color, and respond strongly even at very low contrast.',
      'In the lecture\'s localizer, voxels that responded more to moving dots than to the same dots standing still clustered in it, on the lateral surface near the junction of the occipital and temporal lobes.',
      'V4 in the ventral stream prefers color; this area in the dorsal stream prefers motion.',
      'The extrastriate visual area specialized for motion, whose damage causes akinetopsia.'],
    learn:'An extrastriate visual area (also called V5; in humans hMT+ or the MT complex) on the lateral occipito-temporal surface, part of the dorsal stream. Nearly all of its neurons are selective for the direction and speed of motion. In fMRI it responds more to moving than to stationary stimuli (the motion localizer). Bilateral damage causes akinetopsia (motion blindness), and microstimulating its direction-tuned neurons biases monkeys\' motion judgments (Salzman, Britten and Newsome, 1990), so its activity is needed for normal motion perception and can drive it.' },

  { id:'functional_localizer', answer:'Functional localizer', aliases:['localizer','localizers','localiser','functional localiser','functional localizers','localizer scan','localizer task','localizer experiment'], cat:'decoding', unit:'L8', source:'Lecture 8 (functional specialization in human visual cortex)',
    clues:[
      'Saxe, Brett and Kanwisher (2006) defended the practice against critics, arguing that defining a region separately in each person beats averaging anatomy across people whose specialized areas lie in different places.',
      'It is run as separate scans so that the voxels chosen with it are independent of the data later used to test hypotheses, which avoids "double dipping."',
      'The lecture showed two: color versus grayscale Mondrians to find V4, and moving versus stationary dots to find MT, alternating in 16-second blocks.',
      'A region of interest is the set of voxels you analyze; this is the separate experiment you run to define it in each person.',
      'A short, simple fMRI experiment used to find a region defined by its responses (such as the FFA, V4 or MT) in each participant before the main experiment.'],
    learn:'A simple fMRI contrast run to identify a functional region in each participant: faces vs objects for the FFA, color vs grayscale for V4, moving vs static dots for MT, or a moving bar for retinotopic areas. The voxels it identifies become a region of interest for testing hypotheses with independent data from the main experiment. This avoids circular analysis and allows for differences in where functional areas lie in different brains.' },

  { id:'akinetopsia', answer:'Akinetopsia', aliases:['motion blindness','cerebral akinetopsia','visual motion blindness'], cat:'lesion', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Zihl, von Cramon and Mai described the classic case in 1983: patient L.M., who after damage to both sides of the brain had trouble pouring tea because the liquid looked frozen, like a glacier.',
      'Patients see the world as a series of still snapshots, with objects seeming to jump from one place to another, while color, form and acuity can be normal.',
      'In the lecture it followed bilateral V5 lesions, and "motion" became something the patient had to infer from changes in position.',
      'Achromatopsia is the loss of color perception after V4 damage; this is the loss of motion perception after damage to MT.',
      'The loss of motion perception caused by damage to visual area MT/V5.'],
    learn:'Impaired perception of visual motion caused by cortical damage, classically bilateral lesions of area MT/V5 near the occipito-temporal junction. Patient L.M. (Zihl et al., 1983) saw moving things as a series of static positions: pouring tea looked like a frozen arc, and cars seemed to jump from place to place. Other visual functions such as color and form can be spared, a dissociation that supports MT\'s specialization for motion.' },

  { id:'achromatopsia', answer:'Achromatopsia', aliases:['cerebral achromatopsia','cortical achromatopsia','central achromatopsia','cortical color blindness','cortical colour blindness','hemiachromatopsia'], cat:'lesion', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Oliver Sacks described a painter, "Mr. I.," who after a car accident found food so lifeless that he turned to black olives, white rice, black coffee and yogurt.',
      'It follows damage to the lingual and fusiform gyri on the underside of the occipital lobe; damage on one side takes the color out of only the opposite half of the visual field.',
      'In the lecture, a left V4 lesion drained the color from the right half of the visual field, and drawings by such patients showed that knowledge of shape is spared.',
      'Ordinary color blindness comes from missing or faulty cone pigments in the eye; this loss of color comes from damage to the cortex.',
      'Impaired color perception caused by cortical damage (often to V4), so that the world looks gray.'],
    learn:'Loss of color perception caused by damage to visual cortex, typically the ventral occipito-temporal region including area V4 (lingual and fusiform gyri). The world appears in shades of gray, while form and motion perception can be intact. A one-sided lesion causes hemiachromatopsia, loss of color in the opposite visual hemifield. It differs from common inherited color blindness (missing or altered cone pigments) and from congenital achromatopsia, a rare inherited retinal disorder in which the cones do not work.' },

  { id:'ffa', answer:'Fusiform face area', aliases:['FFA','fusiform face region','face area','face-selective cortex','mFus-faces','pFus-faces'], cat:'anatomy', unit:'L8', source:'Lecture 8 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Kanwisher, McDermott and Chun named it in 1997, after finding a region, usually in the right hemisphere, that responded more to one category of picture than to objects, houses or scrambled versions.',
      'Its response is at least twice as strong to its preferred category as to other objects, drops somewhat when the pictures are turned upside down, and in most people is larger on the right.',
      'In the lecture, electrically stimulating it made a patient\'s view of his doctor "metamorphose," while objects and written words stayed the same (Parvizi et al., 2012).',
      'The parahippocampal place area responds most to scenes and buildings; this region, lateral to it on the underside of the temporal lobe, responds most to faces.',
      'The region of ventral temporal cortex that responds more to faces than to other objects, known by three letters.'],
    learn:'A region on the lateral fusiform gyrus of the ventral temporal lobe, usually larger in the right hemisphere, that responds more strongly to faces than to other objects (Kanwisher, McDermott and Chun, 1997). It is identified in each person with a localizer (faces vs objects or houses). Damage near it is associated with prosopagnosia, and electrically stimulating it distorts perceived faces (Parvizi et al., 2012), evidence that it plays a causal role in face perception.' },

  { id:'ppa', answer:'Parahippocampal place area', aliases:['PPA','parahippocampal place region','place area','scene-selective cortex','place-selective cortex'], cat:'anatomy', unit:'L8', source:'Lecture 8 (faces and place: fMRI)', lab:'Cortex_Explorer.html',
    clues:[
      'Epstein and Kanwisher (1998) found that it responded strongly even to pictures of empty rooms with no objects in them, but hardly at all to faces.',
      'It responds to the layout of a scene, the shape of the surrounding space, more than to the objects in it, and is engaged when people recognize landmarks and find their way.',
      'On the lecture\'s fMRI slide it lay just medial to the face-selective fusiform region and preferred pictures of buildings and landscapes.',
      'The fusiform face area prefers faces; this region on the medial underside of the temporal lobe prefers scenes and places.',
      'The region of ventral temporal cortex that responds more to scenes and places than to faces or objects.'],
    learn:'A region of the posterior parahippocampal gyrus and nearby collateral sulcus that responds more to scenes and places (rooms, buildings, landscapes) than to faces or objects (Epstein and Kanwisher, 1998). It represents the spatial layout of the environment and is involved in recognizing places and in navigation. It lies medial to the fusiform face area in ventral temporal cortex.' },

  { id:'prosopagnosia', answer:'Prosopagnosia', aliases:['face blindness','face-blindness','acquired prosopagnosia','face agnosia','facial agnosia'], cat:'lesion', unit:'L8', source:'Lecture 8 (prosopagnosia and the FFA)',
    clues:[
      'Joachim Bodamer coined its name in 1947 from two Greek roots, after examining soldiers with brain wounds from World War II.',
      'A developmental form with no brain injury affects roughly 2% of people, many of whom do not realize it until adulthood.',
      'In the lecture, patients with bilateral fusiform lesions could not recognize people by their faces but could the moment they spoke, and a farmer could no longer recognize his cows.',
      'Visual agnosia impairs recognizing objects in general; this impairs recognizing faces in particular, while voices and objects can still be recognized.',
      'The inability to recognize familiar faces, despite normal vision and intact recognition of people by their voices.'],
    learn:'An impairment in recognizing faces, including familiar ones and sometimes one\'s own, despite intact vision, intellect and object recognition. People can still be recognized by voice, gait or clothing. Acquired prosopagnosia follows damage to ventral occipito-temporal cortex, often bilateral fusiform lesions near the FFA; a developmental form occurs without brain injury. Cases such as the farmer who also could not recognize his cows (Assal et al., 1984) raise the question of whether the deficit is truly specific to faces.' },

  { id:'visual_agnosia', answer:'Visual agnosia', aliases:['agnosia','agnosias','visual agnosias','visual object agnosia','object agnosia'], cat:'lesion', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Sigmund Freud coined its general name in his 1891 book on aphasia; years earlier, Hermann Munk had described "mind blindness" in dogs with occipital lesions.',
      'The patient can see the object and describe its parts, and can often name it as soon as they touch it or hear it, so the problem is neither blindness nor a naming deficit.',
      'In the lecture it followed ventral stream lesions and impaired object recognition while sparing visually guided action, the mirror image of optic ataxia.',
      'Prosopagnosia is a recognition failure limited to faces; this is a failure to recognize objects in general by sight.',
      'An impairment in recognizing objects by sight that is not explained by problems in elementary vision, language or memory.'],
    learn:'A failure to recognize objects by sight despite adequate elementary vision (acuity, color, motion), language and general intellect; the same object can often be identified by touch or sound. It follows damage to the ventral visual stream (occipito-temporal cortex), usually on both sides. Lissauer (1890) divided it into apperceptive agnosia (the patient cannot form a coherent percept, and so cannot copy or match shapes) and associative agnosia (the patient can perceive and copy but cannot attach meaning).' },

  { id:'associative_agnosia', answer:'Associative agnosia', aliases:['associative visual agnosia','associative object agnosia'], cat:'lesion', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Lissauer (1890) described it as the failure of recognition\'s second stage, and Teuber later called it a normal percept "stripped of its meaning."',
      'Patients\' copies are accurate but slow and slavish, line by line, and the damage usually lies on the underside of the occipito-temporal cortex, often on both sides.',
      'In the lecture\'s definition, the patient sees the object well enough to draw it but cannot identify it.',
      'In apperceptive agnosia the patient cannot form a coherent percept, so cannot copy a shape; in this type the percept is formed but cannot be linked to its meaning.',
      'A visual agnosia in which a patient can perceive and copy an object but cannot recognize it.'],
    learn:'A form of visual agnosia in which perception is relatively intact (the patient can copy a drawing or match identical objects) but the percept cannot be linked to stored knowledge about what the object is or does. The patient may draw an object accurately yet be unable to name it, while recognizing it by touch. It is associated with occipito-temporal damage, often on both sides or in the left hemisphere. Contrast with apperceptive agnosia, a failure at the perceptual stage.' },

  { id:'apperceptive_agnosia', answer:'Apperceptive agnosia', aliases:['apperceptive visual agnosia','visual form agnosia','form agnosia'], cat:'lesion', unit:'L8', source:'Lecture 8 study guide',
    clues:[
      'Patient D.F., who developed it after carbon monoxide poisoning, could not report the orientation of a slot yet could smoothly post a card through it (Goodale and Milner).',
      'Patients fail even simple shape tests, such as copying a drawing, matching two shapes or telling a square from a rectangle, despite normal acuity and color vision.',
      'In the lecture\'s definition it is a profound impairment of visual perception: the patient cannot tell an X from an O.',
      'In associative agnosia the patient can copy an object but not name it; in this type the patient cannot even form a coherent percept to copy.',
      'A visual agnosia in which basic visual features are seen but cannot be put together into the perception of a whole shape or object.'],
    learn:'A form of visual agnosia in which the patient cannot integrate elementary visual features into a coherent shape or object, even though acuity, brightness and color perception may be normal. Patients cannot copy drawings, match shapes or distinguish simple forms (an X from an O). It often follows diffuse damage to occipital cortex, as from carbon monoxide poisoning (patient D.F., whose visually guided actions were nonetheless accurate). Contrast with associative agnosia, in which the percept is formed but cannot be linked to meaning.' },

  { id:'optic_ataxia', answer:'Optic ataxia', aliases:['visuomotor ataxia','misreaching','visual ataxia'], cat:'lesion', unit:'L8', source:'Lecture 8 (patient dissociations in support of two-stream hypothesis)',
    clues:[
      'Bálint coined its name in 1909 for a patient whose right hand went astray under visual guidance, yet touched named parts of his own body accurately.',
      'Patients reach to the wrong place and fail to shape the hand to an object\'s size and orientation, usually worse in peripheral vision than at the point of gaze.',
      'In the lecture it followed dorsal stream lesions: visually guided reaching was impaired even though the patient recognized the objects, a loss of vision for action.',
      'Visual agnosia impairs recognizing objects while sparing reaching for them; this impairs reaching for objects while sparing recognizing them.',
      'The inability to reach accurately for objects under visual guidance, despite normal strength and object recognition, after posterior parietal damage.'],
    learn:'A deficit in visually guided reaching and grasping after damage to posterior parietal cortex (the dorsal stream), despite normal strength, coordination and object recognition. Patients misreach for objects, especially in peripheral vision, and fail to shape the hand appropriately. It is part of Bálint\'s syndrome. The name combines a- (without) and taxis (orderly movement). Its double dissociation with visual agnosia supports the two-streams hypothesis.' },

  { id:'balint', answer:'Bálint\'s syndrome', aliases:['Balint syndrome','Balint-Holmes syndrome','Balints','Balint'], cat:'lesion', unit:'L8', source:'Lecture 8 (Bálint\'s syndrome)',
    clues:[
      'A Hungarian neurologist described it in 1909, and Gordon Holmes later reported similar cases among World War I soldiers with bullet wounds to both sides of the back of the brain.',
      'Its three parts are a fixed, "sticky" gaze (ocular apraxia), inaccurate reaching under visual guidance, and seeing only one object at a time.',
      'In the lecture it followed bilateral parieto-occipital damage, and the patient video showed misreaching, impaired depth perception and simultanagnosia.',
      'Optic ataxia alone is misreaching; this syndrome combines misreaching with an inability to see more than one object at a time and to shift gaze at will.',
      'The syndrome after bilateral parieto-occipital damage that combines simultanagnosia, optic ataxia and difficulty moving the eyes to a new target.'],
    learn:'A syndrome caused by bilateral damage to parieto-occipital (dorsal stream) cortex, described by Rezső Bálint (1909). It has three components: simultanagnosia (perceiving only one object at a time), optic ataxia (misreaching under visual guidance) and ocular apraxia (difficulty voluntarily shifting gaze to a new target). Patients may also misjudge depth and distance, while single objects can still be recognized.' },

  { id:'simultanagnosia', answer:'Simultanagnosia', aliases:['simultagnosia','simultaneous agnosia','dorsal simultanagnosia'], cat:'lesion', unit:'L8', source:'Lecture 8 (Bálint\'s syndrome)',
    clues:[
      'Wolpert named it in 1924 for a patient who could describe the details of a picture but not what the whole scene was about.',
      'Shown a large letter made of small letters, patients often name only the small ones, and they can fail Ishihara color plates while still naming the colors.',
      'In the lecture it was the last part of the patient video on bilateral parieto-occipital damage, after the clips on depth perception and misreaching.',
      'Visual agnosia is failing to recognize an object even when it is seen alone; in this condition each single object is recognized, but several cannot be seen together.',
      'The inability to perceive more than one object at a time, one of the three parts of Bálint\'s syndrome.'],
    learn:'The inability to perceive more than one object (or part of a scene) at a time, even though each object can be recognized when seen alone. Patients cannot grasp the overall meaning of a complex scene and may see only the local elements of a figure. The dorsal form is a component of Bálint\'s syndrome, after bilateral parieto-occipital damage, and is thought to reflect a severe limit on spatial attention.' },


  /* ---------------------------- LECTURE 9 ---------------------------- */
  { id:'necessity', answer:'Necessity', aliases:['necessary','necessary condition','test of necessity','necessity test','causal necessity'], cat:'methods', unit:'L9', source:'Lecture 9 study guide',
    clues:[
      'Broca\'s 1861 patient Leborgne, who lost fluent speech after left frontal damage, was the classic evidence of this kind for speech; in genetics the matching test is a knockout.',
      'It can be shown only by removing or disrupting something: a lesion, an inactivating drug, an optogenetic silencer or a TMS pulse.',
      'In the lecture, prosopagnosia after damage near the FFA was the evidence of this kind for faces: without the region, face recognition fails.',
      'Sufficiency is shown by driving a region and producing the function; this is shown by disrupting a region and watching the function fail.',
      'The property of being required for a function: if the region is disrupted, the function fails.'],
    learn:'A brain region is necessary for a function if the function fails when the region is damaged or disrupted. It is tested by removing or silencing the region: lesions in patients, inactivation in animals (drugs, optogenetic silencing) or virtual lesions with TMS. Correlational methods such as fMRI and EEG cannot establish it. Necessity and sufficiency together amount to causal determination, and stimulation methods can test both.' },

  { id:'sufficiency', answer:'Sufficiency', aliases:['sufficient','sufficient condition','test of sufficiency','sufficiency test','causal sufficiency'], cat:'methods', unit:'L9', source:'Lecture 9 study guide',
    clues:[
      'In genetics, a gene passes this test if switching it on by itself produces a whole program, as when the eyeless gene, turned on in a fly\'s legs, grew eyes there (Halder, Callaerts and Gehring, 1995).',
      'It is shown by driving activity, for example with microstimulation or optogenetic activation, but because stimulation spreads along connections it never shows that one region acts alone.',
      'In the lecture, stimulating the FFA made faces look distorted and stimulating MT shifted monkeys\' motion judgments: evidence of this kind.',
      'Necessity is shown by disrupting a region and watching a function fail; this is shown by activating a region and watching the function appear.',
      'The property of being enough to produce a function: activating the region produces (part of) the function or experience.'],
    learn:'A brain region\'s activity is sufficient for a function or experience if activating it produces that function, as when electrical stimulation of the FFA distorts faces, microstimulation of MT biases motion perception, or optogenetic reactivation of engram cells triggers a fear memory. Because stimulation spreads to neighboring and connected areas, sufficiency usually means that activity starting in the region is enough. Contrast with necessity, which is tested by disruption.' },

  { id:'fritsch_hitzig', answer:'Fritsch and Hitzig', aliases:['Fritsch & Hitzig','Gustav Fritsch','Eduard Hitzig','Fritsch','Hitzig','Gustav Fritsch and Eduard Hitzig'], cat:'history', unit:'L9', source:'Lecture 9 (a short history of brain stimulation)',
    clues:[
      'Their experiments were reportedly done on a dressing table in one of their homes in Berlin, because no suitable university laboratory was available.',
      'Their 1870 paper showed that weak current applied to particular spots of the exposed cortex moved particular muscles on the opposite side of the body, overturning the view that the cortex could not be electrically excited.',
      'In the lecture\'s history of brain stimulation, their 1870 experiment followed a Roman electric-fish remedy: current on a dog\'s cortex moved its paw, localizing motor cortex.',
      'Penfield mapped the awake human cortex during surgery in the 1930s to 1950s; this pair stimulated the cortex of dogs, decades earlier.',
      'The two German scientists who in 1870 discovered motor cortex by electrically stimulating the cortex of dogs.'],
    learn:'Gustav Fritsch and Eduard Hitzig, German physicians who in 1870 applied weak electrical current to the exposed cortex of dogs and evoked movements of particular muscles on the opposite side of the body. This was the first experimental localization of motor cortex, and it showed that the cortex is electrically excitable and functionally specialized, supporting localization of function. Their work led to Ferrier\'s maps in monkeys and, later, to Penfield\'s maps in humans.' },

  { id:'experiential_response', answer:'Experiential response', aliases:['experiential responses','experiential phenomena','experiential phenomenon','experiential hallucination'], cat:'history', unit:'L9', source:'Lecture 9 (what did Penfield\'s patients experience?)',
    clues:[
      'Hughlings Jackson had described a similar "dreamy state" in epileptic auras in the 1880s, and later researchers argued that these are dreamlike constructions rather than replayed memories.',
      'They came from the temporal lobes, often near abnormal epileptic tissue, and stimulating the same site again could bring back the same tune or scene.',
      'In Penfield and Perot\'s 1963 report, only 40 of 520 patients had them, such as a 22-year-old woman who said "I hear my mother calling."',
      'Most stimulation sites produced simple tingling, twitching or flashes of light; these were rare, vivid and complex, such as hearing music or voices.',
      'A vivid, complex experience, such as hearing music or a familiar voice, evoked by electrically stimulating the temporal lobe of an awake patient (Penfield).'],
    learn:'A vivid, complex experience (hearing music or a familiar voice, seeing a scene, a feeling of reliving an event) evoked by electrical stimulation of the cortex, mostly the temporal lobe, in awake patients during epilepsy surgery. Penfield and Perot (1963) found them in only 40 of 520 patients whose temporal lobes were stimulated. Penfield thought they were replayed memories; most researchers now think they are reconstructions or dreamlike experiences, often from tissue near the seizure focus.' },

  { id:'direct_stimulation', answer:'Direct electrical stimulation', aliases:['DES','electrical brain stimulation','EBS','direct cortical stimulation','electrical stimulation mapping','ESM','cortical stimulation mapping','intracranial electrical stimulation','intracranial stimulation','electrocortical stimulation'], cat:'methods', unit:'L9', source:'Lecture 9 (how are patients stimulated today?)',
    clues:[
      'In clinical mapping it usually pulses about 50 times a second for a few seconds, and an afterdischarge, a brief seizure-like burst, warns the team to turn the current down.',
      'It passes a few milliamps between neighboring electrodes on or in the brain, and good studies include sham trials with no current and stimulation of control electrodes.',
      'In the lecture\'s prediction game it produced rainbows from color-selective cortex, laughter from the supplementary motor area and a "will to persevere" from the midcingulate cortex.',
      'TMS stimulates through the skull with a magnetic pulse; this passes current through electrodes placed right on or in the brain.',
      'Passing a brief electrical current through electrodes on the exposed brain or implanted in it, in awake patients, to map function or produce experiences.'],
    learn:'Electrical stimulation delivered through electrodes placed directly on the cortex (subdural grids and strips) or implanted in it (depth electrodes), usually in epilepsy patients before surgery or in patients kept awake during tumor surgery. Brief trains of current between a pair of electrodes can block a function (for example speech arrest, used to map tissue that must be spared) or produce an experience (tingling, flashes, distorted faces, laughter, an urge to move). Because patients are awake they can report what they feel, which is why sham trials without current are essential controls.' },

  { id:'ecog', answer:'Electrocorticography', aliases:['ECoG','electrocorticogram','intracranial EEG','iEEG','subdural grid','subdural grids','subdural electrodes','electrode grid','cortical surface recording'], cat:'methods', unit:'L9', source:'Lecture 9 (how are patients stimulated today?)',
    clues:[
      'Penfield and Jasper made it routine at the Montreal Neurological Institute in the 1940s and 1950s, recording from the exposed cortex during surgery to find where seizures began.',
      'Its electrodes sit beneath the skull and dura, so it picks up high-frequency activity (above about 70 Hz) that tracks local neural firing and is largely lost by the time signals reach the scalp.',
      'In the lecture\'s FFA study, face-selective electrodes recorded with it overlapped the fMRI face patch on the fusiform gyrus, and stimulating those same electrodes distorted faces.',
      'EEG records through the skull and scalp; this records directly from the surface of the brain.',
      'Recording electrical activity from grids or strips of electrodes placed directly on the surface of the cortex, usually in epilepsy patients before surgery.'],
    learn:'Recording of electrical activity from electrodes placed directly on the surface of the brain (subdural grids and strips), usually in epilepsy patients monitored for one to two weeks to find where their seizures start. Compared with scalp EEG it has much better spatial resolution and captures high-frequency (high-gamma) activity, and the same electrodes can be used for electrical stimulation mapping. Together with recordings from depth electrodes (stereo-EEG) it is called intracranial EEG.' },

  { id:'sma', answer:'Supplementary motor area', aliases:['SMA','supplementary motor cortex','supplementary motor areas','SMA proper'], cat:'anatomy', unit:'L9', source:'Lecture 9 (what will the patient report?)', lab:'Cortex_Explorer.html',
    clues:[
      'Penfield and Welch named it by 1949 and reported it fully in 1951, after finding that stimulating the medial wall of the hemisphere produced complex postures and vocalizations.',
      'It lies on the medial surface of the frontal lobe, just in front of the leg representation of the precentral gyrus, and is active when people plan or merely imagine a sequence of movements.',
      'In the lecture, stimulating a 2-by-2-cm spot of it in a 16-year-old patient produced a smile and then contagious laughter, which she blamed on whatever she was looking at, such as a picture of a horse (Fried et al., 1998).',
      'Primary motor cortex sends the commands that carry out movements; this area just in front of it on the medial wall helps plan and launch sequences of movements.',
      'The part of premotor cortex on the medial surface of the frontal lobe, involved in planning and initiating sequences of movements.'],
    learn:'A region of premotor cortex (medial Brodmann area 6) on the medial surface of the frontal lobe, in front of the leg area of primary motor cortex. It is involved in planning, initiating and sequencing movements, especially self-initiated ones. Penfield and Welch named it (1949) and described it in detail (1951). Stimulating its anterior part produced laughter with a feeling of merriment in patient A.K. (Fried et al., 1998), who attributed it to things around her.' },

  { id:'microstimulation', answer:'Microstimulation', aliases:['electrical microstimulation','intracortical microstimulation','ICMS','micro-stimulation','cortical microstimulation'], cat:'methods', unit:'L9', source:'Lecture 9 (MT microstimulation)',
    clues:[
      'Afraz, Kiani and Esteky (2006) used it at face-selective sites in monkey inferotemporal cortex and biased the animals toward calling noisy pictures faces.',
      'It uses currents of roughly 10 to 100 microamps through a fine electrode (10 in the MT studies, 50 in the face study), activating neurons within a few hundred micrometers of the tip.',
      'In the lecture\'s MT experiments (Salzman, Newsome and colleagues), applying it to a cluster of neurons that preferred one direction significantly shifted monkeys\' judgments in 89 of 139 experiments, almost always toward that direction.',
      'Optogenetics activates only genetically chosen cell types with light; this activates every neuron and axon near the electrode tip with a tiny current.',
      'Electrical stimulation through a fine electrode, with tiny currents, to activate a small cluster of neurons in an animal and test whether their activity is enough to change perception or behavior.'],
    learn:'Electrical stimulation through a fine microelectrode with very small currents (typically 10 to 100 microamps), activating neurons within a few hundred micrometers of the tip. In monkeys it tests sufficiency: stimulating a column of MT neurons tuned to one direction biased motion judgments toward that direction (Salzman, Britten and Newsome, 1990), and stimulating face-selective inferotemporal sites biased face judgments (Afraz et al., 2006). Unlike optogenetics, it activates all nearby elements, including passing axons.' },

  { id:'optogenetics', answer:'Optogenetics', aliases:['optogenetic','optogenetic stimulation','optogenetic control','optogenetic activation','optogenetic silencing','optogenetic manipulation'], cat:'methods', unit:'L9', source:'Lecture 9 study guide',
    clues:[
      'Francis Crick suggested in 1999 that neuroscience needed a way to control one cell type with light; the key demonstration came from Boyden, Zhang, Bamberg, Nagel and Deisseroth in 2005.',
      'Cell types are targeted with viral vectors carrying cell-specific promoters or with Cre-lox mouse lines, and light arrives through an implanted optical fiber.',
      'In the lecture\'s simulation, brief blue flashes made one neuron spike within a few milliseconds of each flash, and yellow light nearly silenced another.',
      'Electrical stimulation activates every neuron and axon near the electrode; this method activates or silences only genetically chosen cell types.',
      'Controlling the activity of genetically targeted neurons with light, using light-sensitive proteins borrowed from algae and microbes.'],
    learn:'A method for controlling particular types of neurons with light. Genes for light-sensitive microbial proteins (opsins) are delivered to chosen cells with viral vectors or Cre-lox mouse lines; light delivered through an optical fiber then activates them (channelrhodopsin-2, blue light) or silences them (halorhodopsin or archaerhodopsin, yellow or green light) with millisecond precision. It can test both necessity and sufficiency in animals, for example by reactivating fear-memory engram cells (Liu et al., 2012). Because it requires genetic modification it is used in animals; in humans it has so far been tried only in the retina.' },

  { id:'channelrhodopsin', answer:'Channelrhodopsin-2', aliases:['channelrhodopsin','channelrhodopsins','ChR2','ChR'], cat:'methods', unit:'L9', source:'Lecture 9 (optogenetics)',
    clues:[
      'Nagel, Hegemann and colleagues described it in 2003 in a single-celled green alga, Chlamydomonas reinhardtii, which uses it to swim toward light.',
      'It needs all-trans retinal, which mammalian brains already supply, and its H134R mutant, with larger currents, is the version in many Cre-dependent mouse lines.',
      'In the lecture\'s fear-memory experiment it was put into dentate gyrus cells active during learning, so that blue light could later reactivate them and make the mice freeze.',
      'Halorhodopsin pumps chloride in under yellow light and silences neurons; this opens under blue light, lets cations in and makes them fire.',
      'The light-gated ion channel from algae that makes neurons fire when blue light shines on them, the main activating tool of optogenetics.'],
    learn:'A light-gated cation channel from the green alga Chlamydomonas reinhardtii. When it absorbs blue light (around 470 nm) it opens and lets positive ions in, depolarizing the neuron and triggering spikes within milliseconds. Expressed in chosen neurons, it is the standard tool for activating them in optogenetics (Boyden et al., 2005).' },

  { id:'halorhodopsin', answer:'Halorhodopsin', aliases:['halorhodopsins','NpHR','eNpHR','eNpHR3.0'], cat:'methods', unit:'L9', source:'Lecture 9 (optogenetics)',
    clues:[
      'The version used in neuroscience comes from Natronomonas pharaonis, a salt-loving archaeon of salt lakes, and two groups introduced it as a neural silencer in 2007 (Han and Boyden; Zhang and colleagues).',
      'As a pump it moves only one ion per photon, so it needs bright, steady light, and long use can load cells with chloride and weaken their GABA inhibition afterward.',
      'In the lecture\'s simulation, a neuron firing 18 spikes per second dropped to about 0.5 spikes per second while the yellow light was on.',
      'Channelrhodopsin opens a cation channel under blue light and makes neurons fire; this pumps chloride in under yellow light and silences them.',
      'The light-driven chloride pump used in optogenetics to silence neurons with yellow light.'],
    learn:'A light-driven chloride pump from the archaeon Natronomonas pharaonis (NpHR). Under yellow light (around 590 nm) it pumps chloride ions into the neuron, hyperpolarizing it and suppressing firing. It is used in optogenetics to silence chosen neurons and so test their necessity; archaerhodopsin (Arch), a proton pump driven by green-yellow light, is another silencer.' },

  { id:'engram', answer:'Engram', aliases:['engrams','engram cell','engram cells','memory engram','memory trace','memory traces'], cat:'memory', unit:'L9', source:'Lecture 9 (can light switch on a memory?)',
    clues:[
      'Richard Semon coined the word in 1904, and Karl Lashley spent decades lesioning rats\' cortex in a failed search for one, concluding that it is not stored in any single place.',
      'Today it is identified by tagging the cells active during learning with an activity-dependent genetic switch, then reactivating or silencing just those cells later.',
      'In the lecture, light that reactivated tagged dentate gyrus cells made mice freeze in a safe box (Liu et al., 2012), and a later study used the same approach to create a false memory (Ramirez et al., 2013).',
      'Consolidation is the process that stabilizes a memory over time; this is the physical trace itself, the cells and connections that hold it.',
      'The physical trace of a memory in the brain: the set of neurons and connections whose reactivation brings the memory back.'],
    learn:'The physical trace of a specific memory: the population of neurons (and their synaptic changes) active during learning whose reactivation produces recall. The idea comes from Semon (1904); Lashley failed to localize it with lesions. Modern studies tag cells active during learning and manipulate them with optogenetics: reactivating dentate gyrus engram cells made mice freeze as if recalling a shock (Liu et al., 2012), and reactivating the engram of a safe box while the mouse was shocked elsewhere created a false fear of that box (Ramirez et al., 2013).' },

  { id:'dbs', answer:'Deep brain stimulation', aliases:['DBS','brain pacemaker'], cat:'methods', unit:'L9', source:'Lecture 9 study guide',
    clues:[
      'Alim-Louis Benabid discovered its use in 1987 while testing a thalamic target before making a lesion: high-frequency current stopped the tremor just as the lesion would have.',
      'Its leads carry several contacts (classically four), and for each patient programmers choose which ones to use, the pulse width (often about 60 microseconds) and the amplitude, typically at about 130 pulses per second.',
      'In the lecture it targeted the subthalamic nucleus or globus pallidus in Parkinson\'s disease; more than 250,000 devices have been implanted, and how it works is still debated.',
      'TMS stimulates the cortex from outside the head for minutes at a time; this stimulates subcortical structures through implanted electrodes, day and night, for years.',
      'A treatment in which electrodes implanted in subcortical structures deliver continuous high-frequency electrical pulses, used for Parkinson\'s disease and tremor.'],
    learn:'A neurosurgical treatment in which electrodes implanted in deep brain structures deliver continuous high-frequency electrical pulses (about 130 Hz) from a pulse generator in the chest. It is FDA-approved for essential tremor (1997), Parkinson\'s disease (2002; targets the subthalamic nucleus or globus pallidus) and epilepsy (2018), with humanitarian exemptions for dystonia and OCD; it is not approved for depression. Discovered by Benabid (1987), it mimics a lesion but is adjustable and reversible. Its mechanism is debated: jamming local activity, activating passing axons, disrupting pathological beta oscillations.' },

  { id:'stn', answer:'Subthalamic nucleus', aliases:['STN','subthalamic nuclei','subthalamus','nucleus of Luys','body of Luys'], cat:'anatomy', unit:'L9', source:'Lecture 9 (what is deep brain stimulation?)',
    clues:[
      'Damage to it on one side, usually from a small stroke, causes hemiballismus: violent, involuntary flinging of the arm and leg on the opposite side.',
      'This small, lens-shaped nucleus is the only excitatory (glutamate-releasing) nucleus of the basal ganglia, driving the inhibitory output nuclei.',
      'In the lecture it was one of the two standard DBS targets for Parkinson\'s disease, and stimulation there sometimes made patients more impulsive or hypomanic.',
      'The globus pallidus is the other common DBS target for Parkinson\'s disease; this is the smaller nucleus just below the thalamus.',
      'The small nucleus below the thalamus, part of the basal ganglia circuit, that is the most common target of deep brain stimulation for Parkinson\'s disease.'],
    learn:'A small, lens-shaped nucleus of the basal ganglia circuit lying below the thalamus. Its glutamatergic neurons excite the basal ganglia output nuclei (globus pallidus internus and substantia nigra pars reticulata). In Parkinson\'s disease it becomes overactive and shows exaggerated beta oscillations, and it is the most common target of deep brain stimulation (with the globus pallidus). Damage to it causes hemiballismus, and stimulating it can sometimes increase impulsivity.' },

  { id:'beta_oscillations', answer:'Beta oscillations', aliases:['beta oscillation','beta waves','beta wave','beta band','beta rhythm','beta activity','beta power','beta-band oscillations','beta band activity'], cat:'neuron', unit:'L9', source:'Lecture 9 (how does DBS work?)',
    clues:[
      'Brown and colleagues found them exaggerated in recordings from DBS electrodes in Parkinson\'s patients, and dopamine medication reduced them along with stiffness and slowness.',
      'Over motor cortex they drop just before and during a movement and rebound above baseline as soon as the movement ends.',
      'In the lecture, exaggerated versions of them in Parkinson\'s disease (about 13 to 30 per second) were one idea for what DBS disrupts, and the 2025 adaptive DBS system raises stimulation when their power climbs.',
      'Gamma rhythms run faster, above about 30 Hz; these sit just below them, between alpha and gamma.',
      'Brain rhythms of roughly 13 to 30 Hz, prominent in motor circuits and exaggerated in Parkinson\'s disease.'],
    learn:'Neural oscillations of roughly 13 to 30 Hz, prominent in sensorimotor cortex and the basal ganglia. Beta power decreases before and during movement and rebounds afterward. In Parkinson\'s disease beta oscillations in the subthalamic nucleus and basal ganglia are exaggerated and track stiffness and slowness; dopamine medication and DBS reduce them. Adaptive DBS uses beta power recorded from the stimulating electrodes as a biomarker to adjust stimulation.' },

  { id:'closed_loop', answer:'Closed-loop stimulation', aliases:['closed-loop','closed loop','closed-loop neuromodulation','closed-loop neurostimulation','closed-loop DBS','adaptive DBS','aDBS','adaptive deep brain stimulation','responsive neurostimulation','RNS','responsive stimulation'], cat:'methods', unit:'L9', source:'Lecture 9 (adaptive DBS)',
    clues:[
      'Scangos and colleagues (2021) built a personalized version for one woman with severe depression: a signal recorded in her amygdala triggered brief stimulation of the ventral striatum.',
      'A key engineering problem is recording tiny brain signals through the same leads that deliver much larger pulses, so the device must filter out its own stimulation.',
      'In the lecture, the FDA approved this kind of DBS for Parkinson\'s disease in February 2025, tracking beta power, and a similar epilepsy device (2013) detects the start of a seizure and answers with a burst of current.',
      'Conventional DBS delivers the same pulses day and night; this adjusts stimulation in real time according to the brain\'s own signals.',
      'Brain stimulation that switches on or adjusts itself automatically in response to activity recorded from the brain.'],
    learn:'Stimulation controlled by the brain\'s own signals rather than delivered continuously at fixed settings. Adaptive DBS for Parkinson\'s disease (FDA, February 2025) records local field potentials through the stimulating leads and raises or lowers the current as beta power crosses thresholds. Responsive neurostimulation for epilepsy (NeuroPace RNS, FDA 2013) detects the onset of a seizure and responds with stimulation. Personalized closed-loop DBS has also been tested for depression (Scangos et al., 2021).' },

  { id:'nucleus_accumbens', answer:'Nucleus accumbens', aliases:['NAcc','NAc','accumbens','accumbens nucleus','nucleus accumbens septi','ventral striatum'], cat:'anatomy', unit:'L9', source:'Lecture 9 (when stimulation changes the person)', lab:'MRI_Explorer.html',
    clues:[
      'Its Latin name means "the nucleus lying against the septum," and its dopamine release rises with drugs of abuse and with unexpected rewards.',
      'It has a core and a shell and gets input from the prefrontal cortex, amygdala and hippocampus as well as dopamine from the ventral tegmental area.',
      'In the lecture, DBS here for OCD turned a man into a Johnny Cash fan, and it was also the target of the focused ultrasound study read for Wednesday (Yaakub et al., 2025).',
      'The subthalamic nucleus is a DBS target for movement disorders; this reward structure deep in the front of the brain has been a DBS target for OCD.',
      'The reward-related nucleus where the caudate and putamen meet, below the front of the lateral ventricle.'],
    learn:'A nucleus of the ventral striatum where the head of the caudate and the putamen meet, below the front of the lateral ventricle. It receives dopamine from the ventral tegmental area and input from prefrontal cortex, amygdala and hippocampus, and is central to reward, motivation and addiction. It is an experimental DBS target for OCD (the Johnny Cash case, Mantione et al., 2014) and was the target of low-intensity focused ultrasound in Yaakub et al. (2025).' },

  { id:'virtual_lesion', answer:'Virtual lesion', aliases:['virtual lesions','reversible lesion','reversible lesions','transient lesion','temporary lesion','virtual lesion method'], cat:'methods', unit:'L9', source:'Lecture 9 study guide',
    clues:[
      'Pascual-Leone, Walsh and Rothwell (2000) and Walsh and Cowey (2000) laid out the approach, arguing that it avoids the reorganization that follows real brain damage.',
      'Its effects last milliseconds to minutes, so each person can serve as their own control, and the moment of disruption can be chosen to the millisecond.',
      'In the lecture, TMS to the right TPJ made attempted harms seem more acceptable (Young et al., 2010): a brief disruption in healthy people showing the region is needed for weighing intentions.',
      'A patient\'s lesion is permanent, large and variable, and the brain reorganizes afterward; this is a brief, controlled disruption in a healthy brain.',
      'A temporary, reversible disruption of a brain region\'s function, usually with TMS, used to test whether the region is necessary for a task.'],
    learn:'A brief, reversible disruption of a brain region\'s activity, usually produced with TMS (single pulses during a task, or repetitive TMS beforehand), that mimics the effect of a lesion. Compared with patient lesions it can be placed precisely, timed to the millisecond and repeated in healthy people who serve as their own controls, and it wears off before the brain can reorganize. It tests necessity. Limits: only the outer cortex is reachable, effects spread to connected areas, and the click and scalp sensation complicate sham controls.' },

  { id:'chronometry', answer:'Chronometry', aliases:['TMS chronometry','chronometric TMS','mental chronometry','chronometric'], cat:'methods', unit:'L9', source:'Lecture 9 (TMS as a virtual lesion)',
    clues:[
      'Franciscus Donders founded its reaction-time version in 1868, subtracting the time taken by a simpler task from a harder one to estimate how long a mental step takes.',
      'It needs single or paired pulses delivered during each trial, not rTMS beforehand, because only a brief pulse pins the disruption to one moment.',
      'In the lecture\'s classic example (Amassian et al., 1989), a pulse over the occipital lobe 80 to 100 ms after three letters flashed left people unable to report them, while earlier or later pulses did little.',
      'A virtual lesion study asks whether an area is needed; this approach asks when it is needed, by varying the timing of the pulse.',
      'Using precisely timed TMS pulses to find when, not just where, a brain area is needed for a task.'],
    learn:'The measurement of the timing of mental processes. Donders (1868) inferred it from differences in reaction time; TMS chronometry delivers pulses at different delays after a stimulus to find when a region\'s activity is necessary. Amassian et al. (1989) found that an occipital pulse 80 to 100 ms after briefly flashed letters made them impossible to report, showing when visual cortex does its essential work.' },

  { id:'rtms', answer:'Repetitive TMS', aliases:['rTMS','repetitive transcranial magnetic stimulation','low-frequency rTMS','high-frequency rTMS'], cat:'methods', unit:'L9', source:'Lecture 9 (repetitive TMS)',
    clues:[
      'Its first major safety guidelines (Wassermann, 1998) were written partly because high-frequency trains had occasionally triggered seizures in healthy volunteers.',
      'Each session delivers hundreds to thousands of pulses in trains, and its after-effects are thought to involve LTP-like and LTD-like changes in synaptic strength.',
      'In the lecture, slow trains of about one pulse per second quieted the cortex, fast trains of 5 to 20 per second excited it, and daily sessions over the left DLPFC were FDA-cleared for depression in 2008.',
      'A single TMS pulse disrupts processing for milliseconds; trains of pulses like these change excitability for minutes to an hour after they stop.',
      'Delivering trains of magnetic pulses over the scalp to produce changes in cortical excitability that outlast the stimulation.'],
    learn:'TMS delivered as trains of pulses. Low-frequency trains (about 1 Hz) tend to reduce cortical excitability and high-frequency trains (5 to 20 Hz) tend to increase it, for minutes to an hour afterward, probably through LTP-like and LTD-like plasticity; responses vary greatly between individuals. It is used offline as a virtual lesion in research (for example 1 Hz rTMS to the right TPJ in Young et al., 2010) and clinically for depression (left DLPFC, FDA 2008), OCD and smoking cessation.' },

  { id:'tbs', answer:'Theta-burst stimulation', aliases:['TBS','theta burst','theta-burst','theta burst TMS','iTBS','cTBS','intermittent theta burst','intermittent theta-burst stimulation','continuous theta burst','continuous theta-burst stimulation'], cat:'methods', unit:'L9', source:'Lecture 9 (repetitive TMS)',
    clues:[
      'Huang and colleagues (2005) introduced it in humans, borrowing a pattern used to induce long-term potentiation in the hippocampus, which mimics how hippocampal neurons fire during exploration.',
      'A 40-second train of 600 pulses tends to suppress motor-evoked potentials for up to an hour, while the same pulses given in 2-second trains every 10 seconds raise them.',
      'In the lecture, 3-minute sessions of it worked as well as 37-minute standard sessions for depression, and the SAINT protocol gave ten of them a day for five days.',
      'Standard rTMS uses evenly spaced pulses at 1 to 20 Hz; this packs pulses into rapid triplets and produces similar after-effects in a fraction of the time.',
      'A patterned form of rTMS that delivers groups of three 50-Hz pulses five times per second, producing lasting changes in excitability within minutes.'],
    learn:'A patterned form of repetitive TMS (Huang et al., 2005): bursts of 3 pulses at 50 Hz repeated at 5 Hz, the theta rhythm. Continuous TBS (cTBS, 40 s, 600 pulses) tends to suppress cortical excitability for up to about an hour; intermittent TBS (iTBS, about 3 minutes) tends to facilitate it. It is much quicker than standard rTMS: in depression, 3-minute iTBS was as effective as 37-minute 10 Hz rTMS (the THREE-D trial), and accelerated iTBS is the basis of SAINT.' },

  { id:'snt', answer:'Stanford Neuromodulation Therapy', aliases:['SNT','SAINT','SAINT protocol','Stanford accelerated intelligent neuromodulation therapy','accelerated TMS','accelerated theta burst','accelerated iTBS'], cat:'methods', unit:'L9', source:'Lecture 9 (TMS for depression)',
    clues:[
      'Its targeting builds on Fox et al. (2012), who found that the most effective rTMS sites for depression were those whose resting activity was most anticorrelated with the subgenual cingulate.',
      'It compresses treatment into five days: ten sessions of intermittent theta bursts a day, 50 minutes apart, 1,800 pulses each, 90,000 pulses in all.',
      'In the lecture\'s trial (Cole et al., 2022), 78.6% of patients reached remission in the four weeks after treatment, versus 13.3% with sham; each target was chosen from that person\'s resting-state fMRI.',
      'Standard rTMS for depression aims at a scalp location over the left DLPFC for 4 to 6 weeks; this protocol aims at a spot chosen from each person\'s connectivity and finishes in five days.',
      'The rapid, individually targeted theta-burst TMS treatment for depression, cleared by the FDA in 2022.'],
    learn:'Stanford Neuromodulation Therapy (originally SAINT), FDA-cleared in September 2022 for treatment-resistant depression. Each patient\'s target is the spot in left dorsolateral prefrontal cortex whose resting-state fMRI signal is most anticorrelated with the subgenual cingulate cortex; treatment is ten sessions of intermittent theta-burst stimulation a day, 50 minutes apart, for five days. In a small sham-controlled trial (Cole et al., 2022), 78.6% remitted vs 13.3% with sham. It links functional connectivity (Lecture 7) to treatment.' },

  { id:'sgacc', answer:'Subgenual cingulate cortex', aliases:['subgenual cingulate','sgACC','subgenual anterior cingulate cortex','subgenual anterior cingulate','subgenual ACC','subcallosal cingulate','subcallosal cingulate cortex','SCC','BA25','Cg25'], cat:'anatomy', unit:'L9', source:'Lecture 9 (TMS for depression)',
    clues:[
      'Mayberg and colleagues (2005) implanted DBS electrodes in the white matter beside it in six patients with treatment-resistant depression, after imaging had found it overactive in depression.',
      'Its activity tends to fall when antidepressant drugs or other treatments work, and it connects with the amygdala, hypothalamus and brainstem centers for mood and stress.',
      'In the lecture it guided two depression treatments: DBS aimed at the white matter beside it (Lecture 7), and SAINT\'s TMS target, the prefrontal spot most anticorrelated with it.',
      'The dorsolateral prefrontal cortex is where the TMS coil is placed; this deep medial region is what the target is chosen to influence through its connections.',
      'The part of the anterior cingulate cortex beneath the front of the corpus callosum, often overactive in depression and a target for DBS.'],
    learn:'The part of the anterior cingulate cortex below the genu of the corpus callosum (roughly Brodmann area 25), also called subcallosal cingulate cortex. It is linked to mood and is often overactive in depression. DBS of the white matter beside it was tried for depression (Mayberg et al., 2005); the larger BROADEN trial failed, but in a separate 16-patient study every responder\'s stimulation reached the same three tracts (Riva-Posse et al., 2014). SAINT targets the left prefrontal site whose resting activity is most anticorrelated with it.' },

  { id:'dlpfc', answer:'Dorsolateral prefrontal cortex', aliases:['DLPFC','dlPFC','dorsolateral PFC','dorsolateral prefrontal','left DLPFC','dorsolateral frontal cortex','lateral prefrontal cortex'], cat:'anatomy', unit:'L9', source:'Lecture 9 (TMS for depression)', lab:'Cortex_Explorer.html',
    clues:[
      'Knoch and colleagues (2006) found that disrupting its right side with rTMS made people accept more unfair offers in the ultimatum game, even though they still judged the offers unfair.',
      'It lies on the middle frontal gyrus (roughly Brodmann areas 9 and 46) and is central to working memory, planning and cognitive control.',
      'In the lecture, standard rTMS for depression (FDA, 2008) is aimed at its left side, daily for 4 to 6 weeks.',
      'The subgenual cingulate is a deep medial region involved in mood; this region on the outer surface is within reach of a TMS coil and can influence the deep region through their connections.',
      'The region of prefrontal cortex on the upper outer surface of the frontal lobe, involved in working memory and cognitive control, and the standard TMS target for depression.'],
    learn:'A region of lateral prefrontal cortex on the middle frontal gyrus (roughly Brodmann areas 9 and 46), important for working memory, planning, rule use and cognitive control. The left DLPFC is the standard rTMS target for depression (FDA, 2008), and SAINT chooses the spot within it most anticorrelated with the subgenual cingulate. Disrupting the right DLPFC with rTMS increased acceptance of unfair offers (Knoch et al., 2006).' },

  { id:'tpj', answer:'Temporoparietal junction', aliases:['TPJ','right TPJ','rTPJ','temporo-parietal junction','right temporoparietal junction','temporoparietal cortex'], cat:'anatomy', unit:'L9', source:'Lecture 9 (TMS can change moral judgments)', lab:'Cortex_Explorer.html',
    clues:[
      'Blanke and colleagues (2002) produced an out-of-body experience by electrically stimulating it in an epilepsy patient, who saw herself lying in bed from above.',
      'Rebecca Saxe\'s fMRI studies found its right side active when people think about what others believe or intend, the "theory of mind" region; it is also a hub of the ventral attention network.',
      'In the lecture, disrupting its right side with TMS made people judge a woman who tried but failed to poison a friend less harshly, so intentions counted less (Young et al., 2010).',
      'The dorsolateral prefrontal cortex supports cognitive control; this posterior region supports reasoning about other people\'s beliefs and intentions.',
      'The region where the temporal and parietal lobes meet, around the back of the superior temporal sulcus and the angular gyrus, involved in theory of mind and in reorienting attention.'],
    learn:'The region where the temporal and parietal lobes meet, around the posterior superior temporal sulcus and the supramarginal and angular gyri. The right TPJ is active when people reason about others\' beliefs and intentions (theory of mind; Saxe) and is a hub of the ventral attention network. TMS to the right TPJ made people weigh intentions less in moral judgments (Young et al., 2010), and electrical stimulation there has produced out-of-body experiences (Blanke et al., 2002).' },

  { id:'tdcs', answer:'tDCS', aliases:['transcranial direct current stimulation','direct current stimulation','anodal tDCS','cathodal tDCS','transcranial DC stimulation','HD-tDCS'], cat:'methods', unit:'L9', source:'Lecture 9 study guide',
    clues:[
      'Lippold and Redfearn reported mood changes from it in 1964, Nitsche and Paulus (2000) revived it, and in 2016 neurologists wrote an open letter warning do-it-yourself users.',
      'Its field polarizes neurons only slightly, about 0.12 mV per V/m in rat neurons, and its effects depend on cell orientation and on what the brain is doing.',
      'In the lecture, about 75% of the current never reached the brain in cadavers, and a review of 59 analyses found no reliable cognitive effect in healthy adults, yet a home device was FDA-approved for depression in December 2025.',
      'TMS induces fields of about 75 to 150 V/m that make neurons fire; this produces fields around 1 V/m or less and never makes neurons fire on its own.',
      'Brain stimulation that passes a weak, constant electrical current between electrodes on the scalp to shift cortical excitability.'],
    learn:'Transcranial direct current stimulation: a weak constant current (typically 1 to 2 mA for 10 to 30 minutes) passed between sponge electrodes on the scalp. Under the anode neurons become slightly depolarized and more excitable; under the cathode, less. It never makes neurons fire on its own, and much of the current is shunted by the scalp and skull (fields in the brain of about 0.3 to 1 V/m at 2 mA). Effects on cognition in healthy people are small or absent and can involve trade-offs, but a home tDCS device was FDA-approved for depression in December 2025, after a trial by Woodham et al. (2024).' },

  { id:'tacs', answer:'tACS', aliases:['transcranial alternating current stimulation','alternating current stimulation','transcranial AC stimulation','HD-tACS'], cat:'methods', unit:'L9', source:'Lecture 9 study guide',
    clues:[
      'Reinhart and Nguyen (2019) reported that 25 minutes of it, tuned to each person\'s brain rhythms, temporarily brought older adults\' working memory up to the level of young adults\'.',
      'At some frequencies it makes people see flickering light by stimulating the retina, and its artifact swamps EEG at the very frequency applied, so its effects are hard to record.',
      'In the lecture it was the weak-current partner of tDCS, and the cadaver measurements showing that most scalp current never reaches the brain were in fact made with this kind of current.',
      'tDCS delivers a steady current that shifts excitability in one direction; this delivers a current that oscillates at a chosen frequency, to entrain brain rhythms.',
      'Brain stimulation that passes a weak electrical current oscillating at a chosen frequency between scalp electrodes, to influence brain oscillations.'],
    learn:'Transcranial alternating current stimulation: a weak current (about 1 to 2 mA) passed between scalp electrodes that oscillates sinusoidally at a chosen frequency, such as alpha (10 Hz) or gamma (40 Hz). The aim is to entrain or modulate the brain\'s own oscillations rather than to shift excitability in one direction as tDCS does. Like tDCS, much of its current is shunted by the scalp and skull, and some effects may come from stimulating the skin or the retina (flickering phosphenes); some studies report cognitive effects, such as improved working memory in older adults (Reinhart and Nguyen, 2019).' },

  { id:'temporal_interference', answer:'Temporal interference stimulation', aliases:['temporal interference','TI stimulation','TI','tTIS','transcranial temporal interference stimulation','temporally interfering electric fields','interferential stimulation'], cat:'methods', unit:'L9', source:'Lecture 9 (temporal interference)',
    clues:[
      'Grossman and colleagues (2017) first demonstrated it in mice, driving neurons in the hippocampus without driving the cortex above it.',
      'In cadavers its effective deep field was only about 0.1 V/m per mA at hippocampal depth, while its kilohertz fields still pass through the cortex on the way.',
      'In the lecture\'s first human hippocampus study (Violante et al., 2023), carriers of 2,000 and 2,005 Hz produced a 5 Hz beat deep in the brain and slightly improved memory for face-name pairs.',
      'tACS is strongest in the cortex nearest the electrodes; this aims at a deep spot where two fast currents meet.',
      'Noninvasive stimulation using two high-frequency currents at slightly different frequencies, which combine where they overlap to produce a slow beat deep in the brain.'],
    learn:'A noninvasive method that applies two high-frequency alternating currents (for example 2,000 and 2,005 Hz) through separate pairs of scalp electrodes. Neurons do not follow the fast carriers, but where the fields overlap their envelope beats at the difference frequency (5 Hz), which neurons can follow, so stimulation can in principle be steered to deep targets. It has been shown in mice (Grossman et al., 2017) and in humans for the hippocampus (Violante et al., 2023) and striatum (Wessel et al., 2023); the deep fields are weak and the technique is young.' },

  { id:'focused_ultrasound', answer:'Focused ultrasound', aliases:['FUS','transcranial focused ultrasound','tFUS','transcranial ultrasound stimulation','TUS','low-intensity focused ultrasound','LIFU','MR-guided focused ultrasound','MRgFUS','high-intensity focused ultrasound','HIFU','ultrasound neuromodulation','ultrasound stimulation'], cat:'methods', unit:'L9', source:'Lecture 9 (focused ultrasound)',
    clues:[
      'William Fry\'s group at the University of Illinois used it in the 1950s to make small lesions deep in the brain, and in 1958 reported that it could reversibly suppress visual responses in cats.',
      'It is run at about 200 to 800 kHz, low enough to cross the skull, forms a focus a few millimeters wide but much longer, and may act through mechanosensitive ion channels.',
      'In the lecture, its high-power form destroys a tiny thalamic target to ease essential tremor without an incision (FDA, 2016), and its low-power form must control for a faint buzz that can be heard.',
      'tDCS and TMS lose focus with depth; this method can reach deep structures with millimeter precision without surgery.',
      'Noninvasive stimulation or ablation that aims sound waves through the skull at a small, deep target.'],
    learn:'Sound waves above the range of hearing, focused through the skull by a curved transducer onto a spot a few millimeters wide (and longer along the beam). At high intensity it heats and destroys tissue: MR-guided focused ultrasound thalamotomy was FDA-approved for essential tremor in 2016 (47% vs about 1% improvement with sham; Elias et al., 2016). At low intensity (transcranial ultrasound stimulation, about 200 to 800 kHz) it can reversibly change neural activity, first shown in human somatosensory cortex (Legon et al., 2014) and since in deep targets such as the nucleus accumbens (Yaakub et al., 2025). Studies must control for its audible buzz.' },

  { id:'sham', answer:'Sham stimulation', aliases:['sham','sham condition','sham control','sham TMS','sham tDCS','sham trial','sham trials','placebo stimulation','sham coil','sham surgery'], cat:'methods', unit:'L9', source:'Lecture 9 (ultrasound needs careful controls)',
    clues:[
      'For tDCS the usual version ramps the current up for about 30 seconds and back down, mimicking the tingling at the start, yet many participants can still tell the difference at 2 mA.',
      'For TMS it may use a coil that clicks without delivering a strong field, sometimes with scalp electrodes that mimic the tap, because the loud click and scalp sensation alone can change behavior.',
      'In the lectures, 13.3% of the SAINT trial\'s control group remitted with it, 17% responded to it in the BROADEN DBS trial, and a good ultrasound study played a matching sound during it.',
      'An active control site is real stimulation of a different region; this is fake stimulation of the same region that should sound and feel identical.',
      'A fake stimulation condition that mimics the sounds and sensations of real stimulation without its effect on the brain, used as a placebo control.'],
    learn:'A control condition that imitates real stimulation (the coil\'s click, scalp tingling, the sound of ultrasound, even the surgery) without delivering the active effect, so that expectation, attention and sensory side effects are matched. Comparing real with sham stimulation separates placebo responses from true effects: in the lectures, sham gave 13.3% remission in the SAINT trial and 17% response in the BROADEN DBS trial. A good sham sounds and feels like the real thing; stimulating an active control site is a complementary control.' },

  { id:'vns', answer:'Vagus nerve stimulation', aliases:['VNS','vagal nerve stimulation','vagal stimulation','vagus nerve stimulator','Vivistim','transcutaneous vagus nerve stimulation','tVNS'], cat:'methods', unit:'L9', source:'Lecture 9 (which uses has the FDA authorized?)',
    clues:[
      'Jacob Zabara proposed it after finding that it reduced drug-induced seizures in dogs, and the first patient was implanted in 1988 in a trial led by J. Kiffin Penry.',
      'The signals it sends toward the head reach the brainstem and activate the locus coeruleus and basal forebrain, releasing norepinephrine and acetylcholine across the cortex.',
      'In the lecture\'s FDA quiz, pairing it with rehabilitation for arm weakness after stroke was authorized in 2021: brief bursts during each practice movement.',
      'DBS stimulates deep brain structures through electrodes in the brain; this stimulates a nerve in the neck that relays signals into the brainstem.',
      'Electrical stimulation of the cranial nerve in the neck that carries signals from the body to the brainstem, approved for epilepsy, depression and stroke rehabilitation.'],
    learn:'Electrical stimulation of the vagus nerve (cranial nerve X), usually by a cuff electrode around the left vagus in the neck connected to a pulse generator in the chest. Ascending vagal signals reach the brainstem and activate neuromodulatory systems such as the locus coeruleus (norepinephrine) and basal forebrain (acetylcholine). It is FDA-approved for epilepsy (1997), depression (2005) and, paired with movement practice, upper-limb rehabilitation after stroke (Vivistim, 2021).' },

  /* ---------------------------- LECTURE 10 ---------------------------- */
  { id:'crystallized_intelligence', answer:'Crystallized intelligence', aliases:['crystallized ability','crystallized abilities','crystallised intelligence','crystallized knowledge','Gc'], cat:'aging', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'Raymond Cattell introduced it in the 1940s and later refined it with John Horn; in Cattell\'s investment theory it grows as the other broad ability is applied to schooling and culture.',
      'It is measured with tests of vocabulary, general information and verbal comprehension, so it depends on what a person\'s culture and schooling have taught them.',
      'In the lecture, vocabulary held steady or even rose with age (r = +0.22 with age), and word knowledge peaked around 50 to 65, later than any other ability shown.',
      'Fluid ability, solving new problems quickly, declines from early adulthood; this ability, what you have learned, holds steady or grows.',
      'Accumulated knowledge and skills, such as vocabulary, that hold up or improve with age.'],
    learn:'The knowledge and skills accumulated through education and experience, such as vocabulary and general information (Cattell and Horn). It holds steady or keeps rising into later adulthood: in large samples vocabulary peaks around 50 to 65, after almost every other ability. Contrast with fluid intelligence (reasoning and problem solving with new material, drawing on processing speed and working memory), which declines from early adulthood.' },

  { id:'fluid_intelligence', answer:'Fluid intelligence', aliases:['fluid ability','fluid abilities','fluid reasoning','fluid cognition','Gf'], cat:'aging', unit:'L10', source:'Lecture 10 (which abilities decline with age?)',
    clues:[
      'Raven\'s Progressive Matrices, in which people pick the piece that completes a pattern of shapes, is its best-known test, and Cattell\'s Culture Fair test was designed to measure it without words.',
      'Scores on its tests track working memory capacity closely, and in factor analyses it is nearly indistinguishable from the general factor, g (Gustafsson, 1984).',
      'In the lecture\'s lifespan data, the abilities in this group (processing speed, working memory and learning new material) all fell steadily from the 20s on.',
      'Crystallized intelligence, what you know, holds up with age; this kind, working out something new on the spot, declines from early adulthood.',
      'The ability to reason and solve new problems quickly, independent of acquired knowledge, which declines from early adulthood.'],
    learn:'The capacity to reason and solve novel problems independent of acquired knowledge (Cattell and Horn), measured by tests such as Raven\'s Progressive Matrices. It draws on working memory and processing speed and declines steadily from early adulthood in cross-sectional studies. Contrast with crystallized intelligence, which holds steady or grows.' },

  { id:'processing_speed', answer:'Processing speed', aliases:['speed of processing','processing speed theory','processing-speed theory','general slowing','cognitive slowing','mental speed','perceptual speed'], cat:'aging', unit:'L10', source:'Lecture 10 (which abilities decline with age?)',
    clues:[
      'A 1997 meta-analysis found that it shared roughly 70 to 80% of the age-related variance in reasoning, spatial ability and episodic memory (Verhaeghen and Salthouse).',
      'It is measured with simple timed tasks, such as matching symbols to digits or comparing letter strings, in which accuracy is near perfect and only the pace varies.',
      'In the lecture it peaked in the late teens and showed one of the largest age gaps in psychology: young and older adults differed by about 2 standard deviations on a symbol-matching test.',
      'Vocabulary grows with age; this, how fast you can carry out simple mental operations, declines the most.',
      'How quickly a person can take in information and carry out simple mental operations, the ability that declines most with age.'],
    learn:'The rate at which a person can carry out simple mental operations, measured with timed tasks like digit-symbol substitution. It peaks in the late teens and declines steadily through adulthood, with one of the largest age differences in psychology (about 2 standard deviations between young and older adults; Hoyer et al., 2004). Salthouse\'s processing-speed theory proposes that this general slowing accounts for much of the age-related decline in memory and reasoning.' },

  { id:'dsst', answer:'Digit symbol substitution test', aliases:['digit symbol substitution','digit-symbol coding','digit symbol test','digit symbol','DSST','symbol digit modalities test','SDMT','symbol-digit test','coding test'], cat:'methods', unit:'L10', source:'Lecture 10 (how fast can you match symbols?)',
    clues:[
      'Wechsler adapted it for his intelligence scales from a timed pairing task in the Army Beta, the nonverbal World War I test for illiterate and non-English-speaking recruits.',
      'Besides speed, scores depend on visual scanning, hand movement and learning the pairings, so it is sensitive to many kinds of brain impairment but cannot tell them apart.',
      'The class took a made-up version for 90 seconds; across 141 studies, older adults scored about 2 standard deviations below young adults on it.',
      'Processing speed is the ability; this is the classic timed paper-and-pencil test used to measure it.',
      'The timed test in which people match symbols and numbers using a key, as fast as they can.'],
    learn:'A timed test in which a key pairs the digits 1 to 9 with simple symbols, and the person fills in the matching symbol for each digit (Wechsler\'s Coding) or the matching digit for each symbol (the Symbol Digit Modalities Test) in a long series. It is one of the most age-sensitive tests in psychology: older adults score about 2 standard deviations below young adults (Hoyer et al., 2004), and it is the standard measure of processing speed.' },

  { id:'cross_sectional', answer:'Cross-sectional design', aliases:['cross-sectional study','cross-sectional studies','cross-sectional','cross-sectional research'], cat:'methods', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'A classic early study of intelligence across the lifespan (Jones and Conrad, 1933) used it and placed the peak near age 20, a result later blamed partly on the older groups having had less schooling.',
      'With the testing year held fixed, age and birth year move in lockstep, so by itself it cannot separate aging from generational change.',
      'In the lecture\'s simulation, testing everyone once in 2025 showed a 6-point drop from age 40 to 60, although nobody in the model declined before 60.',
      'A longitudinal study follows the same people for years; this compares different people of different ages, each tested once.',
      'A study design that compares different age groups at one point in time.'],
    learn:'A research design that measures people of different ages at one time point. It is quick and inexpensive, but age is confounded with birth cohort (education, nutrition, health care and test familiarity differ between generations), so cohort effects can masquerade as aging. Cross-sectional studies typically suggest earlier and larger declines than longitudinal studies of the same abilities.' },

  { id:'longitudinal', answer:'Longitudinal design', aliases:['longitudinal study','longitudinal studies','longitudinal','longitudinal research','panel study'], cat:'methods', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'Terman\'s study of gifted California children, begun in 1921 and continued into their old age, is a famous early example of it.',
      'Its main weaknesses are that it takes decades, the people who drop out tend to be less healthy, and participants improve simply from taking the same tests again.',
      'In the lecture\'s simulation, following the people born in 1945 from age 40 to 60 showed no change, while comparing age groups in 2025 showed a 6-point drop.',
      'A cross-sectional study compares different people of different ages at one time; this follows the same people as they age.',
      'A study design that tests the same people repeatedly over many years.'],
    learn:'A research design that follows the same individuals over time, measuring them repeatedly. It reveals real change within people and avoids confounding age with birth cohort, but it is slow and costly and suffers from selective dropout (the healthier people tend to stay) and from practice effects (people improve with retesting), both of which can make aging look kinder than it is. The Seattle Longitudinal Study (Schaie) is a classic example.' },

  { id:'cohort_effect', answer:'Cohort effect', aliases:['cohort effects','birth cohort effect','cohort differences','generational effect','generational differences'], cat:'methods', unit:'L10', source:'Lecture 10 (why do two kinds of study disagree?)',
    clues:[
      'Schaie\'s sequential designs (1965), which follow several birth groups over time, were invented to separate it from true change with age.',
      'It arises because people born in different years grew up with different schooling, nutrition, health care and familiarity with tests.',
      'In the lecture\'s simulation, the 20-year-olds tested in 2025 were born in 2005 and the 80-year-olds in 1945, and that difference alone made ability seem to fall from age 20 although nobody declined before 60.',
      'A practice effect inflates scores in longitudinal studies; this distorts cross-sectional studies, because the age groups were also born in different eras.',
      'A difference between age groups caused by when they were born rather than by aging itself.'],
    learn:'A difference between groups that reflects their birth cohort, the era in which people grew up, rather than age itself. In cross-sectional studies age and cohort are confounded: older groups had different education, nutrition, health care and test experience, so cohort differences can look like age-related decline (or hide it). Rising IQ scores across generations (the Flynn effect) are a classic source. Longitudinal and cohort-sequential designs help separate the two.' },

  { id:'flynn_effect', answer:'Flynn effect', aliases:['Flynn effects','rising IQ scores','secular rise in IQ','IQ gains across generations'], cat:'methods', unit:'L10', source:'Lecture 10 (why do two kinds of study disagree?)',
    clues:[
      'A New Zealand political scientist documented it in 1984 for the United States and in 1987 across 14 nations, and it has stalled or reversed in some Scandinavian countries since the 1990s.',
      'A meta-analysis of 271 samples and almost 4 million people put it at about 2.8 IQ points per decade for full-scale IQ (Pietschnig and Voracek, 2015).',
      'In the lecture\'s simulation it was the reason each later generation started a little higher, which made a cross-sectional study show decline from age 20.',
      'Cohort effects are any differences between birth groups; this is one specific example: rising scores on intelligence tests across the 20th century.',
      'The steady rise in average IQ test scores from one generation to the next during the 20th century.'],
    learn:'The substantial rise in average IQ test scores across birth cohorts through the 20th century, about 3 points per decade (meta-analytic estimate 2.8 points per decade; Pietschnig and Voracek, 2015), named after James Flynn. Proposed causes include better nutrition, health and schooling and more abstract thinking in daily life; the gains have stalled or reversed in some countries. Because each younger generation scores higher, cross-sectional comparisons exaggerate age-related decline.' },

  { id:'practice_effect', answer:'Practice effect', aliases:['practice effects','retest effect','retest effects','test-retest effect','retest gains'], cat:'methods', unit:'L10', source:'Lecture 10 (why do two kinds of study disagree?)',
    clues:[
      'Salthouse (2009) argued that it hides real decline in longitudinal studies, which therefore underestimate how early abilities begin to fall, perhaps in the 20s and 30s.',
      'One way to estimate it is to add new, never-tested people of the same age at each wave of a study and compare them with the returning participants.',
      'In the lecture it was one of two reasons longitudinal studies can flatter aging; the other was that the people who stay in a study tend to be healthier.',
      'A cohort effect distorts cross-sectional comparisons; this distorts longitudinal studies, because the same people take the same tests again.',
      'Improvement in test scores that comes from having taken the test before rather than from any real change in ability.'],
    learn:'Improvement on a test that results from previous exposure to it (familiarity with the items, strategies, reduced anxiety) rather than from a real change in ability. In longitudinal studies of aging, practice effects can offset or mask true decline, which is why some researchers (Salthouse, 2009) argue that decline begins earlier than longitudinal data suggest. Adding new participants at each wave lets researchers estimate and correct for it.' },

  { id:'superager', answer:'SuperAger', aliases:['SuperAgers','super ager','super agers','superaging','super-aging'], cat:'aging', unit:'L10', source:'Lecture 10 (what makes a SuperAger?)',
    clues:[
      'Autopsies of a few of them found three to five times the density of von Economo neurons, large spindle-shaped cells, in the anterior cingulate cortex compared with typical older adults (Gefen et al., 2015).',
      'Their cortex is as large as that of people 20 to 30 years younger, and part of the anterior cingulate is thicker even than in middle-aged adults.',
      'In the lecture, Northwestern\'s program required at least 9 of 15 words recalled after a delay, when the average 80-year-old recalls about 5.',
      'Mild cognitive impairment is memory worse than expected for one\'s age; this is memory far better than expected, like that of someone decades younger.',
      'A person over 80 whose memory is as good as that of people decades younger.'],
    learn:'A person aged 80 or older whose episodic memory (delayed recall of a word list) is at least as good as the average for people in their 50s and 60s, a category defined by Northwestern University\'s SuperAging Program (Harrison et al., 2012). Their brains show less cortical shrinkage, a thicker anterior cingulate, more von Economo neurons and fewer Alzheimer\'s-type tangles. About 10% of people referred as normal for their age qualify, and no single lifestyle explains them.' },

  { id:'positivity_effect', answer:'Positivity effect', aliases:['positivity effects','age-related positivity effect','positivity bias'], cat:'aging', unit:'L10', source:'Lecture 10 (who is happier, younger or older adults?)',
    clues:[
      'A meta-analysis found it modest overall (d = 0.26) and larger when processing is unconstrained (d = 0.48), and it weakens when attention is divided, so it seems to take cognitive control.',
      'Laura Carstensen\'s socioemotional selectivity theory explains it: as people sense that their time is limited, they put emotionally meaningful goals first.',
      'In the lecture it went along with a 10-year experience-sampling study in which people\'s everyday good feelings rose with age into their 60s.',
      'Processing speed declines with age; this tendency to favor pleasant information grows with age.',
      'Older adults\' tendency to attend to and remember positive information more than negative information, compared with young adults.'],
    learn:'The tendency, relative to young adults, for older adults to attend to and remember positive rather than negative information (Mather and Carstensen, 2005). Experience sampling shows that everyday emotional well-being improves with age until about the mid-60s and becomes more stable (Carstensen et al., 2011). Socioemotional selectivity theory explains it as a shift toward emotionally meaningful goals as time horizons shorten; the effect depends on cognitive control and shrinks when attention is divided.' },

  { id:'dementia', answer:'Dementia', aliases:['dementias','major neurocognitive disorder','senile dementia'], cat:'aging', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'Its name is Latin for "out of one\'s mind," and Kraepelin used a version of it, with "praecox," for the illness now called schizophrenia.',
      'Besides Alzheimer\'s disease, its common causes include vascular disease, Lewy bodies and frontotemporal degeneration, and many patients have more than one.',
      'In the lecture it was the result of disease, not the normal course of aging, and Alzheimer\'s disease causes 60 to 80% of cases.',
      'Mild cognitive impairment is a noticeable decline with daily life still intact; this is decline severe enough to take away independence in daily life.',
      'A decline in memory or other thinking abilities severe enough to interfere with independent daily life.'],
    learn:'An acquired decline in memory or other cognitive abilities severe enough to interfere with independent daily functioning (called major neurocognitive disorder in DSM-5). It is caused by disease, not by normal aging. Alzheimer\'s disease causes 60 to 80% of cases; vascular disease, Lewy body disease and frontotemporal degeneration cause most of the rest, often in combination. Mild cognitive impairment is a milder stage in which daily life is still intact.' },

  { id:'mci', answer:'Mild cognitive impairment', aliases:['MCI','mild neurocognitive disorder','amnestic MCI','amnestic mild cognitive impairment'], cat:'aging', unit:'L10', source:'Lecture 10 (is dementia a normal part of aging?)',
    clues:[
      'Ronald Petersen and colleagues at the Mayo Clinic set out its criteria in 1999: a memory complaint and memory scores below age norms, with general thinking and everyday function preserved.',
      'Its amnestic type, with memory as the main problem, most often progresses to Alzheimer\'s disease, but some people return to normal on later testing.',
      'In the lecture it affects about 12 to 18% of people over 60, and each year roughly 10 to 15% of them progress to dementia.',
      'Dementia disrupts independent daily life; this is a noticeable decline in thinking while daily life is still intact.',
      'A decline in memory or thinking that is greater than expected for one\'s age and noticeable to others, but not severe enough to disrupt daily life.'],
    learn:'A stage between normal aging and dementia: cognitive decline (often in memory) that the person and others notice and that shows on tests, greater than expected for age, while everyday independence is preserved (Petersen et al., 1999). It affects about 12 to 18% of people over 60; in clinic samples roughly 10 to 15% progress to dementia each year (fewer in community studies), while others stay stable or improve.' },

  { id:'alzheimers', answer:'Alzheimer\'s disease', aliases:['Alzheimer\'s','Alzheimer disease','AD','Alzheimer\'s dementia','Alzheimer dementia'], cat:'aging', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'Its namesake described it in 1906 in Auguste Deter, a woman in her 50s whose brain he examined after her death with a new silver stain.',
      'Its damage usually begins in the entorhinal cortex and hippocampus and spreads through the temporal and parietal lobes, and carrying the APOE ε4 gene variant raises the risk.',
      'In the lecture, about 7.4 million Americans 65 and older, about 1 in 9, have dementia from it, and in the hippocampal region CA1 it destroys most neurons, while normal aging loses almost none.',
      'Normal aging loses synapses but few neurons; this disease destroys neurons and causes 60 to 80% of dementia.',
      'The most common cause of dementia, marked by amyloid plaques and tau tangles in the brain.'],
    learn:'A neurodegenerative disease and the most common cause of dementia (60 to 80% of cases), first described by Alois Alzheimer in 1906. Its hallmarks are extracellular amyloid-beta plaques and intracellular tau neurofibrillary tangles, with synapse and neuron loss that typically begins in the entorhinal cortex and hippocampus. In 2026 about 7.4 million Americans 65 and older, roughly 1 in 9, have Alzheimer\'s dementia. Anti-amyloid antibodies (lecanemab, donanemab) modestly slow decline, and a blood test was cleared in 2025.' },

  { id:'amyloid_plaque', answer:'Amyloid plaque', aliases:['amyloid plaques','amyloid-beta plaques','amyloid-beta','beta-amyloid','Abeta','amyloid','senile plaques','neuritic plaques','plaques'], cat:'aging', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'Brains of people who died with many of these but no symptoms (Katzman et al., 1988) helped give rise to the idea of cognitive reserve.',
      'Their core is a protein fragment cut from a larger precursor protein by two enzymes (beta- and gamma-secretase); the 42-amino-acid form clumps more readily than the common 40-amino-acid form.',
      'In the lecture they build up between neurons, and antibodies that clear them (lecanemab, donanemab) slowed decline modestly but risked brain swelling and bleeding.',
      'Tau tangles build up inside neurons and track symptoms closely; these build up outside neurons and often appear years before symptoms.',
      'Clumps of a sticky protein fragment that accumulate between neurons, one of the two hallmarks of Alzheimer\'s disease.'],
    learn:'Extracellular deposits of amyloid-beta, a peptide cut from the amyloid precursor protein, that accumulate between neurons in Alzheimer\'s disease (and to a lesser degree in many cognitively normal older people). With tau tangles they are one of the two defining hallmarks. They begin accumulating years before symptoms and correlate less closely with symptoms than tangles do. Anti-amyloid antibodies such as lecanemab (2023) and donanemab (2024) clear them and modestly slow decline, with a risk of brain swelling and microbleeds (ARIA).' },

  { id:'neurofibrillary_tangle', answer:'Neurofibrillary tangle', aliases:['neurofibrillary tangles','tau tangles','tau tangle','tangles','tau','tau protein','NFT','NFTs'], cat:'aging', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'Braak and Braak (1991) used how far these had spread, from the entorhinal cortex to the hippocampus to the rest of the cortex, to define six stages of Alzheimer\'s pathology.',
      'They form when a protein that normally stabilizes microtubules inside axons becomes hyperphosphorylated and twists into paired helical filaments.',
      'In the lecture they build up inside neurons and track symptoms and neuron loss more closely than the other hallmark does, and SuperAgers have fewer of them than average 80-year-olds.',
      'Amyloid plaques accumulate outside neurons; these accumulate inside neurons.',
      'Twisted fibers of an abnormal microtubule-associated protein inside neurons, one of the two hallmarks of Alzheimer\'s disease.'],
    learn:'Intracellular aggregates of hyperphosphorylated tau, a microtubule-associated protein, twisted into paired helical filaments. With amyloid plaques they are the hallmarks of Alzheimer\'s disease. Their spread follows a typical path from the entorhinal cortex and hippocampus to association cortex (the Braak stages), and tangle burden tracks neuron loss and symptoms more closely than plaque burden.' },

  { id:'last_in_first_out', answer:'Last in, first out', aliases:['last in first out hypothesis','retrogenesis','LIFO'], cat:'aging', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'Douaud and colleagues (2014) found a network of mostly association cortex that matures late, degenerates faster in old age and is especially vulnerable in Alzheimer\'s disease and schizophrenia.',
      'It fits white matter too: the frontal fibers that finish myelinating latest lose the most integrity with age.',
      'In the lecture it explained why lateral prefrontal cortex shrank fastest (0.91% a year) while primary visual cortex barely changed (0.10%).',
      'Dedifferentiation is about areas losing specialization; this is about the order of loss: regions that mature late decline early.',
      'The idea that the brain regions that mature latest in development, like prefrontal cortex, are the earliest to decline with age.'],
    learn:'The hypothesis that brain regions and pathways that mature latest in development, such as prefrontal and association cortex and frontal white matter, are the earliest and most vulnerable to decline with age, while early-maturing primary sensory areas such as V1 are relatively spared. It fits the uneven pattern of age-related shrinkage (Raz et al., 2005) and of white matter decline.' },

  { id:'cholinergic_hypothesis', answer:'Cholinergic hypothesis', aliases:['cholinergic hypothesis of geriatric memory dysfunction','cholinergic hypothesis of aging','acetylcholine hypothesis'], cat:'aging', unit:'L10', source:'Lecture 10 (does brain chemistry change with age?)',
    clues:[
      'Bartus, Dean, Beer and Lippa proposed it in Science in 1982, citing enzyme losses in Alzheimer\'s brains and the memory loss caused by the drug scopolamine.',
      'The cells it focuses on sit in the basal forebrain: the nucleus basalis of Meynert supplies the cortex, and the medial septum supplies the hippocampus.',
      'In the lecture it explained why the main older Alzheimer\'s drugs, such as donepezil, block the enzyme that breaks down acetylcholine.',
      'Dopamine receptors and transporters also decline with age; this idea centers on a different neuromodulator, the one that Alzheimer\'s drugs boost.',
      'The proposal that loss of acetylcholine signaling contributes to memory loss in aging and Alzheimer\'s disease.'],
    learn:'The proposal (Bartus et al., 1982) that degeneration of acetylcholine-releasing neurons in the basal forebrain, which project to the cortex and hippocampus, contributes to memory decline in aging and especially in Alzheimer\'s disease. It motivated the cholinesterase inhibitors (donepezil, rivastigmine, galantamine), which block the breakdown of acetylcholine and give modest symptomatic benefit. Dopamine receptors and transporters also decline with age, by roughly 4 to 14% per decade.' },

  { id:'gaba', answer:'GABA', aliases:['gamma-aminobutyric acid','GABA-A','GABA-A receptor','GABA receptor','GABA receptors','GABAergic'], cat:'neuron', unit:'L10', source:'Lecture 10 (do old neurons lose their selectivity?)',
    clues:[
      'Eugene Roberts and Jorge Awapara independently found it in the brain in 1950, and it was later shown to be the transmitter of most of the cortex\'s inhibitory interneurons.',
      'Its fast receptor is a chloride channel, the target of benzodiazepines and of muscimol; bicuculline blocks it.',
      'In the lecture, applying it to the poorly tuned V1 neurons of old monkeys restored their orientation selectivity within minutes, and older adults with more of it in auditory cortex had more distinct activity patterns.',
      'Glutamate is the brain\'s main excitatory transmitter; this is its main inhibitory one.',
      'The brain\'s main inhibitory neurotransmitter, which sharpens the tuning of neurons.'],
    learn:'Gamma-aminobutyric acid, the brain\'s main inhibitory neurotransmitter, released by cortical interneurons and by some projection neurons, such as cerebellar Purkinje cells. GABA-A receptors are chloride channels targeted by benzodiazepines and the agonist muscimol and blocked by bicuculline. Inhibition sharpens neural selectivity: in old monkeys V1 neurons are broadly tuned, and applying GABA or muscimol restored their selectivity, while blocking GABA-A receptors made young neurons broadly tuned (Leventhal et al., 2003). In humans, lower GABA levels go with less distinct neural representations in older adults.' },

  { id:'dedifferentiation', answer:'Dedifferentiation', aliases:['neural dedifferentiation','dedifferentiation hypothesis','reduced neural distinctiveness','loss of neural distinctiveness'], cat:'aging', unit:'L10', source:'Lecture 10 (are older brains less distinctive?)',
    clues:[
      'Long before fMRI, psychologists used the term for the disputed claim that different mental abilities become more strongly correlated with one another in old age.',
      'Li, Lindenberger and Sikström (2001) tied it to weaker dopamine signaling, which in their network model made neural signals noisier and representations overlap more.',
      'In the lecture, a classifier told music from foreign speech in auditory cortex 96% of the time in young adults but 86% in older adults, and faces and houses were less distinct in older visual cortex.',
      'Compensation reads extra activity as helping performance; this reads it as brain areas losing their specialization.',
      'The loss of specialization in the aging brain, so that brain areas respond less selectively and patterns for different categories become less distinct.'],
    learn:'The age-related loss of specificity in neural representations: brain regions respond less selectively, and activity patterns for different stimuli or categories (faces vs houses, music vs speech) become less distinct (Park et al., 2004), so classifiers decode them less accurately (Carp et al., 2011; Lalwani et al., 2019). It is linked to reduced GABA-mediated inhibition, as in the broadly tuned V1 neurons of old monkeys. Contrast with compensation, which predicts that extra activity helps performance.' },

  { id:'harold', answer:'HAROLD', aliases:['HAROLD model','hemispheric asymmetry reduction in older adults','hemispheric asymmetry reduction'], cat:'aging', unit:'L10', source:'Lecture 10 (do older brains work harder?)',
    clues:[
      'Roberto Cabeza named it in 2002 in a review of PET and fMRI studies of memory, perception and inhibitory control in aging.',
      'TMS of right prefrontal cortex disrupted young adults\' memory retrieval more than TMS of the left, but in adults over 50 TMS of either side disrupted it (Rossi et al., 2004).',
      'In the lecture\'s memory study, young adults and low-scoring older adults used right prefrontal cortex, but high-scoring older adults used both sides, suggesting compensation.',
      'PASA describes activity shifting from the back of the brain toward the front; this describes activity spreading from one hemisphere to both.',
      'The finding, named with an acronym, that older adults use prefrontal cortex in both hemispheres for tasks that young adults perform mainly with one.'],
    learn:'Hemispheric asymmetry reduction in older adults (Cabeza, 2002): prefrontal activity that is lateralized to one hemisphere in young adults tends to be bilateral in older adults. Because high-performing older adults showed the most bilateral activity (Cabeza et al., 2002) and TMS of either hemisphere disrupted older adults\' retrieval (Rossi et al., 2004), it is usually interpreted as compensation rather than dedifferentiation.' },

  { id:'pasa', answer:'PASA', aliases:['posterior-anterior shift in aging','posterior-anterior shift','PASA model'], cat:'aging', unit:'L10', source:'Lecture 10 (do older brains work harder?)',
    clues:[
      'Davis and colleagues (2008) showed that it persists when young and older adults are matched on performance and confidence, so it is not just a response to harder tasks.',
      'It extends to task deactivations: with age, posterior midline cortex deactivates less and medial frontal cortex deactivates more.',
      'In the lecture it was listed alongside HAROLD as a way older brains reorganize their activity, with more of the work done by frontal cortex.',
      'HAROLD describes activity spreading from one hemisphere to both; this describes activity shifting from the back of the brain toward the front.',
      'The age-related shift in brain activity from occipital regions at the back toward frontal regions at the front, named with an acronym.'],
    learn:'The posterior-anterior shift in aging (Davis et al., 2008): compared with young adults, older adults show reduced activity in occipitotemporal (posterior) regions and increased activity in frontal (anterior) regions during many tasks. The frontal increase often correlates with better performance, so it is usually read as compensation for declining sensory processing.' },

  { id:'compensation', answer:'Compensation', aliases:['neural compensation','compensatory activity','compensatory recruitment','compensation hypothesis','functional compensation'], cat:'aging', unit:'L10', source:'Lecture 10 (is extra activity helpful?)',
    clues:[
      'Park and Reuter-Lorenz\'s scaffolding theory (2009) extends it: the aging brain builds alternative circuits as the main ones wear down, and new learning and exercise can strengthen them.',
      'Its signature is extra activity that goes with better performance across older adults, and disrupting the extra region with TMS should make performance worse.',
      'In the lecture it was the favored reading of HAROLD, because the extra prefrontal activity showed up in the older adults who remembered best.',
      'Dedifferentiation reads extra activity as a loss of specialization; this reads it as recruiting more of the brain to keep up.',
      'The idea that extra brain activity in older adults helps them maintain performance.'],
    learn:'The interpretation that additional or more widespread brain activity in older adults (for example bilateral prefrontal activity, HAROLD, or increased frontal activity, PASA) helps maintain performance. Evidence includes greater extra activity in high-performing older adults (Cabeza et al., 2002) and performance costs when the extra region is disrupted with TMS (Rossi et al., 2004). The CRUNCH and scaffolding (STAC) models are related accounts. Contrast with dedifferentiation.' },

  { id:'inhibitory_deficit', answer:'Inhibitory deficit hypothesis', aliases:['inhibitory deficit','inhibitory deficits','inhibitory deficit theory','inhibition deficit hypothesis','suppression deficit','top-down suppression deficit'], cat:'aging', unit:'L10', source:'Lecture 10 (can older adults ignore distractions?)',
    clues:[
      'Lynn Hasher and Rose Zacks proposed it in 1988, arguing that irrelevant thoughts and information clutter older adults\' working memory.',
      'It predicts that older adults are hurt more by distractions and have trouble clearing no-longer-relevant information from working memory, while focusing on what is relevant is spared.',
      'In the lecture\'s fMRI study, 88% of young adults but only 44% of older adults reduced a scene area\'s activity when told to ignore scenes, while both groups boosted it when scenes mattered (Gazzaley et al., 2005).',
      'Processing speed theory blames general slowing; this blames a failure to shut out what is irrelevant.',
      'The idea that cognitive aging stems largely from a weakened ability to ignore irrelevant information.'],
    learn:'The proposal (Hasher and Zacks, 1988) that much of age-related cognitive decline reflects weakened inhibitory control: older adults have more difficulty keeping irrelevant information out of working memory and ignoring distractions. Gazzaley et al. (2005) found that older adults enhanced brain responses to relevant stimuli as well as young adults did but failed to suppress responses to stimuli they were told to ignore, and poorer suppression went with poorer working memory.' },

  { id:'neuroplasticity', answer:'Neuroplasticity', aliases:['plasticity','neural plasticity','brain plasticity','neuronal plasticity','cortical plasticity','experience-dependent plasticity'], cat:'neuron', unit:'L10', source:'Lecture 10 (what is plasticity?)',
    clues:[
      'William James used the word in 1890 for the brain\'s capacity to be shaped by habit, and Jerzy Konorski applied it to neurons in 1948.',
      'It operates at many scales: strengthening and weakening of synapses, growth and pruning of dendritic spines, changes in myelin and gray matter, and reorganization of whole maps.',
      'In the lecture, older adults\' V5 grew with three months of juggling practice and shrank back without it, and older adults learned a texture task through white matter changes.',
      'A critical period is a window when it is greatest; this is the brain\'s capacity to change with experience at any age.',
      'The brain\'s ability to change its structure and function with experience and learning.'],
    learn:'The capacity of the nervous system to change its structure and function in response to experience, learning or injury. It operates at many scales: synaptic plasticity (LTP and LTD), structural changes in spines, dendrites and myelin, possible adult neurogenesis, and reorganization of cortical maps. It is greatest during critical periods but persists throughout life: older adults still show training-related gray and white matter changes, though often smaller than in young adults and sometimes by a different route.' },

  { id:'ltp', answer:'Long-term potentiation', aliases:['LTP','synaptic potentiation','potentiation'], cat:'neuron', unit:'L10', source:'Lecture 10 (what is plasticity?)',
    clues:[
      'Lømo first saw it in 1966, and he and Bliss described it in 1973 after stimulating the perforant path in the hippocampus of anesthetized rabbits.',
      'Its best-known form needs NMDA receptors, which open only when glutamate binds and the postsynaptic cell is already depolarized, so it strengthens synapses whose inputs fire together.',
      'In the lecture, it lasted at least two weeks in young rats but faded faster in old rats, and how long it lasted tracked spatial memory (Barnes, 1979).',
      'Long-term depression weakens synapses after low-frequency stimulation; this strengthens them after high-frequency stimulation.',
      'A long-lasting strengthening of synapses after strong or repeated stimulation, thought to underlie learning and memory.'],
    learn:'A persistent increase in synaptic strength following high-frequency or coincident pre- and postsynaptic activity, first observed by Lømo in 1966 and described in full by Bliss and Lømo (1973) in the rabbit hippocampus. Its NMDA-receptor-dependent form implements Hebb\'s rule and is a leading cellular model of learning and memory. In aged rats LTP decays faster, and its persistence predicts spatial memory (Barnes, 1979), one explanation for unstable place-cell maps in old rats.' },

  { id:'critical_period', answer:'Critical period', aliases:['critical periods','sensitive period','sensitive periods','critical window'], cat:'neuron', unit:'L10', source:'Lecture 10 (what is plasticity?)',
    clues:[
      'Eric Knudsen found that young barn owls wearing prisms realign their auditory space maps, but adult owls barely do unless the shift comes in small steps.',
      'Maturing inhibition helps open and close it: in mice lacking GAD65, an enzyme that makes GABA, it does not begin until a benzodiazepine is given (Fagiolini and Hensch, 2000).',
      'In the lecture, closing one eye for a few weeks in a kitten let the open eye take over visual cortex, but closing an eye for over a year in an adult cat had no detectable effect.',
      'Neuroplasticity is the brain\'s ability to change at any age; this is a limited developmental window when change comes most easily.',
      'A window in development when the brain is especially sensitive to experience, so that experience then has lasting effects.'],
    learn:'A limited window in development during which experience has an especially strong and lasting effect on brain wiring. The classic example is ocular dominance: Hubel and Wiesel showed that closing one eye during a kitten\'s critical period (from about 3 weeks to 3 months of age) shifts visual cortex toward the open eye, while the same deprivation in adulthood has little effect. The maturation of inhibitory (GABA) circuits helps open and close critical periods (Hensch, 2005), and researchers are testing whether drugs can reopen them.' },

  { id:'remapping', answer:'Remapping', aliases:['place cell remapping','global remapping','hippocampal remapping','remap'], cat:'memory', unit:'L10', source:'Lecture 10 (do old rats keep their maps?)',
    clues:[
      'Muller and Kubie (1987) first described it, when changing a rat\'s enclosure from a cylinder to a rectangle reshuffled where each place cell fired.',
      'In its global form, every place cell either fires in a new, unrelated location or falls silent, as if the animal were in a new environment.',
      'In the lecture, old rats taken out of a familiar box and put back often drew a completely new map of the same place, while young rats\' maps were reliable (Barnes et al., 1997).',
      'A place cell fires in one location of an environment; this is the whole population\'s switch to a new arrangement of firing locations.',
      'A change in where hippocampal place cells fire, usually after the environment changes, so that a place is represented by a new map.'],
    learn:'A change in the spatial firing pattern of a population of hippocampal place cells, so that an environment is represented by a different map. Remapping normally occurs when the environment changes substantially (Muller and Kubie, 1987). In old rats, the hippocampus sometimes remaps a familiar environment after the rat is taken out and returned (Barnes et al., 1997), consistent with faster-decaying LTP, and this may contribute to age-related spatial memory problems.' },

  { id:'neurogenesis', answer:'Adult neurogenesis', aliases:['neurogenesis','adult hippocampal neurogenesis','hippocampal neurogenesis','adult-born neurons'], cat:'neuron', unit:'L10', source:'Lecture 10 (do adults make new neurons?)',
    clues:[
      'Joseph Altman reported it in grown rats in the 1960s using radioactive thymidine, but the claim was largely ignored until the 1990s.',
      'In rodents it happens throughout life in the dentate gyrus of the hippocampus and the lining of the lateral ventricles, and it declines with age.',
      'In the lecture, carbon-14 from Cold War bomb tests dated about 700 new neurons a day in each adult hippocampus, yet in 2018 one team found none in adults and another found thousands in 79-year-olds.',
      'Synaptic plasticity changes the strength of connections between existing neurons; this adds brand-new neurons.',
      'The birth of new neurons in the adult brain, especially in the hippocampus, whose extent in humans is still debated.'],
    learn:'The generation of new neurons in the adult brain. In rodents it occurs throughout life in the dentate gyrus of the hippocampus (and the subventricular zone), declining with age and increased by exercise. In humans the evidence is contested: cell-division labeling (Eriksson et al., 1998) and carbon-14 dating (Spalding et al., 2013, about 700 new neurons per hippocampus per day) support it, Sorrells et al. (2018) found none in adults, and later studies disagree, partly because of tissue fixation and the markers used.' },

  { id:'perceptual_learning', answer:'Perceptual learning', aliases:['visual perceptual learning','perceptual training','texture discrimination learning'], cat:'vision', unit:'L10', source:'Lecture 10 (do older brains learn differently?)',
    clues:[
      'Karni and Sagi (1991) found that gains on their texture task did not carry over to untrained locations in the visual field, suggesting changes in early visual cortex.',
      'Its improvements are often specific to the trained feature and location, and they can keep growing for hours after a session, especially after sleep.',
      'In the lecture, older and younger adults improved equally on a texture task, but in older adults the white matter under trained visual cortex changed, while younger adults showed more activity there instead.',
      'The method of loci is a deliberate memory strategy; this is improvement in seeing itself, from repeated practice.',
      'Long-lasting improvement in the ability to detect or discriminate sensory stimuli through practice.'],
    learn:'Long-lasting improvement in sensory discrimination through practice, often specific to the trained feature and location, which points to changes in early sensory cortex (Karni and Sagi, 1991). Older adults still show it: on a texture discrimination task, older and younger adults improved equally, but older adults showed increased white matter FA beneath the trained region of visual cortex, whereas younger adults showed increased activity there (Yotsumoto et al., 2014).' },

  { id:'method_of_loci', answer:'Method of loci', aliases:['memory palace','mind palace','loci method','method of places','journey method'], cat:'memory', unit:'L10', source:'Lecture 10 (can practice close the age gap?)',
    clues:[
      'Cicero credited its invention to the poet Simonides of Ceos, who identified the guests crushed in a collapsed banquet hall by remembering where each had been sitting.',
      'Memory champions have ordinary intellect and brain structure, yet when memorizing with it they engage the hippocampus and other spatial memory areas (Maguire et al., 2003).',
      'In the lecture, older adults trained in it for 38 sessions still recalled fewer words (14) than young adults did after their first lessons (17) (Baltes and Kliegl, 1992).',
      'Perceptual learning improves how well you see; this is a deliberate strategy for remembering lists by placing them along an imagined route.',
      'A memory technique in which items are mentally placed at locations along a familiar route and recalled by retracing it.'],
    learn:'A mnemonic in which items are mentally placed along a sequence of familiar locations and recalled by mentally walking the route; it is attributed to Simonides of Ceos and is used by memory champions. In "testing the limits" studies (Baltes and Kliegl, 1992), older adults improved greatly with extended training but never reached the levels young adults achieved after brief instruction, showing that the maximum capacity to learn shrinks with age.' },

  { id:'brain_training', answer:'Brain training', aliases:['cognitive training','brain-training games','brain training games','computerized cognitive training','speed of processing training','speed training'], cat:'aging', unit:'L10', source:'Lecture 10 (does brain training work?)',
    clues:[
      'Nintendo\'s 2005 game built on neuroscientist Ryuta Kawashima\'s research sold about 19 million copies and set off a commercial boom in it.',
      'People get better at the practiced games, but gains rarely carry over to other tasks; a review of every study cited by the companies found none that met all the standards of a good trial (Simons et al., 2016).',
      'In the lecture\'s ACTIVE trial, 10 sessions of processing-speed practice plus boosters went with 25% lower dementia risk over 20 years, while memory and reasoning sessions showed no significant effect.',
      'Aerobic exercise trains the body in the hope of helping the brain; this trains thinking directly with practice on computerized tasks.',
      'Practicing cognitive tasks or games in the hope of improving thinking and slowing cognitive decline.'],
    learn:'Practice on cognitive tasks or games intended to improve cognition. Participants reliably improve on the trained tasks, but transfer to related tasks is weaker and to everyday function is little supported (Owen et al., 2010; Simons et al., 2016); in 2016 Lumosity\'s maker paid $2 million to settle FTC charges of deceptive advertising, including claims about delaying age-related decline. One notable result under debate: in the ACTIVE trial, speed-of-processing training with booster sessions was associated with lower dementia risk 20 years later (Coe et al., 2026).' },

  { id:'far_transfer', answer:'Far transfer', aliases:['transfer of training','transfer effects','generalization of training'], cat:'memory', unit:'L10', source:'Lecture 10 (does brain training work?)',
    clues:[
      'Thorndike and Woodworth (1901) found that practicing one mental skill, such as estimating the areas of rectangles, barely improved others, undermining the old idea that exercising the mind like a muscle strengthens it in general.',
      'Studies look for it with untrained outcome measures that share no surface features with the training, ideally against an active control group that also expects to benefit.',
      'In the lecture\'s online study of 11,430 people, six weeks of training improved every trained task but left untrained tests of reasoning and memory no better than in controls (Owen et al., 2010).',
      'Near transfer is improvement on tasks closely resembling the training; this is improvement on very different tasks and in everyday life.',
      'Improvement from training that generalizes to untrained abilities very different from the trained task, such as everyday thinking.'],
    learn:'Benefit of training that extends to untrained tasks or real-world abilities quite different from what was practiced, as opposed to near transfer to closely similar tasks. It has been sought since Thorndike and Woodworth (1901) and is the key claim of brain-training products, but large studies find improvement mainly on the trained tasks (Owen et al., 2010; Simons et al., 2016).' },

  { id:'modifiable_risk_factor', answer:'Modifiable risk factor', aliases:['modifiable risk factors','modifiable risks','changeable risk factor','risk factor','Lancet Commission risk factors'], cat:'aging', unit:'L10', source:'Lecture 10 study guide',
    clues:[
      'The Lancet Commission counted nine of them for dementia in 2017, linked to about 35% of cases, and raised the count to 12 in 2020.',
      'Their "population attributable fractions" estimate how much disease might be prevented if each were removed, assuming the associations are causal, which most observational studies cannot show.',
      'In the lecture, 14 of them together may account for about 45% of dementia cases worldwide, with hearing loss and high LDL cholesterol in midlife the largest (7% each).',
      'Age and genes such as APOE ε4 raise dementia risk but cannot be changed; this kind, such as high blood pressure, smoking or hearing loss, can be.',
      'A cause or predictor of disease that can be changed by behavior or treatment, such as physical inactivity or high blood pressure.'],
    learn:'A risk factor for a disease that can be changed through behavior, treatment or policy, unlike age or genes. The 2024 Lancet Commission listed 14 for dementia across the life course (less education; hearing loss, high LDL cholesterol, depression, traumatic brain injury, physical inactivity, diabetes, smoking, hypertension, obesity and excessive alcohol in midlife; social isolation, air pollution and untreated vision loss in late life), together potentially accounting for about 45% of cases, an estimate that assumes the associations are causal.' },

  { id:'hearing_loss', answer:'Hearing loss', aliases:['age-related hearing loss','presbycusis','hearing impairment','untreated hearing loss'], cat:'aging', unit:'L10', source:'Lecture 10 (do hearing aids protect the brain?)',
    clues:[
      'Its age-related form usually begins at the highest frequencies and comes mostly from the loss of cochlear hair cells and their synapses with the auditory nerve.',
      'Proposed links to dementia include effortful listening that draws resources from memory, fewer social contacts, and a common cause, such as vascular disease, that damages both ear and brain.',
      'In the lecture it tied for the top of the Lancet Commission\'s list of changeable dementia risks (7%), but in the ACHIEVE trial treating it slowed decline only in a higher-risk subgroup.',
      'Untreated vision loss is the late-life sensory risk on the Lancet list, about 2% of cases; this is the midlife one, tied for the largest share at about 7%.',
      'The midlife sensory problem that the 2024 Lancet Commission named as one of the two largest modifiable risk factors for dementia.'],
    learn:'Reduced hearing, which becomes common with age (age-related hearing loss, or presbycusis, mainly affecting high frequencies). Midlife hearing loss is one of the two largest potentially modifiable risk factors for dementia in the 2024 Lancet Commission report (about 7% of cases). In the ACHIEVE trial (Lin et al., 2023), hearing aids did not slow cognitive decline overall but slowed it by 48% in a higher-risk subgroup.' },

  { id:'natural_experiment', answer:'Natural experiment', aliases:['natural experiments','regression discontinuity','regression discontinuity design','RDD'], cat:'methods', unit:'L10', source:'Lecture 10 (can a vaccine lower dementia risk?)',
    clues:[
      'John Snow\'s 1854 comparison of London households served by two water companies, one drawing sewage-polluted water, is a classic example that pointed to cholera\'s spread through water.',
      'One common form compares people just on either side of an arbitrary cutoff, such as a birth date or a test score, who should otherwise be alike.',
      'In the lecture, Welsh people born on or after 2 September 1933 could get the shingles vaccine and those born just before could not, and getting the vaccine cut new dementia diagnoses by about a fifth.',
      'A randomized controlled trial assigns treatment by chance on purpose; this uses an accident of rules or history that assigns it almost as if by chance.',
      'A study that uses an event or rule outside the researchers\' control, which sorts people into conditions almost randomly, to estimate a causal effect.'],
    learn:'An observational study in which some event, policy or arbitrary rule assigns people to conditions in a way that is nearly random, allowing causal inference without a planned experiment. A regression discontinuity design compares people just on either side of a cutoff: in Wales, eligibility for the shingles vaccine depended on being born on or after 2 September 1933, and receiving the vaccine reduced new dementia diagnoses over seven years by about a fifth (Eyting et al., 2025).' },

  { id:'white_matter_hyperintensities', answer:'White matter hyperintensities', aliases:['white matter hyperintensity','WMH','WMHs','white matter lesions','white matter lesion','leukoaraiosis'], cat:'aging', unit:'L10', source:'Lecture 10 (does white matter change with age?)',
    clues:[
      'Vladimir Hachinski coined a Greek name for them in 1987, describing their thinned-out look on CT scans, and the Fazekas scale, also from 1987, grades how extensive they are on MRI.',
      'Under the microscope they show loss of myelin and axons and widened spaces around small vessels, and high blood pressure is their strongest modifiable risk factor.',
      'In the lecture they become nearly universal with age: in a population sample of 1,077 people aged 60 to 90, 95% had some.',
      'Lower FA in the genu is a subtle change in normal-looking white matter; these are visible patches of damage.',
      'Bright spots in the white matter on certain MRI scans of older adults, usually reflecting small-vessel disease.'],
    learn:'Areas of abnormal brightness in cerebral white matter on T2-weighted or FLAIR MRI, mostly reflecting small-vessel disease (demyelination, axon loss and enlarged spaces around vessels). They become nearly universal in older adults (95% of people aged 60 to 90 in the Rotterdam Scan Study had some) and are associated with hypertension, slower processing speed and higher risk of stroke and dementia.' },

  /* ---------------------------- LECTURE 11 ---------------------------- */
  { id:'neuroeconomics', answer:'Neuroeconomics', aliases:['neural economics','decision neuroscience'], cat:'decision', unit:'L11', source:'Lecture 11 (what would an economist choose?)',
    clues:[
      'Platt and Glimcher\'s 1999 Nature paper, showing that monkey parietal neurons scale with the size and probability of an expected juice reward, is often cited as one of its founding studies.',
      'Its experiments usually use real stakes, such as paying out one randomly chosen trial, so that choices made in a brain scanner reveal true preferences.',
      'In the lecture, it looks in the brain for the economist\'s quantities, such as expected value and utility, asking whether the brain computes anything like them, and where.',
      'Behavioral economics documents how people\'s choices depart from rational models; this field also asks how the brain computes the values behind those choices.',
      'The field that combines economics, psychology and neuroscience to study how the brain values options and makes decisions.'],
    learn:'The field that combines economics, psychology and neuroscience to study how the brain assigns value to options and chooses among them. It looks for the variables of formal choice models, such as expected value, utility and prediction errors, in neural activity, as in early recordings of reward-scaled firing in monkey parietal cortex (Platt and Glimcher, 1999). Behavioral economics describes how choices depart from rational models; neuroeconomics also asks how the brain produces them.' },

  { id:'expected_value', answer:'Expected value', aliases:['EV','expected payoff','expected monetary value','mathematical expectation'], cat:'decision', unit:'L11', source:'Lecture 11 study guide',
    clues:[
      'Christiaan Huygens formalized it in a 1657 treatise, after hearing in Paris of the stakes-dividing problem that Pascal and Fermat had solved in their 1654 letters.',
      'For a fair six-sided die it is 3.5, a number no single roll can produce, because it is the long-run average over many rolls.',
      'In the lecture, a coin flip to win $20 or lose $10 comes out at +$5 by this rule (half of $20 minus half of $10), so a rational chooser should flip.',
      'Utility measures how much an outcome is worth to the chooser; this uses the objective amounts, weighting each possible outcome by its probability and adding them up.',
      'The average result of a choice, found by multiplying each possible outcome by its probability and adding up the products.'],
    learn:'The probability-weighted average of a choice\'s possible outcomes: multiply each outcome by its chance and add them up. A coin flip to win $20 or lose $10 has an expected value of half of $20 minus half of $10, or +$5, so an expected-value maximizer accepts every favorable bet. Yet most people turn down the lecture\'s +$1 coin flip, and many the +$5 one, which is why economists use utility, value as the chooser feels it, and why prospect theory adds loss aversion.' },

  { id:'utility', answer:'Utility', aliases:['subjective value','utility function','subjective utility'], cat:'decision', unit:'L11', source:'Lecture 11 (what would an economist choose?)',
    clues:[
      'Daniel Bernoulli (1738) proposed that it grows ever more slowly as wealth rises, roughly with its logarithm, to explain why no one would pay much to play the St. Petersburg coin game.',
      'In von Neumann and Morgenstern\'s theory, a chooser whose preferences obey a few consistency axioms acts as if maximizing its probability-weighted average.',
      'In the lecture, a rational chooser takes the option worth the most, or the one with the most of this: value as the chooser feels it.',
      'Expected value adds up objective amounts weighted by their chances; this is how much an outcome is worth to the person, so an extra $100 can mean little to a millionaire.',
      'In economics, the subjective worth or satisfaction a person gets from an outcome, which a rational chooser is assumed to maximize.'],
    learn:'In economics, the subjective value or satisfaction an outcome gives the chooser, as opposed to its objective amount. Bernoulli (1738) proposed that utility grows more slowly as wealth increases (diminishing marginal utility), which explains why people turn down fair gambles, and von Neumann and Morgenstern showed that consistent choosers act as if maximizing expected utility. Expected value uses objective amounts; utility depends on the person.' },

  { id:'orbitofrontal_cortex', answer:'Orbitofrontal cortex', aliases:['OFC','orbitofrontal','orbital frontal cortex','orbital prefrontal cortex','orbitofrontal area'], cat:'anatomy', unit:'L11', source:'Lecture 11 study guide', lab:'Cortex_Explorer.html',
    clues:[
      'Rolls and colleagues (1989) found that its taste neurons in monkeys responded less and less to a food as the animal ate its fill of it, but still responded to other foods.',
      'Its value neurons adapt to the range of values on offer: the wider the range, the less their firing changes for each step in value (Padoa-Schioppa, 2009).',
      'In the lecture, monkeys valued one drop of juice A at about 4 drops of B, and its neurons fired for the value of the chosen juice, whichever juice it was (Padoa-Schioppa and Assad, 2006).',
      'The dorsolateral prefrontal cortex on the outer surface supports working memory and control; this region on the underside of the frontal lobes puts a value on each option.',
      'The region on the underside of the frontal lobes, just above the eye sockets, whose neurons encode how much options are worth so they can be compared.'],
    learn:'The cortex on the underside of the frontal lobes, above the orbits (eye sockets). Its neurons encode the value of offered and chosen goods on one scale: in monkeys choosing between juices, OFC neurons fired for the value of the chosen juice whichever juice it was (Padoa-Schioppa and Assad, 2006), and they rescale to the range of values available (Padoa-Schioppa, 2009). In humans, medial OFC activity rises with what people will pay for foods (Plassmann et al., 2007); the overlapping vmPFC is the main value hub in fMRI.' },

  { id:'common_currency', answer:'Common currency', aliases:['common currency hypothesis','common neural currency','common scale of value','common value scale'], cat:'decision', unit:'L11', source:'Lecture 11 (how do you compare apples and oranges?)',
    clues:[
      'Shizgal and Conover (1996) argued for it after rats gave up electrical stimulation of the lateral hypothalamus when sugar water was available, as if both rewards were priced on one scale.',
      'If values sit on a single scale, choices should be transitive, and monkeys choosing among three juices generally were (Padoa-Schioppa and Assad, 2008).',
      'In the lecture, orbitofrontal neurons put two juices on one scale, firing for the value of the chosen juice in the monkey\'s own exchange rate, whichever juice it was.',
      'Utility is how much an outcome is worth to the chooser; this is the idea that the brain puts unlike goods, such as juice, food and money, on one shared scale so they can be compared.',
      'The idea that the brain converts the values of different goods, apples and oranges, into one scale so that it can compare them.'],
    learn:'The idea that the brain represents the values of very different goods (foods, juices, money, social rewards) on a single shared scale, so that unlike options can be compared, much as money lets an economy price apples and oranges. Orbitofrontal neurons encode the value of the chosen juice whichever juice it is (Padoa-Schioppa and Assad, 2006), and one vmPFC region tracks the value of foods, trinkets and money alike (Chib et al., 2009). Utility is the value itself; the common currency is the shared scale.' },

  { id:'vmpfc', answer:'Ventromedial prefrontal cortex', aliases:['vmPFC','ventromedial PFC','ventromedial prefrontal','ventromedial frontal cortex','ventromedial frontal lobe'], cat:'anatomy', unit:'L11', source:'Lecture 11 (where does the brain compute value?)', lab:'Cortex_Explorer.html',
    clues:[
      'Eslinger and Damasio (1985) described patient EVR, whose tumor surgery left it damaged on both sides: he kept normal or superior test scores but went bankrupt and divorced after a string of bad decisions.',
      'People with damage here keep choosing from the high-paying but money-losing decks of the Iowa Gambling Task and show no warning sweat before risky picks (Bechara et al., 1997).',
      'In the lecture, a meta-analysis of 206 studies found value signals converging here and in the ventral striatum, and one region here tracked the value of food, money and objects alike.',
      'The nucleus accumbens is the subcortical part of the brain\'s valuation system; this is its main cortical part, on the lower inner surface of the frontal lobes.',
      'The lower middle part of the frontal lobes, the cortical hub where human fMRI finds value signals for food, money and objects alike.'],
    learn:'The lower, medial part of the prefrontal cortex, overlapping medial orbitofrontal and anterior cingulate cortex. In fMRI its activity scales with the subjective value of options: a meta-analysis of 206 studies found value signals converging here and in the ventral striatum (Bartra et al., 2013), and one vmPFC region tracks the value of foods, trinkets and money (Chib et al., 2009). Damage here leaves IQ intact but impairs real-life decisions (patient EVR; Bechara et al., 1997).' },

  { id:'striatum', answer:'Striatum', aliases:['corpus striatum','neostriatum','striatal'], cat:'anatomy', unit:'L11', source:'Lecture 11 (do human brains use prediction errors?)', lab:'MRI_Explorer.html',
    clues:[
      'Its name refers to a striped look, from bands of gray matter that cross a large white matter tract, and its neurons are hit first and hardest in Huntington\'s disease.',
      'Most of its neurons are GABA-releasing medium spiny neurons, whose D1 or D2 receptors divide them into the direct and indirect pathways of the basal ganglia.',
      'In the lecture, fMRI here tracked reward prediction errors (O\'Doherty et al., 2003; McClure et al., 2003), and its value signal fell more steeply for losses than it rose for gains (Tom et al., 2007).',
      'The nucleus accumbens is only its lower front part; this is the whole structure, including the caudate nucleus and the putamen.',
      'The large subcortical structure made up of the caudate, putamen and nucleus accumbens, the main input to the basal ganglia and main target of dopamine neurons.'],
    learn:'The main input structure of the basal ganglia, made up of the caudate nucleus and putamen (dorsal striatum) and the nucleus accumbens (ventral striatum). It receives input from most of the cortex and dense dopamine input from the midbrain. In fMRI it tracks reward prediction errors (O\'Doherty et al., 2003; McClure et al., 2003), responds to near-misses as it does to wins (Clark et al., 2009) and shows neural loss aversion, with activity falling faster for possible losses than it rises for gains (Tom et al., 2007).' },

  { id:'dopamine', answer:'Dopamine', aliases:['DA','dopaminergic','3-hydroxytyramine'], cat:'neuron', unit:'L11', source:'Lecture 11 (what do dopamine neurons signal?)',
    clues:[
      'Arvid Carlsson showed in the late 1950s that it is a transmitter in its own right rather than just a precursor of noradrenaline, work that earned him a share of the 2000 Nobel Prize.',
      'A catecholamine made from the amino acid tyrosine, it is converted into noradrenaline in one further step and is cleared from synapses by a transporter that cocaine blocks.',
      'In the lecture, the midbrain neurons that release it burst for unexpected juice, did nothing for fully expected juice, and paused when expected juice did not arrive (Schultz et al., 1997).',
      'GABA is the brain\'s main inhibitory transmitter; this neuromodulator, released by small groups of midbrain neurons, teaches the value of rewards and is lost in Parkinson\'s disease.',
      'The neurotransmitter made by neurons in the substantia nigra and ventral tegmental area, central to reward, learning and movement.'],
    learn:'A catecholamine neuromodulator made by neurons in the substantia nigra and ventral tegmental area of the midbrain, which project to the striatum and frontal cortex. Dopamine neurons burst for better-than-expected rewards and pause for worse-than-expected ones, signaling reward prediction errors (Schultz et al., 1997), and drugs that raise dopamine (L-DOPA) or block its receptors (haloperidol) change reward learning (Pessiglione et al., 2006). Loss of its neurons in the substantia nigra causes Parkinson\'s disease.' },

  { id:'wolfram_schultz', answer:'Wolfram Schultz', aliases:['Schultz','W. Schultz'], cat:'history', unit:'L11', source:'Lecture 11 (what do dopamine neurons signal?)',
    clues:[
      'He shared the 2017 Brain Prize with Peter Dayan and Ray Dolan for work linking learning to reward.',
      'He worked at the University of Fribourg from 1977 to 2001 and then at Cambridge, recording single midbrain neurons in monkeys as they learned which cues predicted juice.',
      'In the lecture, his recordings showed the burst moving from the juice to a light that predicted it, and a pause when the juice was due but did not come.',
      'Hubel and Wiesel recorded single neurons to find what visual cortex responds to; this neurophysiologist recorded dopamine neurons to find how the brain learns about rewards.',
      'The neurophysiologist whose recordings from monkey dopamine neurons showed that they signal reward prediction errors.'],
    learn:'Neurophysiologist at the University of Fribourg (1977 to 2001) and then Cambridge who recorded single dopamine neurons in the midbrains of monkeys. He found that they burst for unpredicted rewards, shift their response to cues that predict reward, and pause when a predicted reward is omitted: the signature of a reward prediction error, as in temporal-difference learning (Schultz, Dayan and Montague, 1997). He shared the 2017 Brain Prize with Peter Dayan and Ray Dolan.' },

  { id:'prediction_error', answer:'Prediction error', aliases:['reward prediction error','RPE','reward prediction error signal','prediction error signal','dopamine prediction error'], cat:'decision', unit:'L11', source:'Lecture 11 study guide',
    clues:[
      'Rescorla and Wagner\'s 1972 model of conditioning is built on it, which explains blocking: a new cue paired with an already fully anticipated outcome gains no strength.',
      'Delta-rule learning changes a value estimate by a fixed fraction of this quantity on every trial, so learning stops once outcomes are fully anticipated.',
      'In the lecture\'s formula it is the juice (or a light that signals it) minus the juice expected: all surprise on trial 1, split between light and juice by trial 10.',
      'Temporal-difference learning is the algorithm; this is the teaching signal it uses to update values, which dopamine neurons appear to carry.',
      'The difference between the reward received and the reward expected, positive when things turn out better than expected.'],
    learn:'The difference between the reward received and the reward expected (a reward prediction error). Midbrain dopamine neurons burst for better-than-expected rewards, do not respond to fully predicted ones, and pause when a predicted reward is omitted (Schultz, Dayan and Montague, 1997), and the human striatum shows the same signal in fMRI. Learning rules such as Rescorla-Wagner and temporal-difference learning update values in proportion to it, so learning stops once rewards are fully predicted.' },

  { id:'td_learning', answer:'Temporal-difference learning', aliases:['TD learning','TD model','TD algorithm','temporal difference model','TD rule'], cat:'decision', unit:'L11', source:'Lecture 11 (do human brains use prediction errors?)',
    clues:[
      'Richard Sutton formalized it in 1988, and Gerald Tesauro\'s backgammon program used it to teach itself to near world-champion level in the early 1990s.',
      'Rather than waiting for the final outcome, it updates each moment\'s estimate of future reward toward the reward just received plus the next moment\'s estimate, so credit flows back to the earliest reliable cue.',
      'In the lecture it was the rule machines use (Sutton, 1988), and it explains why the burst moves from the juice to the earliest reliable sign of it, as a logo or notification sound comes to excite us.',
      'Hebb\'s rule strengthens synapses between cells that fire together; this algorithm instead changes predictions moment by moment in proportion to a reward prediction error.',
      'The reinforcement algorithm that updates predictions of future reward at every moment using a reward prediction error, a model of what dopamine neurons signal.'],
    learn:'A reinforcement-learning algorithm (Sutton, 1988) that updates predictions of future reward at each moment, using the difference between successive predictions plus any reward received. Because a cue that reliably predicts reward comes to carry value itself, the error moves from the reward to the earliest predictive cue, just as dopamine bursts do; Montague, Dayan and Sejnowski (1996) proposed that dopamine neurons carry this error. The Rescorla-Wagner rule updates once per trial; TD learning updates within a trial.' },

  { id:'l_dopa', answer:'L-DOPA', aliases:['levodopa','L-3,4-dihydroxyphenylalanine','DOPA'], cat:'drugs', unit:'L11', source:'Lecture 11 (do human brains use prediction errors?)',
    clues:[
      'Oliver Sacks\'s book Awakenings (1973) describes giving it in 1969 to survivors of encephalitis lethargica who had been frozen for decades.',
      'It crosses the blood-brain barrier, unlike the transmitter it becomes, and is given with a second drug that stops it from being converted before it reaches the brain.',
      'In the lecture, people given it won more money than people given haloperidol (£66.7 vs. £61.0) and had larger striatal prediction errors, though their losses did not change (Pessiglione et al., 2006).',
      'Pramipexole and ropinirole act on the receptors directly; this is the precursor that surviving neurons turn into the transmitter itself.',
      'The amino-acid precursor of the transmitter lost in Parkinson\'s disease, taken by mouth as the standard treatment for the disease.'],
    learn:'Levodopa, the amino-acid precursor of dopamine. Unlike dopamine it crosses the blood-brain barrier and is converted to dopamine in the brain; it has been the standard treatment for Parkinson\'s disease since the late 1960s, now usually combined with carbidopa. In healthy volunteers, L-DOPA increased striatal prediction errors and money won relative to the dopamine blocker haloperidol (Pessiglione et al., 2006). Dopamine agonists, by contrast, act directly on dopamine receptors.' },

  { id:'haloperidol', answer:'Haloperidol', aliases:['Haldol'], cat:'drugs', unit:'L11', source:'Lecture 11 (do human brains use prediction errors?)',
    clues:[
      'Paul Janssen\'s laboratory in Belgium synthesized it in 1958 while trying to make stronger painkillers from relatives of pethidine.',
      'A butyrophenone, it also comes as a monthly long-acting injection and is used in hospitals for agitated delirium and for nausea.',
      'In the lecture, people given it won less money (£61.0) than people given L-DOPA (£66.7) and had smaller striatal prediction errors (Pessiglione et al., 2006).',
      'L-DOPA raises the brain\'s dopamine; this drug blocks dopamine receptors.',
      'A typical antipsychotic drug that blocks dopamine D2 receptors.'],
    learn:'A typical (first-generation) antipsychotic, synthesized at Janssen in 1958, that blocks dopamine D2 receptors. It reduces hallucinations and delusions in schizophrenia but can cause parkinsonian side effects, because it also blocks dopamine in the striatum. In the lecture\'s study, volunteers on haloperidol had smaller striatal reward prediction errors and won less than volunteers on L-DOPA, which raises dopamine (Pessiglione et al., 2006).' },

  { id:'dopamine_agonist', answer:'Dopamine agonist', aliases:['dopamine receptor agonist','DA agonist','dopaminergic agonist','D2 agonist'], cat:'drugs', unit:'L11', source:'Lecture 11 study guide',
    clues:[
      'Bromocriptine, an ergot derivative developed to suppress the milk hormone prolactin, was among the first of these tested in Parkinson\'s disease (Calne et al., 1974).',
      'Compared with the precursor treatment, it is less likely to cause the writhing movements (dyskinesias) that come with years of therapy, but more likely to cause sleepiness, swelling and hallucinations.',
      'In the lecture, 17.1% of Parkinson\'s patients taking one, such as pramipexole or ropinirole, had an impulse control disorder, against 6.9% of those not taking one (Weintraub et al., 2010).',
      'L-DOPA is a precursor that neurons convert into the transmitter; this drug skips that step and stimulates the transmitter\'s receptors directly.',
      'A drug, such as pramipexole or ropinirole, that mimics the transmitter lost in Parkinson\'s disease by activating its receptors directly.'],
    learn:'A drug that binds to and activates dopamine receptors directly, mimicking dopamine, rather than being converted into it as L-DOPA is. Agonists such as pramipexole and ropinirole (mainly D2 and D3) treat Parkinson\'s disease and restless legs syndrome. In a survey of 3,090 Parkinson\'s patients, impulse control disorders (compulsive gambling, buying, binge eating and sexual behavior) affected 17.1% of those taking an agonist versus 6.9% of the rest (Weintraub et al., 2010), an association rather than proof of cause.' },

  { id:'impulse_control_disorder', answer:'Impulse control disorder', aliases:['ICD','impulsive-compulsive behavior','ICB'], cat:'lesion', unit:'L11', source:'Lecture 11 study guide',
    clues:[
      'DSM-IV listed pathological gambling in this category alongside kleptomania and pyromania; DSM-5 moved gambling to the addictive disorders.',
      'In Parkinson\'s disease they are more common in younger patients and in those with a family history of gambling problems, and they often go unreported unless doctors ask.',
      'In the lecture, compulsive buying (7.2% vs. 2.9%), gambling (6.4% vs. 2.3%), binge eating and sexual behavior were all more common in Parkinson\'s patients on dopamine agonists (Weintraub et al., 2010).',
      'The near-miss effect is a quirk of how losses feel to any slot-machine player; these are clinical patterns of repeated, harmful reward seeking.',
      'A psychiatric condition in which a person cannot resist urges to gamble, shop, binge eat or seek sex, a known side effect of dopamine agonists.'],
    learn:'A psychiatric condition marked by failure to resist urges or temptations to perform harmful but rewarding acts, such as compulsive gambling, buying, binge eating or sexual behavior. In Parkinson\'s disease they are linked to dopamine agonists: among 3,090 patients, 17.1% of those on agonists had one versus 6.9% of the rest (Weintraub et al., 2010), and they usually improve when the dose is reduced. One reading is that an overactive dopamine teaching signal keeps people chasing rewards that are not worth it.' },

  { id:'parkinsons_disease', answer:'Parkinson\'s disease', aliases:['Parkinson\'s','Parkinson disease','PD','paralysis agitans','shaking palsy','idiopathic Parkinson\'s disease'], cat:'lesion', unit:'L11', source:'Lecture 11 (can a dopamine drug make you gamble?)',
    clues:[
      'Its namesake, a London surgeon, described six cases in an 1817 essay, and Charcot later proposed naming the condition after him.',
      'Loss of smell, constipation and acting out dreams can precede its movement symptoms by years, and affected neurons contain clumps of alpha-synuclein called Lewy bodies.',
      'In the lecture, it kills dopamine neurons, so patients take drugs that boost dopamine, and among 3,090 patients those on agonists had nearly three times the rate of compulsive gambling.',
      'Alzheimer\'s is marked by memory loss as neurons die in the medial temporal lobe; this disorder is marked by tremor and slowness as dopamine neurons die in the midbrain.',
      'The movement disorder with tremor, rigidity and slowed movement, caused by the death of dopamine neurons in the substantia nigra.'],
    learn:'A neurodegenerative movement disorder, described by James Parkinson in 1817, with resting tremor, rigidity and slowed movement. It results mainly from the death of dopamine neurons in the substantia nigra that project to the striatum, and is treated with L-DOPA, dopamine agonists and deep brain stimulation. Because these drugs also act on the reward system, some patients develop impulse control disorders such as compulsive gambling (Weintraub et al., 2010).' },

  { id:'near_miss_effect', answer:'Near-miss effect', aliases:['near miss','near-miss phenomenon','near win'], cat:'decision', unit:'L11', source:'Lecture 11 (why are slot machines so hard to quit?)',
    clues:[
      'Reid (1986) reviewed it in the Journal of Gambling Behavior, noting that some instant lotteries and slot machines are built to produce it more often than chance would.',
      'Although it carries no information about the next play, players who picked their own symbol rated it as even less pleasant than a clear loss (Clark et al., 2009).',
      'In the lecture, it activated the ventral striatum and anterior insula, regions that responded to wins, and gambling severity predicted the midbrain response to it (Chase and Clark, 2010).',
      'Loss aversion makes losses feel worse than equal gains; this makes one kind of loss, one that looks almost like a win, feel motivating.',
      'A loss that comes close to a win, such as a slot machine stopping one symbol short of the jackpot, which makes people want to keep playing.'],
    learn:'The tendency for a loss that looks almost like a win, such as two matching slot-machine symbols with the third just off the payline, to increase the urge to keep gambling, even though it says nothing about the next spin. Near-misses are rated unpleasant but, when players choose their own symbol, raise the desire to play and activate the ventral striatum and anterior insula like wins (Clark et al., 2009), and gambling severity predicts the midbrain response to them (Chase and Clark, 2010).' },

  { id:'prospect_theory', answer:'Prospect theory', aliases:['cumulative prospect theory'], cat:'decision', unit:'L11', source:'Lecture 11 (why do losses loom larger than gains?)',
    clues:[
      'Its 1979 paper in Econometrica, subtitled \'an analysis of decision under risk\', became one of the most cited in economics; a 1992 \'cumulative\' version extended it.',
      'Besides its value curve, it uses a probability weighting function that overweights small probabilities, which helps explain why people buy both lottery tickets and insurance.',
      'In the lecture, its curve, with the median parameters of Tversky and Kahneman (1992), made a $100 win feel like +58 and a $100 loss like -129, 2.25 times as much.',
      'Expected utility theory evaluates final wealth; this theory evaluates gains and losses from a reference point, with an S-shaped curve that is steeper for losses.',
      'Kahneman and Tversky\'s theory of how people actually choose under risk, built on reference points, diminishing sensitivity and loss aversion.'],
    learn:'Kahneman and Tversky\'s (1979; cumulative version 1992) descriptive theory of decisions under risk. Outcomes are valued as gains or losses relative to a reference point; the value function is concave for gains, convex for losses and about twice as steep for losses (loss aversion; median 2.25 in 1992), and small probabilities are overweighted. It explains framing effects and refusals of favorable bets that expected utility theory cannot, and was cited in Kahneman\'s 2002 Nobel Prize.' },

  { id:'kahneman_tversky', answer:'Kahneman and Tversky', aliases:['Tversky and Kahneman','Kahneman Tversky','Tversky Kahneman','Daniel Kahneman','Amos Tversky','Kahneman','Tversky','Danny Kahneman'], cat:'history', unit:'L11', source:'Lecture 11 (why do losses loom larger than gains?)',
    clues:[
      'One of the pair received the 2002 Nobel Prize in economics; the other had died in 1996, and the prize is not given posthumously.',
      'Israeli psychologists who began working together at the Hebrew University around 1969, they described judgment heuristics such as availability and anchoring (1974).',
      'In the lecture, their 1981 problem about a disease expected to kill 600 people led 72% to choose the sure program when lives saved were described, but only 22% when deaths were.',
      'Wolfram Schultz recorded neurons to learn how rewards are valued; this pair used simple hypothetical choices to show how people depart from rational choice.',
      'The two psychologists who developed prospect theory and described loss aversion and the framing effect.'],
    learn:'Daniel Kahneman and Amos Tversky, Israeli psychologists whose collaboration from 1969 transformed the psychology of judgment and decision making and helped found behavioral economics. They described heuristics and biases (1974), developed prospect theory (1979, 1992) with its reference point, diminishing sensitivity and loss aversion, and demonstrated framing effects (1981). Kahneman received the 2002 Nobel Prize in economics; Tversky had died in 1996.' },

  { id:'reference_point', answer:'Reference point', aliases:['reference dependence','reference-dependent preferences','reference level','reference state'], cat:'decision', unit:'L11', source:'Lecture 11 (why do losses loom larger than gains?)',
    clues:[
      'Harry Markowitz proposed in 1952 that utility be defined on gains and losses from a person\'s \'customary wealth\', an idea Kahneman and Tversky later made central.',
      'Olympic bronze medalists look happier than silver medalists, perhaps because they compare themselves with getting no medal rather than with winning gold (Medvec et al., 1995).',
      'In the lecture, prospect theory\'s first idea: a dollar won or lost is measured from where you stand, your current state, not from your total wealth.',
      'Diminishing sensitivity describes the curve flattening as outcomes get farther from it; this is the neutral spot itself, where the curve crosses zero.',
      'The baseline, usually the status quo, from which outcomes are judged as gains or losses.'],
    learn:'The baseline, usually the current state or status quo, against which outcomes are coded as gains or losses. Markowitz (1952) suggested defining utility on changes from customary wealth, and in prospect theory (Kahneman and Tversky, 1979) the value function is anchored at the reference point, with losses weighted more than gains. Shifting the reference point, as framing does, can make the same outcome feel like a gain or a loss.' },

  { id:'diminishing_sensitivity', answer:'Diminishing sensitivity', aliases:['diminishing marginal sensitivity','decreasing sensitivity','diminishing sensitivity principle'], cat:'decision', unit:'L11', source:'Lecture 11 (why do losses loom larger than gains?)',
    clues:[
      'Kahneman and Tversky borrowed it from psychophysics, where Weber\'s law says the smallest noticeable change grows in proportion to the size of the stimulus.',
      'It makes the value curve concave for gains and convex for losses, which on its own favors a sure gain over a gamble but a gamble over a sure loss.',
      'In the lecture, going from $0 to $100 feels bigger than going from $100 to $200: each extra dollar adds less.',
      'Loss aversion makes the curve steeper for losses than for gains; this makes the curve flatten as amounts grow, on both sides of the reference point.',
      'The principle in prospect theory that each additional dollar gained or lost has a smaller psychological impact than the one before.'],
    learn:'The principle in prospect theory that the psychological impact of a change shrinks as it moves farther from the reference point: $0 to $100 feels bigger than $100 to $200, and the same holds for losses. It makes the value function concave for gains and convex for losses, producing risk aversion for gains and risk seeking for losses. It parallels Weber\'s law in perception and Bernoulli\'s diminishing marginal utility; loss aversion is a separate feature, the steeper slope for losses.' },

  { id:'loss_aversion', answer:'Loss aversion', aliases:['loss averse','losses loom larger than gains','aversion to losses','loss aversion coefficient'], cat:'decision', unit:'L11', source:'Lecture 11 study guide',
    clues:[
      'Pope and Schweitzer (2011) found that professional golfers sink putts for par more often than equally long putts for birdie, as if a bogey hurt more than a birdie pleased.',
      'Kahneman, Knetsch and Thaler (1990) used it to explain why students given a mug demanded about twice as much to sell it as other students would pay to buy one.',
      'In the lecture, most people turn down a coin flip to win $12 or lose $10, and the median person in the scanner accepted 50/50 bets only when the win was at least about 1.93 times what could be lost (Tom et al., 2007).',
      'Diminishing sensitivity makes each extra dollar count less, whether won or lost; this makes what you could lose count about twice as much as an equal amount you could win.',
      'The tendency to weigh what you lose about twice as heavily as an equal amount that you win.'],
    learn:'The tendency for losses to loom larger than equal gains: losing $100 feels about twice as bad as winning $100 feels good (median 2.25 in Tversky and Kahneman, 1992; 1.93 in Tom et al., 2007), so people refuse 50/50 bets with positive expected value. Striatal and vmPFC value signals fall more steeply for possible losses than they rise for gains (Tom et al., 2007), and two patients without amygdalae showed no loss aversion (De Martino et al., 2010). Unlike risk aversion, it concerns losses, not uncertainty.' },

  { id:'amygdala', answer:'Amygdala', aliases:['amygdalae','amygdaloid complex','amygdaloid body','amygdaloid nucleus','amygdaloid nuclei'], cat:'anatomy', unit:'L11', source:'Lecture 11 (what if you had no amygdala?)', lab:'MRI_Explorer.html',
    clues:[
      'Klüver and Bucy (1939) found that monkeys whose temporal lobes, including this structure, were removed became tame and fearless and put objects in their mouths.',
      'Its lateral nucleus receives sensory input and its central nucleus drives freezing, heart-rate and stress-hormone responses through the hypothalamus and brainstem.',
      'In the lecture, S.M. and A.P., whose rare disease destroyed it on both sides, showed no loss aversion, and in the framing task it was more active when choices followed the wording.',
      'The hippocampus, just behind it in the medial temporal lobe, is needed for episodic memory; this almond-shaped structure in front of it is central to fear and seems needed for loss aversion.',
      'The almond-shaped cluster of nuclei deep in the front of the temporal lobe, central to fear and emotional learning.'],
    learn:'An almond-shaped group of nuclei in the anterior medial temporal lobe, in front of the hippocampus, central to fear, emotional learning and the detection of threat. In decision making, it was more active when people\'s choices followed a gain or loss frame (De Martino et al., 2006), and patients S.M. and A.P., whose amygdalae were destroyed by Urbach-Wiethe disease, showed no loss aversion (De Martino, Camerer and Adolphs, 2010), although fMRI did not find it tracking losses (Tom et al., 2007).' },

  { id:'patient_sm', answer:'Patient S.M.', aliases:['S.M.','SM','patient SM','SM-046'], cat:'history', unit:'L11', source:'Lecture 11 (what if you had no amygdala?)',
    clues:[
      'Her trouble recognizing fear in faces vanished when she was told to look at the eyes, which she normally ignored (Adolphs et al., 2005).',
      'Breathing air rich in carbon dioxide gave her a panic attack, showing that fear triggered from inside the body does not need the structure she lacks (Feinstein et al., 2013).',
      'In the lecture, her loss aversion was 0.76, against 1.52 for six matched people; A.P., with the same rare disease, scored 1.06 (De Martino, Camerer and Adolphs, 2010).',
      'H.M.\'s surgery removed much of both medial temporal lobes and left him amnesic; this woman\'s Urbach-Wiethe disease destroyed both amygdalae and left her almost without fear.',
      'The woman, known by her initials, whose bilateral amygdala damage from a rare genetic disease left her almost without fear.'],
    learn:'A woman with Urbach-Wiethe disease (lipoid proteinosis), which destroyed both amygdalae. She is impaired at recognizing fear in faces (Adolphs et al., 1994) and shows almost no fear of snakes, spiders or haunted houses (Feinstein et al., 2011), yet inhaled carbon dioxide caused panic (Feinstein et al., 2013). Her loss aversion was 0.76, versus 1.52 in matched controls (De Martino, Camerer and Adolphs, 2010), suggesting the amygdala is needed for losses to loom larger than gains.' },

  { id:'framing_effect', answer:'Framing effect', aliases:['framing','framing bias','gain-loss framing','risky-choice framing'], cat:'decision', unit:'L11', source:'Lecture 11 (the framing effect)',
    clues:[
      'McNeil and colleagues (1982) showed that even physicians chose surgery over radiation more often when outcomes were described as survival rates rather than death rates.',
      'It shrinks when people decide in a second language, which may feel more distant and less emotional (Keysar, Hayakawa and An, 2012).',
      'In the lecture, people gambled on 42.9% of trials when the sure option was worded as money kept, but on 61.6% when it was worded as money lost (De Martino et al., 2006).',
      'Loss aversion weighs real losses more than equal gains; this changes choices when nothing but the wording of identical outcomes changes, from gains to losses.',
      'The tendency to choose differently depending on whether the same options are described as gains or as losses.'],
    learn:'The tendency for choices to change when the same options are described differently, especially as gains or losses, which violates the rational principle of description invariance. In Tversky and Kahneman\'s (1981) disease problem, 72% chose a sure option described as saving 200 of 600 lives, but only 22% chose the identical option described as 400 deaths. In the scanner, choices that followed the frame engaged the amygdala and resisting it engaged the anterior cingulate (De Martino et al., 2006).' },

  { id:'risk_aversion', answer:'Risk aversion', aliases:['risk averse','risk avoidance'], cat:'decision', unit:'L11', source:'Lecture 11 (the framing effect)',
    clues:[
      'Pratt (1964) and Arrow (1965) measured it by how sharply a person\'s utility curve bends, a measure now named after both of them.',
      'Under expected utility it follows from a concave utility curve, and it explains why people buy insurance that costs more than its average payout.',
      'In the lecture, 72% of students showed it by picking a program that saves 200 of 600 people for sure over a one-in-three chance of saving all 600.',
      'Expected value treats a sure $20 and a 40% chance of $50 as equal; this is the tendency to take the sure $20.',
      'The preference for a certain outcome over a gamble with an equal or higher expected value.'],
    learn:'The preference for a sure outcome over a gamble with the same (or even higher) expected value, as when people take a sure $20 rather than a 40% chance of $50. In expected utility theory it follows from a concave utility function (the Arrow-Pratt measure); in prospect theory it holds for gains, while people become risk seeking for losses, which is why describing the same options as gains or losses changes choices. It differs from loss aversion, which is about losses weighing more than gains.' },

  { id:'temporal_discounting', answer:'Temporal discounting', aliases:['delay discounting','time discounting','intertemporal discounting','temporal discount','discounting of delayed rewards'], cat:'decision', unit:'L11', source:'Lecture 11 study guide',
    clues:[
      'Paul Samuelson\'s 1937 model of choices over time assumed it happens at a constant rate per period, like compound interest in reverse.',
      'Its steepness, the rate k, varies widely between people and is steeper in smokers, people with drug addictions and problem gamblers.',
      'In the lecture\'s decision 1, people who took $50 today over $60 in a month gave up a 20% return for one month of waiting.',
      'Risk aversion makes uncertain rewards worth less than sure ones; this makes delayed rewards worth less than immediate ones.',
      'The decline in the subjective value of a reward the longer you have to wait for it.'],
    learn:'The decrease in the subjective value of a reward with the delay to receiving it, so that $60 in a month can be worth less than $50 today. Its steepness (the discount rate, k) differs between people, and steep discounting is associated with addiction and problem gambling. People discount hyperbolically rather than at a constant (exponential) rate, which produces preference reversals: patience about the distant future but impatience about now.' },

  { id:'hyperbolic_discounting', answer:'Hyperbolic discounting', aliases:['hyperbolic discount function','hyperbolic model','hyperbolic time discounting','hyperbolic delay discounting','hyperbolic discount'], cat:'decision', unit:'L11', source:'Lecture 11 (why does now beat later?)',
    clues:[
      'Ainslie (1975) argued that it explains impulsiveness, and why people and pigeons act in advance to commit themselves to a larger, later reward.',
      'Mazur (1987) found that it fit pigeons\' choices between delayed food rewards better than a constant-rate model, using an adjusting-delay procedure.',
      'In the lecture, with k = 0.5 per month, $60 in a month was worth $40 today, and the curves for $50 in 12 months and $60 in 13 months crossed at month 9.',
      'Exponential models lose the same fraction of value each month, so rankings never flip; this model falls steeply at first, so a sooner reward can overtake a later one as both get close.',
      'The model in which a reward\'s value is divided by 1 + k times the delay, explaining why people are patient about the future but impatient about now.'],
    learn:'A model of temporal discounting in which a reward\'s present value is V = A / (1 + kD) for amount A, delay D and discount rate k (Mazur, 1987). Value drops steeply over short delays and flattens over long ones, so the curves for a smaller-sooner and a larger-later reward cross: seen from afar the larger reward wins, but up close the sooner one does, a preference reversal (Ainslie, 1975). Exponential discounting, at a constant rate, never produces such reversals.' },

  { id:'preference_reversal', answer:'Preference reversal', aliases:['dynamic inconsistency','time inconsistency','time-inconsistent preferences','intertemporal preference reversal'], cat:'decision', unit:'L11', source:'Lecture 11 (now or later?)',
    clues:[
      'Strotz\'s 1955 economics paper on myopic planning, which treats it formally, opens with the Odyssey passage in which the hero asks to be bound hard and fast.',
      'Constant-rate (exponential) models of delay can never produce it, and commitment devices, such as savings plans that lock money away, exist to guard against it.',
      'In the lecture, people who took $50 today over $60 in a month but chose $60 in 13 months over $50 in 12 months showed it: the same extra month and $10.',
      'Hyperbolic discounting is the model; this is the behavior it predicts, a switch in choice as two rewards draw nearer.',
      'Switching from the larger, later reward to the smaller, sooner one as both get closer in time.'],
    learn:'A switch in choice between a smaller-sooner and a larger-later reward as both draw nearer: people choose $60 in 13 months over $50 in 12 months, but $50 today over $60 in a month, although both pairs differ by one month and $10. It is predicted by hyperbolic but not exponential discounting and explains planning to diet next week and the appeal of commitment devices; pigeons show it too (Rachlin and Green, 1972). The term is also used for other inconsistencies, such as between choosing and pricing gambles.' },

  { id:'ultimatum_game', answer:'Ultimatum game', aliases:['ultimatum bargaining game','ultimatum bargaining','ultimatum task','ultimatum'], cat:'decision', unit:'L11', source:'Lecture 11 (why do people reject free money?)',
    clues:[
      'Henrich and colleagues (2001) ran it in 15 small-scale societies and found typical offers ranging from roughly a quarter of the stake among the Machiguenga of Peru to half or more among Lamalera whale hunters.',
      'In a food version of it, chimpanzees accepted any nonzero offer of raisins, behaving as the self-interested model predicts (Jensen, Call and Tomasello, 2007).',
      'In the lecture, offers around 20% of the pot were rejected about half the time, more often from a person than from a computer, and unfair offers activated the anterior insula (Sanfey et al., 2003).',
      'The prisoner\'s dilemma has two players choose at once whether to cooperate; in this game one player moves first, and the other can take the offer or refuse it at a cost to both.',
      'The two-player bargaining task in which a proposer offers a split of money and a responder either accepts it or rejects it so that both get nothing.'],
    learn:'A two-player economic game (Güth, Schmittberger and Schwarze, 1982): a proposer offers a split of a sum, and a responder accepts it or rejects it, in which case both get nothing. Self-interest predicts minimal offers and acceptance of any amount, but proposers usually offer 30 to 50% and offers around 20% are rejected about half the time. Unfair offers activate the anterior insula (Sanfey et al., 2003), and disrupting the right dlPFC increases acceptance of unfair offers (Knoch et al., 2006).' },

  { id:'anterior_insula', answer:'Anterior insula', aliases:['insula','insular cortex','anterior insular cortex','insular lobe'], cat:'anatomy', unit:'L11', source:'Lecture 11 (why do people reject free money?)', lab:'Cortex_Explorer.html',
    clues:[
      'It and the front of the cingulate gyrus hold most of the brain\'s von Economo neurons, large spindle-shaped cells that frontotemporal dementia destroys early.',
      'Its activity rises when shoppers see prices that seem too high, and that activity goes with deciding not to buy (Knutson et al., 2007).',
      'In the lecture, unfair ultimatum offers activated it, and people with more activity here rejected more offers (Sanfey et al., 2003); slot-machine near-misses activated it too.',
      'The dorsolateral prefrontal cortex lets people override self-interest to reject unfair offers; this region registers how bad the unfairness feels.',
      'The front part of the cortex folded deep inside the lateral sulcus, active in disgust, pain and bodily feelings.'],
    learn:'The front part of the insula, the cortex folded inside the lateral (Sylvian) sulcus. It represents the body\'s internal state (interoception) and is active in pain, disgust and emotional awareness (Craig, 2009). Unfair ultimatum-game offers activate it, and people with stronger responses reject more offers (Sanfey et al., 2003); it also responds to gambling near-misses (Clark et al., 2009) and to excessive prices (Knutson et al., 2007). The dlPFC, by contrast, is needed to act on unfairness by rejecting (Knoch et al., 2006).' },

  { id:'divisive_normalization', answer:'Divisive normalization', aliases:['normalization','normalization model','divisive normalisation','response normalization'], cat:'neuron', unit:'L11', source:'Lecture 11 (how do neurons code value in context?)',
    clues:[
      'David Heeger proposed it in 1992 to explain responses in cat visual cortex, and Carandini and Heeger (2012) argued that it is a canonical computation used throughout the brain.',
      'It explains why a visual neuron\'s response saturates at high contrast and is suppressed by stimuli it does not itself prefer, while its preferred orientation stays the same.',
      'In the lecture, LIP neurons fired less for one target as the value of the other target rose, so values are coded relative to what else is on offer (Louie, Grattan and Glimcher, 2011).',
      'A reference point makes value relative to where you stand; this makes a neuron\'s value signal relative to the summed value of all the options on offer.',
      'The computation in which a neuron\'s response is divided by a constant plus the summed activity of its neighbors, so values are coded relative to context.'],
    learn:'A canonical neural computation (Heeger, 1992; Carandini and Heeger, 2012) in which each neuron\'s response is divided by a constant plus the summed activity of a pool of neurons, keeping responses within a limited firing range. Applied to value, it makes neural value signals relative to the options on offer: parietal neurons respond less to a target as the other target\'s value rises (Louie et al., 2011). It predicts that a third option can impair choices between the best two, but a preregistered replication found no such effect (Gluth et al., 2020).' },

  /* ---------------------------- LECTURE 12 ---------------------------- */
  { id:'mind_body_problem', answer:'Mind-body problem', aliases:['mind-brain problem','mind and body problem','mind-body relationship','mind-body question'], cat:'consciousness', unit:'L12', source:'Lecture 12 study guide',
    clues:[
      'In 1643 Princess Elisabeth of Bohemia pressed Descartes on it, asking how a soul that only thinks could set flesh and bone in motion.',
      'Interactionism, Leibniz\'s parallelism and Malebranche\'s occasionalism were rival 17th-century answers to it, disagreeing about whether the two sides affect each other causally.',
      'In the lecture, it set one side, subjective and observable only from the first-person viewpoint, against another, objective and observable empirically and externally.',
      'The hard problem asks why any physical process is accompanied by experience; this older, broader puzzle asks how conscious mental life relates to the physical organism at all.',
      'The philosophical question of how conscious, subjective experience is related to the physical brain, and where consciousness is located in the physical world.'],
    learn:'The question of how the mind (conscious, subjective, observable only from the first-person viewpoint) is related to the body and brain (physical, objective, observable from outside), and where consciousness fits in the physical world. Descartes made it famous with his substance dualism; dualism, idealism, materialism and neutral monism are rival answers. Chalmers\'s hard problem is its sharpest modern form.' },

  { id:'thomas_nagel', answer:'Thomas Nagel', aliases:['Nagel'], cat:'history', unit:'L12', source:'Lecture 12 (what is it like to be a bat?)',
    clues:[
      'This philosopher\'s 1986 book "The View from Nowhere" asked how one person can combine a subjective standpoint with an objective view of a world that includes himself.',
      'His 2012 book "Mind and Cosmos" argued that the materialist neo-Darwinian conception of nature is almost certainly false, partly because it cannot account for consciousness.',
      'In the lecture, his 1974 essay argued that we could study an echolocating animal\'s sonar completely and still not know what it is like for that animal.',
      'David Chalmers named the hard problem in the 1990s; this American philosopher made a similar point two decades earlier with an animal that senses the world by sonar.',
      'The philosopher whose 1974 essay "What Is It Like to Be a Bat?" argued that an organism is conscious if there is something it is like to be that organism.'],
    learn:'American philosopher (born 1937) whose essay "What Is It Like to Be a Bat?" (1974) gave a widely cited definition of consciousness: an organism has conscious mental states if and only if there is something it is like to be that organism. We could learn everything about a bat\'s echolocation and still not know what it is like for the bat, so objective, third-person science seems to leave out the subjective point of view. In that essay he did not claim that physicalism is false, only that we lack the concepts to understand how it could be true; in Mind and Cosmos (2012) he went further.' },

  { id:'phenomenal_consciousness', answer:'Phenomenal consciousness', aliases:['P-consciousness','phenomenal experience','phenomenality','phenomenal'], cat:'consciousness', unit:'L12', source:'Lecture 12 (two kinds of consciousness)',
    clues:[
      'Block (2007) argued that it overflows what we can report, citing Sperling\'s 1960 finding that people feel they see a whole array of 12 letters but can name only about four.',
      'Block\'s example of it without access: deep in conversation, you have been hearing a pneumatic drill outside for some time but notice it only at noon.',
      'In the lecture, experiments were said to measure its partner concept, while the puzzle lies in this one; integrated information theory was described as a theory of it.',
      'Access consciousness is information available for reasoning, report and the control of action; this is what an experience is like from the inside.',
      'Ned Block\'s term for subjective experience itself, what it is like to be in a state, such as the redness of red or the ache of a headache.'],
    learn:'Ned Block\'s (1995) term for experience itself: a state is phenomenally conscious when there is something it is like to be in it, such as seeing the redness of red or feeling the ache of a headache. He contrasted it with access consciousness, the availability of information for reasoning, report and action. Because experiments depend on reports, they measure access; whether experience can overflow what we can access is debated (Block, 2007; Cohen and Dennett, 2011). In Block\'s terms, integrated information theory aims at phenomenal consciousness and global workspace theory at access.' },

  { id:'access_consciousness', answer:'Access consciousness', aliases:['access','access-conscious'], cat:'consciousness', unit:'L12', source:'Lecture 12 (two kinds of consciousness)',
    clues:[
      'Block imagined a "superblindsighter" who prompts himself to guess about his blind field and then uses that content freely in thought and speech: a hypothetical case of this without experience.',
      'Unlike its partner concept, it is functional: defined entirely by what a state does in the system\'s information processing, not by how the state feels.',
      'In the lecture, every experiment measures this kind, because the sign that a person saw something is usually a report, and global workspace theory is, at heart, a theory of it.',
      'Phenomenal consciousness is what an experience is like from the inside; this is the availability of information for reasoning, report and the control of action.',
      'Ned Block\'s term for information that is available for use in reasoning, in speech and in guiding action, as opposed to what an experience feels like.'],
    learn:'Ned Block\'s (1995) term for the availability of information for use in reasoning and for rationally guiding speech and action. It is a functional notion, defined by what a state does, in contrast with phenomenal consciousness, what an experience is like. Because experiments need some sign that a person saw something, usually a report, they measure access. In Block\'s terms, global neuronal workspace theory, in which broadcast makes information available to the whole brain, is a theory of access.' },

  { id:'marys_room', answer:'Mary\'s room', aliases:['knowledge argument','Mary the color scientist','Mary\'s room thought experiment','Mary'], cat:'consciousness', unit:'L12', source:'Lecture 12 (thought experiment: Mary\'s room)',
    clues:[
      'The 1982 paper that introduced it opened with a different case, Fred, who sees two distinct colors (red1 and red2) where everyone else sees a single shade of red.',
      'The "ability hypothesis" reply (Lewis, Nemirow) says that what is gained is only new abilities, to recognize, imagine and remember a color, not knowledge of a new fact.',
      'In the lecture, the class voted on its question; its author, Frank Jackson, later rejected his own argument and became a physicalist.',
      'Nagel\'s bat argues that science cannot tell us what another creature\'s experience is like; this imagines a scientist who knows every physical fact about color vision yet has never seen red.',
      'Frank Jackson\'s thought experiment in which a color scientist raised in a black-and-white environment sees a red tomato for the first time: does she learn anything?'],
    learn:'Frank Jackson\'s (1982) knowledge argument. Mary knows every physical fact about color vision (cones, wavelengths, V4) but has lived all her life in a black-and-white room. When she is released and sees a red tomato, does she learn something new? If she does (what red looks like), then the physical facts were not all the facts, and physicalism is false. Replies include the ability hypothesis (she gains abilities, not facts) and Dennett\'s claim that someone who truly knew everything physical would not be surprised; Jackson himself later became a physicalist.' },

  { id:'dualism', answer:'Dualism', aliases:['substance dualism','Cartesian dualism','mind-body dualism','dualist'], cat:'consciousness', unit:'L12', source:'Lecture 12 (philosophical theories of consciousness)',
    clues:[
      'Gilbert Ryle ridiculed its Cartesian form in 1949 as "the dogma of the Ghost in the Machine."',
      'Its classic difficulty is interaction: how could something non-physical cause events in the brain without violating the conservation of energy?',
      'In the lecture, it was the alternative to the three monist theories, and its supporters fall within the 32.1% of philosophers in the 2020 PhilPapers survey who accepted or leaned toward non-physicalism.',
      'Neutral monism says one kind of stuff, neither mental nor physical, underlies both; this says there are two fundamentally different kinds of stuff, mental and physical.',
      'The view, defended by Descartes, that the universe is made of two categorically different kinds of substance, physical and mental.'],
    learn:'The view that reality contains two fundamentally different kinds of thing: physical matter and mind. In Descartes\'s substance dualism an immaterial mind interacts with the body (he suggested at the pineal gland), which raises the problem of how something non-physical could cause physical events. The monist views in the lecture reject it: idealism says everything is mental, materialism (physicalism) that everything is physical, and neutral monism that both arise from something more basic.' },

  { id:'idealism', answer:'Idealism', aliases:['metaphysical idealism','subjective idealism','idealist'], cat:'consciousness', unit:'L12', source:'Lecture 12 (philosophical theories of consciousness)',
    clues:[
      'George Berkeley defended a version of it in 1710, summed up as "to be is to be perceived" (esse est percipi).',
      'Its versions differ on whether reality is many minds and their perceptions, God\'s among them (Berkeley), or one all-inclusive experience, the Absolute (Bradley).',
      'In the lecture, it argues that nobody has ever seen the world as it is in itself, and that all that actually exists is our perceptions and mental experiences.',
      'Materialism says the universe is fundamentally only physical; this monist view says it is fundamentally only mental, which leaves the problem of where to place physical matter.',
      'The monist theory that the universe is fundamentally made only of mental substance, so that physical matter exists only as perceptions.'],
    learn:'The monist view that reality is fundamentally mental: all that exists are minds and their experiences, and physical objects are constructions out of perceptions (Berkeley\'s "to be is to be perceived"). It starts from the point that we never observe the world as it is in itself, only our perceptions of it. In the lecture its fatal problem is where to place physical matter, just as materialism\'s is where to place consciousness; neutral monism tries to avoid both.' },

  { id:'materialism', answer:'Materialism', aliases:['physicalism','materialist','physicalist','materialist monism','physicalist monism'], cat:'consciousness', unit:'L12', source:'Lecture 12 (philosophical theories of consciousness)',
    clues:[
      'Otto Neurath and Rudolf Carnap of the Vienna Circle coined its now-preferred synonym in the early 1930s.',
      'Its identity-theory version (Place, 1956; Smart, 1959) says each type of mental state simply is a type of brain process, as lightning is an electrical discharge.',
      'In the lecture, 51.9% of philosophers accepted or leaned toward it in the 2020 PhilPapers survey, and Patricia Churchland suggested consciousness may go the way of caloric fluid.',
      'Idealism says the universe is fundamentally only mental; this monist view says it is fundamentally only physical, which leaves the problem of where to place consciousness.',
      'The monist theory that the universe is fundamentally made only of physical substance, so that the mind is something the brain does.'],
    learn:'The monist view, also called physicalism, that reality is fundamentally physical, so that mental states are physical states or processes of the brain. It is the majority view among philosophers (51.9% accepted or leaned toward physicalism in the 2020 PhilPapers Survey) and the working assumption of most neuroscience. In the lecture its central difficulty is where to place consciousness; eliminativists such as Patricia Churchland (1988) suggest the concept may one day be discarded, like "caloric fluid."' },

  { id:'neutral_monism', answer:'Neutral monism', aliases:[], cat:'consciousness', unit:'L12', source:'Lecture 12 (philosophical theories of consciousness)',
    clues:[
      'Bertrand Russell embraced it in "The Analysis of Mind" (1921), building on William James\'s "pure experience" and Ernst Mach\'s sensations.',
      'On this view, the same underlying elements count as mental when organized one way and as physical when organized another, so neither kind of thing is basic.',
      'In the lecture, it starts from the claim that idealism (where to place physical matter?) and materialism (where to place consciousness?) both have fatal problems.',
      'Dualism says reality contains two kinds of substance, mental and physical; this says it contains one kind that is itself neither.',
      'The view that the universe is fundamentally made of a single kind of stuff that is neither mental nor physical, something deeper than either.'],
    learn:'The view that reality is made of one kind of stuff that is neither mental nor physical; mind and matter are two ways of organizing or describing the same neutral elements. Its best-known defenders were Ernst Mach, William James and Bertrand Russell. In the lecture it was the answer to the "fatal problems" of the other monisms: idealism cannot place physical matter, and materialism cannot place consciousness. It differs from dualism, which posits two fundamental substances.' },

  { id:'hard_problem', answer:'Hard problem of consciousness', aliases:['hard problem','Chalmers\'s hard problem'], cat:'consciousness', unit:'L12', source:'Lecture 12 study guide',
    clues:[
      'A young Australian philosopher introduced it at a 1994 conference in Tucson, Arizona, and set it out in a 1995 paper, contrasting it with questions about cognitive functions.',
      'Responses to it range from illusionism, which says it rests on a mistake, to panpsychism, which makes experience a basic feature of all matter.',
      'In the lecture, 62.4% of 998 philosophers in the 2020 PhilPapers survey said it exists, though most are physicalists; the slide added that no progress has ever been made on it.',
      'The easy problems ask how the brain carries out cognitive functions such as attention, memory and report; this asks why any physical process should produce subjective experience at all.',
      'David Chalmers\'s name for the question of how and why any physical thing, such as a brain, produces subjective experience at all.'],
    learn:'David Chalmers\'s (1995) name for the question of how and why physical processes in the brain give rise to subjective experience at all. He contrasted it with the "easy problems" of explaining cognitive functions such as discrimination, attention and report, which can be solved by finding the mechanisms that perform them. In the 2020 PhilPapers Survey, 62.4% of philosophers accepted or leaned toward the view that there is a hard problem, although most are physicalists (Bourget and Chalmers, 2023).' },

  { id:'easy_problems', answer:'Easy problems of consciousness', aliases:['easy problems','easy problem of consciousness'], cat:'consciousness', unit:'L12', source:'Lecture 12 (David Chalmers: easy problems and the hard problem)',
    clues:[
      'Their original 1995 list included explaining how a system discriminates and categorizes stimuli, reports its internal states, focuses attention, controls behavior and differs between waking and sleep.',
      'Their name is relative: their author admitted that getting the details right would probably take a century or two of difficult empirical work.',
      'In the lecture, these ask how cognitive processes arise from physical things and events in the brain, and cognitive neuroscience makes lots of progress on them.',
      'The hard problem asks why physical processing is accompanied by subjective experience at all; these ask how the brain performs functions such as attention, memory and report.',
      'Chalmers\'s name for the questions of how the brain performs cognitive functions, which can be answered by finding mechanisms, as opposed to explaining experience itself.'],
    learn:'Chalmers\'s (1995) term for questions about how the brain performs cognitive functions: discriminating stimuli, integrating information, reporting mental states, focusing attention, controlling behavior, and the difference between waking and sleep. They are "easy" only in principle, because each is answered by finding the mechanism that performs the function, even if that takes a century or two of work, as Chalmers himself allowed. The hard problem is what remains once all of them are solved: why that processing is accompanied by experience.' },

  { id:'david_chalmers', answer:'David Chalmers', aliases:['Chalmers','David J. Chalmers'], cat:'history', unit:'L12', source:'Lecture 12 (David Chalmers: easy problems and the hard problem)',
    clues:[
      'With Andy Clark he wrote "The Extended Mind" (1998), arguing that a notebook a person relies on can be part of that person\'s memory.',
      'In The Conscious Mind (1996) he argued that a zombie twin, physically identical to you but with no experience, is conceivable, so consciousness is not fixed by physics.',
      'In the lecture, the 2020 survey in which 62.4% of philosophers said there is a hard problem came from his 2023 paper with Bourget.',
      'Thomas Nagel asked what it is like to be a bat in 1974; this Australian philosopher later split the study of consciousness into easy problems and a hard one.',
      'The philosopher who posed the hard problem of consciousness: why physical processing in the brain is accompanied by subjective experience at all.'],
    learn:'Australian philosopher (born 1966) who introduced the hard problem of consciousness (1995): why physical processing is accompanied by subjective experience at all, as opposed to the easy problems of explaining cognitive functions. In "The Conscious Mind" (1996) he argued from the conceivability of zombies that consciousness is not fixed by the physical facts. With David Bourget he runs the PhilPapers Surveys of philosophers\' views, and in 2023 he won a 25-year bet with Christof Koch over the neural correlates of consciousness.' },

  { id:'qualia', answer:'Qualia', aliases:['quale','raw feels','phenomenal qualities','phenomenal properties','qualitative character'], cat:'consciousness', unit:'L12', source:'Lecture 12 (the neuroscientist\'s approach to consciousness)',
    clues:[
      'C. S. Peirce introduced the singular form of the word into philosophy in 1866, and Frank Jackson put it in the title of the 1982 paper that introduced Mary\'s room.',
      'Dennett argued in 1988 that they do not exist as philosophers define them: ineffable, intrinsic, private and directly apprehensible properties of experience.',
      'In the lecture, Crick and Koch (1990) said these were "best left on one side" so that neuroscience could look for correlates first.',
      'Phenomenal consciousness is the overall fact that there is something it is like to be in a state; these are the particular felt properties that make up what it is like.',
      'The subjective, felt properties of individual experiences, such as the way red looks or coffee tastes to you.'],
    learn:'The subjective, felt qualities of experience (singular: quale), such as the way red looks or a headache hurts. They are what make the hard problem hard: knowledge arguments such as Mary\'s room claim they are left out of a complete physical description (Jackson, 1982). Crick and Koch (1990) set them "on one side" so that neuroscience could look for correlates first, while Dennett (1988) argued that qualia, as philosophers define them, do not exist.' },

  { id:'ncc', answer:'Neural correlates of consciousness', aliases:['NCC','neural correlate of consciousness','neuronal correlates of consciousness','neuronal correlate of consciousness'], cat:'consciousness', unit:'L12', source:'Lecture 12 study guide',
    clues:[
      'In 1998 Christof Koch bet the philosopher David Chalmers a case of wine that they would be clearly identified within 25 years; at a 2023 meeting in New York, he paid up.',
      'Activity that comes before an experience (prerequisites) or after it (consequences, such as report) can masquerade as them, warned Aru, Bachmann, Singer and Melloni (2012).',
      'In the lecture, they were split into content-specific ones (the substrate of seeing a face, for which FFA is a candidate) and the full set, which underlies any experience at all.',
      'The hard problem asks why brain activity is accompanied by experience at all; these are what neuroscientists look for instead, the brain activity that goes with specific experiences.',
      'The minimal brain activity sufficient for a specific conscious experience, sought by comparing the brain when the same stimulus is and is not consciously perceived.'],
    learn:'The minimum neural mechanisms jointly sufficient for a specific conscious experience (Koch et al., 2016). Crick and Koch (1990) proposed leaving qualia aside and finding them by comparing brain activity when the same stimulus is and is not experienced, as in binocular rivalry or blindsight. Content-specific NCC underlie a particular content (FFA is a candidate for faces); the full NCC underlie experience in general. They must be separated from the prerequisites and consequences of experience, such as report (Aru et al., 2012).' },

  { id:'motion_induced_blindness', answer:'Motion-induced blindness', aliases:['MIB'], cat:'vision', unit:'L12', source:'Lecture 12 (keep your eyes on the center)',
    clues:[
      'Yoram Bonneh, Alexander Cooperman and Dov Sagi described it in Nature in 2001, in observers with normal vision.',
      'Its cause is still debated: candidates include competition between the targets and the moving pattern, neural adaptation, and perceptual filling-in.',
      'In the lecture\'s demo, after 10 to 20 s of fixating a white dot amid a rotating array of blue crosses, yellow dots vanished and came back, though they never left the screen.',
      'Binocular rivalry pits a different image in each eye against the other; in this, stationary targets seen by both eyes simply vanish while a moving pattern surrounds them.',
      'The illusion in which stationary, physically constant dots repeatedly disappear from awareness when superimposed on a moving background pattern.'],
    learn:'A visual illusion in which salient, stationary targets superimposed on a moving pattern (for example yellow dots on a rotating array of blue crosses) disappear from awareness for seconds at a time and then return, although they never change (Bonneh, Cooperman and Sagi, 2001). Because the stimulus is constant while experience fluctuates, it is one of the paradigms used to find neural correlates of consciousness, like binocular rivalry and masking. Its mechanism (competition, adaptation or filling-in) is still debated.' },

  { id:'contrastive_analysis', answer:'Contrastive analysis', aliases:['contrastive method','contrastive approach','contrastive paradigm','contrastive design'], cat:'methods', unit:'L12', source:'Lecture 12 (same stimulus, different experience)',
    clues:[
      'Bernard Baars named it in his 1988 book "A Cognitive Theory of Consciousness," as a way to treat consciousness as an experimental variable.',
      'Its weakness is that "seen" and "unseen" trials also differ in what follows, such as deciding and reporting, so consequences of experience can masquerade as its correlates.',
      'In the lecture, it was called the subtraction logic of Lectures 2 and 3, except that the subtraction is between experiences rather than stimuli.',
      'Subtraction logic compares conditions that differ in stimulus or task; this keeps the stimulus fixed and compares trials on which it was seen with trials on which it was not.',
      'The method of finding correlates of consciousness by holding the stimulus constant, letting experience vary (as in rivalry or masking), and comparing seen with unseen trials.'],
    learn:'Bernard Baars\'s (1988) name for the core method of consciousness science: compare conditions that are matched in stimulus but differ in whether the stimulus is consciously experienced, and treat the brain differences as candidate neural correlates of consciousness. Paradigms include binocular rivalry, masking, threshold stimuli, motion-induced blindness, change blindness and blindsight. It is subtraction logic applied to experiences; because seen trials also involve report, no-report paradigms are used to separate experience from its consequences.' },

  { id:'binocular_rivalry', answer:'Binocular rivalry', aliases:['rivalry','binocular rivalry paradigm'], cat:'vision', unit:'L12', source:'Lecture 12 study guide',
    clues:[
      'Charles Wheatstone gave the first clear account of it in English in 1838, in the paper that introduced his mirror stereoscope.',
      'Levelt (1965) held that strengthening one eye\'s image mainly shortens the other image\'s dominance periods, a rule later shown to hold only over a limited range.',
      'In the lecture, with a face shown to one eye and a house to the other, FFA activity rose when the face was seen and PPA activity when the house was, though the display never changed (Tong et al., 1998).',
      'Motion-induced blindness makes stationary dots vanish behind a moving pattern; in this, two different images, one shown to each eye, take turns being seen.',
      'The alternation in perception that occurs when each eye is shown a different image, so that experience switches every few seconds while the stimulus stays the same.'],
    learn:'When the two eyes view different images (for example a face and a house), perception alternates between them every few seconds instead of blending them. Because the stimulus stays constant while experience changes, it is a key paradigm for finding neural correlates of consciousness: FFA and PPA activity follows the image that is seen (Tong et al., 1998), and the share of neurons that track the percept rises from about 18% in V1/V2 to about 90% in inferior temporal cortex (Leopold and Logothetis, 1996; Sheinberg and Logothetis, 1997).' },

  { id:'it_cortex', answer:'Inferior temporal cortex', aliases:['IT','IT cortex','inferotemporal cortex','inferior temporal','inferotemporal','ITC','inferior temporal gyrus'], cat:'anatomy', unit:'L12', source:'Lecture 12 (which neurons follow the experience?)', lab:'Cortex_Explorer.html',
    clues:[
      'Charles Gross and colleagues (1972) described a cell here that fired best to the shadow of a monkey\'s hand, a claim long met with skepticism.',
      'Neurons here have large receptive fields, often covering both sides of the visual field, and respond to complex objects and faces with some tolerance to changes in size and position.',
      'In the lecture\'s rivalry recordings, about 90% of neurons here followed the monkey\'s reported percept, compared with 18% in V1 and V2.',
      'Area V4, a middle stage of the ventral stream, had 38% of neurons following the rivalry percept; this region at the end of the ventral stream had most of them doing so.',
      'The highest purely visual stage of the ventral stream in monkeys, just below the STS, where neurons respond selectively to whole objects and faces.'],
    learn:'The final, purely visual stage of the ventral stream, on the lower surface of the temporal lobe (in monkeys, below the superior temporal sulcus). Its neurons have large receptive fields and respond selectively to complex objects, hands and faces (Gross et al., 1972). In binocular rivalry, about 90% of neurons in IT and the superior temporal sulcus fired according to the percept the monkey reported, compared with 18% in V1/V2 and 38% in V4 (Leopold and Logothetis, 1996; Sheinberg and Logothetis, 1997): higher ventral areas carry what is seen, not just what is shown.' },

  { id:'no_report_paradigm', answer:'No-report paradigm', aliases:['no-report','no-report design','no-report approach','report-free paradigm'], cat:'methods', unit:'L12', source:'Lecture 12 (seeing, or reporting?)',
    clues:[
      'Tsuchiya, Wilke, Frässle and Lamme championed these in a 2015 review as a way to extract the true correlates of consciousness.',
      'Some designs show a shape while people do an unrelated task and ask about it only once, at the very end of the session.',
      'In the lecture, this approach read the rivalry percept from the eyes, and frontal activation at switches largely vanished while occipital and parietal activity remained (Frässle et al., 2014).',
      'Contrastive analysis compares seen and unseen trials but usually asks people what they saw; this drops that request, so activity tied to reporting cannot pose as a correlate of experience.',
      'Experiments that infer what a participant experiences from involuntary measures, such as eye movements, instead of asking, to separate the correlates of experience from those of report.'],
    learn:'Designs in which participants do not report what they perceive; experience is inferred instead from involuntary measures such as optokinetic nystagmus (eye movements that follow perceived motion) or pupil size. They address the worry that activity on "seen" trials reflects deciding and reporting rather than experience (Aru et al., 2012). In binocular rivalry, frontal activation at perceptual switches largely disappeared without report while occipital and parietal activity remained (Frässle et al., 2014), though monkey prefrontal neurons still tracked the percept (Kapoor et al., 2022).' },

  { id:'blindsight', answer:'Blindsight', aliases:['blind sight'], cat:'lesion', unit:'L12', source:'Lecture 12 study guide',
    clues:[
      'Lawrence Weiskrantz and colleagues put its name into print in 1974; Pöppel, Held and Frost had reported the first cases a year earlier, in patients with brain wounds.',
      'It is thought to depend on routes that bypass V1: from the retina to the superior colliculus and pulvinar, or from the LGN directly to area MT.',
      'In the lecture, patient DB, who reported seeing nothing in part of his visual field, could point to targets there and tell orientations apart well above chance when asked to guess.',
      'Hemispatial neglect is a failure to attend to one side of space after parietal damage; this is above-chance responding to stimuli a patient denies seeing, after damage to V1.',
      'The ability of some patients with damage to primary visual cortex to point to or discriminate stimuli in the part of the visual field where they report seeing nothing.'],
    learn:'Residual visual ability in a part of the visual field blinded by damage to primary visual cortex: patients deny seeing a stimulus but, when forced to guess, can point to it or discriminate its orientation or shape well above chance (Weiskrantz et al., 1974). Patient TN, blind after losing V1 on both sides, walked a cluttered corridor without collisions (de Gelder et al., 2008). It probably relies on pathways that bypass V1, and it dissociates visually guided behavior from visual experience; whether it is fully unconscious or degraded vision with low confidence is debated.' },

  { id:'patient_tn', answer:'Patient TN', aliases:['TN','T.N.'], cat:'history', unit:'L12', source:'Lecture 12 (vision without seeing: blindsight)',
    clues:[
      'Before his best-known test, Pegna et al. (2005) found that he guessed the emotional expressions of faces he could not see above chance, with activity in his right amygdala.',
      'He became cortically blind at 52 when two strokes, 36 days apart, destroyed his primary visual cortex in both hemispheres.',
      'In the lecture\'s video, he walked down a long corridor with boxes, bins and tripods placed at random, without his cane, and never collided with anything (de Gelder et al., 2008).',
      'Patient DB lost visual cortex on one side and was blind in half his visual field; this man lost primary visual cortex on both sides and was clinically blind.',
      'The blindsight patient, a physician blinded by strokes that destroyed V1 in both hemispheres, who was filmed walking an obstacle-filled corridor without collisions.'],
    learn:'A physician who became clinically blind at age 52 after two strokes destroyed his primary visual cortex in both hemispheres. Asked to walk down a long corridor without his cane, he weaved around boxes, bins and tripods placed at random and never collided with them (de Gelder et al., 2008). He could also guess the emotional expressions of faces he could not see (Pegna et al., 2005). His case is one of the most striking demonstrations of blindsight: vision guiding behavior without visual experience, probably through pathways that bypass V1.' },

  { id:'vegetative_state', answer:'Vegetative state', aliases:['unresponsive wakefulness syndrome','UWS','persistent vegetative state','PVS','VS','permanent vegetative state','vegetative'], cat:'lesion', unit:'L12', source:'Lecture 12 (disorders of consciousness)',
    clues:[
      'Bryan Jennett and Fred Plum named it in a 1972 Lancet paper, borrowing a dictionary sense of a word: an organic body capable of growth but devoid of sensation and thought.',
      'A European task force proposed renaming it in 2010 with a neutral, descriptive name, because the old one sounded pejorative.',
      'In the lecture, careful re-examination found signs of awareness in about 4 in 10 people given this diagnosis (17 of 40 and 18 of 44 patients).',
      'Coma means eyes closed and impossible to wake; in this condition the eyes open and sleep-wake cycles return, but there is still no sign of awareness.',
      'A disorder of consciousness in which a patient is awake, with eyes open and sleep-wake cycles, but shows no behavioral sign of awareness.'],
    learn:'A disorder of consciousness, named by Jennett and Plum (1972), in which patients have emerged from coma (eyes open, sleep-wake cycles) but show no behavioral sign of awareness of themselves or their surroundings: wakefulness without awareness. A European task force proposed the neutral name unresponsive wakefulness syndrome (Laureys et al., 2010). Careful re-examination finds signs of awareness in about 40% of patients given this diagnosis (Andrews et al., 1996; Schnakers et al., 2009), and some can follow commands with brain activity alone (Owen et al., 2006).' },

  { id:'minimally_conscious_state', answer:'Minimally conscious state', aliases:['MCS','minimally conscious'], cat:'lesion', unit:'L12', source:'Lecture 12 (disorders of consciousness)',
    clues:[
      'Giacino and colleagues defined it in 2002; it was later split into plus and minus subtypes by whether signs of language, such as following commands, appear (Bruno et al., 2011).',
      'Its diagnosis requires definite, reproducible evidence of awareness of self or surroundings, such as visual pursuit, following simple commands, yes-no responses or intelligible words.',
      'In the lecture, careful testing with the Coma Recovery Scale-Revised showed that 18 of 44 patients diagnosed as vegetative actually belonged in this category (Schnakers et al., 2009).',
      'In the vegetative state there is no sign of awareness at all; in this condition there are real but inconsistent signs, like following a command now and then or tracking a mirror with the eyes.',
      'The condition, after severe brain injury, in which a patient shows limited, inconsistent but definite behavioral signs of awareness.'],
    learn:'A disorder of consciousness in which a severely brain-injured patient shows "minimal but definite behavioral evidence of self or environmental awareness" (Giacino et al., 2002), such as following simple commands now and then, yes/no responses, intelligible words or tracking a mirror with the eyes. Because the signs are inconsistent, repeated careful testing is needed: 18 of 44 patients diagnosed as vegetative met its criteria (Schnakers et al., 2009). Unlike the vegetative state, some awareness is present; unlike locked-in syndrome, awareness itself is impaired.' },

  { id:'locked_in_syndrome', answer:'Locked-in syndrome', aliases:['locked-in','LIS','locked-in state','pseudocoma'], cat:'lesion', unit:'L12', source:'Lecture 12 (disorders of consciousness)',
    clues:[
      'Plum and Posner named it in 1966; the French editor Jean-Dominique Bauby later dictated a memoir, "The Diving Bell and the Butterfly" (1997), by blinking his left eyelid.',
      'It usually results from damage to the ventral pons that interrupts the corticospinal and corticobulbar tracts, sparing vertical eye movements and blinking.',
      'In the lecture, it was placed with alert waking at the top right of the wakefulness-awareness plot, because it is a disorder of movement, not of consciousness.',
      'In the vegetative state, a patient is awake but shows no awareness; in this condition, the patient is fully awake and aware but almost completely paralyzed.',
      'A condition in which a fully conscious person cannot move or speak, often except for eye movements and blinks, usually after a brainstem stroke.'],
    learn:'A condition in which a person is awake and aware but almost completely paralyzed, unable to speak or move the limbs, usually because damage to the ventral pons interrupts the descending motor tracts. Vertical eye movements and blinking are usually spared and can be used to communicate (Jean-Dominique Bauby dictated a memoir by blinking). It is a disorder of movement, not of consciousness, but it can be mistaken for a vegetative state; brain-computer interfaces are being developed so that patients can communicate.' },

  { id:'mental_imagery_paradigm', answer:'Mental imagery paradigm', aliases:['tennis imagery task','tennis imagery paradigm','tennis task','tennis paradigm','imagery paradigm','mental imagery task','motor imagery task','tennis and house tasks','tennis and navigation tasks'], cat:'methods', unit:'L12', source:'Lecture 12 (can a brain answer when the body cannot?)',
    clues:[
      'Cruse et al. (2011) adapted it for bedside EEG, asking patients to imagine moving a hand or their toes, and reported responses in 3 of 16 vegetative patients, a claim later disputed.',
      'Its logic is that sustained, task-specific activity on command requires understanding and intention, so a positive result is strong evidence of awareness, but a negative one does not show its absence.',
      'In the lecture, a woman diagnosed as vegetative activated the SMA when asked to imagine playing tennis and the parahippocampal gyrus when asked to imagine walking through her house (Owen et al., 2006).',
      'Locked-in patients answer questions with blinks or eye movements; this lets a patient with no reliable movement answer with brain activity alone, tennis for yes and house for no.',
      'The fMRI method for detecting covert awareness in unresponsive patients by asking them to imagine playing tennis or walking through their home and looking for the matching activity.'],
    learn:'A method for detecting awareness without behavior: an unresponsive patient in an fMRI scanner is asked, in 30-s blocks, to imagine playing tennis (activating the supplementary motor area) or walking through their home (activating the parahippocampal gyrus and parietal and premotor cortex). A woman diagnosed as vegetative showed the same pattern as healthy volunteers (Owen et al., 2006); of 54 patients, 5 responded and one answered yes/no questions with it (Monti et al., 2010). A positive result is strong evidence of awareness; a negative result is not evidence of its absence.' },

  { id:'gnw', answer:'Global neuronal workspace theory', aliases:['GNW','GNWT','global neuronal workspace','global workspace theory','GWT','global workspace','global workspace model','neuronal workspace theory','workspace theory'], cat:'consciousness', unit:'L12', source:'Lecture 12 study guide',
    clues:[
      'Its proponents tied it to pyramidal cells in cortical layers 2 and 3 whose long-range axons link distant areas, especially prefrontal, cingulate and parietal cortex (Dehaene, Kerszberg and Changeux, 1998).',
      'It grew out of Baars\'s 1988 theater model, in which a spotlight on a stage broadcasts its contents to an audience of unconscious specialists.',
      'In the lecture, specialists work in parallel and unconsciously until a strong signal ignites a frontal-parietal network, and the content is then broadcast to the whole brain for report, memory and planning.',
      'Integrated information theory ties experience to irreducible cause-effect structure peaking in a posterior hot zone; this ties it to late broadcast from prefrontal and parietal cortex, which Block would classify as a theory of access.',
      'The theory that a content becomes conscious when it ignites a network of long-range cells in prefrontal and parietal cortex and is broadcast across the brain for report and planning.'],
    learn:'A theory, developed from Baars\'s (1988) global workspace model by Dehaene, Kerszberg and Changeux (1998), holding that information becomes conscious when it "ignites" a network of neurons with long-range connections, especially in prefrontal and parietal cortex, and is broadcast across the brain for report, memory and planning. Its proposed signatures are late (from about 300 ms), all-or-none activity, the P3 wave and long-distance synchrony (Dehaene and Changeux, 2011). In Block\'s terms it is a theory of access; integrated information theory instead points to a posterior hot zone.' },

  { id:'ignition', answer:'Ignition', aliases:['global ignition','neural ignition','cortical ignition','workspace ignition'], cat:'consciousness', unit:'L12', source:'Lecture 12 (is seeing all or none?)',
    clues:[
      'Sergent, Baillet and Dehaene (2005) tracked it in the attentional blink, where the same target was sometimes seen and sometimes missed.',
      'Its proposed signatures are activity that starts late (about 300 ms), is all-or-none and self-sustaining, and comes with a large P3 wave and long-distance synchrony.',
      'In the lecture, it explained Del Cul et al. (2007): as the mask delay grew, early activity rose steadily, but activity after 270 ms jumped at the threshold, as seeing did.',
      'Recurrent processing theory says local feedback in visual cortex is enough for experience; global workspace theory requires this sudden, self-sustaining spread of activity through frontal and parietal cortex.',
      'In global workspace theory, the sudden, nonlinear activation of a frontal-parietal network when a signal is strong enough, which makes its content conscious.'],
    learn:'In global neuronal workspace theory, the sudden, all-or-none transition in which a sufficiently strong signal activates a network of long-range neurons in prefrontal and parietal cortex and becomes self-sustaining, broadcasting its content to the whole brain. Its proposed signatures are late (from about 300 ms) nonlinear activity, the P3 wave and long-distance synchrony. In Del Cul et al. (2007), only activity after about 270 ms jumped at the visibility threshold of a masked digit, as seeing did, while earlier components grew gradually.' },

  { id:'backward_masking', answer:'Backward masking', aliases:['visual masking','masking','backward mask','masking paradigm'], cat:'vision', unit:'L12', source:'Lecture 12 (is seeing all or none?)',
    clues:[
      'Anthony Marcel (1983) reported that words hidden this way still primed related words, a landmark and much-debated claim of unconscious processing of meaning.',
      'In its classic pattern version, the shorter the interval between a brief target and the pattern that follows it, the less likely the target is to be seen.',
      'In the lecture, a digit followed after 16 to 100 ms by letters around its location went from unseen to seen over a narrow range of delays, with a threshold of roughly 40 to 50 ms.',
      'Binocular rivalry hides one image by pitting it against a different image in the other eye; this hides a brief image by quickly following it with another pattern at or around the same spot.',
      'Making a briefly flashed stimulus invisible by presenting a second pattern at or around its location a moment later.'],
    learn:'Reducing the visibility of a brief target by presenting a second stimulus, the mask, at or near its location shortly afterward. Visibility depends on the delay between target and mask: in Del Cul et al. (2007), a digit went from unseen to seen over a narrow range of delays, and only late activity (after about 270 ms) jumped at that threshold, as global workspace theory predicts. Because masked stimuli can still be processed without being seen, it is a key tool for comparing conscious and unconscious processing (Dehaene et al., 2001).' },

  { id:'iit', answer:'Integrated information theory', aliases:['IIT','integrated information theory of consciousness'], cat:'consciousness', unit:'L12', source:'Lecture 12 study guide',
    clues:[
      'It grew from the 1998 "dynamic core" hypothesis of Edelman\'s group; in 2023 an open letter signed by 124 researchers called it pseudoscience.',
      'It starts from axioms about experience (it exists for itself and is specific, unified, definite and structured) and infers what a physical system must be like to have them.',
      'In the lecture, it implies that a purely feedforward chain has none of the quantity it measures, and that a computer simulating your brain would feel almost nothing (Tononi and Koch, 2015).',
      'Global neuronal workspace theory ties experience to late broadcast from prefrontal and parietal cortex; this ties it to irreducible cause-effect structure, measured as phi, peaking in a posterior hot zone.',
      'The theory that a system is conscious to the degree that its whole is more than its parts, quantified as phi, with the brain\'s peak probably in a posterior hot zone.'],
    learn:'Giulio Tononi\'s theory (2004; version 4.0, Albantakis et al., 2023). It starts from properties every experience has (intrinsic, specific, unified, definite and structured) and asks what physical systems could have them: those with integrated information, written Φ (phi), the degree to which a system\'s cause-effect structure is irreducible to that of its parts. Feedforward systems have Φ = 0, the cerebellum contributes little, and in the brain Φ probably peaks in a posterior hot zone. Unlike global workspace theory, it is a theory of phenomenal consciousness and applies to any physical system.' },

  { id:'phi', answer:'Phi', aliases:['integrated information','big phi','phi value'], cat:'consciousness', unit:'L12', source:'Lecture 12 (integrated information theory)',
    clues:[
      'Computing it exactly is intractable for all but tiny systems, because the number of ways to cut a system into parts grows explosively with its size.',
      'It is found by cutting a system where the cut makes the least difference and asking how much of the whole\'s cause-effect structure is lost.',
      'In the lecture, a feedforward chain has a value of zero for it, while recurrent, interconnected systems can exceed zero.',
      'Tononi\'s theory is the whole account of consciousness; this is its central quantity, the amount by which a system\'s cause-effect structure exceeds that of its parts.',
      'The quantity, named after a Greek letter, that Tononi\'s theory uses to measure how much a system is more than the sum of its parts, and so how conscious it is.'],
    learn:'The central quantity of integrated information theory, written Φ: how much a system\'s cause-effect structure cannot be reduced to that of its parts, found by cutting the system where the cut makes the least difference. A purely feedforward system has Φ = 0, while recurrent, interconnected systems can have Φ above 0, and IIT identifies the amount of consciousness with it. It can be computed exactly only for very small systems, because the number of possible cuts grows explosively with size.' },

  { id:'posterior_hot_zone', answer:'Posterior hot zone', aliases:['hot zone','posterior cortical hot zone'], cat:'consciousness', unit:'L12', source:'Lecture 12 (front or back?)',
    clues:[
      'Koch, Massimini, Boly and Tononi popularized the name in a 2016 review arguing that the minimal brain basis of experience lies mostly outside prefrontal cortex.',
      'In NREM and REM sleep alike, less slow 1 to 4 Hz activity over it went with dream reports, and in NREM it predicted dreaming in real time (Siclari et al., 2017).',
      'In the lecture it was where integrated information theory expects phi to peak, and the side of the front-or-back debate backed by stimulation, lesion and dreaming evidence.',
      'Workspace and higher-order theories stress prefrontal cortex at the front of the brain; this is the rival region toward the back of the cortex.',
      'A region spanning temporal, parietal and occipital cortex that some theories propose as the main seat of conscious experience.'],
    learn:'A region of temporal, parietal and occipital cortex proposed as the minimal neural substrate of conscious experience (Koch et al., 2016; Boly et al., 2017). Integrated information theory predicts that integration peaks there, and supporting evidence includes experiences evoked by stimulating posterior cortex, preserved experience after large prefrontal lesions, and dream reports that track reduced slow activity in this zone (Siclari et al., 2017). Others argue that prefrontal cortex also plays a causal role (Odegaard, Knight and Lau, 2017).' },

  { id:'cerebellum', answer:'Cerebellum', aliases:['cerebellar cortex','cerebella','cerebellar'], cat:'anatomy', unit:'L12', source:'Lecture 12 (IIT makes surprising predictions)', lab:'MRI_Explorer.html',
    clues:[
      'Jan Evangelista Purkyně described its large, flask-shaped output neurons in 1837.',
      'Its cortex repeats one crystal-like circuit throughout, and its tiny granule cells are the most numerous neurons in the brain.',
      'In the lecture, it holds about 69 of the brain\'s 86 billion neurons, yet losing it spares consciousness; IIT says its parallel, feedforward wiring integrates little.',
      'The cerebral cortex has about 16 billion neurons with dense recurrent connections; this structure has about four times as many, arranged in parallel, largely feedforward modules.',
      'The structure at the back of the brain, beneath the occipital lobes, that coordinates movement and balance and contains most of the brain\'s neurons.'],
    learn:'The structure at the back of the brain, beneath the occipital lobes, that coordinates movement, balance and motor learning. It contains about 69 of the brain\'s 86 billion neurons (Azevedo et al., 2009), mostly tiny granule cells, yet damage to it, or even being born without it (Yu et al., 2015), leaves consciousness intact. Integrated information theory explains this by its wiring: many parallel, largely feedforward modules that integrate little, unlike the densely recurrent cerebral cortex.' },

  { id:'recurrent_processing_theory', answer:'Recurrent processing theory', aliases:['recurrent processing','RPT','local recurrence','local recurrent processing','recurrent processing theory of consciousness'], cat:'consciousness', unit:'L12', source:'Lecture 12 (two more theories)',
    clues:[
      'Victor Lamme developed it with Pieter Roelfsema around 2000, and argued in 2006 that it implies we can have experiences we are unable to report.',
      'Its supporters cite a late V1 signal, after about 100 ms, that disappears under anesthesia and when a monkey fails to see a figure (Lamme et al., 1998; Supèr et al., 2001).',
      'In the lecture, its key evidence was that a TMS pulse over V1, 5 to 45 ms after one over MT, degraded or abolished a moving phosphene (Pascual-Leone and Walsh, 2001).',
      'Global workspace theory requires broadcast through frontal and parietal cortex; this says feedback within sensory cortex is enough for experience, with frontal areas adding only access and report.',
      'Lamme\'s theory that a stimulus is experienced when feedback from higher visual areas re-enters earlier ones after the first feedforward sweep.'],
    learn:'Victor Lamme\'s theory (Lamme and Roelfsema, 2000; Lamme, 2006): a fast feedforward sweep through the visual hierarchy (roughly the first 100 ms) extracts features unconsciously, and experience arises when higher areas feed back to lower ones, that is, local recurrent processing within sensory cortex; widespread recurrence with frontal and parietal cortex adds access and report. Evidence: TMS over V1 5 to 45 ms after TMS over MT disrupted the experience of motion (Pascual-Leone and Walsh, 2001). Unlike global workspace theory, it does not require prefrontal cortex for experience.' },

  { id:'higher_order_theory', answer:'Higher-order theory', aliases:['higher-order theories','HOT','higher-order thought theory','HOT theory','higher-order representation theory'], cat:'consciousness', unit:'L12', source:'Lecture 12 (two more theories)',
    clues:[
      'David Rosenthal developed its best-known version from the 1980s on; Lau and Rosenthal (2011) linked it to prefrontal cortex.',
      'Its proponents treat blindsight as intact sensory processing that is not itself represented by any further state, and is therefore unexperienced.',
      'In the lecture, its slogan was "conscious means knowing that you see," and its summary row placed experience in prefrontal cortex, when a state is represented as one\'s own.',
      'Recurrent processing theory says feedback within visual cortex is enough for experience; this says a state is conscious only when another state, probably in prefrontal cortex, represents it.',
      'The family of theories, associated with Rosenthal and Lau, holding that a mental state is conscious when you are aware of being in it, through a further state that represents it.'],
    learn:'Theories (Rosenthal; Lau and Rosenthal, 2011) holding that a mental state is conscious when it is represented by a suitable higher-order state, roughly when you are aware of being in it; the first-order sensory state alone is not enough. The higher-order states are thought to depend on prefrontal cortex: theta-burst TMS to dorsolateral prefrontal cortex impaired metacognition without changing accuracy (Rounis et al., 2010), although a replication attempt failed (Bor et al., 2017). On these theories, blindsight is first-order processing without the higher-order state.' },

  { id:'metacognition', answer:'Metacognition', aliases:['metacognitive','metacognitive awareness','metacognitive accuracy','metacognitive sensitivity','metacognitive ability'], cat:'consciousness', unit:'L12', source:'Lecture 12 (two more theories)',
    clues:[
      'Developmental psychologist John Flavell coined the term in the 1970s, extending his earlier coinage for the memory-specific version.',
      'It is often split into monitoring, which reads out the state of your own mental processes, and control, which uses that readout to adjust what you do.',
      'In the lecture, theta-burst TMS to dorsolateral prefrontal cortex impaired it without changing accuracy (Rounis et al., 2010), though a replication attempt failed (Bor et al., 2017).',
      'Higher-order theory says a state is conscious when another state represents it; this is the measurable ability to monitor your own perception that its supporters link to prefrontal cortex.',
      'Thinking about one\'s own thinking; in perception experiments, how well a person\'s confidence or visibility ratings track the accuracy of their own judgments.'],
    learn:'Knowledge and monitoring of one\'s own cognition, which Flavell (1979) called "knowledge and cognition about cognitive phenomena," often glossed as thinking about thinking. In perception experiments it is measured by how well confidence or visibility ratings track one\'s actual accuracy, separately from accuracy itself. Higher-order theories link it to prefrontal cortex: theta-burst TMS to dorsolateral prefrontal cortex reduced it without changing accuracy (Rounis et al., 2010), although a replication attempt failed (Bor et al., 2017). Blindsight, with above-chance performance but little confidence, dissociates performance from it.' },

  /* ---------------------------- LECTURE 13 ---------------------------- */
  { id:'perceptual_narrowing', answer:'Perceptual narrowing', aliases:['narrowing','perceptual tuning'], cat:'vision', unit:'L13', source:'Lecture 13 (when do babies lose foreign sounds?)',
    clues:[
      'Eimas and colleagues (1971) showed that one-month-olds already hear speech sounds in sharp categories, which raised the question of what becomes of the contrasts their language never uses.',
      'It is not a loss of hearing: babies get better at the distinctions their own language uses while losing the ones it does not, and the same course is described for faces of other species and other races.',
      'In the lecture, 11 of 12 English-learning babies noticed the Hindi switch at 6 to 8 months but only 2 of 10 did at 10 to 12 months, while babies learning Hindi still noticed it (Werker and Tees, 1984).',
      'A critical period is the window of time itself; this is what happens inside it, as the set of distinctions an infant can tell apart shrinks to the ones its environment supplies.',
      'The tuning of an infant\'s senses to the distinctions its own environment uses, so that unused ones become hard to tell apart.'],
    learn:'The developmental tuning of perception to the input a child actually receives: young infants discriminate many contrasts their language does not use, and in the second half of the first year they keep the native ones and stop telling the others apart (Werker and Tees, 1984). Babies learning Hindi or Salish still heard their own contrasts at 11 to 12 months, so the loss depends on experience, not age alone, and only 3 of 10 English-speaking adults heard the Salish switch. A critical period names the window; this names the change that happens inside it.' },

  { id:'imprinting', answer:'Imprinting', aliases:['filial imprinting'], cat:'memory', unit:'L13', source:'Lecture 13 (imprinting)',
    clues:[
      'Douglas Spalding described it in chicks in the 1870s; Konrad Lorenz named the phenomenon in 1935 and later shared the 1973 Nobel Prize in Physiology or Medicine with Tinbergen and von Frisch.',
      'No reward is needed: the following behavior is learned from mere exposure within hours of hatching, and once it is formed it is very hard to reverse.',
      'In the lecture, greylag goslings followed the first moving thing they saw in the first hours after hatching, and when that thing was Lorenz, they followed Lorenz (Lorenz, 1935).',
      'Pavlovian conditioning pairs a cue with an outcome and works at any age; this attaches a newly hatched bird to whatever it first sees, inside a window of hours.',
      'The fast, lasting attachment of a newly hatched animal to the first moving object it encounters, the classic example of a developmental window.'],
    learn:'The process by which a newly hatched bird comes to follow the first moving object it sees, described by Konrad Lorenz in greylag geese in 1935 (and by Spalding in chicks decades earlier). It needs no reward, happens within a few hours of hatching and is hard to undo, which made it the textbook example of a critical period in behavior. Unlike conditioning, which works throughout life, it is confined to a narrow window right after hatching.' },

  { id:'amblyopia', answer:'Amblyopia', aliases:['lazy eye'], cat:'vision', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'A large randomized trial by the Pediatric Eye Disease Investigator Group (2002) found that atropine drops in the stronger eye worked about as well as covering it in children under 7.',
      'It comes from unequal input between the eyes early in life (a turned eye, a large difference in focus, or a clouded lens), so cortex learns to favor the better eye while the weaker eye stays healthy.',
      'In the lecture it affected about 1 in 70 people, covering the good eye worked best before age 7, and at ages 7 to 12 covering plus drops improved 53% of children versus 25% with glasses alone.',
      'Cerebral achromatopsia follows damage to a color area in an already developed brain; this follows unequal input between the two eyes in early childhood, and the optics of the weak eye can be normal.',
      'The condition in which one eye sees poorly even with the right glasses, because the brain came to favor the other eye during development.'],
    learn:'Reduced vision in one eye that glasses cannot correct, caused by unequal input during the visual critical period (a crossed eye, unequal focus, or a cataract): the brain comes to favor the good eye, as in Hubel and Wiesel\'s eyelid-closure experiments. Treatment forces use of the weak eye by covering or blurring the good one and works best before about age 7, though some teens and adults still improve (Scheiman et al., 2005), and the neuroscientist Susan Barry gained stereo vision at about 48. Unlike blindness from a lesion, the eye itself is healthy.' },

  { id:'absolute_pitch', answer:'Absolute pitch', aliases:['perfect pitch'], cat:'vision', unit:'L13', source:'Lecture 13 (windows in human development)',
    clues:[
      'Diana Deutsch and colleagues (2006) found it several times more common among conservatory students who speak a tone language such as Mandarin than among English speakers with the same training.',
      'It is tested by naming a tone heard alone, or singing a named one, with nothing to compare it to; it is rare in the general population and more common after very early musical training.',
      'In the lecture, 40% of musicians who began training by age 4 reported having it, against 3% of those who began at age 9 or later (Baharloo et al., 1998).',
      'Perceptual narrowing is the loss of distinctions a child\'s environment never supplies; this is a rare skill that seems to need training inside an early window to develop at all.',
      'The ability to name a musical note by ear with no reference tone, far more common in people whose training began very early.'],
    learn:'The ability to name or produce a musical note with no reference, reported by about 40% of musicians who began training by age 4 but only 3% of those starting at 9 or later (Baharloo et al., 1998), and more common among tone-language speakers (Deutsch et al., 2006). It is a human skill that seems to need experience inside an early window. One small study reported that valproate, which lifts a molecular brake on plasticity, helped adult men learn pitch classes (Gervain et al., 2013), and a study at King\'s College London is pairing psilocybin with a week of training in it.' },

  { id:'ocular_dominance_plasticity', answer:'Ocular dominance plasticity', aliases:['ocular dominance shift','eye-closure plasticity','ocular dominance'], cat:'vision', unit:'L13', source:'Lecture 13 (adult vision plasticity studies in animal models)',
    clues:[
      'Hubel and Wiesel scored it on a seven-point scale, counting how many cortical cells preferred each eye, and found that a few weeks of eyelid closure moved the whole distribution only in young kittens.',
      'The standard test closes one eye for days to weeks; cortical responses and territory then swing toward the open eye, and inhibition from fast-spiking cells sets how much can swing.',
      'In the lecture, a single low dose of ketamine let adult mouse V1 rewire again and mice with a weak eye regained sharper vision; LSD and ibogaine restored it too (Grieco et al., 2020; Moliner et al., 2023).',
      'A critical period is the stretch of time when experience counts most; this is the measurable swing of visual cortex toward the open eye, used to test whether that window is open.',
      'The shift of visual cortex toward the open eye after one eye is closed, the classic animal assay for an open developmental window.'],
    learn:'The shift of visual cortex toward the open eye when one eye is deprived, measured by Hubel and Wiesel with a seven-point eye-preference scale and still the standard assay for critical-period plasticity. It is large in young animals and small in adults, but a single low dose of ketamine (Grieco et al., 2020), LSD (Moliner et al., 2023) or ibogaine (a 2025 preprint) restored it in adult mice, sometimes with recovery of acuity in the weak eye. The critical period is the window; this is the measurement that shows the window is open.' },

  { id:'pv_interneuron', answer:'Parvalbumin interneuron', aliases:['PV interneuron','PV cell','PV neuron','parvalbumin cell','fast-spiking interneuron','parvalbumin-positive interneuron'], cat:'neuron', unit:'L13', source:'Lecture 13 (adult vision plasticity studies in animal models)',
    clues:[
      'Transplanting immature inhibitory cells into an adult mouse\'s visual cortex opened a second eye-closure window once the new cells had matured (Southwell et al., 2010).',
      'They fire brief spikes at high rates without adapting and target the cell bodies of pyramidal neurons, so they control output rather than single inputs; they are named for a calcium-binding protein.',
      'In the lecture, a single low dose of ketamine reactivated the eye-closure window in adult mice by weakening inhibition from these cells, through a drop in neuregulin-1 (Grieco et al., 2020).',
      'A perineuronal net is the matrix coat that forms around them; this is the cell type itself, whose maturing inhibition is thought to help close a critical period.',
      'The fast-spiking inhibitory cell type, named for a calcium-binding protein, whose growing inhibition acts as a brake on cortical plasticity.'],
    learn:'The fast-spiking GABA interneuron class named for the calcium-binding protein parvalbumin, which synapses on the somas and axon initial segments of pyramidal cells. Maturation of its inhibition helps open and close critical periods (Fagiolini and Hensch, 2000; Hensch, 2005), and weakening it can reopen them: a single low dose of ketamine reduced neuregulin-1 in these cells, disinhibiting cortex and restoring ocular dominance plasticity in adult mice (Grieco et al., 2020). The perineuronal net that wraps them is a separate brake.' },

  { id:'psychedelic', answer:'Psychedelic', aliases:['hallucinogen','psychotomimetic','entheogen','psychedelic drug'], cat:'drugs', unit:'L13', source:'Lecture 13 (psychedelics)',
    clues:[
      'Humphrey Osmond proposed the name in 1957, from Greek roots meaning \'mind manifesting\', after rejecting a different word suggested by Aldous Huxley.',
      'Most members are built on one of two chemical templates, the indole-containing tryptamines or the simpler phenethylamines, and many newer compounds were synthesized from those templates.',
      'In the lecture, the definition given was serotonin 2A agonists that can cause hallucinations and profoundly alter perception, cognition, affect, the sense of self and the sense of separation from the world.',
      'A psychoplastogen is named for the plasticity it produces, even when it produces no altered state at all; this older class is named for the altered state itself.',
      'The class of drugs that includes LSD, psilocybin, mescaline and DMT, and in the broad sense ketamine and MDMA as well.'],
    learn:'An umbrella name, coined by Humphrey Osmond in 1957 to mean \'mind manifesting\', for drugs that profoundly alter perception, cognition, affect, the sense of self and the sense of separation from the world. Narrowly it means the serotonin 2A agonists (LSD, psilocybin, mescaline, DMT and newer compounds built on their templates); broadly it also covers drugs such as ketamine and MDMA that act by other routes. Other names carry other theories: hallucinogen, psychotomimetic, entheogen, and lately psychoplastogen for the plasticity-promoting property.' },

  { id:'serotonergic_psychedelic', answer:'Serotonergic psychedelic', aliases:['classic psychedelic','classical psychedelic','serotonergic hallucinogen','classic hallucinogen'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Glennon, Titeler and McKenney (1984) showed that how potent these drugs are in people tracks how tightly they bind one brain receptor, years before that receptor could be imaged in a living person.',
      'Tolerance to them builds within days and carries over from one member of the group to another, and laboratory animals generally do not self-administer them, unlike most drugs of abuse.',
      'In the lecture this subgroup\'s four members were LSD, psilocybin, mescaline and DMT, and ketanserin given beforehand blocked psilocybin\'s effects dose-dependently and fully blocked LSD\'s general effects (Vollenweider et al., 1998; Preller et al., 2017).',
      'Ketamine and MDMA alter experience without needing the serotonin 2A receptor; these need it, and a blocker of that receptor cancels their effects.',
      'A mind-altering drug whose subjective effects depend on activating serotonin 2A receptors; LSD, psilocybin, mescaline and DMT are the classic examples.'],
    learn:'A drug whose subjective effects require agonist action at the serotonin 2A receptor. The classical four are LSD, psilocybin, mescaline and DMT, plus newer compounds built on the tryptamine and phenethylamine templates. Necessity was established by pretreating volunteers with the 2A antagonist ketanserin, which blocked psilocybin\'s effects dose-dependently (Vollenweider et al., 1998) and fully blocked LSD\'s (Preller et al., 2017), and receptor occupancy tracks how intense the experience is (Madsen et al., 2019). Nonserotonergic drugs such as ketamine and MDMA alter experience through other targets.' },

  { id:'nonserotonergic_psychedelic', answer:'Nonserotonergic psychedelic', aliases:['non-serotonergic psychedelic','nonclassical psychedelic','non-classic psychedelic'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Ketamine reached the clinic as an anesthetic in 1970 and MDMA was first made at Merck in 1912, long before either was grouped with the drugs they are now compared to.',
      'Their mechanisms differ from one another: one blocks an NMDA glutamate channel, another reverses serotonin transporters, a third acts at many targets at once, so no single receptor defines the group.',
      'In the lecture, ketamine, MDMA and ibogaine reopened windows in mice, and a 2026 review argued that reopening critical periods is shared across these drugs but is not always dependent on 5-HT2A binding.',
      'A serotonergic one is defined by needing the serotonin 2A receptor; this one produces its altered state without it, by blocking glutamate channels or releasing serotonin instead.',
      'A mind-altering drug grouped with these for its effects, but whose subjective effects do not require the serotonin 2A receptor; ketamine, MDMA and ibogaine are examples.'],
    learn:'A drug grouped with psychedelics for its mind-altering effects but acting through something other than serotonin 2A agonism: ketamine blocks the NMDA receptor channel, MDMA reverses the serotonin transporter and raises oxytocin, and ibogaine acts at many targets at once. Ketanserin does not abolish their subjective effects the way it abolishes psilocybin\'s and LSD\'s. All three still reopened plasticity windows in mice, and a 2026 review argued that reopening critical periods is shared across psychedelics but not universally dependent on 5-HT2A binding (Wilkinson and Dölen, 2026).' },

  { id:'ht2a', answer:'5-HT2A receptor', aliases:['5-HT2A','5HT2A','serotonin 2A receptor','serotonin 2A','5-HT2AR'], cat:'neuron', unit:'L13', source:'Lecture 13 study guide', lab:'Action_Potential_Explorer.html',
    clues:[
      'Kim and colleagues (2020) published its structure with LSD bound in the pocket, and a Toronto trial is testing whether risperidone, which blocks it, cancels psilocybin\'s effects (Husain et al., 2023).',
      'It is a Gq-coupled receptor, densest on the apical dendrites of layer 5 pyramidal cells, and many copies sit inside the neuron near the Golgi apparatus, where only fat-soluble drugs reach them (Vargas et al., 2023).',
      'In the lecture, ketanserin given beforehand blocked psilocybin\'s effects dose-dependently and fully blocked LSD\'s, and PET showed psilocybin taking up as much as 72% of it, with stronger experiences at higher uptake.',
      'TrkB is the growth-factor receptor that LSD and psilocin also bind tightly; this is the serotonin receptor whose blockade removes the subjective effects altogether.',
      'The serotonin receptor subtype thought to be necessary for the subjective effects of the classic drugs in this class.'],
    learn:'The serotonin receptor subtype whose activation is thought to be necessary for psychedelic subjective effects. Necessity: ketanserin, given beforehand, blocked psilocybin\'s effects dose-dependently (Vollenweider et al., 1998) and fully blocked LSD\'s general subjective effects (Preller et al., 2017). Dose-response: PET showed occupancies up to 72%, with intensity tracking occupancy (Madsen et al., 2019). It is Gq-coupled and abundant on the apical dendrites of layer 5 pyramidal neurons, with a pool inside the cell near the Golgi that lipophilic drugs, but not serotonin itself, can reach (Vargas et al., 2023).' },

  { id:'ketanserin', answer:'Ketanserin', aliases:[], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Janssen\'s chemists made it around 1980 as compound R 41 468, the first selective blocker of its receptor subtype, and it was marketed in some countries for high blood pressure.',
      'It occupies the receptor without activating it, so when it is given first there is nowhere for the drug under test to act; in mice it also abolishes the quick sideways movement that these drugs cause.',
      'In the lecture, pretreating volunteers with it blocked psilocybin\'s effects dose-dependently (Vollenweider et al., 1998) and fully blocked LSD\'s general subjective effects (Preller et al., 2017).',
      'Receptor occupancy measured with PET shows how much of a receptor a drug takes up; this is the drug given first to keep that receptor from responding at all.',
      'The 5-HT2A blocker whose ability to prevent psilocybin\'s and LSD\'s effects established that the receptor is necessary for them.'],
    learn:'A selective serotonin 2A antagonist developed at Janssen around 1980, now the standard tool for testing whether that receptor is required for a drug\'s effects. Pretreatment with it blocked psilocybin\'s subjective effects dose-dependently (Vollenweider et al., 1998) and fully blocked LSD\'s general subjective effects (Preller et al., 2017), the main human evidence that 5-HT2A activation is necessary. On lasting effects the results are mixed: it did not block psilocybin\'s antidepressant-like effects in stressed mice (Hesselgrave et al., 2021) but did block the reopening of a social window (Nardou et al., 2023).' },

  { id:'receptor_occupancy', answer:'Receptor occupancy', aliases:['occupancy','PET occupancy','receptor occupancy measurement'], cat:'methods', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'A. J. Clark\'s work in the 1920s and 1930s tied the size of a drug\'s effect to the fraction of its receptors bound, the idea that this measurement puts numbers on.',
      'In living people it is estimated with PET: a radiotracer that binds the receptor is given with and without the drug, and the drop in tracer binding gives the percentage.',
      'In the lecture, PET with a tracer showed psilocybin reaching up to 72% at the serotonin 2A receptor, and the more of the receptor it took up, the stronger the experience (Madsen et al., 2019).',
      'Ketanserin is the blocker used to show that a receptor is necessary; this is the measurement showing how much of the receptor a drug engages and how that tracks the effect.',
      'The percentage of a receptor population bound by a drug, usually measured with PET, used to link receptor action to the strength of an effect.'],
    learn:'The fraction of a receptor population bound by a drug, estimated in living people by comparing a PET radiotracer\'s binding with and without the drug. For psilocybin, [11C]Cimbi-36 PET showed dose-related 5-HT2A occupancies up to 72%, and the intensity of the experience tracked both the receptor measure and blood psilocin levels (Madsen et al., 2019). With ketanserin blockade, this graded relationship is the main human evidence tying that receptor to the subjective effects. Unlike a blocking experiment, it is correlational: it shows graded engagement, not necessity.' },

  { id:'psilocybin', answer:'Psilocybin', aliases:['phosphoryloxydimethyltryptamine'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Albert Hofmann isolated and named it in 1958 from Mexican mushrooms that Valentina and Gordon Wasson had brought to scientific attention.',
      'It is a prodrug: enzymes strip off its phosphate group to give psilocin, the molecule that actually activates the receptor.',
      'In the lecture, PET showed it taking up as much as 72% of the serotonin 2A receptor, with stronger experiences at higher uptake (Madsen et al., 2019), and it was the drug in five of the six depression trials shown.',
      'LSD is the synthetic ergot derivative, active in tiny amounts; this one comes from mushrooms, has to be converted in the body, and is the compound now under FDA review for depression.',
      'The mushroom-derived compound, converted to psilocin in the body, used in most recent clinical trials of this kind of therapy.'],
    learn:'A prodrug from mushrooms, isolated and named by Albert Hofmann in 1958, that is dephosphorylated to psilocin, a 5-HT2A agonist. Its subjective effects are blocked by ketanserin (Vollenweider et al., 1998) and their intensity tracks receptor occupancy (Madsen et al., 2019). Reported lasting effects include higher openness up to a year later (MacLean et al., 2011) and reduced hippocampus to default-mode coupling weeks afterward (Siegel et al., 2024). Two phase 3 depression trials were positive, but the largest trials showed the smallest differences from control, so the clinical picture is unsettled.' },

  { id:'lsd', answer:'LSD', aliases:['lysergic acid diethylamide','lysergide'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Albert Hofmann first made it at Sandoz in 1938 while working on ergot alkaloids, and found out what it does five years later when he accidentally absorbed some.',
      'A crystal structure showed a loop of the receptor closing over it like a lid, which slows its release and helps explain why its effects last so much longer than those of related drugs (Wacker et al., 2017).',
      'In the lecture, people who had taken it the day before showed about 33% more improvement after practicing a keystroke sequence, although practice itself was no different (Calder et al., 2026).',
      'Psilocybin comes from mushrooms and has to be converted in the body; this is a synthetic ergot derivative that acts as made and is active in far smaller amounts.',
      'The synthetic ergot-derived compound, known by a three-letter abbreviation, whose general subjective effects ketanserin fully blocked (Preller et al., 2017).'],
    learn:'Lysergic acid diethylamide, synthesized by Albert Hofmann at Sandoz in 1938 and found to be psychoactive in 1943. It is a 5-HT2A agonist, and ketanserin fully blocked its general subjective effects (Preller et al., 2017). It is the most studied classic psychedelic for plasticity: it binds TrkB about 1,000 times more tightly than typical antidepressants and restored ocular dominance plasticity in adult mice (Moliner et al., 2023), and the day after taking it people showed about 33% more offline improvement on a motor sequence (Calder et al., 2026). Unlike psilocybin it needs no conversion in the body.' },

  { id:'mescaline', answer:'Mescaline', aliases:['trimethoxyphenethylamine','3,4,5-trimethoxyphenethylamine'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Arthur Heffter isolated it from peyote cactus in 1897 and tested it on himself; Ernst Späth first synthesized it in 1919.',
      'Chemically it is the simplest of the classic four, a benzene ring carrying three methoxy groups plus a two-carbon amine chain, with no indole, and it is the least potent of them by weight.',
      'In the lecture it was one of the four classical members of the group and the chemical template on which the phenethylamine family of newer compounds is built.',
      'DMT is the short-acting tryptamine template; this is the cactus-derived phenethylamine template, and the one that acts least strongly for a given weight.',
      'The classic serotonergic psychedelic that comes from a cactus, the parent compound of the phenethylamine family.'],
    learn:'A classic serotonergic psychedelic from peyote and related cacti, isolated by Arthur Heffter in 1897 and synthesized by Ernst Späth in 1919. Chemically it is 3,4,5-trimethoxyphenethylamine, the parent of the phenethylamine psychedelics (the 2C compounds, DOI), whereas psilocybin and DMT are tryptamines and LSD is an ergoline. It is far less potent by weight than the others, but like them its effects depend on 5-HT2A agonism, and its skeleton is one of the two templates from which many newer psychedelics were synthesized.' },

  { id:'dmt', answer:'DMT', aliases:['dimethyltryptamine','N,N-dimethyltryptamine'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Richard Manske first synthesized it in 1931, and Stephen Szára showed in 1956 that it is psychoactive in people; it also occurs in many plants and in trace amounts in mammals.',
      'Monoamine oxidase destroys it within minutes, so its effects come and go faster than those of any other member of the classic group.',
      'In the lecture it was one of the four classical members of the group and the chemical template on which the tryptamine family of newer compounds is built.',
      'Mescaline is the cactus-derived phenethylamine template and acts for hours; this is the tryptamine template, and its effects can be over in minutes.',
      'The classic serotonergic psychedelic known by a three-letter abbreviation, the simplest tryptamine of the group and the shortest-acting.'],
    learn:'N,N-dimethyltryptamine, first synthesized by Manske in 1931 and shown to be psychoactive by Szára in 1956. It occurs in many plants and in trace amounts in mammalian tissue, is a 5-HT2A agonist, and is degraded so quickly by monoamine oxidase that its effects are very brief. It is the parent structure of the tryptamine psychedelics, as mescaline is of the phenethylamines. It was one of the three compounds for which Ly et al. (2018) counted increased dendritic spines in cultured cortical neurons, an early piece of the plasticity story.' },

  { id:'ketamine', answer:'Ketamine', aliases:[], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Calvin Stevens synthesized it at Parke-Davis in 1962 as a shorter-acting substitute for phencyclidine, and it became a licensed anesthetic in 1970.',
      'It blocks the NMDA glutamate receptor channel instead of activating a serotonin receptor, and its S-enantiomer is approved as a nasal spray for treatment-resistant depression.',
      'In the lecture, a single low dose reactivated the eye-closure window in adult mice and helped mice with a weak eye recover sharper vision, by weakening inhibition from parvalbumin cells (Grieco et al., 2020).',
      'MDMA floods the brain with serotonin and raises oxytocin; this one blocks a glutamate channel, is used as an anesthetic, and already has an approved form for depression.',
      'The dissociative anesthetic, nonserotonergic, whose single low dose reopened the visual window in adult mice.'],
    learn:'A dissociative anesthetic (synthesized 1962, licensed 1970) that blocks the NMDA receptor channel, and the clearest example of a nonserotonergic drug with psychedelic-like effects. A single subanesthetic dose reactivated ocular dominance plasticity in adult mice and helped amblyopic mice recover acuity, by reducing neuregulin-1 in parvalbumin interneurons and so disinhibiting cortex (Grieco et al., 2020); repeated anesthetic doses let microglia strip perineuronal nets (Venturino et al., 2021). Its S-enantiomer, esketamine, has been approved for treatment-resistant depression since 2019.' },

  { id:'mdma', answer:'MDMA', aliases:['methylenedioxymethamphetamine','3,4-methylenedioxymethamphetamine'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Merck chemists made it in 1912 as a step in another synthesis and said nothing about its effects; Alexander Shulgin\'s reports in the late 1970s brought it to the attention of psychotherapists.',
      'It works mainly by reversing the serotonin transporter so that serotonin pours out of neurons, and it raises oxytocin, which is why it is called an entactogen rather than a hallucinogen.',
      'In the lecture, its therapy for PTSD was the one an FDA advisory committee voted against in 2024, with a resubmission reported in 2026.',
      'Ketamine blocks a glutamate channel; this one empties serotonin out of neurons and, in mice, reopened a social reward learning window in a way that depended on oxytocin (Nardou et al., 2019).',
      'The entactogen known by a four-letter abbreviation, studied as a treatment for PTSD, which acts by releasing serotonin rather than by activating 5-HT2A.'],
    learn:'3,4-methylenedioxymethamphetamine, first made at Merck in 1912 and brought into psychotherapy in the late 1970s. It reverses monoamine transporters, releasing serotonin (and dopamine and norepinephrine) and raising oxytocin, so it is classed as an entactogen and as a nonserotonergic psychedelic. In mice it reopened the social reward learning critical period in an oxytocin-dependent way (Nardou et al., 2019), the result Nardou et al. (2023) extended to other psychedelics. An FDA advisory committee voted against MDMA-assisted therapy for PTSD in 2024, and a resubmission was reported in 2026.' },

  { id:'ibogaine', answer:'Ibogaine', aliases:['iboga'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'French chemists isolated it in 1901 from the root bark of a West African shrub that is used in Bwiti initiation ceremonies in Gabon.',
      'It acts at many targets at once (NMDA, sigma, opioid and serotonin sites), and it can lengthen the heart\'s QT interval, so its safety is a serious concern.',
      'In the lecture, one dose made adult mice sensitive to four days of eye closure again and left perineuronal-net and parvalbumin staining reduced, in a 2025 preprint that is not peer reviewed.',
      'Ketamine reopened the same visual window by weakening fast-spiking inhibition; this plant alkaloid did so in a preprint, and its trip-free analog tabernanthalog promoted plasticity in rodents.',
      'The alkaloid from the root bark of a West African shrub, with known cardiac risks, which also reopened the visual window in adult mice.'],
    learn:'An alkaloid from the root bark of the West African shrub Tabernanthe iboga, isolated in 1901 and used in Bwiti ceremonies; it acts at NMDA, sigma, opioid and serotonin targets and carries real cardiac risk. It is a nonserotonergic psychedelic that still reopened plasticity windows: one dose made adult mice sensitive to brief eye closure again and reduced perineuronal-net and parvalbumin staining (a 2025 preprint, not yet peer reviewed). Its non-hallucinogenic analog tabernanthalog promoted plasticity and reduced alcohol and heroin seeking in rodents (Cameron et al., 2021).' },

  { id:'spinogenesis', answer:'Spinogenesis', aliases:['spine formation','spine growth','new spine formation','dendritic spine formation'], cat:'neuron', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Ly and colleagues (2018) counted it in cultured cortical neurons given LSD, DMT or DOI, the paper that launched the idea of plasticity-promoting psychedelic drugs.',
      'It is measured by counting the small protrusions along a stretch of dendrite in fixed tissue, or by revisiting the same stretch over days with two-photon imaging; most new ones retract within days.',
      'In the lecture it was one of two cellular measures of plasticity raised by LSD and psilocybin in animals, shown beside growth of the dendritic arbor (Moliner et al., 2023).',
      'Growth of the dendritic arbor adds branch length; this adds the small knobs on those branches, each of which receives a single excitatory synapse.',
      'The appearance of new dendritic spines, a cellular measure of plasticity used in animal studies of these drugs.'],
    learn:'The formation of new dendritic spines, each the postsynaptic site of (usually) one excitatory synapse, counted in fixed tissue or followed over days with two-photon imaging. It is one of the standard cellular measures of plasticity, alongside growth of the dendritic arbor, synapse number and long-term potentiation. Psychedelics increased it in rodent cortex (Ly et al., 2018, for LSD, DMT and DOI; Moliner et al., 2023, for LSD and psilocybin), and knocking out 5-HT2A in pyramidal-tract neurons abolished psilocybin\'s effect on it (Shao et al., 2025).' },

  { id:'dendritic_arbor', answer:'Dendritic arbor', aliases:['dendritic arborization','dendritic tree','dendritic branching','arborization','dendritic complexity'], cat:'neuron', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'Wilfrid Rall\'s cable models in the 1960s showed that its shape decides how much of a distant synapse\'s signal still reaches the cell body.',
      'Its extent is quantified by total branch length, by counting branch points, or by Sholl analysis, which counts crossings of circles drawn at set distances from the cell body.',
      'In the lecture it was the second cellular measure of plasticity on the slide, beside the growth of new spines, and both increased after LSD and psilocybin in animals (Moliner et al., 2023).',
      'Spinogenesis adds the small knobs where single synapses sit; this is the branching structure those knobs sit on, measured by its length and complexity.',
      'The branching tree of input processes belonging to one neuron, whose expansion counts as a cellular measure of plasticity.'],
    learn:'The branching tree of a neuron\'s dendrites, quantified by total length, number of branch points or Sholl analysis. Its extent sets how many inputs a cell can collect and how strongly distant inputs are filtered on the way to the soma (Rall\'s cable theory). Expansion of the arbor is a standard cellular measure of plasticity and increased, along with new dendritic spines, after LSD and psilocybin in rodents (Moliner et al., 2023). Unlike spinogenesis, which counts individual synaptic sites, this measures the structure that carries them.' },

  { id:'trkb', answer:'TrkB', aliases:['TrkB receptor','tropomyosin receptor kinase B','BDNF receptor','NTRK2'], cat:'neuron', unit:'L13', source:'Lecture 13 (how does the plasticity signal start?)', lab:'Action_Potential_Explorer.html',
    clues:[
      'Its ligand was purified from pig brain by Barde and Thoenen in 1982, and the receptor itself was identified about a decade later as a member of a tyrosine kinase family.',
      'Two copies pair up when the growth factor binds and phosphorylate each other, switching on cascades that drive spine growth; common antidepressants bind it too, but weakly (Casarotto et al., 2021).',
      'In the lecture, LSD and psilocin were reported to bind it about 1,000 times more tightly than other antidepressants do, and in those mice the plasticity did not need 5-HT2A (Moliner et al., 2023), a debated result.',
      'The 5-HT2A receptor is the serotonin site that starts the subjective effects; this is the growth-factor receptor that some evidence says these drugs bind directly to start the plasticity.',
      'The receptor that BDNF acts on, a tyrosine kinase whose activation promotes spine growth, and which LSD may bind directly.'],
    learn:'The receptor tyrosine kinase for BDNF; its activation drives spine growth, synaptic strengthening and the structural plasticity associated with antidepressant action. Moliner et al. (2023) reported that LSD and psilocin bind it about 1,000 times more tightly than typical antidepressants, and that in their mice the plasticity and antidepressant-like effects did not require 5-HT2A. That is debated and conflicts with Shao et al. (2025), who found that knocking out 5-HT2A in medial frontal cortex abolished psilocybin\'s lasting behavioral benefit.' },

  { id:'sv2a', answer:'SV2A', aliases:['synaptic vesicle protein 2A','synaptic vesicle glycoprotein 2A','UCB-J PET'], cat:'neuron', unit:'L13', source:'Lecture 13 (can we see new synapses in people?)', lab:'Action_Potential_Explorer.html',
    clues:[
      'It is the binding site of the antiseizure drug levetiracetam, which is how the protein became widely known (Lynch et al., 2004).',
      'It sits in the membrane of nearly every synaptic vesicle whatever the transmitter, so a radiotracer that binds it labels synapses across the whole brain rather than one transmitter system.',
      'In the lecture it rose about 9% in the hippocampus of pigs a week after a dose of psilocybin, but the first human study found no significant increase and was stopped early for futility (Johansen et al., 2026).',
      'Spinogenesis is counted in brain tissue under a microscope; this protein can be imaged with PET in a living person as a stand-in for the number of synapses.',
      'The synaptic vesicle protein used as a marker of synapse density, measured in tissue or with PET in living people.'],
    learn:'A protein found in nearly all synaptic vesicles, best known as the target of levetiracetam, now used as a proxy for synapse density: a PET tracer such as [11C]UCB-J estimates it in a living brain. In pigs, one dose of psilocybin raised it in the hippocampus by about 9% a week later (Raval et al., 2021). The first human study found no significant increase a week after a dose and was halted for futility, with an exploratory hint that people dosed in a therapy-like room showed larger increases (Johansen et al., 2026). New synapses in people have not been shown yet.' },

  { id:'head_twitch', answer:'Head-twitch response', aliases:['head twitch','HTR','head-twitch assay'], cat:'methods', unit:'L13', source:'Lecture 13 (the serotonin 2A receptor)',
    clues:[
      'Corne and Pickering (1967) proposed this quick mouse movement as a behavioral test that picked out the drugs that cause hallucinations in people.',
      'It depends on 5-HT2A receptors on cortical pyramidal cells and is absent in mice that lack them, so it serves as a fast readout that the receptor has been activated.',
      'In the lecture, across 36 compounds how potently a drug produces it in mice correlated with human hallucinogenic potency at r = 0.94 (Halberstadt et al., 2020), so labs use it as a stand-in for the trip.',
      'A mystical experience is the human self-report measure of the trip; this is the rodent behavioral proxy for it, in an animal that cannot report anything.',
      'The quick, repeated sideways flick that mice show after a classic drug of this class, used in the lab as a proxy for the trip.'],
    learn:'A brief, rapid rotational movement of a mouse\'s or rat\'s head after a 5-HT2A agonist, counted by observers or with a magnetometer. Proposed by Corne and Pickering (1967), it is the standard rodent proxy for psychedelic action: potency at producing it correlated with human hallucinogenic potency at r = 0.94 across 36 compounds (Halberstadt et al., 2020), and it is absent in 5-HT2A knockout mice. It is central to the debate over whether the trip is necessary, but it stays a proxy, because a mouse cannot report an experience.' },

  { id:'psychoplastogen', answer:'Psychoplastogen', aliases:['non-hallucinogenic psychoplastogen','trip-free analog','non-hallucinogenic analog'], cat:'drugs', unit:'L13', source:'Lecture 13 (is the trip necessary?)',
    clues:[
      'David Olson introduced the word in 2018 for compounds that produce rapid and lasting growth of cortical connections after a single administration.',
      'The design goal is to keep the structural changes while removing the altered state, usually by redesigning a known molecule so that it no longer produces the rodent behavioral proxy for a trip.',
      'In the lecture, tabernanthalog, an ibogaine analog that causes no twitch in mice, still promoted plasticity and reduced alcohol and heroin seeking in rodents (Cameron et al., 2021).',
      'A psychedelic is named for the experience it produces; this name picks a compound out by the plasticity it produces, even when it produces no experience at all.',
      'A compound that rapidly promotes structural plasticity in cortex, whether or not it causes hallucinations.'],
    learn:'A term introduced by David Olson (2018) for compounds that produce rapid, lasting growth of cortical connections after a single administration. Classic psychedelics qualify, but the interest is in versions that keep the plasticity without the subjective effects: tabernanthalog, an ibogaine analog that produces no head twitch in mice, promoted plasticity and reduced alcohol and heroin seeking in rodents (Cameron et al., 2021), and a non-hallucinogenic candidate has entered human trials. These are the main evidence on the \'no\' side of the debate over whether the trip is necessary.' },

  { id:'openness', answer:'Openness', aliases:['openness to experience','trait openness'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'It is one of the Big Five traits of the five-factor model, measured with the NEO Personality Inventory, and in adults it normally changes very little over years.',
      'It covers imagination, aesthetic sensitivity, attention to inner feelings, preference for variety and intellectual curiosity; of the five traits it is the one most related to absorption.',
      'In the lecture, psilocybin raised it, with the rise still present up to a year later, and the size of the change tracked the intensity of the drug experience (MacLean et al., 2011).',
      'Neuroticism and the other Big Five traits showed no lasting change in that study; this is the one trait that did.',
      'The Big Five personality trait, covering imagination and receptivity to new experience, reported to rise after a psilocybin session.'],
    learn:'One of the Big Five personality traits (imagination, aesthetics, feelings, actions, ideas, values), normally very stable in adulthood. In MacLean et al. (2011), volunteers who had a complete mystical experience on psilocybin showed higher scores that persisted more than a year afterward, while the other four traits showed no lasting change. It is the trait with the most consistent reports of a lasting rise after psychedelic use, though lower neuroticism and higher extraversion have also been reported; in that study the change tracked how intense the experience was. The samples are small and the blind is hard to keep in such sessions, so the size of the effect is uncertain.' },

  { id:'transdiagnostic_efficacy', answer:'Transdiagnostic efficacy', aliases:['transdiagnostic effect','transdiagnostic benefit','transdiagnostic action'], cat:'drugs', unit:'L13', source:'Lecture 13 study guide',
    clues:[
      'The reasoning fits the view behind the NIMH Research Domain Criteria project (2010): if diagnostic categories do not carve nature at its joints, a treatment need not respect them either.',
      'It is the argument for looking for one general mechanism, such as a window of heightened plasticity, instead of a separate disease-specific fix for each condition.',
      'In the lecture it was the question raised by two figures, psilocybin lowering depression severity (Carhart-Harris et al., 2018) and raising smoking cessation (Johnson et al., 2016).',
      'A mystical experience is the subjective feature that predicts which patients improve; this is the observation that improvement turns up across unrelated diagnoses in the first place.',
      'The phrase for these drugs appearing to help across many different psychiatric conditions, which raises the question of what single brain change could explain it.'],
    learn:'The observation that psychedelics are being tested, with early positive results, across conditions usually treated separately: treatment-resistant depression, substance use disorder, alcohol use disorder, anxiety, PTSD, demoralization and chronic pain. It motivates the search for one general mechanism, such as reopened plasticity or weakened priors, rather than a disease-specific action. The evidence is early and the trials are hard to blind, and the largest depression trials show the smallest differences from control, so the breadth of benefit is best treated as a hypothesis.' },

  { id:'mystical_experience', answer:'Mystical experience', aliases:['mystical-type experience','mystical state','complete mystical experience'], cat:'drugs', unit:'L13', source:'Lecture 13 (is the trip necessary?)',
    clues:[
      'Walter Pahnke\'s Good Friday study in 1962 was the first attempt to produce and measure one in a controlled trial; trials today score it with a 30-item questionnaire validated at Johns Hopkins.',
      'The features that get rated are unity, sacredness, a sense of encountering ultimate reality, deeply felt positive mood, transcendence of time and space, and ineffability.',
      'In the lecture it was the first piece of evidence on the \'yes\' side of the debate about whether the trip is necessary: it predicts better outcomes in many trials, but only correlationally.',
      'The mouse twitch is the rodent stand-in for the trip; this is the human self-report measure of it, and its scores predict who improves.',
      'The profound subjective state, rated with a questionnaire in trials, whose intensity predicts better clinical outcomes.'],
    learn:'A profound subjective state marked by unity, sacredness, noetic quality, positive mood, transcendence of time and space and ineffability, scored in trials with the 30-item Mystical Experience Questionnaire (Barrett et al., 2015) and traceable to Pahnke\'s 1962 Good Friday study. Its intensity predicts better outcomes in many psychedelic trials and predicted lasting increases in openness (MacLean et al., 2011), the main argument that the subjective effects are needed. The relationship is correlational: the drug produces both, so it cannot show that the state causes the benefit.' },

  { id:'set_and_setting', answer:'Set and setting', aliases:['mindset and surroundings'], cat:'drugs', unit:'L13', source:'Lecture 13 (what factors determine the contents of a psychedelic experience?)',
    clues:[
      'Leary, Litwin and Metzner\'s 1963 report on psilocybin given in a supportive environment is the usual source for this pair, and modern trials standardize them with a quiet room, music and prepared guides.',
      'It is why the same compound in the same person can produce very different states, and why protocols fix the room, the music, the people present and the preparation beforehand.',
      'In the lecture, the first of the two was defined as mindset, mental state, stress, anxiety, preconceptions, intentions, mood and arousal, and the second as the physical and social environment.',
      'Receptor occupancy is the pharmacological factor that scales how intense a drug\'s effects are; this pair names the psychological and environmental factors that shape their content.',
      'The pair of factors, one inside the person and one in the surroundings, held to determine what a drug experience is like.'],
    learn:'The standard shorthand for the two non-pharmacological determinants of a drug experience: the person\'s mindset, mood, expectations and intentions, and the physical and social environment. Popularized by Leary and colleagues in the early 1960s, it is built into modern trial protocols (preparation sessions, a comfortable room, music, a guide present). One exploratory finding fits it: people dosed in a therapy-like room rather than in the scanner had stronger experiences and larger SV2A increases (Johansen et al., 2026). Receptor occupancy scales intensity; these shape content.' },

  { id:'prior', answer:'Prior', aliases:['top-down prior','perceptual prior','prior expectation','Bayesian prior'], cat:'vision', unit:'L13', source:'Lecture 13 (the acute and long-term effects of psychedelics might be due to their dysregulation of priors)',
    clues:[
      'The word comes from Bayes\' theorem, where it names the belief held before the new evidence arrives; Helmholtz\'s \'unconscious inference\' was the same idea applied to perception.',
      'In predictive processing accounts these travel in the feedback direction, from higher areas to lower ones, while sensory evidence travels forward, and their strength sets how much the evidence can change what is seen.',
      'In the lecture, the single action of psychedelics general enough to explain effects across all those domains was proposed to be a dysregulation and weakening of these top-down signals.',
      'Sensory input is the bottom-up signal arriving from the eyes; these are the top-down signals that pick which interpretation of that input you end up seeing.',
      'A top-down expectation the brain uses to resolve noisy or ambiguous input into a single interpretation.'],
    learn:'In predictive processing, an expectation the brain brings to sensory input, carried by top-down (feedback) signals, that disambiguates noisy or uncertain evidence into one percept. The lecture\'s framing is that psychedelics weaken and dysregulate them, which could explain both the acute distortions and effects across many diagnoses (compare Carhart-Harris and Friston\'s REBUS account). Binocular rivalry is used to measure their strength: weak ones should produce more mixed percepts, strong ones more stable single-eye percepts.' },

  { id:'mixed_percept', answer:'Mixed percept', aliases:['mixed percept predominance','piecemeal percept','mixed perception'], cat:'vision', unit:'L13', source:'Lecture 13 (priors stabilize monocular percepts in binocular rivalry)',
    clues:[
      'Stereoscope studies going back to the 1800s noted that the two eyes\' images often break into patches instead of taking clean turns, and these states are commonest with large or low-contrast displays.',
      'They are read as a failure of suppression: neither eye\'s signal wins the competition, so what reaches awareness is a patchwork or a blend of the two images.',
      'In the lecture, weak priors were expected to produce more of them, and each participant\'s baseline rate was related to how they scored the awe and emotion surveys a day after psilocybin.',
      'Binocular rivalry is the alternation itself, the whole phenomenon; this is one of the states a viewer reports during it, the one in which neither eye\'s image is seen on its own.',
      'The state during rivalry in which neither eye\'s image is seen alone, reported instead as a patchwork or blend of the two.'],
    learn:'In binocular rivalry, the state in which neither eye\'s image is fully suppressed, so the viewer reports a patchwork or blend rather than one image alone. Its predominance (the share of time spent in it) is used as an index of how strongly top-down priors resolve the competition: weak priors should mean more of these states. In the lecture\'s own study, participants in a trial of psilocybin therapy for chronic low back pain were tested at baseline and 1 day, 1 week and 1 month after dosing, and each person\'s baseline rate was compared with their awe and emotion ratings the day after.' },

  { id:'erowid', answer:'Erowid', aliases:['Erowid Center','Erowid.org','Erowid archive'], cat:'methods', unit:'L13', source:'Lecture 13 (erowid center)',
    clues:[
      'Its two founders publish under the pseudonyms Earth and Fire, and both are coauthors on the instructor\'s 2024 paper that mined the collection (Noah et al., 2024).',
      'Its reports are unstructured free text labeled only by the substance taken, so quantifying anything in them means first finding the relevant sentences, a job the instructor\'s pipeline gave to large language models.',
      'In the lecture, this nonprofit\'s public collection has gathered user-submitted reports since 1995 and now holds about 50,000 of them, the data behind the \'Major 12\' and \'Minor 70\' visual effect categories.',
      'A clinical trial collects ratings on scales chosen in advance; this organization\'s text is naturalistic and written by volunteers afterward, with no control over dose, purity or context.',
      'The nonprofit whose public archive of about 50,000 user-submitted reports of drug experiences has been used to quantify psychedelic visual effects.'],
    learn:'A nonprofit that has maintained a public archive of user-submitted reports of experiences with psychoactive substances since 1995, now about 50,000 of them. Noah, Shen, Erowid, Erowid and Silver (2024) used large language models to pull out sentences describing visual effects and clustered them into a taxonomy: the \'Major 12\' (colors, fractals, patterns, tracers, distorted faces) and the \'Minor 70\' (tunnels, entities, melting, mandalas), many of them rarely studied. Unlike a clinical trial, the reports are naturalistic and self-selected, with no control over dose, purity or context.' },

  { id:'functional_unblinding', answer:'Functional unblinding', aliases:['unblinding','broken blind','loss of blinding'], cat:'methods', unit:'L13', source:'Lecture 13 (do psychedelics treat depression?)',
    clues:[
      'Rabkin and colleagues (1986) asked patients and doctors in an antidepressant trial to guess who was on drug and found they guessed far better than chance, which is why trials now check the blind.',
      'It biases a trial from both ends: participants who know what they got may report more improvement, and raters who can guess may score them more favorably.',
      'In the lecture, all 13 participants who received psilocybin and were asked guessed correctly (Rucker et al., 2026), and the FDA\'s July 2026 guidance warns that it can bias patients, therapists and raters.',
      'A sham condition is the design meant to keep everyone guessing; this is what has happened when the drug\'s own obvious effects tell them anyway.',
      'What happens when a treatment\'s unmistakable effects reveal who is in which group, so the trial is no longer really blind.'],
    learn:'The failure of blinding that happens when a treatment\'s own effects make group assignment obvious, a particular problem for psychedelic trials: in Rucker et al. (2026) all 13 participants asked while on psilocybin guessed correctly. It can inflate apparent benefit through expectancy in participants and biased scoring by raters, and the FDA\'s July 2026 guidance warns about it explicitly. Countermeasures such as active controls (niacin, or a very small dose of the drug itself) and independent raters help but do not work fully.' },

  /* ---------------------------- LECTURE 14 ---------------------------- */
  { id:'polysomnography', answer:'Polysomnography', aliases:['PSG','polysomnogram','sleep study','overnight sleep study'], cat:'methods', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Holland, Dement and Raynal proposed its name in 1974; Rechtschaffen and Kales\'s 1968 manual had already standardized how its records are scored.',
      'Clinical versions add airflow, breathing effort, blood oxygen, heart rhythm and leg movements, which is how sleep apnea is diagnosed.',
      'In the lecture, it records at least three signals at once: summed postsynaptic potentials from the cortex, the electrical dipole of the eyes, and chin muscle activity.',
      'EEG records only the brain\'s electrical activity; this adds recordings of the eyes and muscles so that the stages of sleep can be scored.',
      'The overnight recording of EEG, EOG and EMG (plus breathing and heart signals) used to score the stages of sleep.'],
    learn:'An overnight recording of several body signals at once, used to score sleep in 30-s epochs as Wake, N1, N2, N3 or REM. Its core is EEG from the scalp (summed postsynaptic potentials of cortical pyramidal neurons), EOG from beside the eyes (the eyes\' corneo-retinal dipole) and EMG from the chin (muscle activity); clinical studies add breathing, oxygen, heart rate and leg movements. EEG alone cannot reliably tell REM from waking, so the eye and muscle channels are essential.' },

  { id:'eog', answer:'EOG', aliases:['electrooculography','electrooculogram','electro-oculography','electro-oculogram'], cat:'methods', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Elwin Marg named it in 1951, and Geoffrey Arden\'s light-to-dark ratio (1962) made it a clinical test of the retinal pigment epithelium, classically abnormal in Best disease.',
      'The cornea is electrically positive relative to the back of the eye, so each eyeball is a dipole, and rotating it shifts the voltage at skin electrodes nearby.',
      'In the lecture, when both eyes moved to one side during REM, electrodes beside the left and right eyes swung in opposite directions at the same moment.',
      'EMG records muscle activity; this records eye movements, which continue in REM because the eye muscles escape the paralysis.',
      'The polysomnography channel that records eye movements with electrodes placed beside the eyes.'],
    learn:'Electrooculography records eye movements with electrodes beside the eyes. Because the cornea is positive relative to the retina, each eye is an electrical dipole, and when both eyes turn to one side the left and right channels swing in opposite directions. In polysomnography it detects the rapid eye movements of REM sleep and the slow rolling eye movements of drowsiness. Contrast with EMG, which records muscle tone, and EEG, which records cortical activity.' },

  { id:'emg', answer:'EMG', aliases:['electromyography','electromyogram','chin EMG','submental EMG'], cat:'methods', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'AASM rules filter it at 10 to 100 Hz, a much higher band than brain recordings use, because its signal consists of brief, high-frequency spikes.',
      'In its needle form, an electrode inserted into a muscle records single motor units, which neurologists use to diagnose diseases such as ALS.',
      'In the lecture, its chin channel reached its lowest level of the night during REM, which together with eye movements tells REM apart from waking.',
      'EOG records the electrical dipole of the eyes; this records the electrical activity of muscles, usually under the chin.',
      'The polysomnography channel that records muscle activity, usually from the chin.'],
    learn:'Electromyography records the electrical activity of muscle fibers. In polysomnography a chin (submental) channel tracks muscle tone, which falls in NREM sleep and reaches its lowest level of the night in REM sleep, when the body is paralyzed. Together with the EOG it tells REM apart from waking, whose EEGs look alike, and muscle tone that persists during REM is the signature of REM sleep behavior disorder. Contrast with EEG (cortex) and EOG (eyes).' },

  { id:'aserinsky_kleitman', answer:'Aserinsky and Kleitman', aliases:['Eugene Aserinsky','Aserinsky','Nathaniel Kleitman','Kleitman','Aserinsky Kleitman','Kleitman and Aserinsky','Eugene Aserinsky and Nathaniel Kleitman'], cat:'history', unit:'L14', source:'Lecture 14 (how was REM sleep discovered?)',
    clues:[
      'The senior member of this pair spent about a month in Kentucky\'s Mammoth Cave in 1938, trying to live on a 28-hour day.',
      'Their two-page 1953 report in Science was titled "Regularly occurring periods of eye motility, and concomitant phenomena, during sleep."',
      'In the lecture, the junior member recorded his 8-year-old son in 1951, and waking adults during eye movements yielded dreams on 20 of 27 awakenings.',
      'Hubel and Wiesel discovered orientation-selective neurons in visual cortex; this University of Chicago pair discovered the stage of sleep with darting eyes.',
      'The graduate student and his advisor who discovered REM sleep in 1953.'],
    learn:'Eugene Aserinsky, a graduate student, and his advisor Nathaniel Kleitman at the University of Chicago discovered REM sleep. After Aserinsky recorded his 8-year-old son in December 1951, they reported regular periods of rapid eye movements during sleep, with detailed dreams on 20 of 27 awakenings from them but no recall on 19 of 23 awakenings from eye stillness (Aserinsky and Kleitman, 1953). Their finding overturned the idea that the brain simply switches off in sleep.' },

  { id:'rem_sleep', answer:'REM sleep', aliases:['REM','rapid eye movement sleep','rapid eye movement','paradoxical sleep','stage REM','REM stage','active sleep'], cat:'consciousness', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Ponto-geniculo-occipital (PGO) waves, spikes that travel from the pons to the visual thalamus and occipital cortex, begin just before it and accompany it.',
      'Michel Jouvet showed in 1962 that the brainstem alone can generate it: its periodic episodes persisted in cats whose forebrain had been cut away.',
      'In the lecture, waking people during it gave dream reports on 20 of 27 awakenings (Aserinsky and Kleitman, 1953), and the sample night had 22.5 min of it in the first 3 hours vs 55 min in the last 3.',
      'NREM sleep has slow, synchronized EEG and some muscle tone; this stage has a fast, low-voltage EEG with sawtooth waves.',
      'The stage with darting eye movements, an awake-looking EEG, paralyzed muscles and the most vivid dreams.'],
    learn:'Rapid eye movement sleep, discovered by Aserinsky and Kleitman (1953). Polysomnography shows a small, fast, mixed EEG with sawtooth waves, much like waking; rapid eye movements on the EOG; and the lowest chin EMG of the night, because the body is paralyzed. Jouvet called it paradoxical sleep for that combination. It fills 20 to 25% of a young adult\'s night, mostly in the last third, runs on acetylcholine while norepinephrine and serotonin fall nearly silent, and gives the most vivid dream reports, although NREM sleep has dreams too.' },

  { id:'rem_atonia', answer:'REM atonia', aliases:['REM paralysis','atonia','muscle atonia','REM sleep atonia'], cat:'consciousness', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Chase, Soja and Morales (1989) showed in cats that it comes from active inhibition of spinal motor neurons, mainly by glycine, since strychnine abolished the inhibitory potentials.',
      'Circuits in the dorsal pons and medulla inhibit motor neurons in the brainstem and spinal cord, while the eye muscles and the diaphragm are spared.',
      'In the lecture, it gives the lowest chin EMG of the night, and cats lost it after small lesions of the dorsal pons, then stalked and attacked while asleep (Jouvet and Delorme, 1965).',
      'REM sleep behavior disorder is what happens when it fails; this is the normal loss of muscle tone that keeps us from acting out our dreams.',
      'The body-wide loss of muscle tone during the stage of sleep with darting eyes and vivid dreams.'],
    learn:'The active paralysis of the skeletal muscles during REM sleep, produced by circuits in the dorsal pons and medulla that inhibit motor neurons, in part through glycine (Chase et al., 1989). The eyes and diaphragm are spared, which is why REM shows rapid eye movements and why lucid dreamers can signal with their eyes. When it fails, sleepers act out dreams (Jouvet\'s cats with pontine lesions; REM sleep behavior disorder); when it intrudes into waking, the result is cataplexy or sleep paralysis.' },

  { id:'nrem_sleep', answer:'NREM sleep', aliases:['NREM','non-REM sleep','non-REM','non-rapid eye movement sleep','nonREM sleep','quiet sleep','orthodox sleep'], cat:'consciousness', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Most of Loomis, Harvey and Hobart\'s 1937 EEG stages, lettered A to E, described it, 16 years before its counterpart state was discovered.',
      'As it deepens, cortical neurons fire in increasingly synchronized waves while norepinephrine, serotonin and acetylcholine neurons slow down.',
      'In the lecture, dreams with content came from 33% of awakenings from it versus 77% from REM (Siclari et al., 2017), so dreams are not limited to REM.',
      'REM sleep has an awake-looking EEG and paralyzed muscles; this covers N1 to N3, with slower EEG and some muscle tone.',
      'The umbrella term for stages N1, N2 and N3, which make up about three quarters of the night and produce dreams too.'],
    learn:'Non-rapid eye movement sleep comprises stages N1, N2 and N3, about three quarters of the night. As it deepens, the EEG becomes slower and larger because cortical neurons fire and fall silent in synchrony, while norepinephrine, serotonin and acetylcholine neurons slow down. It is not dreamless: Dement and Kleitman (1957) found dreams on only 7% of NREM awakenings using a strict definition, but Siclari et al. (2017) found dreams with content on 33% (vs 77% in REM). So dreams do not happen only in REM sleep.' },

  { id:'n1_sleep', answer:'N1 sleep', aliases:['N1','stage N1','stage 1','stage 1 sleep','stage one','NREM stage 1','NREM 1'], cat:'consciousness', unit:'L14', source:'Lecture 14 (what does each stage of sleep look like?)',
    clues:[
      'Hypnic jerks, sudden twitches often felt as falling, typically strike during it.',
      'Slow rolling eye movements appear, and 4 to 7 Hz activity replaces the 8 to 13 Hz waking rhythm in more than half of the epoch.',
      'In the lecture, it is marked by sharp vertex waves at the top of the head, and people woken from it often deny they were asleep.',
      'N2 adds spindles and K-complexes; this lighter, transitional stage has theta and vertex waves instead.',
      'The lightest NREM stage, at the transition from waking, when hypnagogic images appear.'],
    learn:'The lightest stage of NREM sleep, at the transition from waking: the alpha rhythm fades, 4 to 7 Hz theta takes over, and slow rolling eye movements and sharp vertex waves appear. It is only 2 to 5% of a young adult\'s night, people woken from it often deny they were asleep, and hypnagogic images arise around sleep onset, such as the falling blocks reported by Tetris players (Stickgold et al., 2000). Unlike N2, it has no spindles or K-complexes.' },

  { id:'n2_sleep', answer:'N2 sleep', aliases:['N2','stage N2','stage 2','stage 2 sleep','stage two','NREM stage 2','NREM 2'], cat:'consciousness', unit:'L14', source:'Lecture 14 (what does each stage of sleep look like?)',
    clues:[
      'Overnight gains in a finger-tapping sequence correlated with the amount of it, especially late in the night (Walker et al., 2002).',
      'Its share of the night grows with age as the deepest stage shrinks, and benzodiazepine hypnotics lengthen it at the expense of deeper stages.',
      'In the lecture, it was 47% of the sample night\'s sleep, about half of the night, and Epoch B of the scoring game belonged to it.',
      'N3 is defined by big 0.5 to 2 Hz slow waves; this lighter stage is defined by spindles and K-complexes.',
      'The NREM stage marked by sleep spindles and K-complexes, which takes up about half the night.'],
    learn:'The intermediate NREM stage and the largest share of the night (about half; 47% in the lecture\'s sample night). Its signatures are sleep spindles (0.5 to 2 s bursts at 11 to 16 Hz from the thalamus and cortex) and K-complexes (single large negative-then-positive waves, often triggered by a sound). It matters for memory: overnight gains in a motor sequence tracked the amount of N2 late in the night (Walker et al., 2002). Unlike N3, it lacks large slow waves in 20% or more of the epoch.' },

  { id:'n3_sleep', answer:'N3 sleep', aliases:['N3','stage N3','stage 3','stage 3 sleep','stage three','stage 4','stage four','NREM stage 3','NREM 3','slow-wave sleep','SWS','deep sleep','delta sleep'], cat:'consciousness', unit:'L14', source:'Lecture 14 (what does each stage of sleep look like?)',
    clues:[
      'In 2007 the AASM scoring manual merged two of Rechtschaffen and Kales\'s four NREM stages into it.',
      'Cortical neurons alternate about once a second between up-states of firing and down-states of silence, producing waves larger than 75 microvolts.',
      'In the lecture\'s sample night, it took 57 min in the first 3 hours but only 34 min in the last 3, and it is when you are hardest to wake.',
      'N2 is marked by spindles and K-complexes; this deeper stage needs big 0.5 to 2 Hz waves in at least 20% of the epoch.',
      'The most profound NREM stage, dominated by large waves under 2 Hz and concentrated early in the night.'],
    learn:'The deepest NREM stage, also called slow-wave or deep sleep (the old stages 3 and 4, merged in 2007). Large 0.5 to 2 Hz waves over 75 microvolts fill at least 20% of an epoch, as cortical neurons alternate between up-states of firing and down-states of silence. It is concentrated early in the night (57 vs 34 min in the two halves of the lecture\'s sample night), people are hardest to wake from it, and its slow-wave activity tracks Process S. Contrast with REM, which is concentrated late.' },

  { id:'alpha_rhythm', answer:'Alpha rhythm', aliases:['alpha waves','alpha oscillations','alpha band','alpha activity','alpha','Berger rhythm'], cat:'consciousness', unit:'L14', source:'Lecture 14 (what does each stage of sleep look like?)',
    clues:[
      'Before a cued target appears, its power rises over the occipital hemisphere opposite the location to be ignored, as if gating that location out (Worden et al., 2000).',
      'Its peak frequency, about 10 Hz in young adults, slows with age, and it is strongest over occipital and parietal scalp.',
      'In the lecture, it identified Epoch C of the scoring game as waking, and it fades as N1 begins.',
      'Beta oscillations (13 to 30 Hz) go with alert, active states; this slower rhythm is the cortex idling while you relax.',
      'The 8 to 13 Hz EEG oscillation of relaxed wakefulness with the eyes closed, which fades as you fall asleep.'],
    learn:'An 8 to 13 Hz EEG oscillation, strongest over the back of the head during relaxed wakefulness with the eyes closed and suppressed when the eyes open. Hans Berger described it in 1929, and Adrian and Matthews (1934) called it the Berger rhythm. In sleep scoring it marks Wake, and its replacement by slower 4 to 7 Hz theta marks the start of N1. Contrast with the faster beta oscillations of alert, active states.' },

  { id:'sleep_spindle', answer:'Sleep spindle', aliases:['spindle','spindle oscillation','spindle burst'], cat:'consciousness', unit:'L14', source:'Lecture 14 (what does each stage of sleep look like?)',
    clues:[
      'Steriade and colleagues showed in 1987 that the thalamic reticular nucleus can generate their rhythm even when cut off from the rest of the thalamus.',
      'Their density rises after learning and predicts overnight gains in memory, and they tend to ride on the up-state of slow oscillations.',
      'In the lecture, one near 26 s, along with K-complexes near 10 s, marked Epoch B of the scoring game as N2.',
      'A K-complex is a single big negative-then-positive wave; this is a brief burst of fast, waxing and waning waves, and both mark N2.',
      'A brief burst of 11 to 16 Hz waves generated by the thalamus, a hallmark of N2.'],
    learn:'A 0.5 to 2 s burst of 11 to 16 Hz waves (mostly 12 to 14 Hz) that waxes and wanes, generated by the thalamic reticular nucleus together with thalamocortical circuits (Steriade et al., 1987). With K-complexes, spindles are the signatures of N2. Spindle activity rises after learning and is coupled to slow oscillations and hippocampal ripples, which is thought to help transfer memories to cortex. Contrast with the K-complex, a single large wave, and with the much faster hippocampal ripple.' },

  { id:'two_process_model', answer:'Two-process model', aliases:['two-process model of sleep','two-process model of sleep regulation','two-process theory','Borbély model','Borbély\'s model','Borbély\'s two-process model'], cat:'consciousness', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'A University of Zurich sleep researcher proposed it in 1982 in the journal Human Neurobiology.',
      'It predicts the "second wind" of an all-nighter: after a low near dawn, people feel more alert by late morning even though they still have not slept.',
      'In the lecture\'s simulation (values from Daan et al., 1984), sleep began when pressure reached the upper threshold and ended at the lower one, from 10:58 p.m. to 7:01 a.m.',
      'Process S is only the homeostatic half; this is the whole account, in which that pressure interacts with a 24-hour clock.',
      'The classic account of sleep timing as the interaction of homeostatic sleep pressure (S) and a circadian rhythm (C).'],
    learn:'Borbély\'s (1982) model of sleep timing. Process S, homeostatic sleep pressure, rises during waking and falls during sleep, while Process C, the circadian rhythm generated by the suprachiasmatic nucleus, moves the thresholds for falling asleep and waking up over 24 hours. We fall asleep when S reaches the upper threshold and wake when it drops to the lower one (Daan, Beersma and Borbély, 1984). Contrast with the flip-flop switch, which explains how the brain changes state quickly rather than when.' },

  { id:'process_s', answer:'Process S', aliases:['sleep pressure','homeostatic sleep pressure','homeostatic process','homeostatic sleep drive','sleep homeostasis','sleep drive','S process'], cat:'consciousness', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Tononi and Cirelli\'s synaptic homeostasis hypothesis proposes that it reflects net strengthening of cortical synapses during waking, which slow waves later scale back.',
      'Its EEG marker is slow-wave activity, which is largest early in the night and after deprivation and shrinks across the night (Achermann et al., 1993).',
      'In the lecture\'s model, it rises with a time constant of 18.2 h while awake and falls with one of 4.2 h during sleep (Daan et al., 1984).',
      'Process C is the 24-hour clock that moves the thresholds; this is the homeostatic quantity that climbs the longer you stay awake.',
      'The component of Borbély\'s model that climbs during waking and falls during sleep, whatever the time of day.'],
    learn:'The homeostatic component of the two-process model: sleep pressure that builds the longer you are awake and dissipates during sleep, quickly at first (time constants of about 18 h rising and 4 h falling; Daan et al., 1984). Its EEG marker is slow-wave activity, largest early in the night and after sleep deprivation (Achermann et al., 1993), and one chemical carrier is adenosine, whose receptors caffeine blocks. Contrast with Process C, the circadian clock, which cycles whether or not you have slept.' },

  { id:'process_c', answer:'Process C', aliases:['circadian process','circadian rhythm','circadian clock','circadian drive','C process'], cat:'consciousness', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Peretz Lavie (1986) found that people find it hardest to fall asleep in the 2 to 3 hours before habitual bedtime, a "forbidden zone" produced by it.',
      'Its phase is marked by dim-light melatonin onset and the minimum of core body temperature, and bright morning light shifts it earlier.',
      'In the lecture, it lives in the suprachiasmatic nucleus, and in the simple model its fall-asleep threshold peaks around midday, though in people it opposes sleep most in the evening.',
      'Process S builds up the longer you are awake and drains during sleep; this cycles every 24 hours whether or not you sleep.',
      'The 24-hour clock component of Borbély\'s model, which sets the thresholds at which sleep pressure triggers falling asleep and waking.'],
    learn:'The circadian component of the two-process model: a roughly 24-hour rhythm generated by the suprachiasmatic nucleus that raises and lowers the thresholds at which sleep pressure (Process S) triggers sleep and waking. It keeps cycling whether or not you sleep, and in people it opposes sleep most strongly in the evening, a few hours before habitual bedtime (Lavie\'s forbidden zone, or the wake maintenance zone; Lavie, 1986; Strogatz et al., 1987). Melatonin onset and core body temperature mark its phase.' },

  { id:'adenosine', answer:'Adenosine', aliases:[], cat:'neuron', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Drury and Szent-Györgyi showed in 1929 that this nucleoside slows the heart; today it is injected to stop certain fast heart rhythms.',
      'It acts through A1 receptors, which hyperpolarize neurons, and A2A receptors, which are dense in the striatum and nucleus accumbens.',
      'In the lecture, it rose in cats\' basal forebrain over 6 hours of extended waking and fell during recovery sleep (Porkka-Heiskanen et al., 1997).',
      'Melatonin signals biological night under the clock\'s control; this builds up with time awake and signals sleep pressure.',
      'The molecule most closely associated with sleep pressure: a byproduct of energy use that builds up during waking and whose receptors caffeine blocks.'],
    learn:'A byproduct of energy use (ATP breakdown) that accumulates in the brain the longer you are awake and inhibits the arousal systems, which makes it the molecule most closely tied to sleep pressure (Process S). In cats, adenosine in the basal forebrain rose over 6 hours of extended waking and fell during recovery sleep (Porkka-Heiskanen et al., 1997). Caffeine works by blocking its A1 and A2A receptors. Contrast with melatonin, which signals circadian time rather than time awake.' },

  { id:'caffeine', answer:'Caffeine', aliases:['trimethylxanthine','1,3,7-trimethylxanthine'], cat:'drugs', unit:'L14', source:'Lecture 14 (how does caffeine keep you awake?)',
    clues:[
      'Friedlieb Ferdinand Runge first isolated it in 1819, reportedly at the suggestion of Goethe.',
      'A methylxanthine cleared mainly by the liver enzyme CYP1A2, so smoking (which induces the enzyme) speeds its clearance and oral contraceptives slow it.',
      'In the lecture, its half-life averages about 5 h but ranges from 1.5 to 9.5 h across people, and its waking effect runs through A2A receptors (in mice).',
      'Adenosine is the sleep-pressure signal itself; this drug blocks adenosine\'s receptors, so the pressure is still there when the drug wears off.',
      'The world\'s most widely used stimulant, which keeps you awake by blocking adenosine receptors.'],
    learn:'The world\'s most widely used stimulant, a methylxanthine that keeps you awake by blocking adenosine A1 and A2A receptors; its waking effect requires A2A receptors in mice (Huang et al., 2005). It blocks the sleep-pressure signal, not its buildup, so the pressure is still there when it wears off. Its half-life averages about 5 h but ranges from 1.5 to 9.5 h across people; smoking shortens it and oral contraceptives lengthen it. Contrast with adenosine, the signal it blocks.' },

  { id:'scn', answer:'Suprachiasmatic nucleus', aliases:['SCN','suprachiasmatic nuclei','suprachiasmatic','master clock','master circadian clock','circadian pacemaker'], cat:'anatomy', unit:'L14', source:'Lecture 14 (where is the 24-hour clock?)',
    clues:[
      'Moore and Eichler, and separately Stephan and Zucker, showed in 1972 that destroying it abolishes daily rhythms in rats.',
      'Hamsters made arrhythmic by lesions regained rhythms after a transplant of it, with the donor\'s period rather than their own, even a mutant\'s 20-hour period (Ralph et al., 1990).',
      'In the lecture, it runs about 24.2 h on its own (Czeisler et al., 1999) and is reset each day by light signaled from melanopsin cells in the retina.',
      'The VLPO, also just above the optic chiasm, is the sleep side of the flip-flop switch; this neighbor is the 24-hour clock that times melatonin and alertness.',
      'The tiny hypothalamic cell group just above the optic chiasm that serves as the brain\'s central 24-hour clock.'],
    learn:'A small paired cell group in the hypothalamus just above the optic chiasm that is the brain\'s master circadian clock and the seat of Process C. It keeps a rhythm of about 24.2 h on its own (Czeisler et al., 1999), its destruction abolishes daily rhythms (Moore and Eichler, 1972; Stephan and Zucker, 1972), and light resets it each day through melanopsin-containing retinal ganglion cells. It times melatonin release, body temperature and alertness. Contrast with the nearby VLPO, the sleep side of the flip-flop switch.' },

  { id:'melatonin', answer:'Melatonin', aliases:['N-acetyl-5-methoxytryptamine'], cat:'neuron', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Aaron Lerner\'s team isolated it in 1958 and named it partly for its power to lighten the skin of frogs.',
      'It is made from serotonin in two enzymatic steps, and its receptors are dense in the suprachiasmatic nucleus, so taking it in the evening can shift the clock earlier.',
      'In the lecture, the suprachiasmatic nucleus drives its evening rise, along with the daily rhythms of core body temperature and alertness.',
      'Adenosine builds up with time awake and signals sleep pressure; this rises in the evening under the clock\'s control and signals biological night.',
      'The hormone released by the pineal gland at night, most closely associated with regulation of the circadian rhythm.'],
    learn:'A hormone made from serotonin by the pineal gland and released in the evening and at night under the control of the suprachiasmatic nucleus; light suppresses it. It is the molecule most closely associated with regulation of the circadian rhythm, acting on MT1 and MT2 receptors to signal biological night. Lerner and colleagues isolated it in 1958. Contrast with adenosine, which builds up with time awake (Process S), whereas melatonin tracks the clock (Process C).' },

  { id:'vlpo', answer:'Ventrolateral preoptic nucleus', aliases:['VLPO','ventrolateral preoptic area','ventrolateral preoptic'], cat:'anatomy', unit:'L14', source:'Lecture 14 (what flips the brain from wake to sleep?)',
    clues:[
      'Rats with lesions of it lost 50 to 60% of their NREM sleep, and the insomnia lasted at least 3 weeks (Lu et al., 2000).',
      'Its neurons contain the peptide galanin and are inhibited by norepinephrine, acetylcholine and serotonin, though not by histamine (Gallopin et al., 2000).',
      'In the lecture, its neurons fire during sleep and release GABA onto the arousal nuclei (Sherin et al., 1996, 1998), and the arousal nuclei inhibit it in return.',
      'Orexin neurons excite the arousal side and hold the switch in the waking position; this cell group inhibits the arousal side and promotes sleep.',
      'The sleep-promoting cell group in the anterior hypothalamus that releases GABA onto the arousal nuclei, the sleep side of the flip-flop switch.'],
    learn:'A cluster of sleep-active neurons in the anterior hypothalamus, just above the optic chiasm, that release GABA and galanin onto the arousal nuclei (tuberomammillary nucleus, locus coeruleus, raphe), switching them off (Sherin et al., 1996, 1998). The arousal nuclei inhibit it in return, forming the flip-flop switch (Saper et al., 2001), and lesions of it cut NREM sleep by 50 to 60% in rats (Lu et al., 2000). Contrast with orexin neurons, which stabilize the waking side.' },

  { id:'orexin', answer:'Orexin', aliases:['hypocretin','orexin-A','orexin-B','hypocretin-1','hypocretin-2','orexin neurons','hypocretin neurons','orexin system'], cat:'neuron', unit:'L14', source:'Lecture 14 (what flips the brain from wake to sleep?)',
    clues:[
      'Two groups discovered it independently in 1998, so it has two names: one for its effect on appetite, the other for the hypothalamus and its similarity to the gut hormone secretin.',
      'A cerebrospinal fluid level of 110 pg/mL or less of one of its two forms is a diagnostic criterion for a sleep disorder.',
      'In the lecture, 85 to 95% of the neurons that make it are lost in people with narcolepsy and cataplexy (Thannickal et al., 2000).',
      'The VLPO releases GABA to switch off the arousal nuclei; this excites the arousal nuclei and holds the switch in the waking position.',
      'The neuropeptide from the lateral hypothalamus that stabilizes wakefulness and is lost in narcolepsy.'],
    learn:'Orexin (also called hypocretin) is a pair of neuropeptides made only by neurons in the lateral hypothalamus, discovered in 1998 by two groups that gave it two names. It excites the arousal nuclei and holds the sleep-wake flip-flop switch in the waking position. Loss of 85 to 95% of orexin neurons causes narcolepsy with cataplexy (Thannickal et al., 2000), and narcoleptic dogs carry a mutation in orexin receptor 2 (Lin et al., 1999). Blocking its receptors (suvorexant) now treats insomnia.' },

  { id:'flip_flop_switch', answer:'Flip-flop switch', aliases:['sleep-wake switch','sleep switch','wake-sleep switch','flip-flop model','flip-flop switch model','sleep-wake flip-flop'], cat:'consciousness', unit:'L14', source:'Lecture 14 (what flips the brain from wake to sleep?)',
    clues:[
      'Saper, Chou and Scammell proposed it in a 2001 review in Trends in Neurosciences, borrowing its name from electrical engineering.',
      'Mice lacking orexin have essentially normal amounts of sleep and waking but many more transitions between states, as expected if it is destabilized (Mochizuki et al., 2004).',
      'In the lecture, the VLPO and the arousal nuclei inhibit each other, and orexin neurons hold it in the waking position; without orexin, it changes state at the wrong times.',
      'The two-process model explains when we fall asleep; this explains how the brain changes state quickly and completely.',
      'The circuit model in which sleep-promoting and arousal-promoting neurons inhibit each other, so the brain rests in one state and changes quickly.'],
    learn:'Saper and colleagues\' (2001) model of how the brain moves between sleep and waking: sleep-promoting VLPO neurons and the monoaminergic arousal nuclei inhibit each other, so the circuit rests in one state or the other and changes quickly, spending little time in between. Orexin neurons excite the arousal side and stabilize it; without them, as in narcolepsy, the switch flips at the wrong times. Contrast with the two-process model, which explains when sleep happens rather than how the transition works.' },

  { id:'narcolepsy', answer:'Narcolepsy', aliases:['narcolepsy type 1','type 1 narcolepsy','narcolepsy with cataplexy','NT1','narcoleptic'], cat:'lesion', unit:'L14', source:'Lecture 14 (what if the switch is unstable?)',
    clues:[
      'Jean-Baptiste Gélineau named it in 1880, from Greek words for numbness and seizure.',
      'On the multiple sleep latency test, patients fall asleep in 8 minutes or less on average and enter REM within 15 minutes of falling asleep on at least two naps.',
      'In the lecture, its type 1 form affects about 1 in 2,000 to 4,000 people, and laughter can make their muscles go limp while they stay awake and aware.',
      'REM sleep behavior disorder is a failure of REM paralysis during sleep; this is a disorder in which REM and its paralysis intrude into waking.',
      'A disorder of sudden daytime sleep attacks and cataplexy, caused by loss of orexin neurons.'],
    learn:'A disorder in which the sleep-wake switch is unstable: people fall asleep suddenly during the day, often enter REM at sleep onset, and in type 1 have cataplexy, sudden muscle weakness triggered by strong emotion such as laughter while they stay conscious (REM atonia intruding into waking). Type 1 is caused by loss of 85 to 95% of orexin (hypocretin) neurons (Thannickal et al., 2000) and affects about 1 in 2,000 to 4,000 people. Contrast with REM sleep behavior disorder, in which atonia fails during REM.' },

  { id:'rbd', answer:'REM sleep behavior disorder', aliases:['RBD','REM behavior disorder','isolated RBD','idiopathic RBD','iRBD','REM sleep behaviour disorder'], cat:'lesion', unit:'L14', source:'Lecture 14 (why don\'t we act out our dreams?)',
    clues:[
      'Clonazepam stopped or substantially reduced it in about 90% of Schenck and Mahowald\'s first 96 patients.',
      'Unlike walking during deep NREM early in the night (somnambulism), its episodes tend to come later in the night, and patients woken from them usually recall a vivid dream.',
      'In the lecture, first described in 5 older adults in 1986, its isolated form progressed to parkinsonism or dementia in an estimated 73.5% of 1,280 patients within 12 years (Postuma et al., 2019).',
      'Narcolepsy lets REM paralysis intrude into waking; this is the opposite failure, in which the paralysis is lost during REM and people act out dreams.',
      'A parasomnia in which the normal paralysis of REM fails, so people punch, kick and act out their dreams; often an early sign of Parkinson\'s disease.'],
    learn:'A parasomnia in which the muscle atonia of REM sleep fails, so people act out their dreams, punching, kicking or leaping from bed, often while dreaming of being attacked. Schenck and colleagues described it in 5 older adults in 1986 and named it in 1987; it mirrors Jouvet\'s cats with dorsal pons lesions. Isolated RBD is often an early sign of neurodegeneration: an estimated 73.5% of 1,280 patients developed parkinsonism or dementia within 12 years (Postuma et al., 2019). Contrast with sleep paralysis, in which atonia persists into waking.' },

  { id:'acetylcholine', answer:'Acetylcholine', aliases:['ACh'], cat:'neuron', unit:'L14', source:'Lecture 14 (how does brain chemistry change in sleep?)',
    clues:[
      'Otto Loewi\'s 1921 frog-heart experiment showed that the vagus nerve slows the heart by releasing a chemical he called Vagusstoff, later identified as this.',
      'Unlike most transmitters, it is cleared not by reuptake but by an enzyme in the synaptic cleft that splits it, one of the fastest enzymes known.',
      'In the lecture, neurons that release it fire in waking and REM but are quiet in NREM, whereas norepinephrine and serotonin neurons fall nearly silent in REM.',
      'GABA from the VLPO switches the arousal nuclei off in NREM; this arousal transmitter from the brainstem switches back on in REM.',
      'The neurotransmitter that REM sleep runs on, released by brainstem (PPT/LDT) and basal forebrain neurons.'],
    learn:'A neurotransmitter used at the neuromuscular junction and, in the brain, by neurons of the basal forebrain and the pedunculopontine and laterodorsal tegmental nuclei (PPT/LDT). These neurons fire in waking and REM sleep but are quiet in NREM, whereas norepinephrine and serotonin neurons fall nearly silent in REM: REM runs on acetylcholine (Lee et al., 2005; Boucetta et al., 2014). Raising it with galantamine, which blocks its breakdown, increased reported lucid dreams (LaBerge et al., 2018).' },

  { id:'sharp_wave_ripple', answer:'Sharp-wave ripple', aliases:['hippocampal ripple','ripple','SWR','SPW-R','sharp wave-ripple complex','ripple oscillation','hippocampal sharp-wave ripple'], cat:'memory', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'In his 1989 two-stage model, György Buzsáki proposed that experiences are encoded during theta activity and then passed to the cortex during these brief bursts in rest and sleep.',
      'Pathological versions faster than 250 Hz mark seizure-generating tissue in epilepsy, while the normal kind appears during immobility, eating and deep NREM.',
      'In the lecture, cutting each one short with an electrical pulse after training slowed rats\' spatial learning (Girardeau et al., 2009), and lengthening them in awake rats improved memory (Fernández-Ruiz et al., 2019).',
      'Sleep spindles are 11 to 16 Hz bursts made by the thalamus and cortex; these are much faster bursts made in the hippocampus.',
      'A brief, very fast (150 to 250 Hz) oscillation in the hippocampal field potential, during which place cells replay recent experience.'],
    learn:'A brief, very fast (150 to 250 Hz) oscillation in the hippocampal local field potential, riding on a sharp wave produced by a synchronous burst from CA3, during quiet rest and slow-wave sleep. During ripples, place cells replay recent experiences in compressed form. Disrupting ripples after training slowed rats\' spatial learning (Girardeau et al., 2009; Ego-Stengel and Wilson, 2010), and prolonging them optogenetically in awake rats during learning improved memory (Fernández-Ruiz et al., 2019), linking ripples to memory consolidation. Contrast with slower thalamocortical sleep spindles.' },

  { id:'hippocampal_replay', answer:'Hippocampal replay', aliases:['replay','memory replay','neural replay','place cell replay','sequence replay','offline replay','sleep replay'], cat:'memory', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'Foster and Wilson (2006) found that in rats resting awake at the end of a track, it can also run backward, in reverse order.',
      'In rats about to cross an open arena, it played out paths from the current location to a remembered goal before the animal moved (Pfeiffer and Foster, 2013).',
      'In the lecture\'s simulation, place cells that took 2.7 s to fire in order during a run fired in the same order within 0.13 s during a ripple, about 20 times faster.',
      'Targeted memory reactivation uses cues to bias which memories the brain reactivates; this is the spontaneous re-firing of place-cell sequences itself.',
      'The re-firing, during sleep or rest, of the same sequence of place cells that fired during an experience, compressed in time.'],
    learn:'The re-firing, during sleep or quiet rest, of place cells active during an experience (Wilson and McNaughton, 1994), with their order preserved and compressed about 20-fold into bursts of about 100 ms (Lee and Wilson, 2002). It is coordinated with replay in visual cortex (Ji and Wilson, 2007) and is thought to drive systems consolidation, the hand-off of memories from hippocampus to cortex. Contrast with targeted memory reactivation, in which experimenters bias reactivation with cues.' },

  { id:'tmr', answer:'Targeted memory reactivation', aliases:['TMR','targeted reactivation','cued reactivation','cued memory reactivation','memory cueing'], cat:'memory', unit:'L14', source:'Lecture 14 (can we choose what the brain replays?)',
    clues:[
      'Playing one of two practiced melodies during slow-wave sleep in a nap improved performance of that melody more than the other (Antony et al., 2012).',
      'A meta-analysis of 91 experiments found that it helps when applied in N2 or slow-wave sleep but not in REM or during waking (Hu et al., 2020).',
      'In the lecture, a rose odor present while people learned card locations, presented again during slow-wave sleep, raised next-day retention to 97% vs 86%, with no benefit in REM or awake (Rasch et al., 2007).',
      'Hippocampal replay happens on its own after learning; this deliberately biases which learning gets replayed, using cues.',
      'The technique of re-presenting a cue from learning, such as an odor or a sound, during sleep to strengthen the associated memory.'],
    learn:'Presenting a cue that was present during learning, such as an odor or a sound, again during sleep to bias which memories are reactivated and strengthened. In Rasch et al. (2007), a rose odor re-presented during slow-wave sleep improved next-day retention of card locations (97% vs 86%) and activated the hippocampus, but it did not help when given in REM sleep or while awake. Sounds tied to object locations or melodies work too (Rudoy et al., 2009; Antony et al., 2012). Contrast with spontaneous hippocampal replay.' },

  { id:'glymphatic_system', answer:'Glymphatic system', aliases:['glymphatic','glymphatic pathway','glymphatic clearance','glymphatic hypothesis','glial-lymphatic system'], cat:'consciousness', unit:'L14', source:'Lecture 14 (does sleep wash the brain?)',
    clues:[
      'Maiken Nedergaard\'s lab described it in 2012 (Iliff et al.), showing that mice lacking the water channel aquaporin-4 cleared injected solutes from the brain much more slowly.',
      'In mice, slow waves of norepinephrine about every 50 s in NREM sleep drove vessel pulsations that pump fluid, and zolpidem dampened them (Hauglund et al., 2025).',
      'In the lecture, sleeping mice had 60% more space between cells and cleared beta-amyloid twice as fast (Xie et al., 2013), but another lab found clearance lower in sleep (Miao et al., 2024).',
      'The body\'s lymphatic vessels drain waste from other tissues; this is the brain\'s proposed counterpart, driven by cerebrospinal fluid.',
      'The proposed brain-wide waste-clearance system in which cerebrospinal fluid flushes through brain tissue, claimed to work mainly during sleep.'],
    learn:'A proposed brain-wide waste-clearance system, named by Maiken Nedergaard\'s lab for its reliance on glial cells and its lymphatic-like role: cerebrospinal fluid flows in along spaces around arteries, mixes with interstitial fluid with help from astrocytes\' aquaporin-4 channels, and drains along veins (Iliff et al., 2012). Xie et al. (2013) found that sleeping mice had 60% more interstitial space and cleared beta-amyloid twice as fast, but Miao et al. (2024) found clearance lower in sleep, so whether sleep washes the brain is still debated.' },

  { id:'lucid_dreaming', answer:'Lucid dreaming', aliases:['lucid dream','lucidity','dream lucidity','conscious dreaming'], cat:'consciousness', unit:'L14', source:'Lecture 14 study guide',
    clues:[
      'The Dutch psychiatrist Frederik van Eeden named it in 1913, after recording 352 of his own episodes between 1898 and 1912.',
      'Labs verify it with a pre-agreed left-right-left-right eye signal made while EEG and EMG show unambiguous REM, possible because the eye muscles escape REM paralysis.',
      'In the lecture, 55% of people have had one at least once and 23% have them monthly (Saunders et al., 2016); Keith Hearne recorded the first signaled one at Hull in 1975.',
      'Ordinary REM dreams lack insight, perhaps because dorsolateral prefrontal cortex is turned down; in this, the prefrontal critic seems to come back online.',
      'Knowing that you are dreaming while the dream continues, sometimes with control over it.'],
    learn:'Knowing that you are dreaming while the dream continues, sometimes with control over it; Frederik van Eeden coined the term in 1913. Because the eye muscles escape REM paralysis, lucid dreamers can make pre-agreed eye movements that show up in the EOG while EEG and EMG show REM sleep, as Keith Hearne (1975) and LaBerge et al. (1981) showed. About 55% of people have had one and 23% have them monthly (Saunders et al., 2016). In a single fMRI case study, prefrontal and parietal activity seemed to return, unlike in ordinary REM dreams (Dresler et al., 2012).' },

  { id:'activation_synthesis', answer:'Activation-synthesis hypothesis', aliases:['activation-synthesis','activation-synthesis theory','activation-synthesis model'], cat:'consciousness', unit:'L14', source:'Lecture 14 (why do we dream at all?)',
    clues:[
      'It grew out of McCarley and Hobson\'s 1975 reciprocal-interaction model, in which cholinergic REM-on and aminergic REM-off brainstem neurons alternate.',
      'Hobson later expanded it into the AIM model, which maps states along three axes: overall brain arousal, internal versus external input, and aminergic versus cholinergic modulation.',
      'In the lecture, it is the byproduct family of theories (Hobson and McCarley, 1977): the cortex makes a story of brainstem noise, and dreams may have no function.',
      'Threat simulation theory says dreams evolved to rehearse escape; this says they may have no function at all.',
      'The theory that dreams are the cortex\'s attempt to make sense of random brainstem activity during REM sleep.'],
    learn:'Hobson and McCarley\'s (1977) theory that dreams arise when brainstem REM generators drive the forebrain more or less at random and the cortex synthesizes a story from that input, so dreams themselves may have no function. It grew from their reciprocal-interaction model of cholinergic REM-on and aminergic REM-off neurons and challenged Freud\'s view of dreams as disguised wishes. Contrast with threat simulation theory and the overfitted brain hypothesis, which give dreams a function.' },

  { id:'threat_simulation', answer:'Threat simulation theory', aliases:['threat simulation','threat simulation hypothesis','threat simulation theory of dreaming'], cat:'consciousness', unit:'L14', source:'Lecture 14 (why do we dream at all?)',
    clues:[
      'It was proposed in a 2000 Behavioral and Brain Sciences target article titled "The reinterpretation of dreams," a nod to Freud\'s book.',
      'Severely traumatized Kurdish children reported more dangerous events in their dreams than less traumatized or Finnish children (Valli et al., 2005), as it predicts.',
      'In the lecture, it explains why so many dreams are about being chased or failing, and predicts more danger in the dreams of people who live with more danger (Revonsuo, 2000).',
      'Activation-synthesis says dreams may have no function; this evolutionary account calls dreaming an ancient defense mechanism.',
      'Revonsuo\'s theory that dreams evolved to rehearse perceiving and escaping dangers.'],
    learn:'Revonsuo\'s (2000) evolutionary theory that dreaming is an ancient defense mechanism that stages dangerous events so that we rehearse perceiving and avoiding them. It explains why so many dreams involve being chased or failing, and it predicts more threats in the dreams of people who live with more danger, as found in severely traumatized Kurdish children (Valli et al., 2005). Contrast with activation-synthesis, which holds that dreams may have no function at all.' },

  { id:'overfitted_brain', answer:'Overfitted brain hypothesis', aliases:['overfitted brain','overfitting hypothesis','anti-overfitting','anti-overfitting hypothesis','OBH','overfitted brain theory'], cat:'consciousness', unit:'L14', source:'Lecture 14 (why do we dream at all?)',
    clues:[
      'A Tufts University neuroscientist posted it as a preprint in 2020 and published it in the journal Patterns in 2021.',
      'Its author, also a novelist, suggested that novels and films may serve as artificial dreams, accomplishing some of the same function.',
      'In the lecture, it predicts that over-trained, repetitive tasks are what show up in dreams and that losing sleep should harm generalization more than memorization (Hoel, 2021).',
      'Threat simulation says dreams rehearse specific dangers; this says their strangeness itself is useful, helping learning generalize beyond the day\'s experiences.',
      'Hoel\'s machine-learning-inspired theory that dreams add noise and strangeness so that learning generalizes instead of fitting the day\'s experiences too closely.'],
    learn:'Erik Hoel\'s (2021) proposal that the brain, like a deep neural network, risks overfitting to the day\'s repetitive experiences, and that the sparse, strange, hallucinatory content of dreams works like noise injection, dropout or data augmentation in machine learning, helping learning generalize. It predicts that over-trained, repetitive tasks show up in dreams and that sleep loss harms generalization more than memorization. Contrast with threat simulation theory, which says dreams rehearse specific dangers.' },

  { id:'day_residue', answer:'Day residue', aliases:['day\'s residue','Tagesreste','day residue effect','residue of the day'], cat:'consciousness', unit:'L14', source:'Lecture 14 (where does dream content come from?)',
    clues:[
      'Waking events tend to show up in dreams a day or two later and again about a week later, the second peak being the "dream-lag effect" (Nielsen and Powell, 1989).',
      'In Freud\'s theory it supplied trivial recent material through which a dream expressed older, unconscious wishes in disguise.',
      'In the lecture, 65% of 299 dream reports reflected recent waking life but only 1 to 2% replayed an actual episode (Fosse et al., 2003): dreams borrow fragments and recombine them.',
      'Hippocampal replay re-runs place-cell sequences from recent experience; this is the remixed fragments of recent waking life that turn up in dream content.',
      'Freud\'s term for fragments of the previous day\'s experiences that appear in dreams.'],
    learn:'Freud\'s term for fragments of recent waking experience that appear in dreams. In 14-day dream diaries, 65% of reports reflected recent waking life but only 1 to 2% replayed an actual episode (Fosse et al., 2003): dreams borrow people, places and concerns and recombine them. Incorporation tends to peak a day or two after an event and again about a week later (the dream-lag effect; Nielsen and Powell, 1989). Contrast with hippocampal replay, which re-runs place-cell sequences from recent experience in compressed form.' },

  ]
};
