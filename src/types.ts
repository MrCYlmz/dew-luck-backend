export interface Person {
    name: string;
    weight: number;
    isSelected: boolean;
}

export interface GroupDAO {
    id: string;
    name: string;
    respectEarlySelection: boolean;
    people: Person[];
}
export interface GroupDTO {
    id?: string;
    name: string;
    respectEarlySelection: boolean;
    people: Person[];
}