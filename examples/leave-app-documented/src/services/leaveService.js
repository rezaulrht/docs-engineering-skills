const { prisma } = require('../db');
const { countWorkingDays } = require('../lib/workingDays');
const { sendMail } = require('./notify');

class LeaveError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const MAX_CARRY_FORWARD = 5;

async function findApprover(employee) {
  let approver = employee.managerId
    ? await prisma.employee.findUnique({ where: { id: employee.managerId } })
    : null;
  // Skip inactive managers and go one level up.
  while (approver && !approver.active) {
    approver = approver.managerId
      ? await prisma.employee.findUnique({ where: { id: approver.managerId } })
      : null;
  }
  if (!approver) throw new LeaveError(422, 'NO_APPROVER', 'No active approver found');
  return approver;
}

async function getBalance(employeeId, leaveTypeId, year) {
  const [type, balance] = await Promise.all([
    prisma.leaveType.findUnique({ where: { id: leaveTypeId } }),
    prisma.leaveBalance.findUnique({
      where: { employeeId_leaveTypeId_year: { employeeId, leaveTypeId, year } },
    }),
  ]);
  if (!type) throw new LeaveError(400, 'UNKNOWN_LEAVE_TYPE', 'Unknown leave type');
  const used = balance?.usedDays ?? 0;
  const reserved = balance?.reservedDays ?? 0;
  const carried = Math.min(balance?.carriedDays ?? 0, MAX_CARRY_FORWARD);
  return { type, quota: type.yearlyQuota + carried, used, reserved, available: type.yearlyQuota + carried - used - reserved };
}

async function submit(employeeId, { leaveTypeId, startDate, endDate, reason }) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (!(start <= end)) throw new LeaveError(400, 'INVALID_DATES', 'startDate must be on or before endDate');

  const days = countWorkingDays(start, end);
  if (days === 0) throw new LeaveError(400, 'NO_WORKING_DAYS', 'The range contains no working days');

  const employee = await prisma.employee.findUnique({ where: { id: employeeId } });
  const year = start.getUTCFullYear();
  const balance = await getBalance(employeeId, leaveTypeId, year);
  if (days > balance.available) {
    throw new LeaveError(400, 'INSUFFICIENT_BALANCE', `${balance.type.name} leave: ${balance.available} days left`);
  }

  const overlap = await prisma.leaveRequest.findFirst({
    where: {
      employeeId,
      status: { in: ['PENDING', 'APPROVED'] },
      startDate: { lte: end },
      endDate: { gte: start },
    },
  });
  if (overlap) throw new LeaveError(409, 'OVERLAP', 'Overlaps an existing request');

  const approver = await findApprover(employee);

  const request = await prisma.$transaction(async (tx) => {
    await tx.leaveBalance.upsert({
      where: { employeeId_leaveTypeId_year: { employeeId, leaveTypeId, year } },
      update: { reservedDays: { increment: days } },
      create: { employeeId, leaveTypeId, year, reservedDays: days },
    });
    return tx.leaveRequest.create({
      data: { employeeId, leaveTypeId, approverId: approver.id, startDate: start, endDate: end, days, reason },
    });
  });

  await sendMail(approver.email, 'Leave request to review', `${employee.name} requested ${days} day(s).`);
  return request;
}

async function decide(requestId, user, decision) {
  const request = await prisma.leaveRequest.findUnique({ where: { id: requestId }, include: { employee: true } });
  if (!request) throw new LeaveError(404, 'NOT_FOUND', 'Request not found');
  if (request.employeeId === user.id) throw new LeaveError(403, 'SELF_APPROVAL', 'You cannot decide your own request');
  if (request.approverId !== user.id && user.role !== 'HR_ADMIN') {
    throw new LeaveError(403, 'NOT_APPROVER', 'Only the approver or HR can decide this request');
  }

  const year = request.startDate.getUTCFullYear();
  const key = { employeeId_leaveTypeId_year: { employeeId: request.employeeId, leaveTypeId: request.leaveTypeId, year } };

  // Only PENDING requests change, and the status check is part of the update,
  // so a double click can't apply the balance change twice.
  const updated = await prisma.$transaction(async (tx) => {
    const { count } = await tx.leaveRequest.updateMany({
      where: { id: requestId, status: 'PENDING' },
      data: { status: decision, decidedAt: new Date() },
    });
    if (count === 0) throw new LeaveError(409, 'NOT_PENDING', 'Only pending requests can be decided');
    const balanceChange = decision === 'APPROVED'
      ? { reservedDays: { decrement: request.days }, usedDays: { increment: request.days } }
      : { reservedDays: { decrement: request.days } };
    await tx.leaveBalance.update({ where: key, data: balanceChange });
    return tx.leaveRequest.findUnique({ where: { id: requestId } });
  });

  await sendMail(request.employee.email, `Leave request ${decision.toLowerCase()}`, `Your request was ${decision.toLowerCase()}.`);
  return updated;
}

async function cancel(requestId, user) {
  const request = await prisma.leaveRequest.findUnique({ where: { id: requestId } });
  if (!request) throw new LeaveError(404, 'NOT_FOUND', 'Request not found');
  if (request.employeeId !== user.id) throw new LeaveError(403, 'FORBIDDEN', 'Only the requester can cancel');

  const year = request.startDate.getUTCFullYear();
  return prisma.$transaction(async (tx) => {
    const { count } = await tx.leaveRequest.updateMany({
      where: { id: requestId, status: 'PENDING' },
      data: { status: 'CANCELLED', decidedAt: new Date() },
    });
    if (count === 0) throw new LeaveError(409, 'NOT_PENDING', 'Only pending requests can be cancelled');
    await tx.leaveBalance.update({
      where: { employeeId_leaveTypeId_year: { employeeId: request.employeeId, leaveTypeId: request.leaveTypeId, year } },
      data: { reservedDays: { decrement: request.days } },
    });
    return tx.leaveRequest.findUnique({ where: { id: requestId } });
  });
}

module.exports = { submit, decide, cancel, getBalance, LeaveError, MAX_CARRY_FORWARD };
