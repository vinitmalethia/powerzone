/*
 * POWER ZONE business profile
 * Owner-supplied POWER ZONE photos and logo are stored in /assets.
 * Replace contact placeholders and update anatomy examples as needed.
 */
window.GYM_CONFIG = {
  name: 'Powerzone gym',
  city: 'Abohar',
  logo: 'assets/power-zone-logo.jpg',
  images: { hero: 'assets/power-zone-strength-floor.jpg', reception: 'assets/power-zone-reception.jpg', cardio: 'assets/power-zone-cardio.jpg', weights: 'assets/power-zone-free-weights.jpg', strength: 'assets/power-zone-strength-floor.jpg', changingRoom: 'assets/power-zone-changing-room.jpg' },
  tagline: 'BUILT TO BE STRONGER.',
  address: '2nd–3rd Floor, UCO Bank, opp. Sunil Cinema, Krishna Nagri, Abohar, Punjab 152116',
  phone: '095179 70077',
  whatsapp: '+91 95179 70077',
  email: '',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=2nd%20%E2%80%933rd%20Floor%2C%20UCO%20Bank%2C%20opp.%20Sunil%20Cinema%2C%20Krishna%20Nagri%2C%20Abohar%2C%20Punjab%20152116',
  instagramUrl: '',
  openingHours: 'Monday–Saturday: 5:30 AM – 10:00 PM | Sunday: Closed',
  rating: { value: '4.9/5', reviewCount: 118 },
  amenities: ['Restroom available'],
  paymentMethods: ['Google Pay'],
  workoutGoals: [
    { id: 'muscle', label: 'Build muscle', intro: 'A hypertrophy-focused starting point', categories: ['Compound strength', 'Accessory work', 'Progressive overload'], examples: ['Squat or leg press', 'Press variations', 'Rows and pulldowns'] },
    { id: 'fat-loss', label: 'Fat loss', intro: 'A balanced approach to movement and strength', categories: ['Full-body resistance', 'Steady-state cardio', 'Conditioning intervals'], examples: ['Full-body circuits', 'Incline walking or cycling', 'Carry and sled variations'] },
    { id: 'strength', label: 'Build strength', intro: 'Practice the fundamentals with intent', categories: ['Main compound lifts', 'Technique practice', 'Accessory strength'], examples: ['Squat patterns', 'Deadlift patterns', 'Bench and overhead press'] },
    { id: 'stamina', label: 'Build stamina', intro: 'Train your ability to keep moving', categories: ['Cardio base', 'Intervals', 'Strength endurance'], examples: ['Bike or row intervals', 'Tempo circuits', 'Bodyweight combinations'] }
  ],
  tourStops: [
    { name: 'STRENGTH FLOOR', image: 'assets/power-zone-strength-floor.jpg', alt: 'Strength training floor inside POWER ZONE' },
    { name: 'FREE WEIGHTS', image: 'assets/power-zone-free-weights.jpg', alt: 'Free weights area inside POWER ZONE' },
    { name: 'CARDIO ZONE', image: 'assets/power-zone-cardio.jpg', alt: 'Cardio area inside POWER ZONE' },
    { name: 'WELCOME AREA', image: 'assets/power-zone-reception.jpg', alt: 'Reception at POWER ZONE' },
    { name: 'CHANGING AREA', image: 'assets/power-zone-changing-room.jpg', alt: 'Changing and shower area at POWER ZONE' }
  ],
  anatomyGroups: [
    { id: 'chest', label: 'Chest', index: '01', description: 'Pressing and pushing patterns primarily train the pectoral muscles while the shoulders and triceps assist.', primary: ['Pectoralis major', 'Pectoralis minor'], secondary: ['Anterior deltoids', 'Triceps'], difficulty: 'Beginner → advanced', equipment: 'Bench · dumbbells · barbell', exercises: [
      { id: 'bench-press', name: 'Barbell bench press', kind: 'bench', focus: 'Horizontal press', equipment: 'Barbell · bench', difficulty: 'Intermediate', sets: 3, reps: '8–12', steps: ['Set your eyes under the bar and plant your feet.', 'Grip just outside shoulder width and lower with control.', 'Touch the mid chest lightly, then press back above the shoulders.'], mistakes: ['Bouncing the bar off the chest', 'Letting the wrists bend back', 'Lifting the hips from the bench'] },
      { id: 'incline-press', name: 'Incline dumbbell press', kind: 'press', focus: 'Upper chest press', equipment: 'Incline bench · dumbbells', difficulty: 'Intermediate', sets: 3, reps: '8–12', steps: ['Set the bench to a low incline and brace your upper back.', 'Lower the dumbbells beside the upper chest.', 'Press up smoothly without clashing the weights.'], mistakes: ['Using a very steep bench angle', 'Overarching the lower back', 'Dropping elbows far below the torso'] },
      { id: 'push-up', name: 'Push-up', kind: 'pushup', focus: 'Bodyweight press', equipment: 'Bodyweight', difficulty: 'Beginner', sets: 3, reps: '6–15', steps: ['Place hands just wider than the shoulders.', 'Keep head, hips and heels in one line as you lower.', 'Press the floor away until the arms are straight.'], mistakes: ['Sagging through the hips', 'Flaring elbows straight out', 'Cutting the range short'] }
    ] },
    { id: 'shoulders', label: 'Shoulders', index: '02', description: 'The deltoids guide overhead and lateral arm movement. Stable shoulder blades help support controlled pressing.', primary: ['Anterior deltoid', 'Lateral deltoid', 'Posterior deltoid'], secondary: ['Triceps', 'Upper trapezius'], difficulty: 'Beginner → advanced', equipment: 'Dumbbells · cable · bench', exercises: [
      { id: 'shoulder-press', name: 'Dumbbell shoulder press', kind: 'press', focus: 'Overhead press', equipment: 'Dumbbells · bench', difficulty: 'Intermediate', sets: 3, reps: '8–12', steps: ['Sit tall and hold dumbbells at shoulder height.', 'Brace your torso and press up in a controlled path.', 'Lower until the weights return beside the shoulders.'], mistakes: ['Arching the back to finish reps', 'Letting the weights drift far forward', 'Dropping too quickly'] },
      { id: 'lateral-raise', name: 'Dumbbell lateral raise', kind: 'raise', focus: 'Lateral deltoid', equipment: 'Light dumbbells', difficulty: 'Beginner', sets: 3, reps: '10–15', steps: ['Stand tall with a soft bend in the elbows.', 'Raise both arms out to the sides to about shoulder height.', 'Lower slowly and keep the neck relaxed.'], mistakes: ['Swinging the torso for momentum', 'Shrugging the shoulders up', 'Raising far above shoulder height'] },
      { id: 'face-pull', name: 'Cable face pull', kind: 'row', focus: 'Rear deltoid & upper back', equipment: 'Cable · rope attachment', difficulty: 'Beginner', sets: 3, reps: '10–15', steps: ['Set the cable around eye height and take the rope ends.', 'Pull toward the face with elbows comfortably high.', 'Pause with shoulder blades drawn back, then release slowly.'], mistakes: ['Leaning back to move the load', 'Pulling toward the chest', 'Rushing the return'] }
    ] },
    { id: 'arms', label: 'Arms', index: '03', description: 'The upper arm combines elbow flexors and extensors. Balanced arm training works both sides of the joint.', primary: ['Biceps brachii', 'Triceps brachii', 'Brachialis'], secondary: ['Forearm flexors', 'Deltoids'], difficulty: 'Beginner → intermediate', equipment: 'Dumbbells · cable · bodyweight', exercises: [
      { id: 'bicep-curl', name: 'Dumbbell biceps curl', kind: 'curl', focus: 'Elbow flexion', equipment: 'Dumbbells', difficulty: 'Beginner', sets: 3, reps: '8–12', steps: ['Stand tall with arms long and palms facing forward.', 'Curl the weights without moving the upper arms.', 'Lower slowly to the starting position.'], mistakes: ['Rocking the torso', 'Letting elbows travel forward', 'Dropping the weights'] },
      { id: 'triceps-pressdown', name: 'Cable triceps pressdown', kind: 'pressdown', focus: 'Elbow extension', equipment: 'Cable · bar or rope', difficulty: 'Beginner', sets: 3, reps: '10–15', steps: ['Stand close to the cable and pin elbows by your sides.', 'Press the handle down until the arms straighten.', 'Return with control while keeping shoulders still.'], mistakes: ['Using body weight to press down', 'Letting elbows flare', 'Bending the wrists sharply'] },
      { id: 'hammer-curl', name: 'Dumbbell hammer curl', kind: 'curl', focus: 'Brachialis & forearm', equipment: 'Dumbbells', difficulty: 'Beginner', sets: 3, reps: '8–12', steps: ['Hold dumbbells at your sides with palms facing inward.', 'Curl while keeping that neutral hand position.', 'Lower smoothly without swinging.'], mistakes: ['Rotating the wrists mid rep', 'Using momentum', 'Moving the elbows forward'] }
    ] },
    { id: 'abs', label: 'Abs', index: '04', description: 'The trunk muscles resist unwanted movement and help transfer force. Train bracing with steady breathing.', primary: ['Rectus abdominis', 'Transverse abdominis', 'Internal & external obliques'], secondary: ['Hip flexors', 'Spinal erectors'], difficulty: 'Beginner → intermediate', equipment: 'Mat · cable (optional)', exercises: [
      { id: 'plank', name: 'Forearm plank', kind: 'plank', focus: 'Trunk bracing', equipment: 'Bodyweight · mat', difficulty: 'Beginner', sets: 3, reps: '20–45 sec', steps: ['Place forearms under the shoulders and extend the legs.', 'Brace gently and keep a straight line from head to heels.', 'Breathe steadily while holding the position.'], mistakes: ['Letting the lower back sag', 'Raising hips too high', 'Holding your breath'] },
      { id: 'dead-bug', name: 'Dead bug', kind: 'core', focus: 'Anti-extension control', equipment: 'Bodyweight · mat', difficulty: 'Beginner', sets: 3, reps: '8–10 / side', steps: ['Lie on your back with knees over hips and arms up.', 'Keep the trunk steady as opposite arm and leg reach away.', 'Return and alternate sides without arching the back.'], mistakes: ['Rushing the alternating movement', 'Arching away from the floor', 'Extending beyond control'] },
      { id: 'cable-crunch', name: 'Cable crunch', kind: 'crunch', focus: 'Trunk flexion', equipment: 'Cable · rope attachment', difficulty: 'Intermediate', sets: 3, reps: '10–15', steps: ['Kneel facing the cable with rope beside your head.', 'Curl ribs toward the pelvis without pulling with the arms.', 'Return until the trunk is tall, keeping tension controlled.'], mistakes: ['Pulling the rope with the hands', 'Hinging at the hips only', 'Using excessive load'] }
    ] },
    { id: 'back', label: 'Back', index: '05', description: 'Pulling patterns train the lats, upper back and spinal erectors alongside the arms and rear shoulders.', primary: ['Latissimus dorsi', 'Trapezius', 'Rhomboids', 'Spinal erectors'], secondary: ['Rear deltoids', 'Biceps', 'Forearms'], difficulty: 'Beginner → advanced', equipment: 'Cable · dumbbells · barbell', exercises: [
      { id: 'cable-row', name: 'Seated cable row', kind: 'row', focus: 'Horizontal pull', equipment: 'Cable · handle', difficulty: 'Beginner', sets: 3, reps: '8–12', steps: ['Sit tall with knees slightly bent and arms extended.', 'Pull the handle toward the lower ribs, elbows close.', 'Return slowly without rounding the lower back.'], mistakes: ['Rocking the torso back and forth', 'Rounding the shoulders forward', 'Shrugging at the finish'] },
      { id: 'lat-pulldown', name: 'Lat pulldown', kind: 'pulldown', focus: 'Vertical pull', equipment: 'Pulldown machine', difficulty: 'Beginner', sets: 3, reps: '8–12', steps: ['Secure your thighs and grip the bar wider than shoulders.', 'Bring the bar toward the upper chest while drawing elbows down.', 'Let the arms extend overhead with control.'], mistakes: ['Pulling the bar behind the neck', 'Leaning far back', 'Using momentum to start'] },
      { id: 'one-arm-row', name: 'One-arm dumbbell row', kind: 'row', focus: 'Unilateral pull', equipment: 'Dumbbell · bench', difficulty: 'Intermediate', sets: 3, reps: '8–12 / side', steps: ['Support one hand on a bench and keep the spine long.', 'Pull the dumbbell toward the hip with the elbow close.', 'Lower until the arm extends without twisting the torso.'], mistakes: ['Rotating the torso open', 'Shrugging toward the ear', 'Yanking the weight'] }
    ] },
    { id: 'legs', label: 'Legs', index: '06', description: 'Squat, hinge and single-leg patterns train the lower body through different ranges and movement roles.', primary: ['Quadriceps', 'Hamstrings', 'Gluteus maximus', 'Calves'], secondary: ['Adductors', 'Core stabilizers'], difficulty: 'Beginner → advanced', equipment: 'Bodyweight · dumbbells · barbell', exercises: [
      { id: 'goblet-squat', name: 'Goblet squat', kind: 'squat', focus: 'Squat pattern', equipment: 'Dumbbell or kettlebell', difficulty: 'Beginner', sets: 3, reps: '8–12', steps: ['Hold one weight close to the chest and set feet comfortably.', 'Sit between the hips while keeping the whole foot grounded.', 'Stand by pressing the floor away.'], mistakes: ['Heels lifting from the floor', 'Knees collapsing inward', 'Rushing the bottom position'] },
      { id: 'romanian-deadlift', name: 'Romanian deadlift', kind: 'hinge', focus: 'Hip hinge', equipment: 'Dumbbells or barbell', difficulty: 'Intermediate', sets: 3, reps: '8–12', steps: ['Stand tall with weights in front of the thighs.', 'Push hips back with a soft knee bend and long spine.', 'Return upright by driving hips forward.'], mistakes: ['Rounding the back', 'Squatting the movement', 'Lowering beyond hamstring control'] },
      { id: 'split-squat', name: 'Split squat', kind: 'squat', focus: 'Single-leg strength', equipment: 'Bodyweight or dumbbells', difficulty: 'Intermediate', sets: 3, reps: '8–10 / side', steps: ['Set a stable split stance with feet hip-width apart.', 'Lower straight down while keeping the front foot planted.', 'Drive through the front foot to return to standing.'], mistakes: ['Placing feet on one narrow line', 'Losing balance by rushing', 'Letting the front heel lift'] }
    ] }
  ],
  facilities: [
    { title: 'Strength Training', description: 'Build a steady practice around the lifts that move you forward.', image: 'assets/power-zone-strength-floor.jpg', alt: 'Strength training floor inside POWER ZONE', number: '01' },
    { title: 'Cardio Zone', description: 'Find your pace with room to warm up, work hard, and recover.', image: 'assets/power-zone-cardio.jpg', alt: 'Cardio machines inside POWER ZONE', number: '02' },
    { title: 'Free Weights', description: 'The fundamentals, ready when you are. Take your next set at your own pace.', image: 'assets/power-zone-free-weights.jpg', alt: 'Dumbbells in the POWER ZONE free weights area', number: '03' },
    { title: 'Functional Training', description: 'Move with control. Build useful strength through every range of motion.', image: 'assets/power-zone-strength-floor.jpg', alt: 'Functional training floor at POWER ZONE', number: '04' },
    { title: 'Personal Training', description: 'One-on-one coaching can help you create a plan that fits your goals.', image: 'assets/power-zone-free-weights.jpg', alt: 'Dumbbell area inside POWER ZONE', number: '05' },
    { title: 'Modern Equipment', description: 'A range of training tools to support how you like to move.', image: 'assets/power-zone-cardio.jpg', alt: 'Cardio equipment at POWER ZONE', number: '06' }
  ],
  gallery: [
    { image: 'assets/power-zone-strength-floor.jpg', alt: 'Strength training floor inside POWER ZONE', label: 'STRENGTH FLOOR', shape: 'gallery-large' },
    { image: 'assets/power-zone-free-weights.jpg', alt: 'Dumbbell area inside POWER ZONE', label: 'FREE WEIGHTS', shape: '' },
    { image: 'assets/power-zone-cardio.jpg', alt: 'Cardio training area inside POWER ZONE', label: 'CARDIO ZONE', shape: '' },
    { image: 'assets/power-zone-reception.jpg', alt: 'POWER ZONE reception and welcome area', label: 'WELCOME AREA', shape: 'gallery-wide' },
    { image: 'assets/power-zone-changing-room.jpg', alt: 'Changing and shower area at POWER ZONE', label: 'CHANGING AREA', shape: '' }
  ],
  trainers: [
    { name: 'Trainer profile', specialty: 'Specialization to be confirmed', image: 'https://images.unsplash.com/photo-1534368270820-9de3d8053204?auto=format&fit=crop&w=900&q=82', alt: 'Placeholder portrait for future trainer profile' },
    { name: 'Trainer profile', specialty: 'Specialization to be confirmed', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=82', alt: 'Placeholder portrait for future trainer profile' },
    { name: 'Trainer profile', specialty: 'Specialization to be confirmed', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=82', alt: 'Placeholder portrait for future trainer profile' }
  ],
  plans: [
    { name: 'Monthly', duration: '01 MONTH', detail: 'A flexible place to begin.', benefits: ['Access details to be confirmed', 'Terms to be confirmed'], featured: false },
    { name: 'Quarterly', duration: '03 MONTHS', detail: 'Settle into a steady rhythm.', benefits: ['Access details to be confirmed', 'Terms to be confirmed'], featured: false },
    { name: 'Half-yearly', duration: '06 MONTHS', detail: 'Make more room for progress.', benefits: ['Access details to be confirmed', 'Terms to be confirmed'], featured: false },
    { name: 'Annual', duration: '12 MONTHS', detail: 'Commit to the long game.', benefits: ['Access details to be confirmed', 'Terms to be confirmed'], featured: true }
  ]
};
