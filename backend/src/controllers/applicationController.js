import { Application, APPLICATION_STATUSES } from '../models/Application.js';

export async function listApplications(req, res, next) {
  try {
    const { status, q } = req.query;
    const filter = { userId: req.userId };

    if (status && status !== 'all') {
      if (!APPLICATION_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, error: 'Invalid status filter' });
      }
      filter.status = status;
    }

    if (q && String(q).trim()) {
      const regex = { $regex: String(q).trim(), $options: 'i' };
      filter.$or = [{ companyName: regex }, { role: regex }, { description: regex }];
    }

    const [applications, allUserApps] = await Promise.all([
      Application.find(filter).sort({ appliedDate: -1, createdAt: -1 }).lean(),
      Application.find({ userId: req.userId }).select('status').lean(),
    ]);

    const summary = {
      total: allUserApps.length,
      Applied: allUserApps.filter((a) => a.status === 'Applied').length,
      Interview: allUserApps.filter((a) => a.status === 'Interview').length,
      Offer: allUserApps.filter((a) => a.status === 'Offer').length,
      Rejected: allUserApps.filter((a) => a.status === 'Rejected').length,
    };

    res.json({ success: true, applications, summary });
  } catch (err) {
    next(err);
  }
}

export async function createApplication(req, res, next) {
  try {
    const { companyName, role, description, appliedDate, status } = req.body;

    const application = await Application.create({
      userId: req.userId,
      companyName,
      role,
      description,
      appliedDate: appliedDate || new Date(),
      status: status || 'Applied',
    });

    res.status(201).json({ success: true, application });
  } catch (err) {
    next(err);
  }
}

export async function updateApplication(req, res, next) {
  try {
    const { companyName, role, description, appliedDate, status } = req.body;
    const updates = {};

    if (companyName !== undefined) updates.companyName = companyName;
    if (role !== undefined) updates.role = role;
    if (description !== undefined) updates.description = description;
    if (appliedDate !== undefined) updates.appliedDate = appliedDate;
    if (status !== undefined) updates.status = status;

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ success: false, error: 'Application not found' });
    }

    res.json({ success: true, application });
  } catch (err) {
    next(err);
  }
}

export async function deleteApplication(req, res, next) {
  try {
    const deleted = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Application not found' });
    }

    res.json({ success: true, message: 'Application deleted' });
  } catch (err) {
    next(err);
  }
}