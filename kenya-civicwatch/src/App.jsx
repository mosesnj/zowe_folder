import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  MapPin,
  UserCheck,
  BookOpen,
  PlusCircle,
  X,
  Building2,
  Layers,
  Compass,
  LogOut,
  ShieldCheck,
  Filter,
  FolderKanban,
  Scale,
  CheckCircle2,
  Clock,
  BarChart3,
  ChevronUp,
  ChevronDown,
  Users,
  Satellite
} from 'lucide-react';

/**
 * CONSTITUTION OF KENYA (2010) LEADERSHIP ROLES
 * Structured according to the devolved & national tiers of government.
 */
const CONSTITUTIONAL_ROLES = {
  Governor: {
    key: 'Governor',
    title: 'County Governor',
    shortTitle: 'Governor',
    article: 'Articles 179 & 180 — Constitution of Kenya (2010)',
    tier: 'County Executive (47 Counties)',
    fund: 'County Equitable Share & Own-Source Revenue',
    summary:
      'Chief Executive Officer of the county government. Chairs the County Executive Committee, implements county and national legislation, manages the county public service, coordinates county development plans, and assents to county bills.',
    responsibilities: [
      'Heads the County Executive Committee and appoints CEC Members',
      'Executes county infrastructure, health, agriculture, and trade budgets',
      'Represents the county in national and intergovernmental forums'
    ]
  },
  Senator: {
    key: 'Senator',
    title: 'Senator',
    shortTitle: 'Senator',
    article: 'Article 96 — Constitution of Kenya (2010)',
    tier: 'Senate / County Oversight (47 Counties)',
    fund: 'Senate Oversight Mandate (Division of Revenue)',
    summary:
      'Represents the county in the Senate and serves to protect the interests of the counties and their governments. Participates in law-making concerning counties and determines the allocation of national revenue among counties.',
    responsibilities: [
      'Exercises oversight over national revenue allocated to county governments',
      'Votes on the County Allocation of Revenue Bill and Division of Revenue Bill',
      'Participates in considering and determining impeachment resolutions'
    ]
  },
  WomanRep: {
    key: 'WomanRep',
    title: 'County Woman Representative',
    shortTitle: 'Woman Rep',
    article: 'Article 97(1)(b) — Constitution of Kenya (2010)',
    tier: 'National Assembly / County-Wide (47 Counties)',
    fund: 'National Government Affirmative Action Fund (NGAAF)',
    summary:
      'Elected to the National Assembly from each of the 47 counties to promote gender equity, represent special interest groups (women, youth, persons with disabilities), and oversee affirmative action development funds.',
    responsibilities: [
      'Champions legislation protecting women, youth, and vulnerable groups',
      'Oversees NGAAF socio-economic empowerment and bursary initiatives',
      'Represents county-wide interests in the National Assembly'
    ]
  },
  MP: {
    key: 'MP',
    title: 'Member of Parliament (MP)',
    shortTitle: 'MP',
    article: 'Articles 95 & 97(1)(a) — Constitution of Kenya (2010)',
    tier: 'Constituency / Sub-County (290 Constituencies)',
    fund: 'National Government Constituencies Development Fund (NG-CDF)',
    summary:
      'Represents a single-member constituency in the National Assembly. Enacts national legislation, determines allocation of national revenue across levels of government, and oversees national state organs and NG-CDF projects.',
    responsibilities: [
      'Enacts national laws and scrutinizes national government expenditure',
      'Oversees NG-CDF education, security, and local infrastructure projects',
      'Deliberates on and resolves issues of concern to constituents'
    ]
  },
  MCA: {
    key: 'MCA',
    title: 'Member of County Assembly (MCA)',
    shortTitle: 'MCA',
    article: 'Articles 177 & 185 — Constitution of Kenya (2010)',
    tier: 'Electoral Ward (1,450 Wards)',
    fund: 'County Ward Development & County Assembly Oversight',
    summary:
      'Represents an electoral ward in the County Assembly. Enacts county laws, vets nominees for County Executive Committee appointments, approves county budgets, and exercises direct oversight over the County Executive.',
    responsibilities: [
      'Passes county legislation and approves the County Annual Development Plan',
      'Conducts grassroots oversight of ward-level county projects',
      'Maintains close consultation with ward residents on local priorities'
    ]
  }
};

/**
 * ALL 47 COUNTIES OF KENYA (CODES 001 TO 047)
 * Includes official code, name, headquarters, region, center coords, sub-counties, and polygon boundaries.
 */
const COUNTIES_DATA = [
  {
    code: '001',
    name: 'Mombasa',
    capital: 'Mombasa City',
    region: 'Coast',
    image: 'https://images.unsplash.com/photo-1596005554384-d293674c91d7?auto=format&fit=crop&w=600&q=80',
    coords: [-4.0435, 39.6682],
    zoom: 12,
    subCounties: ['Mvita', 'Nyali', 'Kisauni', 'Likoni', 'Changamwe', 'Jomvu'],
    polygon: [
      [-3.925, 39.615],
      [-3.935, 39.745],
      [-4.045, 39.735],
      [-4.145, 39.665],
      [-4.125, 39.565],
      [-4.015, 39.555]
    ]
  },
  {
    code: '002',
    name: 'Kwale',
    capital: 'Kwale Town',
    region: 'Coast',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    coords: [-4.1737, 39.4521],
    zoom: 9,
    subCounties: ['Matuga', 'Msambweni', 'Lungalunga', 'Kinango'],
    polygon: [
      [-3.56, 38.88],
      [-3.92, 39.52],
      [-4.14, 39.65],
      [-4.67, 39.37],
      [-4.55, 38.84],
      [-3.95, 38.78]
    ]
  },
  {
    code: '003',
    name: 'Kilifi',
    capital: 'Kilifi Town',
    region: 'Coast',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    coords: [-3.6305, 39.8499],
    zoom: 9,
    subCounties: ['Kilifi North', 'Kilifi South', 'Malindi', 'Magarini', 'Ganze', 'Kaloleni', 'Rabai'],
    polygon: [
      [-2.785, 39.425],
      [-2.865, 40.165],
      [-3.925, 39.755],
      [-3.985, 39.465],
      [-3.455, 39.285]
    ]
  },
  {
    code: '004',
    name: 'Tana River',
    capital: 'Hola',
    region: 'Coast',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
    coords: [-1.5000, 40.0333],
    zoom: 8,
    subCounties: ['Garsen', 'Galole', 'Bura'],
    polygon: [
      [-0.35, 38.75],
      [-0.45, 40.25],
      [-2.55, 40.55],
      [-2.75, 39.45],
      [-1.85, 38.85]
    ]
  },
  {
    code: '005',
    name: 'Lamu',
    capital: 'Lamu Town',
    region: 'Coast',
    image: 'https://images.unsplash.com/photo-1596005554384-d293674c91d7?auto=format&fit=crop&w=600&q=80',
    coords: [-2.2696, 40.9006],
    zoom: 9,
    subCounties: ['Lamu East', 'Lamu West'],
    polygon: [
      [-1.68, 40.55],
      [-1.72, 41.52],
      [-2.48, 41.05],
      [-2.55, 40.35]
    ]
  },
  {
    code: '006',
    name: 'Taita-Taveta',
    capital: 'Mwatate',
    region: 'Coast',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80',
    coords: [-3.3161, 38.4850],
    zoom: 9,
    subCounties: ['Taveta', 'Wundanyi', 'Mwatate', 'Voi'],
    polygon: [
      [-2.72, 37.65],
      [-2.85, 39.05],
      [-3.85, 38.95],
      [-3.95, 37.68],
      [-3.32, 37.55]
    ]
  },
  {
    code: '007',
    name: 'Garissa',
    capital: 'Garissa Town',
    region: 'North Eastern',
    image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=600&q=80',
    coords: [-0.4532, 39.6461],
    zoom: 8,
    subCounties: ['Garissa Township', 'Balambala', 'Lagdera', 'Dadaab', 'Fafi', 'Ijara'],
    polygon: [
      [0.85, 38.95],
      [0.82, 40.98],
      [-1.65, 41.05],
      [-1.68, 39.95],
      [-0.35, 39.15]
    ]
  },
  {
    code: '008',
    name: 'Wajir',
    capital: 'Wajir Town',
    region: 'North Eastern',
    image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=600&q=80',
    coords: [1.7471, 40.0573],
    zoom: 8,
    subCounties: ['Wajir North', 'Wajir East', 'Tarbaj', 'Wajir West', 'Eldas', 'Wajir South'],
    polygon: [
      [3.55, 39.15],
      [3.45, 40.98],
      [0.82, 40.98],
      [0.85, 38.95],
      [2.15, 38.92]
    ]
  },
  {
    code: '009',
    name: 'Mandera',
    capital: 'Mandera Town',
    region: 'North Eastern',
    image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=600&q=80',
    coords: [3.9373, 41.8569],
    zoom: 8,
    subCounties: ['Mandera West', 'Banissa', 'Mandera North', 'Mandera South', 'Mandera East', 'Lafey'],
    polygon: [
      [4.22, 39.85],
      [3.95, 41.88],
      [2.45, 41.15],
      [2.55, 39.85]
    ]
  },
  {
    code: '010',
    name: 'Marsabit',
    capital: 'Marsabit Town',
    region: 'Eastern',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80',
    coords: [2.3347, 37.9942],
    zoom: 8,
    subCounties: ['Moyale', 'North Horr', 'Saku', 'Laisamis'],
    polygon: [
      [4.45, 36.15],
      [3.65, 39.15],
      [1.45, 38.85],
      [1.35, 36.65],
      [2.85, 36.25]
    ]
  },
  {
    code: '011',
    name: 'Isiolo',
    capital: 'Isiolo Town',
    region: 'Eastern',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
    coords: [0.3546, 37.5822],
    zoom: 8,
    subCounties: ['Isiolo North', 'Isiolo South'],
    polygon: [
      [1.45, 37.15],
      [1.35, 39.15],
      [0.15, 39.05],
      [0.25, 37.12]
    ]
  },
  {
    code: '012',
    name: 'Meru',
    capital: 'Meru Town',
    region: 'Eastern',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [0.0470, 37.6498],
    zoom: 9,
    subCounties: ['Igembe South', 'Igembe Central', 'Igembe North', 'Tigania West', 'Tigania East', 'North Imenti', 'Buuri', 'Central Imenti', 'South Imenti'],
    polygon: [
      [0.65, 37.25],
      [0.58, 38.35],
      [-0.22, 38.25],
      [-0.25, 37.22]
    ]
  },
  {
    code: '013',
    name: 'Tharaka-Nithi',
    capital: 'Kathwana',
    region: 'Eastern',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.2965, 37.7238],
    zoom: 10,
    subCounties: ['Maara', 'Chuka/Igambang’ombe', 'Tharaka'],
    polygon: [
      [-0.08, 37.45],
      [-0.12, 38.25],
      [-0.48, 38.18],
      [-0.45, 37.45]
    ]
  },
  {
    code: '014',
    name: 'Embu',
    capital: 'Embu Town',
    region: 'Eastern',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.5388, 37.4596],
    zoom: 10,
    subCounties: ['Manyatta', 'Runyenjes', 'Mbeere South', 'Mbeere North'],
    polygon: [
      [-0.35, 37.32],
      [-0.42, 37.98],
      [-0.85, 37.92],
      [-0.82, 37.32]
    ]
  },
  {
    code: '015',
    name: 'Kitui',
    capital: 'Kitui Town',
    region: 'Eastern',
    image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=600&q=80',
    coords: [-1.3670, 38.0106],
    zoom: 8,
    subCounties: ['Mwingi North', 'Mwingi West', 'Mwingi Central', 'Kitui West', 'Kitui Rural', 'Kitui Central', 'Kitui East', 'Kitui South'],
    polygon: [
      [-0.35, 37.85],
      [-0.45, 38.95],
      [-2.95, 38.85],
      [-2.85, 37.85]
    ]
  },
  {
    code: '016',
    name: 'Machakos',
    capital: 'Machakos Town',
    region: 'Eastern',
    image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=600&q=80',
    coords: [-1.5177, 37.2634],
    zoom: 9,
    subCounties: ['Masinga', 'Yatta', 'Kangundo', 'Matungulu', 'Kathiani', 'Mavoko', 'Machakos Town', 'Mwala'],
    polygon: [
      [-0.885, 37.225],
      [-0.955, 37.765],
      [-1.685, 37.725],
      [-1.825, 37.185],
      [-1.415, 36.935],
      [-1.215, 37.045]
    ]
  },
  {
    code: '017',
    name: 'Makueni',
    capital: 'Wote',
    region: 'Eastern',
    image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=600&q=80',
    coords: [-1.8041, 37.6203],
    zoom: 9,
    subCounties: ['Mbooni', 'Kilome', 'Kaiti', 'Makueni', 'Kibwezi West', 'Kibwezi East'],
    polygon: [
      [-1.55, 37.15],
      [-1.65, 38.25],
      [-2.95, 38.28],
      [-2.85, 37.35]
    ]
  },
  {
    code: '018',
    name: 'Nyandarua',
    capital: 'Ol Kalou',
    region: 'Central',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.2647, 36.3788],
    zoom: 9,
    subCounties: ['Kinangop', 'Kipipiri', 'Ol Kalou', 'Ol Jorok', 'Ndaragwa'],
    polygon: [
      [0.08, 36.18],
      [0.05, 36.68],
      [-0.85, 36.68],
      [-0.82, 36.22]
    ]
  },
  {
    code: '019',
    name: 'Nyeri',
    capital: 'Nyeri Town',
    region: 'Central',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.4197, 36.9511],
    zoom: 10,
    subCounties: ['Tetu', 'Kieni', 'Mathira', 'Othaya', 'Mukurweini', 'Nyeri Town'],
    polygon: [
      [-0.05, 36.62],
      [-0.08, 37.28],
      [-0.65, 37.25],
      [-0.62, 36.62]
    ]
  },
  {
    code: '020',
    name: 'Kirinyaga',
    capital: 'Kerugoya',
    region: 'Central',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.4989, 37.2803],
    zoom: 10,
    subCounties: ['Mwea', 'Gichugu', 'Ndia', 'Kirinyaga Central'],
    polygon: [
      [-0.22, 37.15],
      [-0.25, 37.48],
      [-0.75, 37.45],
      [-0.72, 37.15]
    ]
  },
  {
    code: '021',
    name: 'Murang’a',
    capital: 'Murang’a Town',
    region: 'Central',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.7839, 37.0400],
    zoom: 10,
    subCounties: ['Kangema', 'Mathioya', 'Kiharu', 'Kigumo', 'Maragwa', 'Kandara', 'Gatanga'],
    polygon: [
      [-0.58, 36.68],
      [-0.62, 37.35],
      [-1.05, 37.32],
      [-1.02, 36.68]
    ]
  },
  {
    code: '022',
    name: 'Kiambu',
    capital: 'Kiambu Town',
    region: 'Central',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-1.1714, 36.8356],
    zoom: 10,
    subCounties: ['Gatundu South', 'Gatundu North', 'Juja', 'Thika Town', 'Ruiru', 'Githunguri', 'Kiambu', 'Kiambaa', 'Kabete', 'Kikuyu', 'Limuru', 'Lari'],
    polygon: [
      [-0.845, 36.565],
      [-0.885, 37.215],
      [-1.165, 37.245],
      [-1.168, 36.885],
      [-1.215, 36.695],
      [-1.125, 36.525]
    ]
  },
  {
    code: '023',
    name: 'Turkana',
    capital: 'Lodwar',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80',
    coords: [3.1167, 35.6000],
    zoom: 7,
    subCounties: ['Turkana North', 'Turkana West', 'Turkana Central', 'Loima', 'Turkana South', 'Turkana East'],
    polygon: [
      [5.05, 34.45],
      [4.55, 36.45],
      [1.65, 36.35],
      [1.75, 34.95],
      [3.45, 34.35]
    ]
  },
  {
    code: '024',
    name: 'West Pokot',
    capital: 'Kapenguria',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80',
    coords: [1.2389, 35.1119],
    zoom: 9,
    subCounties: ['Kapenguria', 'Sigor', 'Kacheliba', 'Pokot South'],
    polygon: [
      [2.15, 34.85],
      [2.05, 35.75],
      [1.05, 35.65],
      [1.12, 34.92]
    ]
  },
  {
    code: '025',
    name: 'Samburu',
    capital: 'Maralal',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
    coords: [1.0967, 36.6981],
    zoom: 8,
    subCounties: ['Samburu West', 'Samburu North', 'Samburu East'],
    polygon: [
      [2.15, 36.35],
      [2.05, 37.95],
      [0.65, 37.85],
      [0.68, 36.38]
    ]
  },
  {
    code: '026',
    name: 'Trans Nzoia',
    capital: 'Kitale',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80',
    coords: [1.0157, 35.0062],
    zoom: 10,
    subCounties: ['Kwanza', 'Endebess', 'Saboti', 'Kiminini', 'Cherangany'],
    polygon: [
      [1.25, 34.65],
      [1.22, 35.32],
      [0.82, 35.28],
      [0.85, 34.68]
    ]
  },
  {
    code: '027',
    name: 'Uasin Gishu',
    capital: 'Eldoret City',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80',
    coords: [0.5143, 35.2698],
    zoom: 10,
    subCounties: ['Soy', 'Turbo', 'Moiben', 'Ainabkoi', 'Kapseret', 'Kesses'],
    polygon: [
      [0.885, 35.025],
      [0.915, 35.545],
      [0.365, 35.625],
      [0.145, 35.345],
      [0.245, 34.985],
      [0.585, 34.945]
    ]
  },
  {
    code: '028',
    name: 'Elgeyo-Marakwet',
    capital: 'Iten',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80',
    coords: [0.6703, 35.5081],
    zoom: 9,
    subCounties: ['Marakwet East', 'Marakwet West', 'Keiyo North', 'Keiyo South'],
    polygon: [
      [1.25, 35.32],
      [1.22, 35.75],
      [0.22, 35.68],
      [0.25, 35.35]
    ]
  },
  {
    code: '029',
    name: 'Nandi',
    capital: 'Kapsabet',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [0.2036, 35.1050],
    zoom: 10,
    subCounties: ['Tinderet', 'Aldai', 'Nandi Hills', 'Chesumei', 'Emgwen', 'Mosop'],
    polygon: [
      [0.52, 34.82],
      [0.48, 35.35],
      [-0.08, 35.32],
      [-0.05, 34.78]
    ]
  },
  {
    code: '030',
    name: 'Baringo',
    capital: 'Kabarnet',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
    coords: [0.4919, 35.7430],
    zoom: 9,
    subCounties: ['Tiaty', 'Baringo North', 'Baringo Central', 'Baringo South', 'Mogotio', 'Eldama Ravine'],
    polygon: [
      [1.45, 35.65],
      [1.38, 36.35],
      [-0.12, 36.22],
      [-0.08, 35.58]
    ]
  },
  {
    code: '031',
    name: 'Laikipia',
    capital: 'Rumuruti',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
    coords: [0.3606, 36.7819],
    zoom: 9,
    subCounties: ['Laikipia West', 'Laikipia East', 'Laikipia North'],
    polygon: [
      [0.75, 36.25],
      [0.72, 37.35],
      [-0.05, 37.25],
      [-0.02, 36.22]
    ]
  },
  {
    code: '032',
    name: 'Nakuru',
    capital: 'Nakuru City',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
    coords: [-0.3031, 36.0800],
    zoom: 9,
    subCounties: ['Molo', 'Njoro', 'Naivasha', 'Gilgil', 'Kuresoi South', 'Kuresoi North', 'Subukia', 'Rongai', 'Bahati', 'Nakuru Town West', 'Nakuru Town East'],
    polygon: [
      [0.185, 35.685],
      [0.225, 36.325],
      [-0.255, 36.585],
      [-0.865, 36.495],
      [-0.955, 35.985],
      [-0.455, 35.545]
    ]
  },
  {
    code: '033',
    name: 'Narok',
    capital: 'Narok Town',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80',
    coords: [-1.0875, 35.8771],
    zoom: 8,
    subCounties: ['Kilgoris', 'Emurua Dikirr', 'Narok North', 'Narok East', 'Narok South', 'Narok West'],
    polygon: [
      [-0.55, 34.85],
      [-0.65, 36.35],
      [-2.05, 36.15],
      [-1.75, 34.75]
    ]
  },
  {
    code: '034',
    name: 'Kajiado',
    capital: 'Kajiado Town',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=600&q=80',
    coords: [-1.8524, 36.7768],
    zoom: 8,
    subCounties: ['Kajiado North', 'Kajiado Central', 'Kajiado East', 'Kajiado West', 'Kajiado South'],
    polygon: [
      [-1.25, 36.15],
      [-1.35, 37.65],
      [-3.15, 37.65],
      [-2.15, 36.05]
    ]
  },
  {
    code: '035',
    name: 'Kericho',
    capital: 'Kericho Town',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.3689, 35.2863],
    zoom: 10,
    subCounties: ['Kipkelion East', 'Kipkelion West', 'Ainamoi', 'Bureti', 'Belgut', 'Sigowet/Soin'],
    polygon: [
      [-0.05, 35.02],
      [-0.08, 35.62],
      [-0.62, 35.55],
      [-0.58, 34.98]
    ]
  },
  {
    code: '036',
    name: 'Bomet',
    capital: 'Bomet Town',
    region: 'Rift Valley',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.7813, 35.3416],
    zoom: 10,
    subCounties: ['Sotik', 'Chepalungu', 'Bomet East', 'Bomet Central', 'Konoin'],
    polygon: [
      [-0.45, 35.05],
      [-0.48, 35.58],
      [-1.05, 35.52],
      [-1.02, 35.02]
    ]
  },
  {
    code: '037',
    name: 'Kakamega',
    capital: 'Kakamega Town',
    region: 'Western',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80',
    coords: [0.2827, 34.7519],
    zoom: 10,
    subCounties: ['Lugari', 'Likuyani', 'Malava', 'Lurambi', 'Navakholo', 'Mumias West', 'Mumias East', 'Matungu', 'Butere', 'Khwisero', 'Shinyalu', 'Ikolomani'],
    polygon: [
      [0.72, 34.45],
      [0.68, 35.08],
      [0.08, 34.98],
      [0.12, 34.42]
    ]
  },
  {
    code: '038',
    name: 'Vihiga',
    capital: 'Mbale',
    region: 'Western',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80',
    coords: [0.0768, 34.7223],
    zoom: 11,
    subCounties: ['Vihiga', 'Sabatia', 'Hamisi', 'Luanda', 'Emuhaya'],
    polygon: [
      [0.18, 34.55],
      [0.16, 34.95],
      [-0.04, 34.92],
      [-0.02, 34.52]
    ]
  },
  {
    code: '039',
    name: 'Bungoma',
    capital: 'Bungoma Town',
    region: 'Western',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80',
    coords: [0.5635, 34.5606],
    zoom: 10,
    subCounties: ['Mt. Elgon', 'Sirisia', 'Kabuchai', 'Bumula', 'Kanduyi', 'Webuye East', 'Webuye West', 'Kimilili', 'Tongaren'],
    polygon: [
      [1.08, 34.35],
      [1.05, 35.02],
      [0.42, 34.95],
      [0.45, 34.32]
    ]
  },
  {
    code: '040',
    name: 'Busia',
    capital: 'Busia Town',
    region: 'Western',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80',
    coords: [0.4608, 34.1115],
    zoom: 10,
    subCounties: ['Teso North', 'Teso South', 'Nambale', 'Matayos', 'Butula', 'Funyula', 'Budalangi'],
    polygon: [
      [0.75, 33.95],
      [0.72, 34.45],
      [0.08, 34.38],
      [0.12, 33.92]
    ]
  },
  {
    code: '041',
    name: 'Siaya',
    capital: 'Siaya Town',
    region: 'Nyanza',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80',
    coords: [0.0612, 34.2881],
    zoom: 10,
    subCounties: ['Ugenya', 'Ugunja', 'Alego Usonga', 'Gem', 'Bondo', 'Rarieda'],
    polygon: [
      [0.32, 33.98],
      [0.28, 34.55],
      [-0.25, 34.48],
      [-0.22, 33.98]
    ]
  },
  {
    code: '042',
    name: 'Kisumu',
    capital: 'Kisumu City',
    region: 'Nyanza',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80',
    coords: [-0.0917, 34.7680],
    zoom: 10,
    subCounties: ['Kisumu East', 'Kisumu West', 'Kisumu Central', 'Seme', 'Nyando', 'Muhoroni', 'Nyakach'],
    polygon: [
      [0.065, 34.485],
      [0.085, 35.145],
      [-0.225, 35.225],
      [-0.385, 34.915],
      [-0.245, 34.565],
      [-0.085, 34.465]
    ]
  },
  {
    code: '043',
    name: 'Homa Bay',
    capital: 'Homa Bay Town',
    region: 'Nyanza',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80',
    coords: [-0.5273, 34.4571],
    zoom: 10,
    subCounties: ['Kasipul', 'Kabondo Kasipul', 'Karachuonyo', 'Rangwe', 'Homa Bay Town', 'Ndhiwa', 'Suba North', 'Suba South'],
    polygon: [
      [-0.28, 34.05],
      [-0.32, 34.95],
      [-0.85, 34.88],
      [-0.82, 34.02]
    ]
  },
  {
    code: '044',
    name: 'Migori',
    capital: 'Migori Town',
    region: 'Nyanza',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80',
    coords: [-1.0634, 34.4731],
    zoom: 10,
    subCounties: ['Rongo', 'Awendo', 'Suna East', 'Suna West', 'Uriri', 'Nyatike', 'Kuria West', 'Kuria East'],
    polygon: [
      [-0.75, 34.05],
      [-0.78, 34.88],
      [-1.38, 34.82],
      [-1.35, 34.02]
    ]
  },
  {
    code: '045',
    name: 'Kisii',
    capital: 'Kisii Town',
    region: 'Nyanza',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.6817, 34.7667],
    zoom: 10,
    subCounties: ['Bonchari', 'South Mugirango', 'Bomachoge Borabu', 'Bobasi', 'Bomachoge Chache', 'Nyaribari Masaba', 'Nyaribari Chache', 'Kitutu Chache North', 'Kitutu Chache South'],
    polygon: [
      [-0.48, 34.62],
      [-0.50, 35.02],
      [-0.95, 34.98],
      [-0.92, 34.58]
    ]
  },
  {
    code: '046',
    name: 'Nyamira',
    capital: 'Nyamira Town',
    region: 'Nyanza',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    coords: [-0.5633, 34.9358],
    zoom: 11,
    subCounties: ['Kitutu Masaba', 'West Mugirango', 'North Mugirango', 'Borabu'],
    polygon: [
      [-0.38, 34.82],
      [-0.40, 35.12],
      [-0.75, 35.08],
      [-0.72, 34.78]
    ]
  },
  {
    code: '047',
    name: 'Nairobi',
    capital: 'Nairobi City',
    region: 'Nairobi',
    image: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?auto=format&fit=crop&w=600&q=80',
    coords: [-1.2864, 36.8172],
    zoom: 11,
    subCounties: ['Westlands', 'Dagoretti North', 'Dagoretti South', 'Lang’ata', 'Kibra', 'Roysambu', 'Kasarani', 'Ruaraka', 'Embakasi South', 'Embakasi North', 'Embakasi Central', 'Embakasi East', 'Embakasi West', 'Makadara', 'Kamukunji', 'Starehe', 'Mathare'],
    polygon: [
      [-1.163, 36.745],
      [-1.168, 36.885],
      [-1.215, 37.045],
      [-1.325, 37.065],
      [-1.415, 36.935],
      [-1.395, 36.735],
      [-1.295, 36.665],
      [-1.215, 36.695]
    ]
  }
];

const REGIONS = ['All', 'Nairobi', 'Coast', 'North Eastern', 'Eastern', 'Central', 'Rift Valley', 'Western', 'Nyanza'];

/**
 * SAMPLE INITIAL DEVELOPMENT PROJECTS ACROSS COUNTIES & ROLES
 */
const INITIAL_PROJECTS = [
  {
    id: 101,
    title: 'Kasarani Level 4 Hospital Maternity & Pediatric Wing',
    costKes: 185000000,
    status: 'Ongoing',
    county: 'Nairobi',
    subCounty: 'Kasarani',
    leaderName: 'Hon. S. Sakaja',
    leaderTitle: 'Governor',
    leaderImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
    coords: [-1.2215, 36.8965],
    description: '120-bed modern maternal care facility with neonatal ICU.'
  },
  {
    id: 102,
    title: 'Mwiki Modern Market & Cold Storage Hub',
    costKes: 68500000,
    status: 'Completed',
    county: 'Nairobi',
    subCounty: 'Kasarani',
    leaderName: 'Hon. R. Njoroge',
    leaderTitle: 'MP',
    leaderImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
    coords: [-1.2355, 36.9155],
    description: 'NG-CDF supported market stalls and solar-powered cold chain.'
  },
  {
    id: 103,
    title: 'Westlands Women & Youth Agribusiness Processing Center',
    costKes: 42000000,
    status: 'Ongoing',
    county: 'Nairobi',
    subCounty: 'Westlands',
    leaderName: 'Hon. E. Passaris',
    leaderTitle: 'WomanRep',
    leaderImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
    coords: [-1.2645, 36.8025],
    description: 'NGAAF value-addition and packaging hub for cooperative groups.'
  },
  {
    id: 104,
    title: 'Clay City Ward Street Lighting & Drainage Upgrade',
    costKes: 18500000,
    status: 'Completed',
    county: 'Nairobi',
    subCounty: 'Kasarani',
    leaderName: 'Hon. M. Mwaura',
    leaderTitle: 'MCA',
    leaderImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80',
    coords: [-1.2165, 36.9045],
    description: 'Solar high-mast floodlights and storm water culverts.'
  },
  {
    id: 105,
    title: 'Nyali Tudor Creek Marine & Ferry Access Pier',
    costKes: 240000000,
    status: 'Ongoing',
    county: 'Mombasa',
    subCounty: 'Nyali',
    leaderName: 'Hon. A. Nassir',
    leaderTitle: 'Governor',
    leaderImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=160&q=80',
    coords: [-4.0345, 39.6845],
    description: 'County commuter ferry terminal and coastal promenade.'
  },
  {
    id: 106,
    title: 'Naivasha Geothermal Industrial Park Access Road',
    costKes: 310000000,
    status: 'Ongoing',
    county: 'Nakuru',
    subCounty: 'Naivasha',
    leaderName: 'Hon. S. Kihika',
    leaderTitle: 'Governor',
    leaderImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80',
    coords: [-0.7172, 36.4310],
    description: 'Bitumen standard dual-carriage link to the Special Economic Zone.'
  },
  {
    id: 107,
    title: 'Kisumu Lakefront Aquaculture & Cold Chain Complex',
    costKes: 156000000,
    status: 'Completed',
    county: 'Kisumu',
    subCounty: 'Kisumu Central',
    leaderName: 'Hon. P. Nyong’o',
    leaderTitle: 'Governor',
    leaderImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80',
    coords: [-0.1022, 34.7519],
    description: 'Fish processing plant and Lake Victoria landing bay.'
  },
  {
    id: 108,
    title: 'Eldoret Kipchoge Keino Stadium Track & Pavilion',
    costKes: 420000000,
    status: 'Ongoing',
    county: 'Uasin Gishu',
    subCounty: 'Kapseret',
    leaderName: 'Hon. J. Bii',
    leaderTitle: 'Governor',
    leaderImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80',
    coords: [0.5125, 35.2795],
    description: 'World Athletics certified tartan track and 15,000-seat stand.'
  }
];

const DEFAULT_LEADER_AVATAR =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80';

export default function App() {
  // Leaflet dynamic readiness & map references
  const [leafletReady, setLeafletReady] = useState(false);
  const [mapError, setMapError] = useState(null);
  const [mapLayerMode, setMapLayerMode] = useState('satellite');
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const satelliteLayerRef = useRef(null);
  const labelsLayerRef = useRef(null);
  const adminLayerRef = useRef(null);
  const polygonLayersRef = useRef({});
  const markersLayerRef = useRef(null);
  // Refs for smooth horizontal scrolling with hidden scrollbars
  const countiesTrackRef = useRef(null);
  const regionsTrackRef = useRef(null);
  const projectsTrackRef = useRef(null);
  // Refs for vertical scrolling with scroll buttons
  const sidePanelScrollRef = useRef(null);
  const leftAnalyticsScrollRef = useRef(null);

  // Filter & Selection State (Default to 047 Nairobi)
  const [selectedCounty, setSelectedCounty] = useState(COUNTIES_DATA[46]);
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedSubCounty, setSelectedSubCounty] = useState('All');
  const [selectedRoleKey, setSelectedRoleKey] = useState('All');
  const [activeGuideRoleKey, setActiveGuideRoleKey] = useState('Governor');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidePanelTab, setSidePanelTab] = useState('constitution');

  // Side Panel & Modals (Visible by default on the right, toggleable on/off)
  const [sidePanelOpen, setSidePanelOpen] = useState(true);
  // Left Spend Analytics Panel (Off by default, toggleable on/off from the left)
  const [leftAnalyticsOpen, setLeftAnalyticsOpen] = useState(false);
  const [analyticsTab, setAnalyticsTab] = useState('titleGraph'); // 'titleGraph' | 'countyTotals' | 'leaderProjects'
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);

  // Leader Account State
  const [currentLeader, setCurrentLeader] = useState(null);
  const [leaderForm, setLeaderForm] = useState({
    name: '',
    title: 'Governor',
    county: 'Nairobi',
    subCounty: 'Kasarani'
  });

  // Coordinate-Pinned Project State
  const [clickedCoords, setClickedCoords] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    costKes: '',
    status: 'Ongoing',
    description: ''
  });
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4200);
  };

  // Load Leaflet CSS and JS dynamically for standalone preview reliability
  useEffect(() => {
    if (window.L) {
      setLeafletReady(true);
      return;
    }

    const cssId = 'leaflet-css-cdn';
    if (!document.getElementById(cssId)) {
      const link = document.createElement('link');
      link.id = cssId;
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const scriptId = 'leaflet-js-cdn';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = () => setLeafletReady(true);
      script.onerror = () => setMapError('Unable to load map engine. Check your network connection.');
      document.body.appendChild(script);
    }
  }, []);

  // Keep latest currentLeader accessible inside Leaflet event callbacks
  const currentLeaderRef = useRef(currentLeader);
  useEffect(() => {
    currentLeaderRef.current = currentLeader;
  }, [currentLeader]);

  // Initialize Leaflet Satellite Map, Hybrid Labels, County Polygons & Click Pinning
  useEffect(() => {
    if (!leafletReady || !mapContainerRef.current || mapInstanceRef.current) return;

    try {
      const L = window.L;
      const defaultNairobi = COUNTIES_DATA[46];
      const map = L.map(mapContainerRef.current, {
        center: defaultNairobi.coords,
        zoom: defaultNairobi.zoom,
        zoomControl: false
      });

      L.control.zoom({ position: 'bottomleft' }).addTo(map);

      // 1. Esri World Imagery Satellite Base Layer
      const satLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
          maxZoom: 18
        }
      ).addTo(map);
      satelliteLayerRef.current = satLayer;

      // 2. Hybrid Reference Overlay (Boundaries & Place Names)
      const hybridLabelsLayer = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        {
          maxZoom: 18,
          opacity: 0.9
        }
      ).addTo(map);
      labelsLayerRef.current = hybridLabelsLayer;

      // 3. Kenya County Polygons for All 47 Counties
      COUNTIES_DATA.forEach((county) => {
        const isInitial = county.code === defaultNairobi.code;
        const poly = L.polygon(county.polygon, {
          color: isInitial ? '#10b981' : '#38bdf8',
          weight: isInitial ? 3.2 : 1.5,
          fillColor: isInitial ? '#10b981' : '#0284c7',
          fillOpacity: isInitial ? 0.16 : 0.05
        }).addTo(map);

        poly.bindTooltip(`County ${county.code} - ${county.name} (${county.region})`, {
          sticky: true,
          direction: 'top'
        });

        poly.on('click', (e) => {
          setSelectedCounty(county);
          setSelectedSubCounty('All');
          if (currentLeaderRef.current) {
            L.DomEvent.stopPropagation(e);
            setClickedCoords([e.latlng.lat, e.latlng.lng]);
            setProjectModalOpen(true);
          }
        });

        polygonLayersRef.current[county.code] = poly;
      });

      // LayerGroup for project markers
      markersLayerRef.current = L.layerGroup().addTo(map);

      // Map click handler to capture coordinates for logged-in leader
      map.on('click', (e) => {
        if (!currentLeaderRef.current) {
          showToast('Log into a Leader Account first to pin project costs to coordinates.');
          setAuthModalOpen(true);
          return;
        }
        setClickedCoords([e.latlng.lat, e.latlng.lng]);
        setProjectModalOpen(true);
      });

      mapInstanceRef.current = map;

      return () => {
        map.remove();
        mapInstanceRef.current = null;
      };
    } catch (err) {
      setMapError('Failed to initialize interactive satellite map.');
    }
  }, [leafletReady]);

  // Update County Polygon Styling when selectedCounty changes
  useEffect(() => {
    if (!leafletReady || !mapInstanceRef.current) return;
    Object.entries(polygonLayersRef.current).forEach(([code, poly]) => {
      const isSelected = selectedCounty?.code === code;
      poly.setStyle({
        color: isSelected ? '#10b981' : '#38bdf8',
        weight: isSelected ? 3.5 : 1.5,
        fillColor: isSelected ? '#10b981' : '#0284c7',
        fillOpacity: isSelected ? 0.18 : 0.05
      });
      if (isSelected) {
        poly.bringToFront();
      }
    });
  }, [selectedCounty, leafletReady]);

  // Filtered Counties for Carousel (by Region & Search Query, including Leader Names)
  const filteredCounties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COUNTIES_DATA.filter((c) => {
      const matchRegion = selectedRegion === 'All' || c.region === selectedRegion;
      if (!matchRegion) return false;
      if (!q) return true;

      const countyProjects = projects.filter((p) => p.county === c.name);
      const matchesLeaderOrProject = countyProjects.some(
        (p) =>
          p.leaderName.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q)
      );

      return (
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.subCounties.some((sc) => sc.toLowerCase().includes(q)) ||
        matchesLeaderOrProject
      );
    });
  }, [searchQuery, selectedRegion, projects]);

  // Filtered Projects for Map Markers & Project List (supports County, Sub-County, Title, and Leader Name Search)
  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCounty = selectedCounty ? p.county === selectedCounty.name : true;
      const matchSubCounty =
        selectedSubCounty === 'All' ? true : p.subCounty === selectedSubCounty;
      const matchRole =
        selectedRoleKey === 'All' ? true : p.leaderTitle === selectedRoleKey;

      const isCountyMatchOnly =
        selectedCounty &&
        (selectedCounty.name.toLowerCase().includes(q) ||
          selectedCounty.code.toLowerCase().includes(q) ||
          selectedCounty.region.toLowerCase().includes(q) ||
          selectedCounty.subCounties.some((sc) => sc.toLowerCase().includes(q)));

      const matchQuery =
        !q ||
        isCountyMatchOnly ||
        p.leaderName.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.subCounty.toLowerCase().includes(q);

      return matchCounty && matchSubCounty && matchRole && matchQuery;
    });
  }, [projects, selectedCounty, selectedSubCounty, selectedRoleKey, searchQuery]);

  // Auto-focus matching county when user searches specifically for a Leader's name
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 3) return;

    const leaderMatch = projects.find((p) => p.leaderName.toLowerCase().includes(q));
    if (leaderMatch && leaderMatch.county !== selectedCounty?.name) {
      const targetCounty = COUNTIES_DATA.find((c) => c.name === leaderMatch.county);
      if (targetCounty) {
        setSelectedCounty(targetCounty);
        setSelectedSubCounty('All');
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo(targetCounty.coords, targetCounty.zoom || 10, {
            duration: 1.1
          });
        }
      }
    }
  }, [searchQuery, projects, selectedCounty]);

  // Render Project Markers onto Leaflet Map
  useEffect(() => {
    if (!leafletReady || !mapInstanceRef.current || !markersLayerRef.current) return;
    const L = window.L;
    const layerGroup = markersLayerRef.current;
    layerGroup.clearLayers();

    visibleProjects.forEach((proj) => {
      const roleInfo = CONSTITUTIONAL_ROLES[proj.leaderTitle];
      const badgeColor =
        proj.status === 'Completed'
          ? '#10b981'
          : proj.status === 'Ongoing'
          ? '#f59e0b'
          : '#3b82f6';

      const customIcon = L.divIcon({
        className: 'custom-project-pin',
        html: `
          <div style="
            background: ${badgeColor};
            width: 30px;
            height: 30px;
            border-radius: 9999px;
            border: 3px solid #ffffff;
            box-shadow: 0 4px 12px rgba(0,0,0,0.55);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-weight: 800;
            font-size: 10px;
          ">KES</div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      const marker = L.marker(proj.coords, { icon: customIcon });
      const popupEl = document.createElement('div');
      const leaderPhoto = String(proj.leaderImage || DEFAULT_LEADER_AVATAR);
      const leaderLabel = String(roleInfo?.shortTitle || proj.leaderTitle);
      const leaderFullName = String(proj.leaderName);
      popupEl.style.fontFamily = 'system-ui, sans-serif';
      popupEl.style.minWidth = '245px';
      popupEl.style.color = '#0f172a';
      popupEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <span style="background:${badgeColor}20; color:${badgeColor}; font-weight:700; font-size:11px; padding:2px 8px; border-radius:99px;">
            ${String(proj.status)}
          </span>
          <span style="font-size:11px; color:#64748b; font-weight:600;">
            ${String(proj.subCounty)}, ${String(proj.county)}
          </span>
        </div>
        <h4 style="margin:6px 0 4px; font-size:14px; font-weight:800; line-height:1.3;">
          ${String(proj.title)}
        </h4>
        <div style="font-size:16px; font-weight:900; color:#be123c; margin-bottom:6px;">
          KES ${Number(proj.costKes).toLocaleString()}
        </div>
        ${
          proj.description
            ? `<p style="font-size:12px; color:#334155; margin:0 0 8px;">${String(proj.description)}</p>`
            : ''
        }
        <div style="border-top:1px solid #e2e8f0; padding-top:8px; display:flex; align-items:center; gap:10px; font-size:11px; color:#475569;">
          <img
            src="${leaderPhoto}"
            alt="${leaderFullName}"
            style="width:48px; height:48px; border-radius:9999px; object-fit:cover; border:2px solid #10b981; flex-shrink:0;"
          />
          <div style="min-width:0;">
            <div style="font-weight:800; color:#0f172a; font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${leaderFullName}
            </div>
            <div style="font-size:10px; font-weight:700; color:#059669;">
              ${leaderLabel}
            </div>
            <div style="font-family:monospace; color:#64748b; font-size:10px; margin-top:2px;">
              Coords: ${Number(proj.coords[0]).toFixed(5)}, ${Number(proj.coords[1]).toFixed(5)}
            </div>
          </div>
        </div>
      `;
      marker.bindPopup(popupEl);

      marker.addTo(layerGroup);
    });
  }, [visibleProjects, leafletReady]);

  // Fly Satellite Map to Selected County
  const handleSelectCounty = (county) => {
    setSelectedCounty(county);
    setSelectedSubCounty('All');
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(county.coords, county.zoom || 10, {
        duration: 1.25
      });
    }
  };

  // Focus map on a specific project
  const handleFocusProject = (proj) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(proj.coords, 14, { duration: 1.1 });
    }
  };

  // Allow vertical mouse wheel gestures over horizontal tracks to pan smoothly horizontally
  const handleWheelHorizontalScroll = (e) => {
    const el = e.currentTarget;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };

  // Vertical scroll helper for containers with scroll buttons
  const handleVerticalScrollBy = (ref, deltaY) => {
    const el = ref?.current;
    if (!el) return;
    el.scrollBy({ top: deltaY, behavior: 'smooth' });
  };

  // Overall spend grouped by constitutional title (to identify which title spent the most)
  const spendByTitle = useMemo(() => {
    const map = Object.keys(CONSTITUTIONAL_ROLES).reduce((acc, roleKey) => {
      acc[roleKey] = {
        key: roleKey,
        shortTitle: CONSTITUTIONAL_ROLES[roleKey].shortTitle,
        title: CONSTITUTIONAL_ROLES[roleKey].title,
        totalKes: 0,
        projectCount: 0
      };
      return acc;
    }, {});

    projects.forEach((p) => {
      const rk = map[p.leaderTitle] ? p.leaderTitle : 'Governor';
      map[rk].totalKes += Number(p.costKes || 0);
      map[rk].projectCount += 1;
    });

    const sorted = Object.values(map).sort((a, b) => b.totalKes - a.totalKes);
    const maxKes = Math.max(...sorted.map((item) => item.totalKes), 1);
    const overallKes = sorted.reduce((sum, item) => sum + item.totalKes, 0);
    const topTitle = sorted.find((item) => item.totalKes > 0) || sorted[0];

    return { items: sorted, maxKes, overallKes, topTitle };
  }, [projects]);

  // Overall and per-county spend totals across all counties
  const spendByCounty = useMemo(() => {
    const totalsMap = {};
    projects.forEach((p) => {
      const cName = p.county || 'Unknown';
      if (!totalsMap[cName]) {
        totalsMap[cName] = {
          county: cName,
          totalKes: 0,
          projectCount: 0
        };
      }
      totalsMap[cName].totalKes += Number(p.costKes || 0);
      totalsMap[cName].projectCount += 1;
    });

    const items = Object.values(totalsMap).sort((a, b) => b.totalKes - a.totalKes);
    const maxKes = Math.max(...items.map((item) => item.totalKes), 1);
    const overallKes = items.reduce((sum, item) => sum + item.totalKes, 0);

    return { items, maxKes, overallKes };
  }, [projects]);

  // Chart breakdown of each leader and their projects
  const leaderProjectsChart = useMemo(() => {
    const map = {};
    projects.forEach((p) => {
      const leaderKey = `${p.leaderName}__${p.leaderTitle}__${p.county}`;
      if (!map[leaderKey]) {
        map[leaderKey] = {
          id: leaderKey,
          leaderName: p.leaderName,
          leaderTitle: p.leaderTitle,
          shortTitle: CONSTITUTIONAL_ROLES[p.leaderTitle]?.shortTitle || p.leaderTitle,
          county: p.county,
          totalKes: 0,
          projectCount: 0,
          projects: []
        };
      }
      const cost = Number(p.costKes || 0);
      map[leaderKey].totalKes += cost;
      map[leaderKey].projectCount += 1;
      map[leaderKey].projects.push({
        id: p.id,
        title: p.title,
        costKes: cost,
        status: p.status,
        subCounty: p.subCounty,
        coords: p.coords
      });
    });

    const leaders = Object.values(map).sort((a, b) => b.totalKes - a.totalKes);
    const maxLeaderKes = Math.max(...leaders.map((l) => l.totalKes), 1);
    return { leaders, maxLeaderKes };
  }, [projects]);

  // Handle Leader Login / Account Activation
  const handleLeaderSubmit = (e) => {
    e.preventDefault();
    if (!leaderForm.name.trim()) return;

    const existingLeader = projects.find(
      (p) => p.leaderName.trim().toLowerCase() === leaderForm.name.trim().toLowerCase()
    );
    const activeLeaderSession = {
      ...leaderForm,
      leaderImage: existingLeader?.leaderImage || DEFAULT_LEADER_AVATAR
    };

    setCurrentLeader(activeLeaderSession);
    const targetCounty = COUNTIES_DATA.find((c) => c.name === leaderForm.county);
    if (targetCounty) {
      handleSelectCounty(targetCounty);
      setSelectedSubCounty(leaderForm.subCounty || 'All');
    }
    setActiveGuideRoleKey(leaderForm.title);
    setAuthModalOpen(false);
    showToast(
      `Welcome ${leaderForm.name} (${CONSTITUTIONAL_ROLES[leaderForm.title].shortTitle}). Click anywhere on the map to pin a project!`
    );
  };

  // Handle New Project Creation at Clicked Coordinates
  const handleProjectSubmit = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim() || !projectForm.costKes || !clickedCoords) return;

    const newProject = {
      id: Date.now(),
      title: projectForm.title.trim(),
      costKes: Number(projectForm.costKes),
      status: projectForm.status,
      county: currentLeader.county,
      subCounty: currentLeader.subCounty,
      leaderName: currentLeader.name,
      leaderTitle: currentLeader.title,
      leaderImage: currentLeader.leaderImage || DEFAULT_LEADER_AVATAR,
      coords: clickedCoords,
      description: projectForm.description.trim()
    };

    setProjects((prev) => [newProject, ...prev]);
    if (selectedRoleKey !== 'All' && selectedRoleKey !== currentLeader.title) {
      setSelectedRoleKey(currentLeader.title);
    }
    setSidePanelTab('projects');
    setSidePanelOpen(true);
    setProjectForm({ title: '', costKes: '', status: 'Ongoing', description: '' });
    setClickedCoords(null);
    setProjectModalOpen(false);
    showToast(`Pinned "${newProject.title}" (KES ${newProject.costKes.toLocaleString()}) to map.`);
  };

  // Independent toggles so both left and right panels can stay open together without closing one another
  const handleToggleLeftAnalytics = () => {
    setLeftAnalyticsOpen((prev) => !prev);
  };

  const handleToggleRightPanel = () => {
    setSidePanelOpen((prev) => !prev);
  };

  const totalFilteredBudget = visibleProjects.reduce((acc, p) => acc + Number(p.costKes || 0), 0);
  const activeRole = CONSTITUTIONAL_ROLES[activeGuideRoleKey];
  const leaderCountyObj = COUNTIES_DATA.find((c) => c.name === leaderForm.county) || COUNTIES_DATA[46];

  const handleToggleMapStyle = () => {
    if (!mapInstanceRef.current || !window.L) return;
    const L = window.L;
    const map = mapInstanceRef.current;

    if (satelliteLayerRef.current && map.hasLayer(satelliteLayerRef.current)) {
      map.removeLayer(satelliteLayerRef.current);
      if (labelsLayerRef.current && map.hasLayer(labelsLayerRef.current)) {
        map.removeLayer(labelsLayerRef.current);
      }
      if (!adminLayerRef.current) {
        adminLayerRef.current = L.tileLayer(
          'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
          {
            attribution: '&copy; OpenStreetMap &copy; CARTO',
            maxZoom: 18
          }
        );
      }
      adminLayerRef.current.addTo(map);
      setMapLayerMode('admin');
      showToast('Switched map view to Administrative Grid.');
    } else {
      if (adminLayerRef.current && map.hasLayer(adminLayerRef.current)) {
        map.removeLayer(adminLayerRef.current);
      }
      if (satelliteLayerRef.current) satelliteLayerRef.current.addTo(map);
      if (labelsLayerRef.current) labelsLayerRef.current.addTo(map);
      setMapLayerMode('satellite');
      showToast('Switched map view to Satellite Imagery.');
    }
  };

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-slate-950 font-sans text-slate-100 select-none">
      {/* CIVIC HEADER BAR */}
      <div className="pointer-events-auto relative z-30 shrink-0 border-b border-slate-800/90 bg-slate-950/95 px-3 py-2 backdrop-blur-md sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black tracking-wide text-white uppercase sm:text-sm">
                  Republic of Kenya • Civic Spend & Project Ledger
                </span>
                <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-300 md:inline-block">
                  47 Counties • 2010 Constitution
                </span>
              </div>
              <p className="hidden text-[11px] text-slate-400 sm:block">
                Track public project allocations in KES, inspect leadership mandates, and pin coordinates
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleMapStyle}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-sky-300 transition hover:bg-slate-800"
            >
              <Satellite className="h-3.5 w-3.5 text-sky-400" />
              <span>{mapLayerMode === 'satellite' ? 'Satellite View' : 'Admin Map'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!currentLeader) {
                  showToast('Sign in as a Leader first to pin a project.');
                  setAuthModalOpen(true);
                  return;
                }
                const targetCoords = clickedCoords || selectedCounty?.coords || [-1.2864, 36.8172];
                setClickedCoords(targetCoords);
                setProjectModalOpen(true);
              }}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-500"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Log Project</span>
            </button>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN SATELLITE MAP CONTAINER */}
      <div ref={mapContainerRef} className="relative z-0 min-h-0 w-full flex-1" />

      {/* LOADING OR ERROR OVERLAY */}
      {(!leafletReady || mapError) && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white">
          {mapError ? (
            <p className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-4 py-3 text-sm font-semibold text-rose-300">
              {mapError}
            </p>
          ) : (
            <>
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
              <p className="mt-3 text-sm font-semibold text-slate-300">
                Loading Kenya Satellite Imagery & All 47 County Boundaries...
              </p>
            </>
          )}
        </div>
      )}

      {/* TOAST NOTIFICATION BANNER */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-emerald-400/50 bg-slate-900/95 px-5 py-2.5 text-xs font-semibold text-emerald-300 shadow-2xl backdrop-blur-md">
          {String(toastMessage)}
        </div>
      )}

      {/* TOP NAVIGATION & MULTI-TIER GOVERNANCE FILTER BAR */}
      <header className="pointer-events-none absolute top-14 right-2 left-2 z-20 flex flex-col gap-2 sm:right-3 sm:left-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="pointer-events-auto flex w-full flex-col gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/95 p-2.5 shadow-2xl backdrop-blur-md sm:p-3.5 lg:max-w-4xl">
          {/* Row 1: Left Brand + Spend Graph Toggle + Mobile Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1.5 sm:px-3">
                <Compass className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-extrabold tracking-wide text-emerald-300 uppercase">
                  Kenya GeoGov
                </span>
              </div>

              {/* Left-Side Spend Graph Toggle (Tablet & Desktop) */}
              <button
                type="button"
                onClick={handleToggleLeftAnalytics}
                aria-expanded={leftAnalyticsOpen}
                className={`hidden items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold shadow transition sm:flex ${
                  leftAnalyticsOpen
                    ? 'border-amber-400/60 bg-amber-600 text-white hover:bg-amber-500'
                    : 'border-amber-500/40 bg-slate-800/95 text-amber-300 hover:bg-slate-700'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                {leftAnalyticsOpen ? 'Hide Spend Graph' : 'Spend Graph'}
              </button>

              {/* Compact Mobile Budget Badge */}
              <div className="rounded-xl border border-slate-700/70 bg-slate-800/80 px-2.5 py-1 sm:hidden">
                <span className="text-[10px] font-bold text-slate-400">KES </span>
                <span className="text-xs font-black text-emerald-400">
                  {totalFilteredBudget.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Mobile Filter & Panel Toggles */}
            <div className="flex items-center gap-1.5 sm:hidden">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                aria-label="Toggle Search & Role Filters"
                className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                  mobileFiltersOpen
                    ? 'border-sky-400/60 bg-sky-600 text-white'
                    : 'border-slate-700 bg-slate-800 text-sky-300'
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                Filters
              </button>
              <button
                type="button"
                onClick={handleToggleLeftAnalytics}
                aria-expanded={leftAnalyticsOpen}
                aria-label="Toggle Left Spend Graph Panel"
                className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                  leftAnalyticsOpen
                    ? 'border-amber-400/60 bg-amber-600 text-white'
                    : 'border-slate-700 bg-slate-800 text-amber-300'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                Graph
              </button>
              <button
                type="button"
                onClick={handleToggleRightPanel}
                aria-expanded={sidePanelOpen}
                aria-label="Toggle Civic & Constitution Panel"
                className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                  sidePanelOpen
                    ? 'border-emerald-500/50 bg-emerald-600 text-white'
                    : 'border-slate-700 bg-slate-800 text-emerald-300'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Panel
              </button>
            </div>

            {/* Leader Account / Login Button */}
            <div className="hidden sm:flex sm:items-center sm:gap-2">
              {!currentLeader ? (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg shadow-emerald-900/40 transition hover:bg-emerald-500"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  Leader Account / Login
                </button>
              ) : (
                <div className="flex items-center gap-1.5 rounded-xl border border-emerald-500/50 bg-emerald-950/80 px-3 py-1 text-xs">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span className="font-bold text-emerald-200">
                    {CONSTITUTIONAL_ROLES[currentLeader.title]?.shortTitle}: {currentLeader.name}
                  </span>
                  <span className="hidden rounded bg-emerald-800/70 px-1.5 py-0.5 text-[10px] text-emerald-200 md:inline">
                    {currentLeader.subCounty}, {currentLeader.county}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentLeader(null);
                      showToast('Logged out of Leader Account.');
                    }}
                    title="Log out"
                    className="ml-1 rounded p-0.5 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Collapsible Filter Controls on Mobile, Always Visible on >= sm */}
          <div className={`${mobileFiltersOpen ? 'flex' : 'hidden'} flex-col gap-2 sm:flex`}>
            {/* Row 2: Search, Quick Jump County, Sub-County & Mobile Leader Auth */}
            <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
              <div className="relative w-full sm:w-64 md:w-72">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search leader name, county, sub-county..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/90 py-2 pr-7 pl-8 text-xs text-white placeholder-slate-400 transition focus:border-emerald-500 focus:outline-none sm:py-1.5"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-2.5 right-2 rounded p-0.5 text-slate-400 hover:text-white sm:top-2"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                <select
                  aria-label="Quick Jump County"
                  value={selectedCounty?.code || '047'}
                  onChange={(e) => {
                    const target = COUNTIES_DATA.find((c) => c.code === e.target.value);
                    if (target) handleSelectCounty(target);
                  }}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/90 px-2.5 py-2 text-xs font-semibold text-emerald-300 transition focus:border-emerald-500 focus:outline-none sm:w-auto sm:px-3 sm:py-1.5"
                >
                  {COUNTIES_DATA.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} • {c.name}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by Sub-County"
                  value={selectedSubCounty}
                  onChange={(e) => setSelectedSubCounty(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/90 px-2.5 py-2 text-xs font-medium text-white transition focus:border-emerald-500 focus:outline-none sm:w-auto sm:px-3 sm:py-1.5"
                >
                  <option value="All">All Sub-Counties ({selectedCounty?.name})</option>
                  {selectedCounty?.subCounties.map((sc) => (
                    <option key={sc} value={sc}>
                      {sc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:hidden">
                {!currentLeader ? (
                  <button
                    type="button"
                    onClick={() => setAuthModalOpen(true)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-900/40 transition hover:bg-emerald-500"
                  >
                    <UserCheck className="h-3.5 w-3.5" />
                    Leader Account / Login
                  </button>
                ) : (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-500/50 bg-emerald-950/80 px-3 py-1.5 text-xs">
                    <div className="flex items-center gap-1.5 truncate">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span className="truncate font-bold text-emerald-200">
                        {CONSTITUTIONAL_ROLES[currentLeader.title]?.shortTitle}: {currentLeader.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentLeader(null);
                        showToast('Logged out of Leader Account.');
                      }}
                      title="Log out"
                      className="ml-2 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Row 3: Responsive Leadership Title Filter Bar */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="flex items-center gap-1 pr-1 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                <Filter className="h-3 w-3 text-emerald-400" />
                Filter Role:
              </span>

              <button
                type="button"
                onClick={() => setSelectedRoleKey('All')}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  selectedRoleKey === 'All'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                All ({projects.filter((p) => p.county === selectedCounty?.name).length})
              </button>

              {Object.values(CONSTITUTIONAL_ROLES).map((role) => {
                const roleCount = projects.filter(
                  (p) => p.county === selectedCounty?.name && p.leaderTitle === role.key
                ).length;
                return (
                  <button
                    type="button"
                    key={role.key}
                    onClick={() => {
                      setSelectedRoleKey(role.key);
                      setActiveGuideRoleKey(role.key);
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      selectedRoleKey === role.key
                        ? 'bg-rose-600 text-white shadow'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {role.shortTitle} ({roleCount})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Header Summary & Toggle Side Panel (Tablet & Desktop) */}
        <div className="pointer-events-auto hidden items-center justify-end gap-2 sm:flex">
          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2 text-right shadow-xl backdrop-blur-md">
            <div className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Visible Budget ({selectedCounty?.name})
            </div>
            <div className="text-sm font-black text-emerald-400">
              KES {totalFilteredBudget.toLocaleString()}
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleRightPanel}
            aria-expanded={sidePanelOpen}
            className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-bold shadow-xl backdrop-blur-md transition ${
              sidePanelOpen
                ? 'border-emerald-500/50 bg-emerald-950/90 text-emerald-300 hover:bg-emerald-900/90'
                : 'border-slate-700 bg-slate-900/95 text-white hover:bg-slate-800'
            }`}
          >
            <BookOpen className="h-4 w-4 text-emerald-400" />
            {sidePanelOpen ? 'Hide Panel' : 'Civic Panel'}
          </button>
        </div>
      </header>

      {/* LEFT SIDE PANEL: SPEND ANALYTICS BY TITLE, COUNTY TOTALS & LEADERS/PROJECTS CHART */}
      {leftAnalyticsOpen && (
        <aside
          className={`pointer-events-auto absolute right-2 left-2 z-30 flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-slate-900/95 p-3.5 shadow-2xl backdrop-blur-md sm:right-auto sm:left-3 sm:bottom-40 sm:w-72 md:w-80 lg:top-40 xl:top-28 xl:w-88 ${
            sidePanelOpen ? 'top-16 bottom-[22rem]' : 'top-16 bottom-40'
          }`}
        >
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="flex items-center justify-between gap-1.5 border-b border-slate-800 pb-2.5">
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => setAnalyticsTab('titleGraph')}
                  className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    analyticsTab === 'titleGraph'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <BarChart3 className="h-3 w-3" />
                  By Title
                </button>
                <button
                  type="button"
                  onClick={() => setAnalyticsTab('countyTotals')}
                  className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    analyticsTab === 'countyTotals'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Building2 className="h-3 w-3" />
                  Counties
                </button>
                <button
                  type="button"
                  onClick={() => setAnalyticsTab('leaderProjects')}
                  className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                    analyticsTab === 'leaderProjects'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Users className="h-3 w-3" />
                  Leaders & Projects
                </button>
              </div>
              <button
                type="button"
                onClick={() => setLeftAnalyticsOpen(false)}
                aria-label="Close spend analytics panel"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-2.5 flex min-h-0 flex-1 flex-col">
              <div
                ref={leftAnalyticsScrollRef}
                className="min-h-0 flex-1 overflow-y-auto pr-1"
              >
                {analyticsTab === 'titleGraph' && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-amber-500/30 bg-amber-950/30 p-2.5">
                      <div className="text-[10px] font-bold tracking-wider text-amber-300 uppercase">
                        Highest Spending Title (Overall)
                      </div>
                      <div className="mt-0.5 flex items-baseline justify-between gap-2">
                        <span className="text-sm font-extrabold text-white">
                          {spendByTitle.topTitle?.title}
                        </span>
                        <span className="text-xs font-black text-amber-300">
                          KES {Number(spendByTitle.topTitle?.totalKes || 0).toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-1 text-[10px] text-slate-300">
                        Total Across All Titles:{' '}
                        <strong className="text-emerald-400">
                          KES {spendByTitle.overallKes.toLocaleString()}
                        </strong>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {spendByTitle.items.map((row, idx) => {
                        const widthPct = Math.max(
                          (row.totalKes / spendByTitle.maxKes) * 100,
                          row.totalKes > 0 ? 8 : 0
                        );
                        const isLeader = idx === 0 && row.totalKes > 0;
                        return (
                          <div
                            key={row.key}
                            className="rounded-xl border border-slate-800 bg-slate-800/70 p-2.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-bold text-white">
                                {row.shortTitle}{' '}
                                <span className="text-[10px] font-normal text-slate-400">
                                  ({row.projectCount})
                                </span>
                              </span>
                              <span className="font-extrabold text-emerald-400">
                                KES {row.totalKes.toLocaleString()}
                              </span>
                            </div>
                            <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-900">
                              <div
                                style={{ width: `${widthPct}%` }}
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isLeader ? 'bg-amber-400' : 'bg-emerald-500'
                                }`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {analyticsTab === 'countyTotals' && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-2.5">
                      <div className="text-[10px] font-bold tracking-wider text-emerald-300 uppercase">
                        Overall Tracked Spend (All Counties)
                      </div>
                      <div className="mt-0.5 text-base font-black text-emerald-400">
                        KES {spendByCounty.overallKes.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-slate-300">
                        Across {spendByCounty.items.length} counties with logged projects
                      </div>
                    </div>

                    <div className="space-y-2">
                      {spendByCounty.items.map((cRow) => {
                        const widthPct = Math.max(
                          (cRow.totalKes / spendByCounty.maxKes) * 100,
                          10
                        );
                        const countyObj = COUNTIES_DATA.find((c) => c.name === cRow.county);
                        return (
                          <button
                            type="button"
                            key={cRow.county}
                            onClick={() => countyObj && handleSelectCounty(countyObj)}
                            className="w-full rounded-xl border border-slate-800 bg-slate-800/70 p-2.5 text-left transition hover:border-emerald-500/50 hover:bg-slate-800"
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-bold text-white">
                                {cRow.county}{' '}
                                <span className="text-[10px] font-normal text-slate-400">
                                  ({cRow.projectCount} proj)
                                </span>
                              </span>
                              <span className="font-extrabold text-emerald-400">
                                KES {cRow.totalKes.toLocaleString()}
                              </span>
                            </div>
                            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
                              <div
                                style={{ width: `${widthPct}%` }}
                                className="h-full rounded-full bg-sky-400 transition-all duration-300"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {analyticsTab === 'leaderProjects' && (
                  <div className="space-y-2.5">
                    {leaderProjectsChart.leaders.map((leader) => {
                      const leaderBarPct = Math.max(
                        (leader.totalKes / leaderProjectsChart.maxLeaderKes) * 100,
                        10
                      );
                      return (
                        <div
                          key={leader.id}
                          className="rounded-xl border border-slate-800 bg-slate-800/75 p-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-xs font-extrabold text-white">
                                {leader.leaderName}
                              </div>
                              <div className="text-[10px] font-semibold text-amber-300">
                                {leader.shortTitle} • {leader.county} ({leader.projectCount}{' '}
                                {leader.projectCount === 1 ? 'project' : 'projects'})
                              </div>
                            </div>
                            <div className="text-right text-xs font-black text-emerald-400">
                              KES {leader.totalKes.toLocaleString()}
                            </div>
                          </div>

                          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
                            <div
                              style={{ width: `${leaderBarPct}%` }}
                              className="h-full rounded-full bg-amber-400 transition-all duration-300"
                            />
                          </div>

                          <div className="mt-2 space-y-1.5 border-t border-slate-700/70 pt-2">
                            {leader.projects.map((p) => {
                              const sharePct =
                                leader.totalKes > 0
                                  ? Math.round((p.costKes / leader.totalKes) * 100)
                                  : 0;
                              return (
                                <button
                                  type="button"
                                  key={p.id}
                                  onClick={() => handleFocusProject(p)}
                                  className="block w-full rounded-lg bg-slate-900/80 px-2 py-1.5 text-left transition hover:bg-slate-900"
                                >
                                  <div className="flex items-center justify-between gap-2 text-[11px]">
                                    <span className="truncate font-semibold text-slate-200">
                                      {p.title}
                                    </span>
                                    <span className="shrink-0 font-bold text-emerald-300">
                                      KES {p.costKes.toLocaleString()}
                                    </span>
                                  </div>
                                  <div className="mt-1 flex items-center gap-2">
                                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
                                      <div
                                        style={{ width: `${Math.max(sharePct, 6)}%` }}
                                        className="h-full rounded-full bg-emerald-400"
                                      />
                                    </div>
                                    <span className="font-mono text-[9px] text-slate-400">
                                      {sharePct}%
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-800 pt-2">
                <button
                  type="button"
                  onClick={() => handleVerticalScrollBy(leftAnalyticsScrollRef, -160)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-slate-800 py-1.5 text-[11px] font-bold text-slate-200 transition hover:bg-slate-700"
                >
                  <ChevronUp className="h-3.5 w-3.5 text-amber-400" />
                  Scroll Up
                </button>
                <button
                  type="button"
                  onClick={() => handleVerticalScrollBy(leftAnalyticsScrollRef, 160)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-slate-800 py-1.5 text-[11px] font-bold text-slate-200 transition hover:bg-slate-700"
                >
                  <ChevronDown className="h-3.5 w-3.5 text-amber-400" />
                  Scroll Down
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* RIGHT SIDE PANEL: CONSTITUTIONAL ROLES & PINNED PROJECTS */}
      {sidePanelOpen && (
        <aside
          className={`pointer-events-auto absolute right-2 left-2 z-30 flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-slate-900/95 p-3.5 shadow-2xl backdrop-blur-md sm:right-3 sm:left-auto sm:bottom-40 sm:w-72 md:w-80 lg:top-40 xl:top-28 xl:w-88 ${
            leftAnalyticsOpen ? 'top-[22.5rem] bottom-40' : 'top-16 bottom-40'
          }`}
        >
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSidePanelTab('constitution')}
                  className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    sidePanelTab === 'constitution'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <Scale className="h-3.5 w-3.5" />
                  Constitution
                </button>
                <button
                  type="button"
                  onClick={() => setSidePanelTab('projects')}
                  className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    sidePanelTab === 'projects'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <FolderKanban className="h-3.5 w-3.5" />
                  Projects ({visibleProjects.length})
                </button>
              </div>
              <button
                type="button"
                onClick={() => setSidePanelOpen(false)}
                aria-label="Close side panel"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {sidePanelTab === 'constitution' && (
              <div className="mt-3 overflow-y-auto pr-1">
                <div className="flex flex-wrap gap-1">
                  {Object.values(CONSTITUTIONAL_ROLES).map((r) => (
                    <button
                      type="button"
                      key={r.key}
                      onClick={() => setActiveGuideRoleKey(r.key)}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition ${
                        activeGuideRoleKey === r.key
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {r.shortTitle}
                    </button>
                  ))}
                </div>

                <h2 className="mt-2.5 text-base font-extrabold text-white">{activeRole.title}</h2>
                <p className="text-xs font-semibold text-rose-400">{activeRole.article}</p>

                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-start gap-1.5 rounded-lg bg-slate-800/90 px-2.5 py-1.5 text-xs text-slate-200">
                    <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>
                      <strong>Tier:</strong> {activeRole.tier}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 rounded-lg bg-slate-800/90 px-2.5 py-1.5 text-xs text-slate-200">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>
                      <strong>Mandate Fund:</strong> {activeRole.fund}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-300">{activeRole.summary}</p>

                <div className="mt-3">
                  <h3 className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    Key Constitutional Functions
                  </h3>
                  <ul className="mt-1.5 space-y-1.5">
                    {activeRole.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {sidePanelTab === 'projects' && (
              <div
                ref={sidePanelScrollRef}
                className="mt-3 flex flex-col gap-2.5 overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {visibleProjects.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-700 p-4 text-center text-xs text-slate-400">
                    No projects match the current county, sub-county, role, or search filter.
                  </div>
                ) : (
                  <>
                    <div className="mb-1 flex items-center justify-between text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      <span>Quick Swipe Strip</span>
                      <span>{visibleProjects.length} pinned</span>
                    </div>

                    <div
                      ref={projectsTrackRef}
                      onWheel={handleWheelHorizontalScroll}
                      className="flex w-full touch-pan-x gap-2 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden"
                    >
                      {visibleProjects.map((proj) => (
                        <button
                          type="button"
                          key={`strip-${proj.id}`}
                          onClick={() => handleFocusProject(proj)}
                          className="w-44 shrink-0 rounded-xl border border-slate-800 bg-slate-800/80 p-2 text-left transition hover:border-emerald-500/60 hover:bg-slate-800"
                        >
                          <div className="truncate text-[11px] font-extrabold text-white">
                            {proj.title}
                          </div>
                          <div className="mt-0.5 text-[10px] font-bold text-emerald-400">
                            KES {Number(proj.costKes).toLocaleString()}
                          </div>
                          <div className="mt-0.5 truncate text-[10px] text-slate-400">
                            {proj.subCounty} • {proj.leaderName}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2">
                      {visibleProjects.map((proj) => (
                        <button
                          type="button"
                          key={proj.id}
                          onClick={() => handleFocusProject(proj)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-800/70 p-2.5 text-left transition hover:border-emerald-500/50 hover:bg-slate-800"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                proj.status === 'Completed'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-amber-500/20 text-amber-300'
                              }`}
                            >
                              {proj.status === 'Completed' ? (
                                <CheckCircle2 className="h-2.5 w-2.5" />
                              ) : (
                                <Clock className="h-2.5 w-2.5" />
                              )}
                              <span>{proj.status}</span>
                            </span>
                            <span className="text-[10px] font-semibold text-slate-400">
                              {proj.subCounty}
                            </span>
                          </div>
                          <div className="mt-1 text-xs font-bold text-white">{proj.title}</div>
                          <div className="mt-1 flex items-center justify-between text-[11px]">
                            <span className="font-extrabold text-emerald-400">
                              KES {Number(proj.costKes).toLocaleString()}
                            </span>
                            <span className="text-slate-400">
                              {CONSTITUTIONAL_ROLES[proj.leaderTitle]?.shortTitle || proj.leaderTitle}:{' '}
                              {proj.leaderName}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-800 pt-2">
              <button
                type="button"
                onClick={() => handleVerticalScrollBy(sidePanelScrollRef, -160)}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-slate-800 py-1.5 text-[11px] font-bold text-slate-200 transition hover:bg-slate-700"
              >
                <ChevronUp className="h-3.5 w-3.5 text-emerald-400" />
                Scroll Up
              </button>
              <button
                type="button"
                onClick={() => handleVerticalScrollBy(sidePanelScrollRef, 160)}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-slate-800 py-1.5 text-[11px] font-bold text-slate-200 transition hover:bg-slate-700"
              >
                <ChevronDown className="h-3.5 w-3.5 text-emerald-400" />
                Scroll Down
              </button>
            </div>
          </div>

          <div className="mt-3 border-t border-slate-800 pt-2.5">
            {currentLeader ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/50 p-2.5 text-[11px] text-emerald-200">
                <span className="font-bold">Pinning Active:</span> Click any location on the satellite
                map to log a project under <strong>{currentLeader.name}</strong>.
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-800 py-2 text-xs font-bold text-emerald-300 transition hover:bg-slate-700"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Sign in as Leader to Pin Projects
              </button>
            )}
          </div>
        </aside>
      )}

      {/* BOTTOM COUNTY CAROUSEL */}
      <section
        aria-label="Kenya 47 Counties Selector"
        className="pointer-events-none absolute right-2 bottom-2 left-2 z-20 sm:right-3 sm:left-3"
      >
        <div className="pointer-events-auto w-full rounded-2xl border border-slate-700/80 bg-slate-900/90 p-2.5 shadow-2xl backdrop-blur-md">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-300 uppercase">
              <Layers className="h-3.5 w-3.5 text-emerald-400" />
              47 Counties ({filteredCounties.length} shown) • Active:{' '}
              <span className="text-emerald-400">
                #{selectedCounty?.code} {selectedCounty?.name} ({selectedCounty?.capital})
              </span>
            </span>

            <div
              ref={regionsTrackRef}
              onWheel={handleWheelHorizontalScroll}
              className="flex w-full touch-pan-x items-center gap-1 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [-webkit-overflow-scrolling:touch] sm:w-auto [&::-webkit-scrollbar]:hidden"
            >
              {REGIONS.map((region) => (
                <button
                  type="button"
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${
                    selectedRegion === region
                      ? 'bg-emerald-600 text-white shadow'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={countiesTrackRef}
            onWheel={handleWheelHorizontalScroll}
            className="flex w-full touch-pan-x gap-2.5 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden"
          >
            {filteredCounties.map((county) => {
              const isSelected = selectedCounty?.code === county.code;
              return (
                <button
                  type="button"
                  key={county.code}
                  onClick={() => handleSelectCounty(county)}
                  className={`group relative flex h-20 min-w-[11.5rem] flex-1 shrink-0 overflow-hidden rounded-xl border text-left transition ${
                    isSelected
                      ? 'border-emerald-400 ring-2 ring-emerald-400/40'
                      : 'border-slate-700/80 hover:border-slate-500'
                  }`}
                >
                  <img
                    src={county.image}
                    alt={`${county.name} County`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                  <div className="relative z-10 flex h-full w-full flex-col justify-between p-2">
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-slate-900/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                        #{county.code}
                      </span>
                      <span className="rounded bg-slate-900/75 px-1.5 py-0.5 text-[9px] font-semibold text-slate-300">
                        {county.region}
                      </span>
                    </div>
                    <div>
                      <div className="truncate text-xs font-extrabold text-white">
                        {county.name}
                      </div>
                      <div className="truncate text-[10px] text-slate-300">
                        {county.subCounties.length} constituencies
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {filteredCounties.length === 0 && (
              <div className="flex h-20 w-full items-center justify-center rounded-xl border border-dashed border-slate-700 text-xs text-slate-400">
                No counties match &ldquo;{searchQuery}&rdquo; in {selectedRegion}.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* MODAL 1: LEADER ACCOUNT SIGN-IN */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <h3 className="text-base font-extrabold text-white">Leader Governance Account</h3>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleLeaderSubmit} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Leader Full Name & Honorific
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hon. Jane Wanjiku"
                  value={leaderForm.name}
                  onChange={(e) => setLeaderForm({ ...leaderForm, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Constitutional Office / Title
                </label>
                <select
                  value={leaderForm.title}
                  onChange={(e) => setLeaderForm({ ...leaderForm, title: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                >
                  {Object.values(CONSTITUTIONAL_ROLES).map((role) => (
                    <option key={role.key} value={role.key}>
                      {role.title} ({role.shortTitle})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-300">County (001–047)</label>
                  <select
                    value={leaderForm.county}
                    onChange={(e) => {
                      const nextCounty = COUNTIES_DATA.find((c) => c.name === e.target.value);
                      setLeaderForm({
                        ...leaderForm,
                        county: e.target.value,
                        subCounty: nextCounty?.subCounties[0] || ''
                      });
                    }}
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  >
                    {COUNTIES_DATA.map((c) => (
                      <option key={c.code} value={c.name}>
                        {c.code} • {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300">
                    Sub-County / Constituency
                  </label>
                  <select
                    value={leaderForm.subCounty}
                    onChange={(e) => setLeaderForm({ ...leaderForm, subCounty: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  >
                    {leaderCountyObj.subCounties.map((sc) => (
                      <option key={sc} value={sc}>
                        {sc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  className="rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  Activate Leader Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: PIN NEW PROJECT AT CLICKED SATELLITE COORDINATES */}
      {projectModalOpen && clickedCoords && currentLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-rose-400" />
                <h3 className="text-base font-extrabold text-white">Pin Development Project</h3>
              </div>
              <button
                type="button"
                onClick={() => setProjectModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 rounded-xl bg-slate-800/80 px-3 py-2 font-mono text-[11px] text-emerald-300">
              GPS Pin: {clickedCoords[0].toFixed(5)}, {clickedCoords[1].toFixed(5)} •{' '}
              {currentLeader.subCounty}, {currentLeader.county}
            </div>

            <form onSubmit={handleProjectSubmit} className="mt-3 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300">Project Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modern ECDE Classroom & Borehole"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-300">
                    Allocated Cost (KES)
                  </label>
                  <input
                    type="number"
                    min="1000"
                    step="1000"
                    required
                    placeholder="e.g. 25000000"
                    value={projectForm.costKes}
                    onChange={(e) => setProjectForm({ ...projectForm, costKes: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300">Project Status</label>
                  <select
                    value={projectForm.status}
                    onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                    <option value="Planned">Planned</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300">
                  Scope & Public Impact Summary
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief description of deliverables..."
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(false)}
                  className="rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                >
                  Save & Pin to Map
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}