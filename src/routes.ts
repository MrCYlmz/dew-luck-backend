import express, { Request, Response } from 'express';
import { getAllGroups, createGroup, updateGroup, deleteGroup, selectPerson, resetGroupSelections } from './service';

const router = express.Router();

router.get('/groups', (req: Request, res: Response) => {
    const objects = getAllGroups();
    res.json(objects);
});

router.post('/groups', (req: Request, res: Response) => {
    const newObject = createGroup(req.body);
    res.status(201).json(newObject);
});

router.put('/groups/:groupId', (req: Request, res: Response) => {
    const { groupId } = req.params;
    const updated = updateGroup(groupId, req.body);
    if (!updated) return res.status(404).send('Object not found');
    res.json(updated);
});

router.delete('/groups/:groupId', (req: Request, res: Response) => {
    const { groupId } = req.params;
    const deleted = deleteGroup(groupId);
    if (!deleted) return res.status(404).send('Object not found');
    res.status(204).send();
});
router.put('/groups/:groupId/persons/:personName/selected', (req: Request, res: Response) => {
    const {groupId, personName } = req.params;
    const selectedPerson = selectPerson(groupId, personName);
    res.json(selectedPerson).send();
});
router.put('/groups/:groupId/reset-selections', (req: Request, res: Response) => {
    const { groupId } = req.params;
    const updatedGroup = resetGroupSelections(groupId);
    if (!updatedGroup) return res.status(404).send('Group not found');
    res.json(updatedGroup);
});

export default router;