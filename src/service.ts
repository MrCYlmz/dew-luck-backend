import { readData, writeData } from './utils';
import {GroupDAO, GroupDTO, Person} from './types';
import {Validator} from "./validator";

const validator = new Validator();

export function getAllGroups(): GroupDAO[] {
    return readData();
}

export function createGroup(data: GroupDTO): GroupDAO {
    validator.validateCreateGroup(data)
    const groups: GroupDAO[] = readData();
    const newObject: GroupDAO = { id: Date.now().toString(), ...data };
    groups.push(newObject);
    writeData(groups);
    return newObject;
}

export function updateGroup(id: string, data: Partial<GroupDAO>): GroupDAO | undefined {
    let groups: GroupDAO[] = readData();
    const index = groups.findIndex((obj: GroupDAO) => obj.id === id);
    if (index === -1) return undefined;
    groups[index] = { ...groups[index], ...data };
    writeData(groups);
    return groups[index];
}

export function deleteGroup(id: string): boolean {
    let groups: GroupDAO[] = readData();
    const newgroups = groups.filter((obj: GroupDAO) => obj.id !== id);
    if (groups.length === newgroups.length) return false;
    writeData(newgroups);
    return true;
}
export function selectPerson(groupId: string, personName: string): Person | undefined {
    const groups: GroupDAO[] = readData();
    const group = groups.find((group) => group.id === groupId);
    if (!group) return undefined;

    const personIndex = group.people.findIndex((person) => person.name === personName);
    if (personIndex === -1) return undefined;

    group.people[personIndex] = { ...group.people[personIndex], isSelected: true };

    const updatedGroups = groups.map((g) => g.id === groupId ? group : g);
    writeData(updatedGroups);

    return group.people[personIndex];
}
export function resetGroupSelections(groupId: string): GroupDAO | undefined {
    const groups: GroupDAO[] = readData();
    const groupIndex = groups.findIndex((group) => group.id === groupId);
    if (groupIndex === -1) return undefined;

    const group = groups[groupIndex];
    group.people = group.people.map(person => ({
        ...person,
        isSelected: false
    }));

    groups[groupIndex] = group;
    writeData(groups);
    return group;
}
