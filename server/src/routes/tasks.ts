import { Router } from 'express';
import * as ctrl from '../controllers/taskController';

const router = Router();

router.get('/', ctrl.getTasks);
router.post('/', ctrl.createTask);

// IMPORTANT: /reorder must be registered before /:id routes to avoid
// Express interpreting "reorder" as an :id parameter value.
router.patch('/reorder', ctrl.reorderTasks);

router.put('/:id', ctrl.updateTask);
router.patch('/:id/resolve', ctrl.resolveTask);
router.delete('/:id', ctrl.deleteTask);

export default router;
