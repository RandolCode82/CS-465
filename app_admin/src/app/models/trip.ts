export interface Trip {
    _id?: string;
    code: string; // Unique code for the trip
    name: string;
    length: string; 
    start: string;
    resort: string;
    perPerson: string;
    image: string;
    description: string;
}