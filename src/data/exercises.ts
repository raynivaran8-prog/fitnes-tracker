import { Exercise } from '../types';

export const EXERCISES_DATABASE: Exercise[] = [
  // CHEST
  {
    id: 'barbell_bench_press',
    name: 'Barbell Flat Bench Press',
    hindiName: 'बारबेल बेंच प्रेस',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '8-10',
    defaultRestSec: 90,
    iconType: 'bench_press',
    tempo: '3-0-1-0',
    breathingTip: 'Inhale on the way down, brace core, exhale forcefully pressing up.',
    instructions: [
      'Lie flat on the bench with eyes directly under the racked bar.',
      'Grip the bar slightly wider than shoulder-width, wrap thumbs fully around.',
      'Unrack the bar, bring it over the mid-chest with arms straight.',
      'Lower the bar smoothly until it lightly touches your mid-sternum.',
      'Drive your feet firmly into the floor and press the bar back up in a slight arc.'
    ],
    formCues: [
      'Pinch shoulder blades together and press them down into the bench.',
      'Keep elbows tucked at roughly 45 to 70 degrees, not flared 90 degrees.',
      'Maintain an active arch in the upper back while keeping glutes glued to the bench.'
    ],
    commonMistakes: [
      'Bouncing the bar off the rib cage.',
      'Lifting glutes off the bench during heavy drive.',
      'Flaring elbows out horizontally causing shoulder impingement.'
    ]
  },
  {
    id: 'incline_dumbbell_press',
    name: 'Incline Dumbbell Press',
    hindiName: 'इंकलाइन डम्बल प्रेस',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Shoulders', 'Triceps'],
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSec: 75,
    iconType: 'incline_press',
    tempo: '2-1-1-0',
    breathingTip: 'Inhale lowering dumbbells to collarbone level, exhale pushing up.',
    instructions: [
      'Set bench to a 30 to 45-degree angle.',
      'Sit back holding dumbbells at chest level with palms facing forward or semi-neutral.',
      'Press dumbbells upward until arms are extended without clanking weights together.',
      'Lower under control until you feel a deep stretch in the upper chest.'
    ],
    formCues: [
      'Keep the angle at 30° to target the clavicular (upper) chest head without overloading shoulders.',
      'Control the 2-second negative stretch.'
    ],
    commonMistakes: [
      'Setting the bench too high (>45°), turning it into a front delt press.',
      'Letting wrists bend backward.'
    ]
  },
  {
    id: 'pushups',
    name: 'Standard Push-Up',
    hindiName: 'पुश-अप',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders', 'Abs & Core'],
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '15-20',
    defaultRestSec: 60,
    iconType: 'pushup',
    tempo: '2-0-1-0',
    breathingTip: 'Inhale descending, exhale pushing floor away.',
    instructions: [
      'Place hands slightly wider than shoulder-width on the floor.',
      'Form a straight plank line from head to heels.',
      'Lower your chest until it is 1-2 inches off the ground.',
      'Push through your palms to return to starting plank position.'
    ],
    formCues: [
      'Squeeze glutes and brace your abs throughout the repetition.',
      'Keep neck neutral by looking slightly ahead on the ground.'
    ],
    commonMistakes: [
      'Sagging hips or sticking glutes high in the air.',
      'Flaring elbows out like wings.'
    ]
  },
  {
    id: 'cable_chest_fly',
    name: 'Standing Cable Fly',
    hindiName: 'केबल चेस्ट फ्लाई',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Shoulders'],
    equipment: 'Machine / Cable',
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '12-15',
    defaultRestSec: 60,
    iconType: 'cable_fly',
    tempo: '2-1-1-1',
    breathingTip: 'Exhale bringing hands together in an arc, inhale opening wide.',
    instructions: [
      'Set pulleys at chest height, grab handles and take one step forward in a staggered stance.',
      'Maintain a slight bend in your elbows.',
      'Bring handles together in front of your chest as if hugging a large barrel.',
      'Squeeze your chest tightly for 1 second, then slowly return to the stretch.'
    ],
    formCues: [
      'Keep torso stationary; avoid rocking forward and backward.',
      'Focus on bringing the bicep to the pecs.'
    ],
    commonMistakes: [
      'Over-extending arms and turning it into a pressing motion.',
      'Using excessive momentum.'
    ]
  },

  // BACK
  {
    id: 'barbell_deadlift',
    name: 'Conventional Barbell Deadlift',
    hindiName: 'बारबेल डेडलिफ्ट',
    muscleGroup: 'Back',
    secondaryMuscles: ['Hamstrings', 'Glutes', 'Abs & Core'],
    equipment: 'Barbell',
    difficulty: 'Advanced',
    defaultSets: 4,
    defaultReps: '5-6',
    defaultRestSec: 120,
    iconType: 'deadlift',
    tempo: '1-0-1-2',
    breathingTip: 'Deep diaphragmatic inhale and valsalva brace before lifting, exhale at lockout.',
    instructions: [
      'Stand with mid-foot under the bar, feet hip-width apart.',
      'Hinge at the hips and grip the bar just outside your legs.',
      'Pull your chest up, pull the slack out of the bar, engage lats.',
      'Push the floor away through your heels, keeping the bar close to your shins.',
      'Lock out with hips and knees extended without hyperextending lower back.'
    ],
    formCues: [
      'Think of leg pressing the earth away rather than pulling with your spine.',
      'Keep bar in constant contact with legs.'
    ],
    commonMistakes: [
      'Rounding the lower spine.',
      'Jerking the bar off the floor without taking out the slack.'
    ]
  },
  {
    id: 'pull_ups',
    name: 'Pull-Up / Chin-Up',
    hindiName: 'पुल-अप्स',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders', 'Abs & Core'],
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '6-10',
    defaultRestSec: 90,
    iconType: 'pullup',
    tempo: '2-0-1-1',
    breathingTip: 'Exhale driving elbows down, inhale on full extension.',
    instructions: [
      'Hang from overhead bar with overhand grip slightly wider than shoulders.',
      'Depress scapulae down away from ears.',
      'Drive elbows down towards hips to pull your chin over the bar.',
      'Lower yourself slowly to a complete dead hang.'
    ],
    formCues: [
      'Lead with the chest toward the bar, not just the chin.',
      'Avoid swinging or kicking legs.'
    ],
    commonMistakes: [
      'Half-reps without full arm extension.',
      'Shrugging shoulders into ears.'
    ]
  },
  {
    id: 'lat_pulldown',
    name: 'Lat Pulldown',
    hindiName: 'लैट पुलडाउन',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    equipment: 'Machine / Cable',
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSec: 60,
    iconType: 'lat_pulldown',
    tempo: '2-0-1-1',
    breathingTip: 'Exhale pulling down to upper chest, inhale releasing bar up.',
    instructions: [
      'Sit in machine with thighs secured under pads.',
      'Grasp wide bar with overhand grip.',
      'Lean back slightly (10-15°), pull bar down to upper chest level.',
      'Slowly return to full stretch at top.'
    ],
    formCues: [
      'Drive your elbows straight down into your back pockets.',
      'Keep chest elevated throughout.'
    ],
    commonMistakes: [
      'Swinging upper body excessively back and forth.',
      'Pulling the bar behind the neck.'
    ]
  },
  {
    id: 'bent_over_row',
    name: 'Bent-Over Barbell Row',
    hindiName: 'बेंट-ओवर बारबेल रो',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders', 'Abs & Core'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '8-10',
    defaultRestSec: 75,
    iconType: 'bent_row',
    tempo: '2-0-1-1',
    breathingTip: 'Exhale rowing to belly button, inhale lowering down.',
    instructions: [
      'Hinge at hips with back flat at a 45-degree angle, knees slightly soft.',
      'Hold bar with palms facing down, shoulder-width apart.',
      'Row the barbell up toward your lower abdomen/belly button.',
      'Squeeze lats and rhomboids at top, then lower with control.'
    ],
    formCues: [
      'Keep neck in neutral line with spine.',
      'Do not let lower back round.'
    ],
    commonMistakes: [
      'Standing too upright and turning it into a shrug.',
      'Using hip bounce momentum to jerk the weight.'
    ]
  },

  // SHOULDERS
  {
    id: 'overhead_press',
    name: 'Standing Barbell Overhead Press (OHP)',
    hindiName: 'ओवरहेड शोल्डर प्रेस',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Triceps', 'Abs & Core'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '6-8',
    defaultRestSec: 90,
    iconType: 'overhead_press',
    tempo: '2-0-1-0',
    breathingTip: 'Inhale and brace core, exhale pushing directly overhead.',
    instructions: [
      'Rest bar on front delts/collarbones with hands just outside shoulders.',
      'Brace core and glutes, tilt head slightly back as bar passes face.',
      'Press straight up, lock out directly above crown of head with head pushed forward.',
      'Lower smoothly back to collarbone starting shelf.'
    ],
    formCues: [
      'Keep forearms strictly vertical under the bar.',
      'Squeeze glutes to protect lumbar spine.'
    ],
    commonMistakes: [
      'Excessive backward lean into an incline press.',
      'Flaring ribs and overarching lower back.'
    ]
  },
  {
    id: 'dumbbell_lateral_raise',
    name: 'Dumbbell Lateral Raise',
    hindiName: 'डम्बल लैटरल रेज़',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Back'],
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    defaultSets: 4,
    defaultReps: '12-15',
    defaultRestSec: 45,
    iconType: 'lateral_raise',
    tempo: '2-0-1-1',
    breathingTip: 'Exhale raising out to sides, inhale lowering slowly.',
    instructions: [
      'Hold dumbbells at sides with slight forward lean (10°).',
      'With slight bend in elbows, raise arms outward until parallel to floor.',
      'Pause briefly at parallel, then lower with a strict 2-second negative.'
    ],
    formCues: [
      'Think of pouring water from a pitcher at the peak, leading with elbows.',
      'Do not shrug traps upward.'
    ],
    commonMistakes: [
      'Swinging torso to launch weights.',
      'Raising hands higher than elbows.'
    ]
  },
  {
    id: 'face_pulls',
    name: 'Rope Face Pull',
    hindiName: 'फेस पुल',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Back'],
    equipment: 'Machine / Cable',
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '15-20',
    defaultRestSec: 45,
    iconType: 'face_pull',
    tempo: '2-0-1-1',
    breathingTip: 'Exhale pulling rope toward forehead, inhale returning.',
    instructions: [
      'Attach rope to high cable pulley.',
      'Grip rope ends with thumbs pointing back.',
      'Step back, pull rope toward eye level while separating hands wide.',
      'Rotate shoulders outward to squeeze rear deltoids and upper back.'
    ],
    formCues: [
      'End with elbows high and hands behind ears.',
      'Fantastic for posture and shoulder longevity.'
    ],
    commonMistakes: [
      'Using too heavy weight and leaning backward.',
      'Pulling down to chest instead of face level.'
    ]
  },

  // LEGS (QUADS, HAMSTRINGS, GLUTES, CALVES)
  {
    id: 'barbell_squat',
    name: 'Barbell Back Squat',
    hindiName: 'बारबेल बैक स्क्वाट',
    muscleGroup: 'Quads',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Abs & Core'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '6-8',
    defaultRestSec: 120,
    iconType: 'squat',
    tempo: '3-0-1-0',
    breathingTip: 'Deep belly breath at top, hold through bottom, exhale passing sticking point.',
    instructions: [
      'Rest barbell securely across upper traps (high bar) or rear delts (low bar).',
      'Stand feet shoulder-width apart, toes turned out 15-30 degrees.',
      'Break at hips and knees simultaneously, lowering until hip crease is below knee cap.',
      'Drive aggressively through whole foot to stand back up tall.'
    ],
    formCues: [
      'Track knees in line with the direction of your toes.',
      'Keep chest tall and maintain spine angle.'
    ],
    commonMistakes: [
      'Knees caving inward (valgus collapse).',
      'Heels lifting off the ground.',
      'Rounding upper or lower spine.'
    ]
  },
  {
    id: 'bulgarian_split_squat',
    name: 'Bulgarian Split Squat',
    hindiName: 'बल्गेरियन स्प्लिट स्क्वाट',
    muscleGroup: 'Quads',
    secondaryMuscles: ['Glutes', 'Hamstrings'],
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '10-12 / leg',
    defaultRestSec: 60,
    iconType: 'split_squat',
    tempo: '2-0-1-0',
    breathingTip: 'Inhale lowering rear knee toward ground, exhale driving up through front foot.',
    instructions: [
      'Stand 2 feet in front of a bench, resting the top of your rear foot on the bench.',
      'Hold dumbbells at your sides.',
      'Lower your body by bending front knee until back knee is hovering just above floor.',
      'Drive through the front heel to return to top.'
    ],
    formCues: [
      'Slight forward torso lean shifts more emphasis to glutes; upright torso shifts to quads.',
      'Keep 80% of weight on the front working leg.'
    ],
    commonMistakes: [
      'Pushing solely off the back foot.',
      'Front foot placed too close to bench causing extreme knee shear.'
    ]
  },
  {
    id: 'romanian_deadlift',
    name: 'Romanian Deadlift (RDL)',
    hindiName: 'रोमानियन डेडलिफ्ट',
    muscleGroup: 'Hamstrings',
    secondaryMuscles: ['Glutes', 'Back'],
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSec: 75,
    iconType: 'rdl',
    tempo: '3-1-1-0',
    breathingTip: 'Inhale on the stretch down, exhale driving hips forward to stand.',
    instructions: [
      'Hold dumbbells in front of thighs with feet hip-width apart.',
      'Keep knees soft (slight unlocked bend).',
      'Push hips backward as far as possible, lowering weights along shins.',
      'When you feel a full stretch in hamstrings (around mid-shin), drive hips forward to return.'
    ],
    formCues: [
      'Move hips backward, do not bend knees further as you descend.',
      'Keep weights skimming close to your legs.'
    ],
    commonMistakes: [
      'Squatting the weight rather than hinging.',
      'Rounding the lumbar spine to reach the floor.'
    ]
  },
  {
    id: 'standing_calf_raise',
    name: 'Standing Calf Raise',
    hindiName: 'काफ रेज़',
    muscleGroup: 'Calves',
    secondaryMuscles: [],
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    defaultSets: 4,
    defaultReps: '15-20',
    defaultRestSec: 45,
    iconType: 'calf_raise',
    tempo: '2-2-1-1',
    breathingTip: 'Exhale pressing onto balls of feet, inhale sinking heels below ledge.',
    instructions: [
      'Stand on edge of a step or platform with heels hanging off.',
      'Lower heels below platform level for a deep 2-second calf stretch.',
      'Explode up onto balls of feet, squeezing calves hard at peak for 1 second.'
    ],
    formCues: [
      'Do not bounce at the bottom; pause to eliminate Achilles tendon elasticity.',
      'Drive through the big toe.'
    ],
    commonMistakes: [
      'Fast bouncy reps without stretch or peak contraction.'
    ]
  },

  // ARMS (BICEPS & TRICEPS)
  {
    id: 'barbell_bicep_curl',
    name: 'Standing Barbell / EZ-Bar Curl',
    hindiName: 'बारबेल बाइसेप कर्ल',
    muscleGroup: 'Biceps',
    secondaryMuscles: [],
    equipment: 'Barbell',
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSec: 60,
    iconType: 'bicep_curl',
    tempo: '2-0-1-1',
    breathingTip: 'Exhale curling bar up, inhale lowering down with control.',
    instructions: [
      'Stand tall holding bar with palms facing forward, shoulder-width apart.',
      'Keep elbows pinned at your ribs.',
      'Curl the bar upward by flexing biceps until forearms are near vertical.',
      'Squeeze biceps at the top, then lower smoothly over 2 full seconds.'
    ],
    formCues: [
      'Keep elbows static; do not let them drift forward during the curl.',
      'Do not swing hips back and forth.'
    ],
    commonMistakes: [
      'Using torso momentum to swing weight.',
      'Letting wrists curl backward.'
    ]
  },
  {
    id: 'incline_dumbbell_curl',
    name: 'Incline Dumbbell Curl',
    hindiName: 'इंकलाइन डम्बल कर्ल',
    muscleGroup: 'Biceps',
    secondaryMuscles: [],
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSec: 60,
    iconType: 'incline_curl',
    tempo: '3-0-1-1',
    breathingTip: 'Exhale curling up with supination, inhale on the deep long-head stretch.',
    instructions: [
      'Set bench to a 45-60 degree incline and sit back.',
      'Let arms hang straight down behind your torso.',
      'Curl dumbbells up while rotating wrists outward (supinating).',
      'Lower fully to achieve maximum stretch in the long head of the bicep.'
    ],
    formCues: [
      'Keep elbows behind your body throughout the range of motion.',
      'Feel the deep stretch at bottom.'
    ],
    commonMistakes: [
      'Lifting shoulders off the bench.'
    ]
  },
  {
    id: 'tricep_rope_pushdown',
    name: 'Tricep Rope Pushdown',
    hindiName: 'ट्राइसेप रोप पुशडाउन',
    muscleGroup: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Machine / Cable',
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '12-15',
    defaultRestSec: 45,
    iconType: 'tricep_pushdown',
    tempo: '2-0-1-1',
    breathingTip: 'Exhale pushing rope down and spreading ends, inhale returning to 90°.',
    instructions: [
      'Attach rope to high pulley, stand with slight forward hip hinge.',
      'Lock elbows at your side ribs.',
      'Extend arms downward, spreading the rope ends apart at full lockout.',
      'Squeeze triceps for 1 second, then control back to 90-degree elbow angle.'
    ],
    formCues: [
      'Spread rope ends outward at bottom for peak lateral head activation.',
      'Do not let elbows swing forward and backward.'
    ],
    commonMistakes: [
      'Leaning too far over the cable and turning it into a press.'
    ]
  },
  {
    id: 'skullcrushers',
    name: 'Lying Tricep Extension (Skullcrushers)',
    hindiName: 'स्कलक्रशर',
    muscleGroup: 'Triceps',
    secondaryMuscles: [],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSec: 60,
    iconType: 'skullcrusher',
    tempo: '2-1-1-0',
    breathingTip: 'Inhale lowering bar toward forehead/crown, exhale locking out.',
    instructions: [
      'Lie on flat bench holding EZ-bar with narrow overhand grip.',
      'Extend arms with a slight backward tilt (not directly vertical).',
      'Bend elbows to lower bar smoothly toward your crown/forehead.',
      'Contract triceps to extend arms back to starting angle.'
    ],
    formCues: [
      'Keep upper arms angled slightly back toward head to keep constant tension on long head.',
      'Keep elbows from flaring out wide.'
    ],
    commonMistakes: [
      'Flaring elbows out to sides.'
    ]
  },

  // ABS & CORE
  {
    id: 'hanging_leg_raise',
    name: 'Hanging Leg / Knee Raise',
    hindiName: 'हैंगिंग लेग रेज़',
    muscleGroup: 'Abs & Core',
    secondaryMuscles: ['Back'],
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    defaultSets: 3,
    defaultReps: '12-15',
    defaultRestSec: 45,
    iconType: 'leg_raise',
    tempo: '2-0-1-1',
    breathingTip: 'Exhale raising legs and curling pelvis up, inhale lowering legs.',
    instructions: [
      'Hang from pull-up bar with arms straight and shoulders engaged.',
      'Without swinging, raise knees or straight legs up toward your chest.',
      'Tilt your pelvis backward at top to actively contract lower abs.',
      'Lower legs slowly without letting momentum swing your body.'
    ],
    formCues: [
      'Focus on rounding the lower pelvis upward, not just flexing hips.',
      'Pause for 1 second at highest point.'
    ],
    commonMistakes: [
      'Using swinging pendulum momentum.',
      'Arching lower back on descent.'
    ]
  },
  {
    id: 'plank',
    name: 'Forearm Plank',
    hindiName: 'प्लैंक',
    muscleGroup: 'Abs & Core',
    secondaryMuscles: ['Shoulders', 'Glutes'],
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '45-60 sec',
    defaultRestSec: 45,
    iconType: 'plank',
    tempo: 'isometric',
    breathingTip: 'Take slow, rhythmic breaths while keeping core braced like absorbing a punch.',
    instructions: [
      'Place forearms on floor with elbows directly under shoulders.',
      'Extend legs straight behind you on toes.',
      'Squeeze glutes, tighten quads, and brace abdominal wall.',
      'Hold a rock-solid horizontal straight line from head to heels.'
    ],
    formCues: [
      'Actively pull elbows toward toes to generate maximum abdominal tension.',
      'Do not allow lower back to sag.'
    ],
    commonMistakes: [
      'Sagging hips or letting lower back arch.',
      'Holding breath.'
    ]
  },
  {
    id: 'russian_twists',
    name: 'Russian Twists',
    hindiName: 'रूसी ट्विस्ट',
    muscleGroup: 'Abs & Core',
    secondaryMuscles: [],
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    defaultSets: 3,
    defaultReps: '20 total',
    defaultRestSec: 45,
    iconType: 'russian_twist',
    tempo: '1-0-1-0',
    breathingTip: 'Exhale as you twist to each side, inhale in center.',
    instructions: [
      'Sit on floor, knees bent, lean torso back at 45 degrees.',
      'Lift feet slightly off floor for balance.',
      'Rotate torso from side to side, bringing hands to touch floor beside hips.'
    ],
    formCues: [
      'Rotate from the ribs and thoracic spine, not just moving hands.',
      'Keep chest open.'
    ],
    commonMistakes: [
      'Rounding the lower back excessively.'
    ]
  },

  // CARDIO / HIIT
  {
    id: 'hiit_burpees',
    name: 'Full Body Burpees',
    hindiName: 'बर्पीज़',
    muscleGroup: 'Full Body',
    secondaryMuscles: ['Chest', 'Quads', 'Abs & Core', 'Shoulders'],
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    defaultSets: 4,
    defaultReps: '15 reps or 40s',
    defaultRestSec: 45,
    iconType: 'burpee',
    tempo: 'fast',
    breathingTip: 'Rhythmic breathing: inhale dropping down, exhale jumping explosive.',
    instructions: [
      'Stand feet shoulder-width apart, drop into a squat and place hands on floor.',
      'Kick feet back into a pushup plank position and lower chest to floor.',
      'Push up, jump feet forward back under hips.',
      'Explode straight up into the air with arms overhead.'
    ],
    formCues: [
      'Land softly on balls of feet.',
      'Brace core firmly when kicking feet back.'
    ],
    commonMistakes: [
      'Sagging back in the plank phase.'
    ]
  }
];

export const MUSCLE_GROUPS_LIST: Exercise['muscleGroup'][] = [
  'Full Body',
  'Chest',
  'Back',
  'Shoulders',
  'Quads',
  'Hamstrings',
  'Glutes',
  'Biceps',
  'Triceps',
  'Abs & Core',
  'Calves'
];
