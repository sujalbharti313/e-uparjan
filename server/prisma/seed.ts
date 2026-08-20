// ============================================================
// e-Uparjan Sprint 5 — Database Seed Script
// Development / demonstration data only.
// All data is fictional. No real personal information is used.
//
// Run:  npm run db:seed
// ============================================================

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱  Seeding e-Uparjan database...');

  // ── 1. Procurement Centres ──────────────────────────────────
  console.log('  Creating procurement centres...');

  const centres = await Promise.all([
    prisma.procurementCentre.upsert({
      where:  { centreCode: 'MP-WHT-001' },
      update: {},
      create: {
        centreCode:        'MP-WHT-001',
        centreName:        'Government Wheat Procurement Centre, Bhopal',
        district:          'Bhopal',
        tehsil:            'Bhopal City',
        village:           'Bairagarh',
        address:           'Karond Bypass Road, Bhopal – 462038',
        contactNumber:     '0755-244-1234',
        operationalStatus: 'ACTIVE',
      },
    }),
    prisma.procurementCentre.upsert({
      where:  { centreCode: 'MP-WHT-002' },
      update: {},
      create: {
        centreCode:        'MP-WHT-002',
        centreName:        'Berasia Agricultural Procurement Centre',
        district:          'Bhopal',
        tehsil:            'Berasia',
        address:           'Berasia Main Road, Bhopal – 462046',
        contactNumber:     '0755-244-5678',
        operationalStatus: 'ACTIVE',
      },
    }),
    prisma.procurementCentre.upsert({
      where:  { centreCode: 'MP-WHT-003' },
      update: {},
      create: {
        centreCode:        'MP-WHT-003',
        centreName:        'Indore Krishak Mandi Centre',
        district:          'Indore',
        tehsil:            'Indore City',
        address:           'Loha Mandi Road, Indore – 452001',
        contactNumber:     '0731-244-1234',
        operationalStatus: 'ACTIVE',
      },
    }),
    prisma.procurementCentre.upsert({
      where:  { centreCode: 'MP-WHT-004' },
      update: {},
      create: {
        centreCode:        'MP-WHT-004',
        centreName:        'Gwalior Regional Grain Procurement Centre',
        district:          'Gwalior',
        tehsil:            'Gwalior City',
        address:           'Lashkar, Gwalior – 474001',
        contactNumber:     '0751-244-1234',
        operationalStatus: 'ACTIVE',
      },
    }),
    prisma.procurementCentre.upsert({
      where:  { centreCode: 'MP-WHT-005' },
      update: {},
      create: {
        centreCode:        'MP-WHT-005',
        centreName:        'Ujjain MP State Cooperative Centre',
        district:          'Ujjain',
        tehsil:            'Ujjain City',
        address:           'Freeganj Road, Ujjain – 456001',
        contactNumber:     '0734-244-1234',
        operationalStatus: 'ACTIVE',
      },
    }),
  ]);

  console.log(`  ✓ ${centres.length} procurement centres created`);

  // ── 2. Centre Capacity (primary + buffer days) ──────────────
  console.log('  Creating capacity records...');

  const capacityDates = [
    new Date('2026-02-15'),
    new Date('2026-02-16'),
    new Date('2026-02-17'),
  ];

  for (const centre of centres) {
    for (const date of capacityDates) {
      await prisma.procurementCapacity.upsert({
        where: { centreId_date: { centreId: centre.id, date } },
        update: {},
        create: {
          centreId:          centre.id,
          date,
          totalCapacity:     150,
          reservedCapacity:  0,
          allocatedCapacity: date.getDate() === 15 ? 92 : date.getDate() === 16 ? 25 : 8,
          utilizedCapacity:  date.getDate() === 15 ? 64 : 0,
          remainingCapacity: date.getDate() === 15 ? 58 : date.getDate() === 16 ? 125 : 142,
          capacityStatus:    date.getDate() === 15 ? 'HIGH_LOAD' : 'NORMAL',
        },
      });
    }
  }

  console.log('  ✓ Capacity records created');

  // ── 3. Farmers ───────────────────────────────────────────────
  console.log('  Creating farmers...');

  const farmerData = [
    { regId: 'EU-2025-A4X9KP', name: 'Ramesh Kumar Yadav',     mobile: '9876543210', district: 'Bhopal',   tehsil: 'Bhopal City', village: 'Bairagarh', dob: new Date('1978-03-15') },
    { regId: 'EU-2025-B7M2QR', name: 'Sunita Devi Patel',      mobile: '9765432109', district: 'Bhopal',   tehsil: 'Bhopal City', village: 'Misrod',     dob: new Date('1985-07-22') },
    { regId: 'EU-2025-C3N8TS', name: 'Mahesh Singh Rajput',    mobile: '9654321098', district: 'Bhopal',   tehsil: 'Berasia',     village: 'Ratibad',    dob: new Date('1972-11-08') },
    { regId: 'EU-2025-D6P1LW', name: 'Laxmi Bai Verma',        mobile: '9543210987', district: 'Bhopal',   tehsil: 'Bhopal City', village: 'Bairagarh',  dob: new Date('1990-04-30') },
    { regId: 'EU-2025-E9Q4VX', name: 'Arvind Kumar Tiwari',    mobile: '9432109876', district: 'Bhopal',   tehsil: 'Berasia',     village: 'Raisen Road',dob: new Date('1969-09-12') },
    { regId: 'EU-2025-F2R7YZ', name: 'Geeta Kumari Sharma',    mobile: '9321098765', district: 'Bhopal',   tehsil: 'Bhopal City', village: 'Misrod',     dob: new Date('1983-01-25') },
    { regId: 'EU-2025-G5S0MA', name: 'Dinesh Prasad Gupta',    mobile: '9210987654', district: 'Bhopal',   tehsil: 'Bhopal City', village: 'Ratibad',    dob: new Date('1975-06-17') },
    { regId: 'EU-2025-H8T3NB', name: 'Pradeep Singh Chauhan',  mobile: '9109876543', district: 'Bhopal',   tehsil: 'Berasia',     village: 'Berasia',    dob: new Date('1988-12-03') },
    { regId: 'EU-2025-I1U6PC', name: 'Meena Devi Prajapati',   mobile: '9098765432', district: 'Bhopal',   tehsil: 'Bhopal City', village: 'Bairagarh',  dob: new Date('1992-08-19') },
    { regId: 'EU-2025-J4V9QD', name: 'Rajendra Prasad Mishra', mobile: '9987654321', district: 'Bhopal',   tehsil: 'Bhopal City', village: 'Misrod',     dob: new Date('1966-02-28') },
  ];

  const farmers = [];
  for (const f of farmerData) {
    const farmer = await prisma.farmer.upsert({
      where:  { registrationId: f.regId },
      update: {},
      create: {
        registrationId:    f.regId,
        fullName:          f.name,
        fatherName:        'Demonstration Father Name',
        gender:            'MALE',
        dateOfBirth:       f.dob,
        mobileNumber:      f.mobile,
        district:          f.district,
        tehsil:            f.tehsil,
        village:           f.village,
        address:           `Village ${f.village}, ${f.tehsil}, ${f.district}`,
        registrationStatus:'APPROVED',
      },
    });
    farmers.push(farmer);
  }

  console.log(`  ✓ ${farmers.length} farmers created`);

  // ── 4. Land Records ──────────────────────────────────────────
  console.log('  Creating land records...');

  const landAreas = [3.5, 2.0, 5.2, 1.8, 4.1, 2.7, 6.0, 3.2, 1.5, 4.8];
  for (let i = 0; i < farmers.length; i++) {
    await prisma.farmerLandRecord.upsert({
      where: {
        id: `land-${farmers[i].id}`,
      },
      update: {},
      create: {
        id:            `land-${farmers[i].id}`,
        farmerId:      farmers[i].id,
        surveyNumber:  `KH/BPL/2024/${String(800 + i).padStart(4, '0')}`,
        landArea:      landAreas[i],
        landUnit:      'HECTARES',
        ownershipType: 'SELF_OWNED',
        irrigationType:'CANAL',
        district:      farmers[i].district,
        tehsil:        farmers[i].tehsil,
        village:       farmers[i].village,
      },
    });
  }

  console.log('  ✓ Land records created');

  // ── 5. Crop Records ──────────────────────────────────────────
  console.log('  Creating crop records...');

  const cropRecords = [];
  for (let i = 0; i < farmers.length; i++) {
    const crop = await prisma.farmerCropRecord.upsert({
      where: { id: `crop-${farmers[i].id}` },
      update: {},
      create: {
        id:                          `crop-${farmers[i].id}`,
        farmerId:                    farmers[i].id,
        cropName:                    'Wheat',
        season:                      'RABI',
        cultivatedArea:              landAreas[i],
        estimatedQuantity:           landAreas[i],
        productivityNormReference:   'GOI_MSP_WHEAT_2025_26',
        // ^ Read-only reference to the Government of India MSP notification.
        // The application must NOT modify this value.
      },
    });
    cropRecords.push(crop);
  }

  console.log('  ✓ Crop records created');

  // ── 6. Preferred Centres ─────────────────────────────────────
  console.log('  Creating preferred centre selections...');

  // Each farmer selects up to 3 preferences
  const prefMatrix = [
    [centres[0].id, centres[1].id, centres[4].id],
    [centres[0].id, centres[1].id, null],
    [centres[0].id, null,          null],
    [centres[0].id, centres[1].id, null],
    [centres[0].id, null,          null],
    [centres[0].id, centres[1].id, null],
    [centres[0].id, centres[1].id, null],
    [centres[0].id, null,          null],
    [centres[0].id, centres[1].id, centres[2].id],
    [centres[0].id, centres[1].id, null],
  ];

  for (let i = 0; i < farmers.length; i++) {
    const prefs = prefMatrix[i].filter(Boolean) as string[];
    for (let p = 0; p < prefs.length; p++) {
      const uid = `pref-${farmers[i].id}-${p + 1}`;
      await prisma.farmerPreferredCentre.upsert({
        where:  { id: uid },
        update: {},
        create: {
          id:       uid,
          farmerId: farmers[i].id,
          centreId: prefs[p],
          priority: p + 1,
        },
      });
    }
  }

  console.log('  ✓ Preferred centres created');

  // ── 7. Procurement Schedules ─────────────────────────────────
  console.log('  Creating procurement schedules...');

  const schedules = [];
  for (let i = 0; i < farmers.length; i++) {
    const schedule = await prisma.procurementSchedule.upsert({
      where: { farmerId_primaryDate: { farmerId: farmers[i].id, primaryDate: new Date('2026-02-15') } },
      update: {},
      create: {
        farmerId:           farmers[i].id,
        centreId:           centres[0].id,
        cropId:             cropRecords[i].id,
        primaryDate:        new Date('2026-02-15'),
        reportingStartTime: '09:00',
        reportingEndTime:   '12:00',
        bufferDay1:         new Date('2026-02-16'),
        bufferDay2:         new Date('2026-02-17'),
        currentWindow:      i < 3 ? 'PRIMARY' : 'PRIMARY',
        scheduleStatus:     i === 0 ? 'COMPLETED' : i === 1 ? 'IN_PROGRESS' : 'ASSIGNED',
        assignmentSource:   'SYSTEM',
      },
    });
    schedules.push(schedule);
  }

  console.log('  ✓ Procurement schedules created');

  // ── 8. Tokens ────────────────────────────────────────────────
  console.log('  Creating tokens...');

  const tokenStatuses: Array<'GENERATED' | 'WAITING' | 'CALLED' | 'IN_PROGRESS' | 'COMPLETED' | 'EXPIRED'> =
    ['COMPLETED', 'IN_PROGRESS', 'WAITING', 'GENERATED', 'GENERATED', 'COMPLETED', 'GENERATED', 'COMPLETED', 'GENERATED', 'GENERATED'];

  const tokens = [];
  for (let i = 0; i < farmers.length; i++) {
    const tokenNum = `TKN-${String(41 + i).padStart(4, '0')}`;
    const token = await prisma.token.upsert({
      where:  { tokenNumber: tokenNum },
      update: {},
      create: {
        tokenNumber:   tokenNum,
        farmerId:      farmers[i].id,
        scheduleId:    schedules[i].id,
        centreId:      centres[0].id,
        tokenDate:     new Date('2026-02-15'),
        tokenStatus:   tokenStatuses[i],
        queuePosition: i + 1,
        issuedAt:      new Date('2026-02-14T18:00:00Z'),
        calledAt:      tokenStatuses[i] === 'COMPLETED' || tokenStatuses[i] === 'IN_PROGRESS' ? new Date('2026-02-15T09:30:00Z') : null,
        completedAt:   tokenStatuses[i] === 'COMPLETED' ? new Date('2026-02-15T10:15:00Z') : null,
      },
    });
    tokens.push(token);
  }

  console.log('  ✓ Tokens created');

  // ── 9. Queue Records ─────────────────────────────────────────
  console.log('  Creating queue records...');

  for (let i = 0; i < farmers.length; i++) {
    const arrivalStatus = i < 6 ? 'ARRIVED' : 'NOT_ARRIVED';
    const queueStatus   = tokenStatuses[i] === 'COMPLETED' ? 'COMPLETED'
                        : tokenStatuses[i] === 'IN_PROGRESS' ? 'IN_SERVICE'
                        : arrivalStatus === 'ARRIVED' ? 'WAITING' : 'WAITING';
    await prisma.queueRecord.upsert({
      where:  { tokenId: tokens[i].id },
      update: {},
      create: {
        centreId:      centres[0].id,
        farmerId:      farmers[i].id,
        tokenId:       tokens[i].id,
        queueDate:     new Date('2026-02-15'),
        queuePosition: i + 1,
        arrivalStatus: arrivalStatus as 'ARRIVED' | 'NOT_ARRIVED',
        queueStatus:   queueStatus as 'WAITING' | 'IN_SERVICE' | 'COMPLETED' | 'CANCELLED',
        arrivalTime:   arrivalStatus === 'ARRIVED' ? new Date('2026-02-15T08:45:00Z') : null,
        serviceStartTime: queueStatus === 'IN_SERVICE' || queueStatus === 'COMPLETED' ? new Date('2026-02-15T09:30:00Z') : null,
        serviceEndTime:   queueStatus === 'COMPLETED' ? new Date('2026-02-15T10:15:00Z') : null,
      },
    });
  }

  console.log('  ✓ Queue records created');

  // ── 10. Procurement Transactions ─────────────────────────────
  console.log('  Creating procurement transactions...');

  const completedFarmers = [0, 5, 7]; // indices of completed farmers
  for (const idx of completedFarmers) {
    await prisma.procurementTransaction.upsert({
      where:  { tokenId: tokens[idx].id },
      update: {},
      create: {
        farmerId:          farmers[idx].id,
        centreId:          centres[0].id,
        scheduleId:        schedules[idx].id,
        tokenId:           tokens[idx].id,
        cropId:            cropRecords[idx].id,
        procurementDate:   new Date('2026-02-15'),
        quantityMT:        landAreas[idx],
        transactionStatus: 'COMPLETED',
        completedAt:       new Date('2026-02-15T10:15:00Z'),
      },
    });
  }

  console.log('  ✓ Procurement transactions created');

  // ── 11. Notifications ─────────────────────────────────────────
  console.log('  Creating notifications...');

  // Seed notifications for first farmer
  const notifData = [
    { type: 'REGISTRATION' as const, title: 'Registration Approved',      message: `Your Kisan Panjiyan registration (${farmers[0].registrationId}) has been approved.` },
    { type: 'SCHEDULE'     as const, title: 'Procurement Date Assigned',   message: 'Your procurement date is 15 February 2026. Centre: Government Wheat Procurement Centre, Bhopal.' },
    { type: 'TOKEN'        as const, title: 'Token Generated',             message: 'Your procurement token TKN-0041 has been generated. Report on 15 Feb 2026 between 09:00–12:00.' },
    { type: 'PROCUREMENT'  as const, title: 'Procurement Completed',       message: 'Your wheat procurement has been completed successfully. Quantity: 3.5 MT.' },
  ];

  for (const notif of notifData) {
    await prisma.notification.create({
      data: {
        farmerId:         farmers[0].id,
        title:            notif.title,
        message:          notif.message,
        notificationType: notif.type,
        isRead:           notif.type === 'REGISTRATION',
      },
    });
  }

  console.log('  ✓ Notifications created');

  // ── 12. Users ────────────────────────────────────────────────
  console.log('  Creating users...');

  await prisma.user.upsert({
    where:  { id: 'user-operator-001' },
    update: {},
    create: {
      id:           'user-operator-001',
      name:         'Suresh Kumar Verma',
      mobileNumber: '9800000001',
      role:         'CENTRE_OPERATOR',
      centreId:     centres[0].id,
      status:       'ACTIVE',
    },
  });

  await prisma.user.upsert({
    where:  { id: 'user-admin-001' },
    update: {},
    create: {
      id:     'user-admin-001',
      name:   'Rajesh Kumar Sharma',
      email:  'admin@euparjan.mp.gov.in',
      role:   'STATE_ADMIN',
      status: 'ACTIVE',
    },
  });

  await prisma.user.upsert({
    where:  { id: 'user-district-001' },
    update: {},
    create: {
      id:     'user-district-001',
      name:   'District Collector, Bhopal',
      email:  'collector.bhopal@mp.gov.in',
      role:   'DISTRICT_OFFICER',
      status: 'ACTIVE',
    },
  });

  console.log('  ✓ Users created');

  // ── 13. Audit Logs ───────────────────────────────────────────
  console.log('  Creating audit log entries...');

  const auditEntries = [
    { action: 'FARMER_REGISTERED',      entityType: 'FARMER',           entityId: farmers[0].id, desc: `Farmer ${farmers[0].registrationId} registered via Kisan Panjiyan` },
    { action: 'SCHEDULE_ASSIGNED',      entityType: 'SCHEDULE',         entityId: schedules[0].id, desc: `Schedule assigned for ${farmers[0].registrationId} — 15 Feb 2026` },
    { action: 'TOKEN_GENERATED',        entityType: 'TOKEN',            entityId: tokens[0].id, desc: `Token TKN-0041 generated for ${farmers[0].registrationId}` },
    { action: 'PROCUREMENT_COMPLETED',  entityType: 'TRANSACTION',      entityId: `crop-${farmers[0].id}`, desc: `Procurement completed for ${farmers[0].registrationId} — 3.5 MT` },
    { action: 'CENTRE_CAPACITY_UPDATED',entityType: 'CAPACITY',         entityId: centres[0].id, desc: `Capacity updated for ${centres[0].centreName} on 15 Feb 2026` },
  ];

  for (const entry of auditEntries) {
    await prisma.auditLog.create({
      data: {
        userId:      'user-admin-001',
        action:      entry.action,
        entityType:  entry.entityType,
        entityId:    entry.entityId,
        description: entry.desc,
      },
    });
  }

  console.log('  ✓ Audit logs created');

  console.log('\n✅  Seeding complete!');
  console.log('   Run: npx prisma studio  to explore the data');
}

main()
  .catch((e) => {
    console.error('❌  Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
