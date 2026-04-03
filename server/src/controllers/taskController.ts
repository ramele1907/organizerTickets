import type { Request, Response, NextFunction } from 'express';
import db from '../db';

export const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const resolved = req.query.resolved === 'true';
    const tasks = await db.task.findMany({
      where: { resolved },
      orderBy: resolved ? { resolvedAt: 'desc' } : { orderIndex: 'asc' },
    });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, notes, importance, urgency } = req.body as {
      title: string;
      notes?: string;
      importance: number;
      urgency: number;
    };

    if (!title?.trim()) {
      res.status(400).json({ error: 'Title is required' });
      return;
    }

    const maxOrder = await db.task.aggregate({
      where: { resolved: false },
      _max: { orderIndex: true },
    });

    const task = await db.task.create({
      data: {
        title: title.trim(),
        notes: notes ?? '',
        importance: Number(importance),
        urgency: Number(urgency),
        orderIndex: (maxOrder._max.orderIndex ?? -1) + 1,
      },
    });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, notes, importance, urgency } = req.body as {
      title: string;
      notes?: string;
      importance: number;
      urgency: number;
    };

    const task = await db.task.update({
      where: { id: Number(req.params.id) },
      data: {
        title: title.trim(),
        notes: notes ?? '',
        importance: Number(importance),
        urgency: Number(urgency),
      },
    });
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const reorderTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderedIds } = req.body as { orderedIds: number[] };

    await db.$transaction(
      orderedIds.map((id, index) =>
        db.task.update({ where: { id }, data: { orderIndex: index } })
      )
    );
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

export const resolveTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.task.findUniqueOrThrow({ where: { id } });

    const task = await db.task.update({
      where: { id },
      data: {
        resolved: !existing.resolved,
        resolvedAt: !existing.resolved ? new Date() : null,
      },
    });
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await db.task.delete({ where: { id: Number(req.params.id) } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
