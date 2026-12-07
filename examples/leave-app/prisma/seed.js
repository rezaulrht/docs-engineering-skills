const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const annual = await prisma.leaveType.upsert({
    where: { name: 'Annual' },
    update: {},
    create: { name: 'Annual', yearlyQuota: 14 },
  });
  await prisma.leaveType.upsert({ where: { name: 'Sick' }, update: {}, create: { name: 'Sick', yearlyQuota: 10 } });
  await prisma.leaveType.upsert({ where: { name: 'Casual' }, update: {}, create: { name: 'Casual', yearlyQuota: 10 } });

  const hr = await prisma.employee.upsert({
    where: { email: 'hr@example.test' },
    update: {},
    create: { name: 'Demo HR', email: 'hr@example.test', role: 'HR_ADMIN' },
  });
  const manager = await prisma.employee.upsert({
    where: { email: 'manager@example.test' },
    update: {},
    create: { name: 'Demo Manager', email: 'manager@example.test', role: 'MANAGER', managerId: hr.id },
  });
  const employee = await prisma.employee.upsert({
    where: { email: 'employee@example.test' },
    update: {},
    create: { name: 'Demo Employee', email: 'employee@example.test', managerId: manager.id },
  });

  const year = new Date().getFullYear();
  await prisma.leaveBalance.upsert({
    where: { employeeId_leaveTypeId_year: { employeeId: employee.id, leaveTypeId: annual.id, year } },
    update: {},
    create: { employeeId: employee.id, leaveTypeId: annual.id, year },
  });
}

main().finally(() => prisma.$disconnect());
