import { RideDetails } from '../components/rides/types';
import { userProfile } from './profile';
import { enrichRideCollection } from '../utils/rideDisplay';

const novaOwner = {
  id: userProfile.id,
  name: userProfile.fullName,
  handle: userProfile.handle,
  avatarUrl: userProfile.avatarUrl,
};

const crewOwners = {
  nova: novaOwner,
  mila: {
    id: 'rider-mila-cho',
    name: 'Mila Cho',
    handle: '@milacho',
    avatarUrl: undefined,
  },
  dax: {
    id: 'rider-dax-rojas',
    name: 'Dax Rojas',
    handle: '@daxrides',
    avatarUrl: undefined,
  },
  theo: {
    id: 'rider-theo-banks',
    name: 'Theo Banks',
    handle: '@theobanks',
    avatarUrl: undefined,
  },
};

export const userUpcomingRide: RideDetails = {
  id: 'ride-upcoming-aurora-sprint',
  slug: 'sunrise-sprint-bear-mountain',
  name: 'Sunrise Sprint',
  summary: 'Golden-hour push to Bear Mountain with espresso summit cooldown and regroup at the overlook.',
  category: 'upcoming',
  status: 'confirmed',
  date: 'Sat • Jul 06',
  time: '05:30 AM',
  route: 'Hudson Parkway → Bear Mountain Overlook',
  distance: '76 km loop',
  intensity: 'Group Pace',
  spots: '4 spots left',
  tags: ['sunrise', 'espresso stop', 'bear mountain'],
  owner: crewOwners.nova,
  capacity: {
    totalSlots: 12,
    reservedSlots: 8,
    waitlistCount: 2,
  },
  metadata: {
    timezone: 'America/New_York',
    dateISO: '2024-07-06',
    meetupISO: '2024-07-06T05:30:00-04:00',
    createdISO: '2024-05-18T22:10:12-04:00',
  },
  metrics: {
    distanceKm: 76,
    estimatedDurationMinutes: 205,
    elevationGainM: 1040,
  },
  details: {
    meet: 'Pier 57 loading zone • 05:10 AM staging',
    support: 'Moto escort + mobile mechanic trail car',
    fuel: 'Hydration drop at km 38 • espresso stop at summit',
    terrain: 'Rolling climbs, exposed ridge with sunrise crosswinds',
    notes:
      'Layer up for a chill rollout—pace locks in quick and regroup happens twice. Bright lights required for pre-dawn city exit.',
    gear: 'Thermal base layer, clear visor, compact rain shell in tail bag.',
  },
};

export const upcomingRides: RideDetails[] = [
  userUpcomingRide,
  {
    id: 'ride-upcoming-midnight-apex',
    slug: 'midnight-apex-harriman',
    name: 'Midnight Apex',
    summary: 'Nocturnal twisties through Harriman with dual-beam requirements and sweep support.',
    category: 'upcoming',
    status: 'confirmed',
    date: 'Thu • Jul 11',
    time: '11:45 PM',
    route: 'Chelsea Piers → Harriman Backroads',
    distance: '54 km technical',
    intensity: 'Fast Roll',
    spots: '3 spots left',
    tags: ['night ride', 'harriman', 'fast roll'],
    owner: crewOwners.mila,
    capacity: {
      totalSlots: 10,
      reservedSlots: 7,
      waitlistCount: 1,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-07-11',
      meetupISO: '2024-07-11T23:45:00-04:00',
      createdISO: '2024-06-02T19:41:05-04:00',
    },
    metrics: {
      distanceKm: 54,
      estimatedDurationMinutes: 160,
      elevationGainM: 580,
    },
    details: {
      meet: 'Pier 63 canopy • 11:15 PM warm-up laps',
      support: 'Lead car with auxiliary lighting + sweep van',
      fuel: 'Mid-ride refuel at 00:45 • cold brew + chews',
      terrain: 'Technical switchbacks, low-light backroads, light gravel patches',
      notes:
        'Bring dual beams and reflective layers. Expect negative splits with two attack zones; regroup on Harriman Overlook.',
      gear: 'High-vis overlays, dual headlight setup, clear visor required.',
    },
  },
  {
    id: 'ride-upcoming-hudson-drifts',
    slug: 'hudson-river-drifts',
    name: 'Hudson River Drifts',
    summary: 'Sunset cruise out to Nyack with sweeping turns and waterfront cooldown.',
    category: 'upcoming',
    status: 'waitlisted',
    date: 'Wed • Jul 17',
    time: '06:10 PM',
    route: 'West Side Highway → Nyack Pier',
    distance: '88 km sweep',
    intensity: 'Tempo Cruise',
    spots: 'Waitlist open',
    tags: ['sunset', 'nyack', 'tempo'],
    owner: crewOwners.theo,
    capacity: {
      totalSlots: 14,
      reservedSlots: 14,
      waitlistCount: 5,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-07-17',
      meetupISO: '2024-07-17T18:10:00-04:00',
      createdISO: '2024-06-09T12:32:44-04:00',
      updatedISO: '2024-06-19T09:58:10-04:00',
    },
    metrics: {
      distanceKm: 88,
      estimatedDurationMinutes: 230,
    },
    details: {
      meet: 'Intrepid Museum lot • 05:35 PM muster + safety check',
      support: 'Two sweep riders, on-call chase van in Fort Lee',
      fuel: 'Fuel stop at km 56 • artisan lemonade + hand pies',
      terrain: 'Smooth parkway sweepers, one steel-grate bridge, harbor crosswinds',
      notes:
        'Keep the formation tight over the bridge grates. Waitlist riders notified 24 hrs prior depending on weather.',
      gear: 'Mesh jacket, tinted visor ok until sunset, pack extra base layers.',
    },
  },
];

export const nearbyRides: RideDetails[] = [
  {
    id: 'ride-nearby-soho-espresso',
    slug: 'soho-espresso-run',
    name: 'SoHo Espresso Run',
    summary: 'Easy glide through SoHo cobbles to a DUMBO bridge photo finish.',
    category: 'nearby',
    status: 'confirmed',
    route: 'Broome St → DUMBO Bridge',
    distance: '4 km city loop',
    vibe: 'Easy Cruise',
    start: 'Tonight • 7:15 PM',
    tags: ['espresso', 'cobbles', 'sunset'],
    owner: crewOwners.dax,
    capacity: {
      totalSlots: 16,
      reservedSlots: 9,
      waitlistCount: 0,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-06-21',
      meetupISO: '2024-06-21T19:15:00-04:00',
      createdISO: '2024-06-12T07:22:11-04:00',
    },
    details: {
      meet: 'Sweeper Coffee • 6:55 PM espresso shot + rollout brief',
      support: 'Ride captains Kiki & Dax • sweeper scooter on standby',
      fuel: 'Complimentary espresso pull + pastry bite before rollout',
      terrain: 'Cobblestone alleys, Flatiron lanes, bridge climb finish',
      notes:
        'Casual clip-in; lights on steady beam. We pause for photos on the bridge—keep cadence smooth through cobbles.',
      gear: 'Lightweight jacket, steady-beam lights, camera straps if shooting.',
    },
    metrics: {
      distanceKm: 4,
      estimatedDurationMinutes: 45,
    },
  },
  {
    id: 'ride-nearby-brooklyn-waterfront',
    slug: 'brooklyn-waterfront-cruise',
    name: 'Brooklyn Waterfront',
    summary: 'Scenic pace from Greenpoint to the Navy Yard with waterfront sunset views.',
    category: 'nearby',
    status: 'confirmed',
    route: 'Greenpoint → Navy Yard Boardwalk',
    distance: '7 km shoreline',
    vibe: 'Scenic Pace',
    start: 'Sun • 3:00 PM',
    tags: ['brooklyn', 'waterfront', 'scenic'],
    owner: crewOwners.nova,
    capacity: {
      totalSlots: 18,
      reservedSlots: 12,
      waitlistCount: 0,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-06-23',
      meetupISO: '2024-06-23T15:00:00-04:00',
      createdISO: '2024-06-05T15:54:03-04:00',
    },
    details: {
      meet: 'Transmitter Park lawn • 2:30 PM lounge-in and warmup',
      support: 'Ride lead Tori • cargo bike with cooler + first aid',
      fuel: 'Citrus hydration + locally baked bites at Navy Yard stop',
      terrain: 'Waterfront flats, boardwalk timber, breezy harbor stretch',
      notes:
        'Bring sunscreen and casual layers. Plenty of photo pauses—expect mellow pacing with wide lanes.',
      gear: 'Light gloves, SPF, Polaroid if you have one.',
    },
    metrics: {
      distanceKm: 7,
      estimatedDurationMinutes: 90,
    },
  },
  {
    id: 'ride-nearby-battery-dash',
    slug: 'battery-park-dash',
    name: 'Battery Park Dash',
    summary: 'Urban sprint looping FiDi and the Holland Tunnel cycle lanes.',
    category: 'nearby',
    status: 'confirmed',
    route: 'FiDi → Holland Tunnel Loop',
    distance: '9 km surge',
    vibe: 'Urban Sprint',
    start: 'Tue • 8:40 PM',
    tags: ['night', 'fidi', 'sprint'],
    owner: crewOwners.mila,
    capacity: {
      totalSlots: 14,
      reservedSlots: 11,
      waitlistCount: 0,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-06-25',
      meetupISO: '2024-06-25T20:40:00-04:00',
      createdISO: '2024-06-11T21:08:37-04:00',
    },
    details: {
      meet: 'Oculus plaza • 8:10 PM rollout drills and light check',
      support: 'Lead moto with comms + volunteer marshals at junctions',
      fuel: 'Electrolyte shots pre-ride • cold towels at finish',
      terrain: 'Fast city straights, tunnel-side surge, tight downtown corners',
      notes:
        'Fast-clip ride—wear high-vis and run loud bells. Expect two sprint laps with regroup beside West St cycle track.',
      gear: 'High-vis vest, loud bell, hybrid tires recommended.',
    },
    metrics: {
      distanceKm: 9,
      estimatedDurationMinutes: 75,
    },
  },
  {
    id: 'ride-nearby-harlem-hill-repeats',
    slug: 'harlem-hill-repeats',
    name: 'Harlem Hill Repeats',
    summary: 'Interval training on Harlem Hill with coaching on corner exit speed.',
    category: 'nearby',
    status: 'confirmed',
    route: 'Central Park North Loop',
    distance: '12 km intervals',
    vibe: 'Coached Session',
    start: 'Thu • 6:10 AM',
    tags: ['training', 'central park', 'intervals'],
    owner: crewOwners.theo,
    capacity: {
      totalSlots: 10,
      reservedSlots: 6,
      waitlistCount: 0,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-06-27',
      meetupISO: '2024-06-27T06:10:00-04:00',
      createdISO: '2024-06-14T06:55:28-04:00',
    },
    details: {
      meet: '110th St & Adam Clayton Powell Jr Blvd • 5:50 AM stretch-up',
      support: 'Coach-led with corner marshals • hydration drop every other lap',
      fuel: 'Electrolyte mix at base camp • cold brew at cooldown',
      terrain: 'Punchy park climb, decreasing radius corners, slick spots in shade',
      notes:
        'Bring two water bottles and soft-compound tires. Corner drills run clockwise for first half, counter for the second.',
      gear: 'Clip-on lights for roll in, lightweight layers, tire pressure gauges.',
    },
    metrics: {
      distanceKm: 12,
      estimatedDurationMinutes: 95,
      elevationGainM: 420,
    },
  },
];

export const createdRides: RideDetails[] = [
  {
    id: 'ride-created-coastal-sweep',
    slug: 'coastal-sweep-pilot',
    name: 'Coastal Sweep Pilot',
    summary: 'Beta route testing for the fall coastal series with coffee stop scouting.',
    category: 'created',
    status: 'draft',
    date: 'Sat • Aug 03',
    time: '07:00 AM',
    route: 'Dumbo Pier → Rockaway Boardwalk',
    distance: '118 km scout',
    intensity: 'Endurance Roll',
    spots: 'Drafting crew • 6 of 10 locked',
    tags: ['route scout', 'beta', 'coastal'],
    owner: crewOwners.nova,
    capacity: {
      totalSlots: 10,
      reservedSlots: 6,
      waitlistCount: 0,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-08-03',
      meetupISO: '2024-08-03T07:00:00-04:00',
      createdISO: '2024-06-15T08:44:31-04:00',
      updatedISO: '2024-06-20T09:12:55-04:00',
    },
    metrics: {
      distanceKm: 118,
      estimatedDurationMinutes: 320,
    },
    details: {
      meet: 'Empire Stores loading dock • 6:30 AM equipment check',
      support: 'Chase van with spare wheels • comms on Crew Channel 2',
      fuel: 'Scouting Flatbush roastery + Rockaway smoothie stop',
      terrain: 'Urban rollout, coastal crosswinds, sand drift near boardwalk',
      notes:
        'Draft route only. Mark pavement hazards and note service options. Recording via GoPro is encouraged for route review.',
      gear: 'Action cam mounts, extra tubes, mid-layer for coastal winds.',
    },
  },
  {
    id: 'ride-created-night-shift',
    slug: 'night-shift-navigator',
    name: 'Night Shift Navigator',
    summary: 'Invite-only night training for new sweep captains before the autumn roster.',
    category: 'created',
    status: 'published',
    date: 'Fri • Aug 16',
    time: '10:30 PM',
    route: 'Hudson Yards → Bronx Moto Range',
    distance: '42 km drills',
    intensity: 'Control Clinic',
    spots: 'Invite-only • 8 of 12 confirmed',
    tags: ['training', 'night ops', 'sweep'],
    owner: crewOwners.nova,
    capacity: {
      totalSlots: 12,
      reservedSlots: 8,
      waitlistCount: 3,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-08-16',
      meetupISO: '2024-08-16T22:30:00-04:00',
      createdISO: '2024-06-10T21:20:18-04:00',
      updatedISO: '2024-06-22T07:04:40-04:00',
    },
    metrics: {
      distanceKm: 42,
      estimatedDurationMinutes: 180,
    },
    details: {
      meet: 'Hudson Yards plaza • 10:00 PM comms check + roles briefing',
      support: 'Dedicated sweep lead • EMT on stand-by at Bronx range',
      fuel: 'Night shift fuel kit provided • hot chocolate finish',
      terrain: 'City tunnels, controlled range drills, late-night traffic pockets',
      notes:
        'Helmets with comms required. Drill cards distributed on-site; expect staggered departures and scenario rotations.',
      gear: 'Helmet comms, reflective overlays, programmable beacons.',
    },
  },
  {
    id: 'ride-created-espresso-social',
    slug: 'espresso-social-pop-up',
    name: 'Espresso Social Pop-Up',
    summary: 'Pop-up social ride blueprint pairing boutique cafés with mellow laps.',
    category: 'created',
    status: 'draft',
    date: 'Sun • Sep 08',
    time: '09:15 AM',
    route: 'SoHo → Williamsburg → Long Island City',
    distance: '36 km social',
    intensity: 'Cafe Pace',
    spots: 'Planning • 5 partner cafés shortlisted',
    tags: ['social', 'espresso', 'partners'],
    owner: crewOwners.nova,
    capacity: {
      totalSlots: 20,
      reservedSlots: 5,
      waitlistCount: 0,
    },
    metadata: {
      timezone: 'America/New_York',
      dateISO: '2024-09-08',
      meetupISO: '2024-09-08T09:15:00-04:00',
      createdISO: '2024-06-18T11:48:02-04:00',
    },
    metrics: {
      distanceKm: 36,
      estimatedDurationMinutes: 150,
    },
    details: {
      meet: 'La Cabra SoHo • 8:45 AM tasting + hospitality briefing',
      support: 'Partners on coordination call • photo team tbd',
      fuel: 'Coffee flights at each stop • pastry pairing survey',
      terrain: 'City lanes, protected bike paths, ferry optional connector',
      notes:
        'Document service flow, note partner needs, and capture social moments for launch deck. Final partner roster locks two weeks prior.',
      gear: 'Crew polos, camera equipment, sample kits for partners.',
    },
  },
];

export const rideCollections = {
  upcoming: enrichRideCollection(
    upcomingRides.map((ride) => ({
      ...ride,
      maxRiders: ride.capacity.totalSlots,
      meetupISO: ride.metadata.meetupISO,
      dateISO: ride.metadata.dateISO,
    }))
  ),
  nearby: enrichRideCollection(
    nearbyRides.map((ride) => ({
      ...ride,
      maxRiders: ride.capacity.totalSlots,
      meetupISO: ride.metadata.meetupISO,
      dateISO: ride.metadata.dateISO,
    }))
  ),
  created: enrichRideCollection(
    createdRides.map((ride) => ({
      ...ride,
      maxRiders: ride.capacity.totalSlots,
      meetupISO: ride.metadata.meetupISO,
      dateISO: ride.metadata.dateISO,
    }))
  ),
  featuredUpcoming: enrichRideCollection([
    {
      ...userUpcomingRide,
      maxRiders: userUpcomingRide.capacity.totalSlots,
      meetupISO: userUpcomingRide.metadata.meetupISO,
      dateISO: userUpcomingRide.metadata.dateISO,
    },
  ])[0],
};
