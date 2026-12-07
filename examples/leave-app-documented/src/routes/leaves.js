const express = require('express');
const { prisma } = require('../db');
const { requireRole } = require('../middleware/auth');
const service = require('../services/leaveService');

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const request = await service.submit(req.user.id, req.body);
    res.status(201).json(request);
  } catch (err) {
    next(err);
  }
});

router.get('/mine', async (req, res, next) => {
  try {
    const requests = await prisma.leaveRequest.findMany({
      where: { employeeId: req.user.id },
      orderBy: { startDate: 'desc' },
    });
    res.json(requests);
  } catch (err) {
    next(err);
  }
});

router.get('/pending', requireRole('MANAGER', 'HR_ADMIN'), async (req, res, next) => {
  try {
    const where = req.user.role === 'HR_ADMIN' ? { status: 'PENDING' } : { status: 'PENDING', approverId: req.user.id };
    res.json(await prisma.leaveRequest.findMany({ where, include: { employee: { select: { name: true } } } }));
  } catch (err) {
    next(err);
  }
});

router.post('/:id/approve', requireRole('MANAGER', 'HR_ADMIN'), async (req, res, next) => {
  try {
    res.json(await service.decide(req.params.id, req.user, 'APPROVED'));
  } catch (err) {
    next(err);
  }
});

router.post('/:id/reject', requireRole('MANAGER', 'HR_ADMIN'), async (req, res, next) => {
  try {
    res.json(await service.decide(req.params.id, req.user, 'REJECTED'));
  } catch (err) {
    next(err);
  }
});

router.post('/:id/cancel', async (req, res, next) => {
  try {
    res.json(await service.cancel(req.params.id, req.user));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
