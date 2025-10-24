import { GroupDTO } from './types';

export class Validator {

    public validateCreateGroup(group: GroupDTO): boolean {
        const names = group.people.map(person => person.name);
        const uniqueNames = new Set(names);
        return names.length === uniqueNames.size;
    }
}

