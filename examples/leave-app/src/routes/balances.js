const express = require('express');
const { prisma } = require('../db');
const { requireRole } = require('../middleware/auth');
const service = require('../services/leaveService');

const router = express.Router();

router.get('/me', async (req, res, next) => {
  try {
    const year = Number(req.query.year) || new Date().getUTCFullYear();
    const types = await prisma.leaveType.findMany();
    const result = [];
    for (const type of types) {
      const b = await service.getBalance(req.user.id, type.id, year);
      result.push({ leaveType: type.name, quota: b.quota, used: b.used, reserved: b.reserved, available: b.available });
    }
    res.json({ year, balances: result });
  } catch (err) {
    next(err);
  }
});

router.patch('/:employeeId', requireRole('HR_ADMIN'), async (req, res, next) => {
  try {
    const { leaveTypeId, year, usedDays, carriedDays } = req.body;
    const balance = await prisma.leaveBalance.upsert({
      where: { employeeId_leaveTypeId_year: { employeeId: req.params.employeeId, leaveTypeId, year } },
      update: { usedDays, carriedDays },
      create: { employeeId: req.params.employeeId, leaveTypeId, year, usedDays, carriedDays },
    });
    res.json(balance);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
